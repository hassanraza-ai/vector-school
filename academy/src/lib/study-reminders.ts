import { calendarDay, type GuestProgress } from "./progress-model.ts";

export const reminderKey = "vector-school.academy.reminders";
export type Schedule = {
  review?: string;
  weekly?: string;
  weekday?: number;
  sent?: { review?: string; weekly?: string };
};

export function loadSchedule(): Schedule | undefined {
  try {
    const value = JSON.parse(localStorage.getItem(reminderKey) ?? "null");
    const valid = (time: unknown) => typeof time === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(time);
    if (value && (value.review || value.weekly) &&
      (!value.review || valid(value.review)) &&
      (!value.weekly || (valid(value.weekly) && Number.isInteger(value.weekday) && value.weekday >= 0 && value.weekday < 7))) {
      return value;
    }
  } catch { /* Storage disabled or corrupt. Stay opted out. */ }
}

export function due(schedule: Schedule, now: Date) {
  const time = now.toTimeString().slice(0, 5);
  return (["review", "weekly"] as const).filter(kind =>
    schedule[kind] === time && schedule.sent?.[kind] !== calendarDay(now) &&
    (kind === "review" || schedule.weekday === now.getDay()));
}

export function weeklySummary(progress: GuestProgress, now: Date) {
  const start = new Date(now);
  start.setDate(start.getDate() - 6);
  start.setHours(0, 0, 0, 0);
  let attempts = 0;
  let lessons = 0;
  for (const lesson of Object.values(progress.lessons)) {
    const count = lesson.attempts.filter(({ at }) => {
      const time = Date.parse(at);
      return time >= start.getTime() && time <= now.getTime();
    }).length;
    if (count) lessons++;
    attempts += count;
  }
  return `Last 7 days: ${attempts} attempt${attempts === 1 ? "" : "s"} across ${lessons} lesson${lessons === 1 ? "" : "s"}.`;
}
