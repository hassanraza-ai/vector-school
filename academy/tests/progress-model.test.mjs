import { strict as assert } from "node:assert";
import { test } from "node:test";
import { emptyLesson, mergeProgress, nextReview, parseProgress } from "../src/lib/progress-model.ts";

test("the first review is due on the next local calendar day", () => {
  assert.equal(nextReview(new Date(2026, 11, 31, 23, 45)), "2027-01-01");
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
