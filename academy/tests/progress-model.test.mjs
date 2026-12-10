import { strict as assert } from "node:assert";
import { test } from "node:test";
import { addReviewAttempt, emptyLesson, lessonEvidence, mergeProgress, nextReview, parseProgress, pendingReview, resumeLesson, reviewSchedule } from "../src/lib/progress-model.ts";

test("the first review is due on the next local calendar day", () => {
  assert.equal(nextReview(new Date(2026, 11, 31, 23, 45)), "2027-01-01");
});

test("lesson states distinguish submitted work from mastery of the current checks", () => {
  const recall = { itemId: "recall-1", correct: true, at: "2026-12-10T18:00:00.000Z" };
  const transfer = { ...recall, itemId: "transfer-1", correct: false };
  const status = lesson => lessonEvidence(lesson, ["recall-1"], ["transfer-1"]);
  assert.equal(status(undefined).state, "Not started");
  assert.equal(status({ ...emptyLesson(), attempts: [recall] }).state, "In progress");
  assert.equal(status({ ...emptyLesson(), attempts: [recall, transfer] }).next, "Save a reflection");
  const completed = { ...emptyLesson(), attempts: [recall, transfer], reflection: "My evidence." };
  assert.equal(status(completed).state, "Completed");
  assert.equal(status(completed).next, "Pass application");
  assert.equal(status({ ...completed, attempts: [recall, { ...transfer, correct: true }] }).state, "Mastered");
  const older = { ...completed, attempts: [{ ...recall, itemId: "retired-recall-1" }], reviewDue: "2026-12-11" };
  assert.equal(status(older).state, "In progress");
});

test("resume uses the latest lesson in scope and skips unavailable anchors", () => {
  const progress = { version: 1, lessons: {
    sampling: { ...emptyLesson(), lastAccessed: "2026-12-10T18:00:00.000Z", lastSection: "practice" },
    pipeline: { ...emptyLesson(), lastAccessed: "2026-12-10T19:00:00.000Z", lastSection: "review" },
    retired: { ...emptyLesson(), lastAccessed: "2026-12-10T20:00:00.000Z", lastSection: "reflection" },
  } };
  assert.deepEqual(resumeLesson(progress, ["sampling", "pipeline"]), { id: "pipeline", section: "" });
  assert.deepEqual(resumeLesson(progress, ["sampling"]), { id: "sampling", section: "practice" });
  assert.equal(resumeLesson(progress, ["before-start"]), undefined);
});

test("import keeps local notes and merges evidence without duplicate attempts", () => {
  const local = emptyLesson();
  local.reflection = "My current reflection";
  local.attempts.push({ itemId: "recall-1", correct: true, at: "2026-12-10T18:01:00.000Z" });
  const incoming = {
    ...local,
    reflection: "A previous reflection",
    attempts: [...local.attempts, { itemId: "transfer-1", correct: true, at: "2026-12-10T18:05:00.000Z" }],
  };
  const merged = mergeProgress({ version: 1, lessons: { descent: local } }, {
    version: 1,
    lessons: { descent: incoming },
  });
  assert.equal(merged.lessons.descent.attempts.length, 2);
  assert.equal(merged.lessons.descent.reflection, local.reflection);
  assert.deepEqual(mergeProgress(merged, merged), merged);
});

test("malformed progress fails validation before any merge", () => {
  assert.throws(() => parseProgress({ version: 2, lessons: {} }));
  assert.throws(() => parseProgress({ version: 1, lessons: { descent: { attempts: [] } } }));
  assert.throws(() => parseProgress(JSON.parse('{"version":1,"lessons":{"__proto__":{}}}')));
});

test("backups accept leap days and reject dates the browser would normalize", () => {
  const lesson = { ...emptyLesson(), lastAccessed: "2028-02-29T23:59:00.000Z", reviewDue: "2028-03-01" };
  assert.deepEqual(parseProgress({ version: 1, lessons: { descent: lesson } }).lessons.descent, lesson);
  for (const invalid of [
    { ...lesson, lastAccessed: "2026-02-29T23:59:00.000Z" },
    { ...lesson, reviewDue: "2028-02-30" },
    { ...lesson, attempts: [{ itemId: "recall-1", correct: true, at: "2026-04-31T12:00:00.000Z" }] },
  ]) {
    assert.throws(() => parseProgress({ version: 1, lessons: { descent: invalid } }), /invalid lesson record/);
  }
});

test("project assessment backups preserve saved local evidence and reject invalid criteria", () => {
  const updatedAt = "2026-12-10T18:00:00.000Z";
  const local = { version: 1, lessons: {}, projects: {
    "ai-use-case-audit": { levels: { scope: "proficient" }, reflection: "My audit evidence", updatedAt },
  } };
  const incoming = { version: 1, lessons: {}, projects: {
    "ai-use-case-audit": { levels: { scope: "emerging", evidence: "developing" }, reflection: "Other notes", updatedAt },
  } };
  const merged = mergeProgress(parseProgress(local), parseProgress(incoming));
  assert.deepEqual(merged.projects["ai-use-case-audit"], {
    levels: { scope: "proficient", evidence: "developing" }, reflection: "My audit evidence", updatedAt,
  });
  assert.throws(() => parseProgress({ ...incoming, projects: {
    "ai-use-case-audit": { levels: { scope: "complete" }, reflection: "", updatedAt },
  } }), /invalid rubric level/);
});


test("a legacy review answer seeds the first new interval", () => {
  const record = { ...emptyLesson(), reviewDue: "2026-12-11" };
  const answered = { itemId: "gradient-review-1", correct: true, at: new Date(2026, 11, 11, 12).toISOString() };
  const wrong = { ...answered, correct: false, at: new Date(2026, 11, 11, 11).toISOString() };
  assert.equal(pendingReview({ ...record, attempts: [wrong] }), "2026-12-11");
  assert.equal(pendingReview({ ...record, attempts: [wrong, answered] }), "2026-12-14");
});

test("correct reviews use the fixed intervals and missed reviews return tomorrow", () => {
  let lesson = { ...emptyLesson(), reviewDue: "2026-12-11" };
  for (const [day, correct, due] of [
    ["2026-12-11", true, "2026-12-14"],
    ["2026-12-14", true, "2026-12-21"],
    ["2026-12-21", false, "2026-12-22"],
    ["2026-12-22", true, "2026-12-29"],
    ["2026-12-29", true, "2027-01-19"],
    ["2027-01-19", true, "2027-03-20"],
    ["2027-03-20", true, "2027-05-19"],
  ]) {
    const attempt = { itemId: "gradient-review-1", correct, at: `${day}T18:00:00.000Z` };
    lesson = addReviewAttempt(lesson, attempt, day);
    assert.equal(pendingReview(lesson), due);
    assert.equal(reviewSchedule(lesson).reviewedOn, day);
    assert.equal(addReviewAttempt(lesson, attempt, day), lesson);
  }
  assert.equal(reviewSchedule(lesson).count, 7);
});

test("backup merge preserves the explicitly recorded review day", () => {
  const lesson = { ...emptyLesson(), reviewDue: "2026-12-10" };
  const answer = { itemId: "gradient-review-1", correct: true, at: "2026-12-11T01:00:00.000Z" };
  const local = { version: 1, lessons: { descent: addReviewAttempt(lesson, answer, "2026-12-10") } };
  const oldCopy = { version: 1, lessons: { descent: { ...lesson, attempts: [answer] } } };
  const merged = mergeProgress(parseProgress(local), oldCopy);
  assert.equal(merged.lessons.descent.attempts.length, 1);
  assert.equal(pendingReview(merged.lessons.descent), "2026-12-13");
});
