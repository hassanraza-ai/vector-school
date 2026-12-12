import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { assignLabPresentation, labStudyFollowup, labStudyReport, readLabStudy, recordLabStudy } from "../src/lib/lab-study.ts";

test("assigns equal halves and keeps the original assignment after a mode change", () => {
  assert.equal(assignLabPresentation(0), "2D");
  assert.equal(assignLabPresentation(0.4999), "2D");
  assert.equal(assignLabPresentation(0.5), "3D");
  const assigned = { assigned: "3D" };
  const saved = recordLabStudy(assigned, "immediate", 2, "2026-12-28", "Text and table");
  assert.deepEqual(readLabStudy(saved), saved);
  assert.equal(recordLabStudy(saved, "immediate", 1, "2026-12-29", "3D"), saved);
  assert.deepEqual(labStudyReport(saved), {
    study: "gradient-descent-presentation-v1", assigned: "3D",
    immediate: { score: 2, used: "Text and table" },
  });
});

test("opens the delayed check on days 7–13 and saves only the first eligible attempt", () => {
  const run = recordLabStudy({ assigned: "2D" }, "immediate", 1, "2026-12-28", "2D");
  assert.equal(labStudyFollowup(run, "2027-01-03"), "waiting");
  assert.equal(recordLabStudy(run, "delayed", 2, "2027-01-03"), run);
  assert.equal(labStudyFollowup(run, "2027-01-10"), "open");
  assert.equal(labStudyFollowup(run, "2027-01-11"), "closed");
  const followed = recordLabStudy(run, "delayed", 2, "2027-01-04");
  assert.equal(labStudyFollowup(followed, "2027-01-04"), "saved");
  assert.equal(recordLabStudy(followed, "delayed", 0, "2027-01-05"), followed);
  assert.deepEqual(labStudyReport(followed).delayed, { score: 2, elapsedDays: 7 });
});

test("retains a usable assignment when saved check metadata is invalid", () => {
  assert.equal(readLabStudy({ assigned: "VR" }), undefined);
  const badDate = { assigned: "2D", immediate: { score: 2, used: "Both", submittedOn: "2026-02-31" } };
  assert.deepEqual(readLabStudy(badDate), { assigned: "2D" });
  const valid = recordLabStudy({ assigned: "2D" }, "immediate", 2, "2026-12-28", "Both");
  assert.deepEqual(readLabStudy({ ...valid, delayed: { score: 1, elapsedDays: 14 } }), valid);
});

test("facilitator report retains the assigned arm and accounts for missing outcomes", t => {
  const directory = mkdtempSync(join(tmpdir(), "vector-lab-study-"));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const script = fileURLToPath(new URL("../scripts/report-lab-study.mjs", import.meta.url));
  const report = { study: "gradient-descent-presentation-v1" };
  const writeReport = (name, fields) => writeFileSync(join(directory, name), JSON.stringify({ ...report, ...fields }));
  writeReport("two.json", { assigned: "2D", immediate: { score: 1, used: "2D" } });
  writeReport("three.json", { assigned: "3D", immediate: { score: 2, used: "Text and table" }, delayed: { score: 1, elapsedDays: 7 } });
  const run = () => spawnSync(process.execPath, [script, directory, "--assigned-2d", "2", "--assigned-3d", "2"], { encoding: "utf8" });
  const result = run();
  assert.equal(result.status, 0, result.stderr);
  const summary = JSON.parse(result.stdout);
  assert.equal(summary.presentationUsed["3D"]["Text and table"], 1);
  assert.equal(summary.groups["2D"].delayed.missing, 2);
  assert.deepEqual(summary.difference3dMinus2d.immediate, {
    observedPercentagePoints: 100, lowestWithMissing: 0, highestWithMissing: 100,
  });
  writeReport("three.json", { assigned: "3D", immediate: { score: 2, used: "3D" }, delayed: { score: 1, elapsedDays: 6 } });
  assert.match(run().stderr, /Invalid delayed score or follow-up timing/);
});

test("facilitator report uses original roster assignments after a browser redraw", t => {
  const directory = mkdtempSync(join(tmpdir(), "vector-lab-study-roster-"));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const reportDirectory = join(directory, "reports");
  mkdirSync(reportDirectory);
  const file = "participant-a.json";
  const assignments = join(directory, "assignments.json");
  writeFileSync(join(reportDirectory, file), JSON.stringify({
    study: "gradient-descent-presentation-v1", assigned: "3D",
    immediate: { score: 2, used: "Text and table" }, delayed: { score: 2, elapsedDays: 7 },
  }));
  const script = fileURLToPath(new URL("../scripts/report-lab-study.mjs", import.meta.url));
  const run = () => spawnSync(process.execPath, [
    script, reportDirectory, "--assigned-2d", "1", "--assigned-3d", "1", "--original-assignments", assignments,
  ], { encoding: "utf8" });

  writeFileSync(assignments, JSON.stringify({ [file]: "2D" }));
  const result = run();
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stdout.includes(file), false);
  const summary = JSON.parse(result.stdout);
  assert.equal(summary.groups["2D"].immediate.passed, 1);
  assert.equal(summary.groups["2D"].delayed.passed, 1);
  assert.equal(summary.groups["3D"].immediate.missing, 1);
  assert.equal(summary.groups["3D"].delayed.missing, 1);
  assert.equal(summary.presentationUsed["2D"]["Text and table"], 1);
  assert.deepEqual(summary.reportedAssignmentDisagreements, { "2D": 1, "3D": 0 });

  for (const invalidMappings of [{}, { [file]: "Both" }, { [file]: "2D", "participant-b.json": "3D" }]) {
    writeFileSync(assignments, JSON.stringify(invalidMappings));
    const invalid = run();
    assert.equal(invalid.status, 1);
    assert.match(invalid.stderr, /Original assignments must map each report filename/);
    assert.equal(invalid.stderr.includes(file), false);
  }
});
