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

test("detailed events allow bounded positions, never answer strings, and recognize preview lab completions", () => {
  const attempt = { name: "quiz_attempted", quizId: "lesson", itemId: "item", confidence: 1,
    correct: false, first: true, hinted: false, distractor: 2 };
  assert.deepEqual(readStudyEvent(attempt), attempt);
  for (const invalid of [{ distractor: "private" }, { distractor: 10 }, { distractor: -1 }, { first: 1 },
    { correct: true }, { hinted: true }, { response: "private" }]) {
    assert.equal(readStudyEvent({ ...attempt, ...invalid }), undefined);
  }
  const lab = { name: "interactive_completed", labId: "tensor-explorer", success: false };
  assert.deepEqual(readStudyEvent(lab), lab);
  assert.equal(readStudyEvent({ ...lab, labId: "arbitrary" }), undefined);
  assert.equal(readStudyEvent({ name: "mastery_earned", quizId: "lesson", elapsedDays: 30 }), undefined);
});

test("seven-day observation closes after day seven and excludes search-only visits", () => {
  const event = { name: "lesson_started", lessonId: "gradient-descent", pathId: "machine-learning-engineer" };
  const days = addStudyEvent([], event, 100);
  addStudyEvent(days, { name: "search_performed", resultCount: 1 }, 104);
  addStudyEvent(days, event, 108);
  assert.equal(studySummary([], 108).observedWeek, null);
  assert.equal(studySummary(days, 108).observedWeek, false);
  addStudyEvent(days, { name: "flashcard_reviewed", itemId: "sample", correct: false, interval: 7 }, 107);
  assert.equal(studySummary(readStudyLog(days, 107), 107).observedWeek, null);
  assert.equal(studySummary(days, 108).observedWeek, true);
});

test("new opt-in isolates attempts and elapsed days, legacy consent keeps basic outcomes and opt-out clears both", async t => {
  const { observeLessonHealth, readStudySummary, recordMastery, recordQuizAttempt, recordStudyEvent, setStudyCounting } =
    await import("../src/lib/study-log.ts");
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  const store = new Map();
  const page = new EventTarget();
  globalThis.window = page;
  t.after(() => { delete globalThis.window; });
  t.mock.method(performance, "getEntriesByType", () => [{ loadEventEnd: 1547, name: "private" }]);
  Object.defineProperty(globalThis, "localStorage", { configurable: true, value: {
    getItem: key => store.get(key) ?? null,
    setItem: (key, value) => store.set(key, value),
    removeItem: key => store.delete(key),
  } });
  t.after(() => {
    if (descriptor) Object.defineProperty(globalThis, "localStorage", descriptor);
    else delete globalThis.localStorage;
  });
  const quizId = "gradient-descent";
  const consent = "vector-school.academy.study-consent";
  const key = "vector-school.academy.study-counts";
  const attempt = { itemId: "gradient-recall-1", correct: false, at: "2026-01-01", answer: "private" };
  recordQuizAttempt(quizId, attempt, 2);
  recordMastery(quizId);
  assert.equal(store.size, 0);
  store.set(consent, "enabled");
  recordStudyEvent({ name: "interactive_completed", labId: "gradient-descent", success: true });
  recordStudyEvent({ name: "interactive_started", labId: "tensor-explorer" });
  assert.equal(store.has(key), false, "old opt-ins keep the original event format");
  setStudyCounting(true);
  observeLessonHealth();
  page.dispatchEvent(new Event("pagehide"));
  recordQuizAttempt(quizId, attempt, 2);
  recordMastery(quizId);
  assert.deepEqual(readStudySummary(), { version: 1, daysRecorded: 1, totals: [
    { event: { name: "quiz_attempted", quizId, itemId: attempt.itemId, confidence: 0, correct: false }, count: 1 },
  ] });
  setStudyCounting(false);
  assert.equal(store.size, 0);
  setStudyCounting(true);
  recordQuizAttempt(quizId, attempt, 2);
  const first = JSON.parse(store.get(key))[0];
  store.set(key, JSON.stringify([{ ...first, day: studyDay() - 30 }, { ...first, day: studyDay() - 3 }]));
  recordQuizAttempt(quizId, { ...attempt, correct: true }, 0);
  recordStudyEvent({ name: "hint_used", lessonId: quizId, itemId: "gradient-transfer-3" });
  recordQuizAttempt(quizId, { ...attempt, itemId: "gradient-transfer-3", correct: true }, 0, true);
  recordMastery(quizId);
  recordMastery(quizId);
  observeLessonHealth();
  page.dispatchEvent(Object.assign(new Event("unhandledrejection"), { reason: "private" }));
  page.dispatchEvent(new Event("pagehide"));
  page.dispatchEvent(new Event("pagehide"));
  const summary = readStudySummary();
  assert.equal(summary.version, 2);
  assert.equal(summary.daysRecorded, 2);
  assert.doesNotMatch(JSON.stringify(summary), /2026-01-01|private|"day"/);
  assert.deepEqual(summary.totals.filter(({ event }) => event.name === "quiz_attempted")
    .map(({ event, count }) => [event.first, event.hinted, event.distractor, count]),
  [[true, false, 2, 1], [false, false, 0, 1], [true, true, 0, 1]]);
  assert.deepEqual(summary.totals.at(-1), { event: { name: "lesson_health", load: "1-to-3s", scriptError: true }, count: 1 });
  assert.deepEqual(summary.totals.at(-2), { event: { name: "mastery_earned", quizId, elapsedDays: 3 }, count: 1 });
  observeLessonHealth();
  setStudyCounting(false);
  setStudyCounting(true);
  page.dispatchEvent(new Event("pagehide"));
  assert.equal(store.has(key), false, "same-page re-enabling cannot restore an earlier observation");
  observeLessonHealth();
  page.dispatchEvent(Object.assign(new Event("storage"), { key: consent, newValue: null }));
  page.dispatchEvent(new Event("error"));
  page.dispatchEvent(Object.assign(new Event("storage"), { key: consent, newValue: store.get(consent) }));
  page.dispatchEvent(new Event("pagehide"));
  assert.equal(store.has(key), false, "another tab changed consent during the observation");
  observeLessonHealth();
  setStudyCounting(false);
  page.dispatchEvent(new Event("pagehide"));
  recordQuizAttempt(quizId, attempt, 2);
  assert.equal(store.size, 0);
});
