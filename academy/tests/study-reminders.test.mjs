import assert from "node:assert/strict";
import test from "node:test";
import { due, weeklySummary } from "../src/lib/study-reminders.ts";

test("chosen local minute, weekday and date suppress repeats without catching up missed reminders", () => {
  const schedule = { review: "07:15", weekly: "07:15", weekday: 1 };
  const now = new Date(2026, 11, 7, 7, 15, 59);
  assert.deepEqual(due(schedule, now), ["review", "weekly"]);
  assert.deepEqual(due({ ...schedule, sent: { review: "2026-12-07" } }, now), ["weekly"]);
  assert.deepEqual(due(schedule, new Date(2026, 11, 7, 7, 16)), []);
  assert.deepEqual(due(schedule, new Date(2026, 11, 8, 7, 15)), ["review"]);
  assert.deepEqual(due({}, now), []);
});

test("weekly summary counts only the last seven local dates and does not include notes", () => {
  const now = new Date(2026, 11, 7, 12);
  const attempt = (day, hour) => ({ at: new Date(2026, 11, day, hour).toISOString() });
  const progress = { lessons: {
    secret: { notes: "private", attempts: [attempt(0, 23), attempt(1, 0), attempt(7, 11), attempt(7, 13)] },
    old: { attempts: [attempt(0, 22)] },
  } };
  assert.equal(weeklySummary(progress, now), "Last 7 days: 2 attempts across 1 lesson.");
});
