export const sevenDayWindow = { from: 7, to: 13 } as const;

export function calendarTimestamp(value: unknown) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return NaN;
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) && new Date(timestamp).toISOString().slice(0, 10) === value ? timestamp : NaN;
}

export function daysSince(start: unknown, end: string) {
  return (calendarTimestamp(end) - calendarTimestamp(start)) / 86400000;
}
