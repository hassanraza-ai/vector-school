import { strict as assert } from "node:assert";
import { test } from "node:test";
import { emptyLesson, mergeProgress, nextReview, parseProgress, pendingReview, resumeLesson } from "../src/lib/progress-model.ts";

test("the first review is due on the next local calendar day", () => {
  assert.equal(nextReview(new Date(2026, 11, 31, 23, 45)), "2027-01-01");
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


test("a first review stays due until a correct review attempt", () => {
  const record = { ...emptyLesson(), reviewDue: "2026-12-11" };
  const wrong = { itemId: "gradient-review-1", correct: false, at: "2026-12-11T18:00:00.000Z" };
  assert.equal(pendingReview({ ...record, attempts: [wrong] }), "2026-12-11");
  assert.equal(pendingReview({ ...record, attempts: [wrong, { ...wrong, correct: true }] }), undefined);
});
