import assert from "node:assert/strict";
import { test } from "node:test";
import { accountProgress, planAccountMigration } from "../src/lib/account-migration.ts";
import { emptyLesson, emptyProgress, pendingReview } from "../src/lib/progress-model.ts";

const at = "2026-12-01T12:00:00.000Z";
const later = "2026-12-02T12:00:00.000Z";
const snapshot = (lesson, project) => ({
  version: 1,
  lessons: { gradient: { ...emptyLesson(), ...lesson } },
  ...(project ? { projects: { audit: { levels: {}, reflection: "", updatedAt: at, ...project } } } : {}),
});

test("migration projects only validated lesson and project fields", () => {
  const input = snapshot({ notes: "Private note", workshopCode: "local only", attempts: [
    { at, itemId: "item-1", correct: true, answerText: "local only" },
  ] }, { levels: { evidence: "proficient" }, extra: "local only" });
  input.legacyArchive = "local only";
  const projected = accountProgress(input);
  assert.equal(projected.lessons.gradient.notes, "Private note");
  assert.equal(projected.projects.audit.levels.evidence, "proficient");
  assert.ok(!JSON.stringify(projected).includes("local only"));
  assert.throws(() => accountProgress({ version: 2, lessons: {} }), /version 1/);
});

test("migration unions offline evidence and keeps its review anchor across duplicate imports", () => {
  const first = { at, itemId: "item-1", correct: true };
  const review = { at: later, itemId: "item-review-1", correct: true, reviewDay: "2026-12-02" };
  const browser = snapshot({ attempts: [first, review], lastAccessed: later, lastSection: "review", reviewDue: "2026-12-02" });
  const account = snapshot({ attempts: [first], lastAccessed: at, lastSection: "practice", reviewDue: "2026-12-03" });
  const result = planAccountMigration({ browser, account }).progress;
  assert.deepEqual(result.lessons.gradient.attempts, [first, review]);
  assert.equal(result.lessons.gradient.lastSection, "review");
  assert.equal(pendingReview(result.lessons.gradient), "2026-12-05");
  assert.deepEqual(planAccountMigration({ browser, account: result }).progress, result);
});

test("migration preserves edits and explicit clears when only one copy changed", () => {
  const previous = snapshot({ notes: "An old note" }, { levels: { evidence: "developing" } });
  const browser = snapshot({ notes: "" }, { levels: {} });
  const account = snapshot({ notes: "An old note", reflection: "A remote edit" }, { levels: { evidence: "developing", scope: "proficient" } });
  const { progress } = planAccountMigration({ browser, account, previous });
  assert.equal(progress.lessons.gradient.notes, "");
  assert.equal(progress.lessons.gradient.reflection, "A remote edit");
  assert.deepEqual(progress.projects.audit.levels, { scope: "proficient" });
  assert.equal(planAccountMigration({ browser: snapshot({}), account, previous }).progress.lessons.gradient.notes, "An old note");
  assert.deepEqual(planAccountMigration({ browser: emptyProgress(), account, previous }).progress, accountProgress(account));
});

test("migration waits for each conflicting field to be resolved without changing the guest copy", () => {
  const previous = snapshot({ notes: "Base" }, { levels: { evidence: "developing" } });
  const browser = snapshot({ notes: "Browser edit" }, { levels: { evidence: "proficient" } });
  const account = snapshot({ notes: "Account edit" }, { levels: { evidence: "exemplary" } });
  const planned = planAccountMigration({ browser, account, previous });
  assert.equal(planned.progress, undefined);
  assert.deepEqual(planned.conflicts, [
    { record: "lesson:gradient", field: "notes", browser: "Browser edit", account: "Account edit" },
    { record: "project:audit", field: "rubric:evidence", browser: "proficient", account: "exemplary" },
  ]);
  const decisions = { "lesson:gradient": { notes: "account" }, "project:audit": { "rubric:evidence": "browser" } };
  const resolved = planAccountMigration({ browser, account, previous, decisions }).progress;
  assert.equal(resolved.lessons.gradient.notes, "Account edit");
  assert.equal(resolved.projects.audit.levels.evidence, "proficient");
  assert.equal(browser.lessons.gradient.notes, "Browser edit");
});
