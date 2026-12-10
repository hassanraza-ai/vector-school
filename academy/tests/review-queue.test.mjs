import assert from "node:assert/strict";
import { test } from "node:test";
import { addReviewAttempt, emptyLesson } from "../src/lib/progress-model.ts";
import { makeReviewQueue } from "../src/lib/review-queue.ts";

const day = "2026-12-11";
const catalog = ["loss", "loss", "sampling", "privacy", "loss", "sampling"].map((concept, index) => ({
  id: `lesson-${index}`,
  title: `Lesson ${index}`,
  concept,
  questions: [{ id: `question-${index}-review-1` }, { id: `question-${index}-review-2` }],
}));
const records = () => ({ version: 1, lessons: Object.fromEntries(catalog.map(({ id }) => [id, { ...emptyLesson(), reviewDue: day }])) });

test("a short session mixes concepts and caps the number of due items", () => {
  const plan = makeReviewQueue(records(), catalog, day);
  assert.equal(plan.dueCount, 6);
  assert.deepEqual(plan.items.map(({ lesson }) => lesson.concept), ["loss", "sampling", "loss", "privacy", "loss"]);
});

test("reload and pause keep completed answers and next intervals", () => {
  const progress = records();
  const first = catalog[0];
  progress.lessons[first.id] = addReviewAttempt(progress.lessons[first.id], { itemId: first.questions[0].id, correct: false, at: `${day}T14:00:00.000Z` }, day);
  const plan = makeReviewQueue(progress, catalog, day, first.concept);
  assert.equal(plan.items.length, 4);
  assert.equal(plan.completed, 1);
  assert.equal(plan.items[0].lesson.concept, "sampling");
  const next = makeReviewQueue(progress, [first], "2026-12-12");
  assert.equal(next.items[0].question.id, first.questions[1].id);
});
