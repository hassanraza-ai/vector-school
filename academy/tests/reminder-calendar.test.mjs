import assert from "node:assert/strict";
import test from "node:test";
import { reminderCalendar } from "../src/lib/reminder-calendar.ts";

const reviewUrl = new URL("https://example.test/vector-school/academy/review/");
const progressUrl = new URL("https://example.test/vector-school/academy/progress/");
const unfold = calendar => calendar.replace(/\r\n /g, "");

test("includes only selected reminders, each with a display alarm and a page link", () => {
  const now = new Date(2026, 11, 7, 12);
  const review = { time: "18:00", url: reviewUrl };
  const weekly = { time: "17:30", weekday: 1, url: progressUrl };

  const dailyOnly = unfold(reminderCalendar({ review }, now));
  assert.match(dailyOnly, /DTSTART:20261207T180000\r\nRRULE:FREQ=DAILY\r\n/);
  assert.ok(dailyOnly.includes(`URL:${reviewUrl.href}\r\n`));
  assert.doesNotMatch(dailyOnly, /weekly check-in|FREQ=WEEKLY/);

  const weeklyOnly = unfold(reminderCalendar({ weekly }, now));
  assert.match(weeklyOnly, /DTSTART:20261207T173000\r\nRRULE:FREQ=WEEKLY;BYDAY=MO\r\n/);
  assert.ok(weeklyOnly.includes(`URL:${progressUrl.href}\r\n`));
  assert.ok(weeklyOnly.includes(`Open My progress to see your study summary.\\n${progressUrl.href}\r\n`));
  assert.doesNotMatch(weeklyOnly, /spaced review|FREQ=DAILY/);

  const both = unfold(reminderCalendar({ review, weekly }, now));
  assert.equal((both.match(/BEGIN:VEVENT\r\n/g) ?? []).length, 2);
  assert.equal((both.match(/BEGIN:VALARM\r\nACTION:DISPLAY\r\nTRIGGER:PT0S\r\nDESCRIPTION:/g) ?? []).length, 2);
  const ids = [...both.matchAll(/\r\nUID:([\da-f-]{36})\r\n/g)].map(([, id]) => id);
  assert.equal(new Set(ids).size, 2);
  assert.equal((both.match(/DTSTAMP:\d{8}T\d{6}Z\r\n/g) ?? []).length, 2);
  assert.doesNotMatch(both, /ATTENDEE:|ORGANIZER:|METHOD:/);
});

test("keeps the chosen local clock time and advances past an elapsed slot", () => {
  const now = new Date(2026, 2, 7, 22, 15);
  const daily = { time: "02:30", url: reviewUrl };
  const nextWeek = { time: "22:15", weekday: 6, url: progressUrl };
  const nextSunday = { time: "00:05", weekday: 0, url: progressUrl };
  const rollOverYear = new Date(2026, 11, 31, 23, 56);

  assert.match(reminderCalendar({ review: daily }, now), /DTSTART:20260308T023000\r\n/);
  assert.match(reminderCalendar({ weekly: nextWeek }, now), /DTSTART:20260314T221500\r\nRRULE:FREQ=WEEKLY;BYDAY=SA/);
  assert.match(reminderCalendar({ weekly: nextSunday }, now), /DTSTART:20260308T000500\r\nRRULE:FREQ=WEEKLY;BYDAY=SU/);
  assert.match(reminderCalendar({ review: daily }, rollOverYear), /DTSTART:20270101T023000\r\n/);
});

test("folds long content lines and preserves the URI and escaped description", () => {
  const url = new URL(`https://example.test/${"é".repeat(40)}/?option=one,two;three`);
  const calendar = reminderCalendar({ review: { time: "09:10", url } });

  assert.match(calendar, /^BEGIN:VCALENDAR\r\n/);
  assert.match(calendar, /END:VCALENDAR\r\n$/);
  assert.doesNotMatch(calendar, /(?<!\r)\n/);
  assert.match(calendar, /\r\n /);
  for (const line of calendar.split("\r\n")) assert.ok(Buffer.byteLength(line, "utf8") <= 75);
  const unfolded = unfold(calendar);
  assert.ok(unfolded.includes(`\r\nURL:${url.href}\r\n`));
  assert.ok(unfolded.includes("option=one\\,two\\;three\r\n"));
});

test("requires opt-in and valid reminder values", () => {
  assert.throws(() => reminderCalendar({}), /at least one/);
  assert.throws(() => reminderCalendar({ review: { time: "24:00", url: reviewUrl } }), /valid reminder time/);
  assert.throws(() => reminderCalendar({ review: { time: "12:00\r\nACTION:EMAIL", url: reviewUrl } }), /valid reminder time/);
  assert.throws(() => reminderCalendar({ weekly: { time: "18:00", weekday: 7, url: progressUrl } }), /choose a day/i);
});
