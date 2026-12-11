import assert from "node:assert/strict";
import { test } from "node:test";
import { addStudyEvent, readStudyEvent, readStudyLog, studyDay, studySummary } from "../src/lib/study-events.ts";

test("only allowlisted properties and bounded values are accepted", () => {
  assert.deepEqual(readStudyEvent({ name: "search_performed", resultCount: 0 }), { name: "search_performed", resultCount: 0 });
  assert.equal(readStudyEvent({ name: "search_performed", resultCount: 5, query: "private search" }), undefined);
  assert.equal(readStudyEvent({ name: "search_performed", resultCount: Infinity }), undefined);
  assert.equal(readStudyEvent({ name: "quiz_attempted", quizId: "a-lesson", itemId: "item-1", confidence: 4, correct: true }), undefined);
  assert.equal(readStudyEvent({ name: "interactive_interaction", labId: "gradient-descent", control: "step", value: "entered text" }), undefined);
  assert.equal(readStudyEvent({ name: "project_started", projectId: "https://example.test/a-private-draft" }), undefined);
  assert.equal(readStudyEvent({ name: "section_completed", lessonId: "a-lesson", section: "notes" }), undefined);
  assert.equal(readStudyEvent({ name: "toString" }), undefined);
});

test("local counts expire and the summary omits dates and identifiers for people", () => {
  const event = { name: "lesson_started", lessonId: "forward-pass", pathId: "ai-foundations" };
  const today = studyDay(new Date("2026-12-11T00:10:00Z"));
  let rows = [];
  for (const day of [today - 30, today - 29, today - 29, today, today + 1]) rows = addStudyEvent(rows, event, day);
  rows.push({ day: today, event: { name: "search_performed", resultCount: 1, query: "private value" }, count: 10 });
  assert.deepEqual(studySummary(readStudyLog(rows, today)), {
    version: 1, daysRecorded: 2, totals: [{ event, count: 3 }],
  });
});
