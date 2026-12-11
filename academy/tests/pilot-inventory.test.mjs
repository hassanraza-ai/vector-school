import assert from "node:assert/strict";
import { test } from "node:test";
import { pilotFollowups, pilotInventories, pilotReport, readPilotRun, recordPilotScore } from "../src/lib/pilot-inventory.ts";

test("both pilots compare equal-length inventories tied to three available lessons", () => {
  for (const inventory of Object.values(pilotInventories)) {
    assert.equal(inventory.lessons.length, 3);
    const forms = [inventory.before, inventory.after, inventory.day7, inventory.day30];
    assert.ok(forms.every(form => form.length === 3));
    assert.equal(new Set(forms.flatMap(form => form.map(item => item.prompt))).size, 12);
  }
});

test("follow-ups use calendar days, preserve first results, and do not reveal dates in reports", () => {
  const path = "foundations";
  const before = recordPilotScore({}, path, "before", 1, "2026-12-29");
  const paired = recordPilotScore(before, path, "after", 2, "2026-12-30");
  assert.deepEqual(pilotFollowups(paired[path], "2027-01-05").map(form => form.state), ["waiting", "waiting"]);
  assert.equal(recordPilotScore(paired, path, "day7", 3, "2027-01-05"), paired);
  assert.equal(recordPilotScore(paired, path, "day7", 3, "2027-01-13"), paired);
  const week = recordPilotScore(paired, path, "day7", 3, "2027-01-06");
  const month = recordPilotScore(week, path, "day30", 2, "2027-01-30");
  assert.equal(recordPilotScore(month, path, "day30", 3, "2027-01-31"), month);
  assert.deepEqual(pilotReport(month, path), {
    version: 2, path, before: 1, after: 2, possible: 3,
    followups: { day7: { score: 3, elapsedDays: 7 }, day30: { score: 2, elapsedDays: 31 } },
  });
  assert.deepEqual(readPilotRun(month), month);
});

test("an existing paired report stays readable and invalid local follow-ups are discarded", () => {
  const older = { engineer: { before: 1, after: 2 } };
  assert.deepEqual(readPilotRun(older), older);
  assert.deepEqual(readPilotRun({
    engineer: { ...older.engineer, afterDate: "2026-02-30", followups: { day7: { score: 3, elapsedDays: 7 } } },
    foundations: { before: 2, after: 1, afterDate: "2026-12-01", followups: { day7: { score: 3, elapsedDays: 6 } } },
  }), { ...older, foundations: { before: 2, after: 1, afterDate: "2026-12-01" } });
});

test("a report requires a matched pair and shares scores only", () => {
  assert.equal(pilotReport({ foundations: { before: 0 } }, "foundations"), null);
  assert.deepEqual(pilotReport({ foundations: { before: 0, after: 3 } }, "foundations"), {
    version: 1, path: "foundations", before: 0, after: 3, possible: 3,
  });
});

test("optional confidence counts survive reload without exposing answers or dates", () => {
  const path = "engineer";
  const early = { 2: { correct: 0, attempts: 1 } };
  const later = { 3: { correct: 2, attempts: 2 } };
  const before = recordPilotScore({}, path, "before", 1, "2026-12-29", early);
  const paired = recordPilotScore(readPilotRun(before), path, "after", 2, "2026-12-30", later);
  assert.deepEqual(pilotReport(readPilotRun(paired), path), {
    version: 3, path, before: 1, after: 2, possible: 3, followups: {}, calibration: { early, later },
  });
  const invalid = { ...paired[path], calibration: { early: { 2: { correct: 2, attempts: 2 } }, later } };
  assert.deepEqual(readPilotRun({ [path]: invalid }), {
    [path]: { ...paired[path], calibration: { later } },
  });
});
