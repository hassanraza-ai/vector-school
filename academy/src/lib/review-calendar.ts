import { foldLine, textValue } from "./reminder-calendar.ts";

// A public planning calendar. Importing it assigns nobody, and does not change
// the dated evidence used by report-maintenance or the release validator.
export const reviewSchedule = [
  ["triage", "20261214", "FREQ=WEEKLY", "Triage feedback and corrections", "Check open reports, assign a reviewer and retest corrections. Escalate items approaching 14 days."],
  ["site", "20270104", "FREQ=MONTHLY", "Check the site and operating ledger", "Test links, dependency updates, performance, accessibility and progress recovery. Record hours and actual service costs privately."],
  ["fast", "20270106", "FREQ=MONTHLY;INTERVAL=3", "Review changing tools and quarterly results", "Review generative AI, language models, agents, tools and media. Report participation with denominators and unresolved risks."],
  ["platform", "20270108", "FREQ=MONTHLY;INTERVAL=6", "Review the roadmap and delivery risks", "Check every path and capstone, ownership, MLOps, safety, regulation and domain-specific assumptions. Reconcile the risk register."],
  ["methods", "20270111", "FREQ=YEARLY", "Review statistical methods and classical ML", "Recheck the examples, data and assessment decisions. Run the annual stable mathematics health check."],
  ["math", "20270112", "FREQ=YEARLY;INTERVAL=2", "Review stable mathematics in full", "Recompute derivations and worked exercises. Compare numerical and visual alternatives. Record reviewer and source changes."],
] as const;

export function reviewCalendar() {
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Vector School//Proposed reviews//EN"];
  for (const [id, start, recurrence, title, detail] of reviewSchedule) {
    lines.push("BEGIN:VEVENT", `UID:academy-review-${id}@hassanraza-ai.github.io`,
      "DTSTAMP:20261213T000000Z", `DTSTART;VALUE=DATE:${start}`, `RRULE:${recurrence}`,
      `SUMMARY:${textValue("Vector School · " + title)}`, `DESCRIPTION:${textValue(detail)}`,
      "TRANSP:TRANSPARENT", "END:VEVENT");
  }
  return [...lines, "END:VCALENDAR", ""].map(foldLine).join("\r\n");
}
