import { test } from "node:test";
import assert from "node:assert/strict";
import { completionChecklist } from "../src/lib/completion-checklist.ts";

const path = {
  title: "Example",
  modules: [{ title: "Module", check: { id: "check", recall: ["r", "retry"], application: ["a"] } }],
  project: { id: "project", title: "Capstone", criteria: [{ id: "one", title: "One" }, { id: "two", title: "Two" }] },
};
const progress = (attempts, levels) => ({
  lessons: { check: { attempts, notes: "Private note" } },
  projects: { project: { levels, reflection: "Private reflection" } },
});
const correct = itemId => ({ itemId, correct: true, at: "2026-12-13T12:00:00Z" });

test("a checklist needs both forms of mastery and every project criterion", () => {
  assert.equal(completionChecklist(path, { lessons: {} }).localChecksMet, false);
  const levels = { one: "proficient", two: "exemplary" };
  const attempts = [correct("retry"), correct("a")];
  for (const subset of [[correct("retry")], [correct("a")], [correct("r"), { itemId: "a", correct: false }]]) {
    assert.equal(completionChecklist(path, progress(subset, levels)).localChecksMet, false);
  }
  for (const partial of [{ one: "proficient" }, { one: "developing", two: "exemplary" }]) {
    assert.equal(completionChecklist(path, progress(attempts, partial)).localChecksMet, false);
  }
  const report = completionChecklist(path, progress(attempts, levels));
  assert.equal(report.localChecksMet, true);
  assert.doesNotMatch(JSON.stringify(report), /Private note|Private reflection|retry|2026-12-13|issuedOn/);
  assert.equal(report.remainingEvidence.length, 3);
  assert.equal(completionChecklist({ ...path, modules: [] }, progress(attempts, levels)).localChecksMet, false);
});
