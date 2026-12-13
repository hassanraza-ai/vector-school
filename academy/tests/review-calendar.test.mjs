import { test } from "node:test";
import assert from "node:assert/strict";
import { reviewCalendar } from "../src/lib/review-calendar.ts";

test("review calendar is importable with stable IDs, no invites or alarms, and all six intervals", () => {
  const data = reviewCalendar();
  assert.equal(data, reviewCalendar());
  assert.ok(data.endsWith("END:VCALENDAR\r\n"));
  const lines = data.split("\r\n");
  for (const line of lines) assert.ok(Buffer.byteLength(line) <= 75, line);
  assert.equal(new Set(lines.filter(line => line.startsWith("UID:"))).size, 6);
  assert.equal(lines.filter(line => line.startsWith("DTSTART;VALUE=DATE:")).length, 6);
  assert.deepEqual(lines.filter(line => line.startsWith("RRULE:")), [
    "RRULE:FREQ=WEEKLY", "RRULE:FREQ=MONTHLY", "RRULE:FREQ=MONTHLY;INTERVAL=3",
    "RRULE:FREQ=MONTHLY;INTERVAL=6", "RRULE:FREQ=YEARLY", "RRULE:FREQ=YEARLY;INTERVAL=2",
  ]);
  assert.doesNotMatch(data, /ATTENDEE|VALARM|ORGANIZER/);
});
