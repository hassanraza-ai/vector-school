import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const reporter = fileURLToPath(new URL("../scripts/report-study.mjs", import.meta.url));
const attempt = { name: "quiz_attempted", quizId: "gradient-descent", itemId: "rate-mismatch", correct: false, confidence: 2 };
const fallback = { name: "fallback_opened", labId: "gradient-descent", reason: "unavailable" };
const hint = { name: "hint_used", lessonId: "gradient-descent", itemId: "rate-mismatch" };
const application = { name: "lab_application_attempted", labId: "gradient-descent", success: true };
const file = (...totals) => ({ version: 1, daysRecorded: 1, totals });

function withSummaries(t, documents) {
  const folder = mkdtempSync(join(tmpdir(), "vector-study-summaries-"));
  t.after(() => rmSync(folder, { recursive: true, force: true }));
  for (const [index, document] of documents.entries()) {
    writeFileSync(join(folder, `private-roster-code-${index}.json`), JSON.stringify(document));
  }
  return folder;
}

test("reports counts and number of contributing summaries without roster codes or confidence", t => {
  const folder = withSummaries(t, [
    file({ event: attempt, count: 3 }, { event: { ...attempt, correct: true }, count: 1 }, { event: hint, count: 2 }),
    file({ event: { ...attempt, confidence: 1 }, count: 2 }, { event: fallback, count: 1 }, { event: application, count: 1 }),
  ]);
  const output = execFileSync(process.execPath, [reporter, folder], { encoding: "utf8" });
  assert.doesNotMatch(output, /private-roster-code|confidence/);
  const report = JSON.parse(output);
  assert.equal(report.sharedSummaries, 2);
  assert.deepEqual(report.quizItems, [{
    quizId: "gradient-descent", itemId: "rate-mismatch", contributorSummaries: 2, correct: 1, incorrect: 5, attempts: 6,
  }]);
  assert.deepEqual(report.hints, [{ lessonId: "gradient-descent", itemId: "rate-mismatch", opens: 2, contributorSummaries: 1 }]);
  assert.deepEqual(report.graphicsFallbacks, [{ labId: "gradient-descent", unavailable: 1, contributorSummaries: 1 }]);
  assert.deepEqual(report.labApplication, [{ labId: "gradient-descent", passed: 1, contributorSummaries: 1 }]);
});

test("reports lab starts and controls with separate contributors for sparse exports", t => {
  const start = { name: "interactive_started", labId: "gradient-descent" };
  const view = { name: "interactive_interaction", labId: "gradient-descent", control: "view" };
  const folder = withSummaries(t, [
    file({ event: start, count: 2 }, { event: view, count: 4 }, { event: { ...view, control: "reset" }, count: 2 }),
    file({ event: view, count: 3 }, { event: fallback, count: 2 }, { event: { ...view, labId: "forward-pass", control: "step" }, count: 2 }),
    file({ event: application, count: 1 }),
  ]);
  const report = JSON.parse(execFileSync(process.execPath, [reporter, folder], { encoding: "utf8" }));
  assert.deepEqual(report.labStarts, [{ labId: "gradient-descent", starts: 2, contributorSummaries: 1 }]);
  assert.deepEqual(report.labControls, [
    { labId: "gradient-descent", control: "view", interactions: 7, contributorSummaries: 2 },
    { labId: "gradient-descent", control: "reset", interactions: 2, contributorSummaries: 1 },
    { labId: "forward-pass", control: "step", interactions: 2, contributorSummaries: 1 },
  ]);
  assert.deepEqual(report.graphicsFallbacks, [{ labId: "gradient-descent", unavailable: 2, contributorSummaries: 1 }]);
  assert.deepEqual(report.labApplication, [{ labId: "gradient-descent", passed: 1, contributorSummaries: 1 }]);
  assert.ok(report.limitations.some(note => note.includes("View actions include switches in both directions")));
});

test("rejects edited summaries with duplicate rows or unapproved fields", t => {
  for (const invalid of [
    file({ event: attempt, count: 1 }, { event: attempt, count: 1 }),
    file({ event: { ...attempt, answer: "private note" }, count: 1 }),
  ]) {
    const folder = withSummaries(t, [invalid]);
    const result = spawnSync(process.execPath, [reporter, folder], { encoding: "utf8" });
    assert.equal(result.status, 1);
    assert.equal(result.stdout, "");
    assert.match(result.stderr, /Study summary file 1:/);
    assert.doesNotMatch(result.stderr, /private note|private-roster-code/);
  }
});

test("reports objective recall and application separately and identifies formal module difficulty", t => {
  const folder = withSummaries(t, [
    file(
      { event: { ...attempt, itemId: "gradient-recall-1" }, count: 2 },
      { event: { ...attempt, itemId: "gradient-transfer-1", correct: true }, count: 1 },
      { event: { ...attempt, itemId: "gradient-transfer-2", correct: true }, count: 1 },
    ),
    file(
      { event: { ...attempt, itemId: "gradient-recall-1", correct: true }, count: 1 },
      { event: { ...attempt, quizId: "module-check-ml-evaluation", itemId: "ml-module-recall-1-leakage" }, count: 1 },
    ),
  ]);
  const report = JSON.parse(execFileSync(process.execPath, [reporter, folder], { encoding: "utf8" }));
  assert.deepEqual(report.objectiveChecks, [
    {
      lessonId: "gradient-descent", objectiveId: "diagnose-divergence",
      recall: { correct: 1, incorrect: 2, attempts: 3, contributorSummaries: 2 },
      application: { correct: 1, incorrect: 0, attempts: 1, contributorSummaries: 1 },
    },
    {
      lessonId: "gradient-descent", objectiveId: "recognize-a-saddle", recall: null,
      application: { correct: 1, incorrect: 0, attempts: 1, contributorSummaries: 1 },
    },
  ]);
  const formal = report.quizItems.find(row => row.itemId === "ml-module-recall-1-leakage");
  assert.equal(formal.difficulty, 1);
  assert.deepEqual(formal.review, { topic: "Data leakage", lesson: "prevent-data-leakage" });
});

const detailed = (...totals) => ({ version: 2, daysRecorded: 2, observedWeek: null, totals });
const first = { ...attempt, itemId: "gradient-recall-1", first: true, hinted: false, distractor: 2 };
const row = (event, count = 1) => ({ event, count });

test("pairs objectives within files, separates retries, and counts only observed outcomes", t => {
  const correct = { ...first, correct: true, distractor: 0 };
  const transfer = { ...correct, itemId: "gradient-transfer-1" };
  const mastery = { name: "mastery_earned", quizId: first.quizId, elapsedDays: 2 };
  const folder = withSummaries(t, [
    { ...detailed(row(first), row({ ...correct, first: false }, 2), row(transfer), row(mastery),
      row({ name: "lesson_health", load: "1-to-3s", scriptError: true }),
      row({ name: "lesson_health", load: "1-to-3s", scriptError: false }, 3),
      row({ name: "submission_draft_opened", projectId: "ml-service" }, 3),
      row({ name: "interactive_completed", labId: "tensor-explorer", success: false })), observedWeek: true },
    { ...detailed(row(first), row(transfer), row({ ...mastery, elapsedDays: null })), observedWeek: false },
    detailed(row(correct), row({ ...correct, itemId: "gradient-transfer-3", hinted: true })),
    file(row({ ...attempt, itemId: "gradient-transfer-1", correct: true })),
  ]);
  const output = execFileSync(process.execPath, [reporter, folder], { encoding: "utf8" });
  assert.doesNotMatch(output, /private-roster-code|confidence|project_submitted/);
  const result = JSON.parse(output);
  assert.deepEqual(result.objectiveMastery, [{ lessonId: first.quizId, objectiveId: "diagnose-divergence", bothPassed: 1, contributorSummaries: 2 }]);
  assert.equal(result.firstAttempts[0].proportionCorrect, 1 / 3);
  assert.equal(result.firstAttempts[2].hintedCorrect, 1);
  assert.equal(result.retries[0].correct, 2);
  assert.deepEqual(result.firstDistractors, [{ quizId: first.quizId, itemId: first.itemId, option: 2, selections: 2, contributorSummaries: 2 }]);
  assert.deepEqual(result.mastery, [{ quizId: first.quizId, timed: 1, contributorSummaries: 2, meanElapsedDays: 2 }]);
  assert.deepEqual(result.observedSevenDayReturn, { returned: 1, contributorSummaries: 2 });
  assert.deepEqual(result.lessonHealth, [{ load: "1-to-3s", pages: 4, withScriptError: 1, contributorSummaries: 1, errorRate: 0.25 }]);
  assert.deepEqual(result.projects, [{ projectId: "ml-service", milestone: "submission_draft_opened", events: 3, contributorSummaries: 1 }]);
  assert.deepEqual(result.labCompletions, [{ labId: "tensor-explorer", missed: 1, contributorSummaries: 1 }]);
});

test("item-rest discrimination excludes the item itself, retries, and incomplete forms", async t => {
  const { assessments } = await import("../src/lib/module-assessments.ts");
  const module = assessments["ai-use-case-audit"];
  const form = module.forms[0];
  const responses = scores => detailed(...scores.map((score, i) => row({
    ...first, quizId: module.id, itemId: form[i].id, correct: Boolean(score),
    distractor: score ? 0 : form[i].correct === 0 ? 2 : 1,
  })));
  const docs = [responses([0, 1, 1, 1, 1]), responses([1, 0, 1, 1, 1]), responses([1, 0, 1, 1, 1]), responses([1])];
  docs[0].totals.push(row({ ...docs[1].totals[0].event, first: false }, 3));
  for (const n of [2, 4]) {
    const folder = withSummaries(t, docs.slice(0, n));
    const { firstAttempts } = JSON.parse(execFileSync(process.execPath, [reporter, folder], { encoding: "utf8" }));
    assert.equal(firstAttempts[0].contributorSummaries, n);
    assert.equal(firstAttempts[0].itemRest.contributorSummaries, Math.min(3, n));
    if (n === 2) assert.equal(firstAttempts[0].itemRest.correlation, null);
    else assert.ok(Math.abs(firstAttempts[0].itemRest.correlation + 1) < 1e-10);
    assert.equal(firstAttempts[2].itemRest.correlation, null);
  }
});

test("rejects edited versioned summaries with contradictory observations or extra data", t => {
  for (const invalid of [
    detailed(row(first, 2)),
    detailed(row(first), row({ ...first, distractor: 3 })),
    detailed(row({ ...first, first: "private" })),
    { ...detailed(row(first)), observedWeek: "private" },
    { ...detailed(), daysRecorded: 0, observedWeek: false },
    { ...detailed(row({ name: "search_performed", resultCount: 2 }, 2)), observedWeek: true },
    { ...detailed(row(first)), observedWeek: true },
    { ...detailed(row(first)), notes: "private" },
    file(row(first)),
  ]) {
    const folder = withSummaries(t, [invalid]);
    const result = spawnSync(process.execPath, [reporter, folder], { encoding: "utf8" });
    assert.equal(result.status, 1);
    assert.equal(result.stdout, "");
    assert.doesNotMatch(result.stderr, /private/);
  }
});
