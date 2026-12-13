import { calendarDay } from "./progress-model.ts";

const calendarWeekdays = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];
const timePattern = /^([01]\d|2[0-3]):([0-5]\d)$/;
const encoder = new TextEncoder();

interface CalendarReminders {
  review?: { time: string; url: URL };
  weekly?: { time: string; weekday: number; url: URL };
}

// RFC 5545 §3.1 measures content lines in octets, including the fold space.
export function foldLine(line: string) {
  let octets = 0;
  let result = "";
  for (const character of line) {
    const size = encoder.encode(character).length;
    if (octets + size > 75) {
      result += "\r\n ";
      octets = 1;
    }
    result += character;
    octets += size;
  }
  return result;
}

export function textValue(value: string) {
  return value.replaceAll("\\", "\\\\").replace(/\r\n|\r|\n/g, "\\n").replace(/[,;]/g, "\\$&");
}

// Use civil dates for the floating local time so clock changes do not shift the
// chosen hour. The importing calendar interprets the local time (RFC 5545 §3.3.5).
function firstStart(time: string, now: Date, weekday?: number) {
  const parts = timePattern.exec(time);
  if (!parts) throw new Error("Choose a valid reminder time.");
  if (weekday !== undefined && (!Number.isInteger(weekday) || weekday < 0 || weekday > 6)) {
    throw new Error("Choose a day for the weekly check-in.");
  }

  const minutes = Number(parts[1]) * 60 + Number(parts[2]);
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  let offset = weekday === undefined ? 0 : (weekday - now.getDay() + 7) % 7;
  if (offset === 0 && minutes <= currentMinutes) offset = weekday === undefined ? 1 : 7;

  const date = new Date(`${calendarDay(now)}T00:00:00.000Z`);
  date.setUTCDate(date.getUTCDate() + offset);
  const day = date.toISOString().slice(0, 10).replaceAll("-", "");
  return `${day}T${parts[1]}${parts[2]}00`;
}

export function reminderCalendar({ review, weekly }: CalendarReminders, now = new Date()) {
  if (!review && !weekly) throw new Error("Choose at least one reminder.");
  const stamp = now.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Vector School//Study reminders//EN"];

  function addEvent(title: string, detail: string, url: URL, time: string, weekday?: number) {
    const start = firstStart(time, now, weekday);
    const recurrence = weekday === undefined ? "FREQ=DAILY" : `FREQ=WEEKLY;BYDAY=${calendarWeekdays[weekday]}`;
    lines.push(
      "BEGIN:VEVENT",
      `UID:${crypto.randomUUID()}`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${start}`,
      `RRULE:${recurrence}`,
      `SUMMARY:${textValue(title)}`,
      `DESCRIPTION:${textValue(`${detail}\n${url.href}`)}`,
      `URL:${url.href}`,
      "TRANSP:TRANSPARENT",
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      "TRIGGER:PT0S",
      `DESCRIPTION:${textValue(title)}`,
      "END:VALARM",
      "END:VEVENT",
    );
  }

  if (review) addEvent("Vector School spaced review", "Open Spaced review to check for due practice.", review.url, review.time);
  if (weekly) addEvent("Vector School weekly check-in", "Open My progress to see your study summary.", weekly.url, weekly.time, weekly.weekday);
  return [...lines, "END:VCALENDAR", ""].map(foldLine).join("\r\n");
}
