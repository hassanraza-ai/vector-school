const contentId = (value: unknown): value is string =>
  typeof value === "string" && value.length <= 96 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
const boolean = (value: unknown): value is boolean => typeof value === "boolean";
const integer = (limit: number) => (value: unknown): value is number =>
  typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= limit;
const named = <const T extends string>(...values: T[]) => (value: unknown): value is T =>
  typeof value === "string" && values.some(name => name === value);
const lessonSection = named("practice", "retrieval", "application", "reflection", "review");
export const lessonLabs = ["gradient-descent", "forward-pass", "convolution", "embedding-space", "attention-context"] as const;
export type LessonLab = typeof lessonLabs[number];
export const isStudyLab = named(
  ...lessonLabs,
  "tensor-explorer", "backpropagation", "decision-boundary-practice", "pca-playground",
  "bias-variance", "bayesian-updating", "clustering",
);
export type StudyLab = Accepted<typeof isStudyLab>;
const fallbackReason = named("unavailable", "load-failure", "context-lost");
export type StudyFallbackReason = Accepted<typeof fallbackReason>;

const quiz = { quizId: contentId, itemId: contentId, correct: boolean, confidence: integer(3) };
const detailedQuiz = { ...quiz, first: boolean, hinted: boolean, distractor: integer(9) };
const elapsedDays = (value: unknown): value is number | null => value === null || integer(29)(value);
const schema = {
  path_selected: { pathId: contentId, source: named("path-page", "path-finder") },
  lesson_started: { lessonId: contentId, pathId: contentId },
  section_completed: { lessonId: contentId, section: lessonSection },
  lesson_completed: { lessonId: contentId },
  lesson_health: { load: named("under-1s", "1-to-3s", "over-3s", "unknown"), scriptError: boolean },
  quiz_attempted: quiz,
  mastery_earned: { quizId: contentId, elapsedDays },
  hint_used: { lessonId: contentId, itemId: contentId },
  flashcard_reviewed: { itemId: contentId, correct: boolean, interval: integer(60) },
  interactive_started: { labId: isStudyLab },
  interactive_interaction: { labId: isStudyLab, control: named("view", "step", "reset", "playback", "experiment") },
  interactive_completed: { labId: isStudyLab, success: boolean },
  lab_application_attempted: { labId: isStudyLab, success: boolean },
  fallback_opened: { labId: isStudyLab, reason: fallbackReason },
  project_started: { projectId: contentId },
  project_self_assessed: { projectId: contentId },
  submission_draft_opened: { projectId: contentId },
  search_performed: { resultCount: integer(12) },
} as const;

type Accepted<T> = T extends (value: unknown) => value is infer Value ? Value : never;
type EventName = keyof typeof schema;
type QuizDetails = { [Field in keyof typeof detailedQuiz]: Accepted<typeof detailedQuiz[Field]> };
export type StudyEvent = ({ name: "quiz_attempted" } & QuizDetails) | {
  [Name in EventName]: { name: Name } & { [Field in keyof typeof schema[Name]]: Accepted<typeof schema[Name][Field]> };
}[EventName];

export function readStudyEvent(input: unknown): StudyEvent | undefined {
  if (!input || typeof input !== "object" || Array.isArray(input)) return undefined;
  const fields = input as Record<string, unknown>;
  if (typeof fields.name !== "string" || !Object.hasOwn(schema, fields.name)) return undefined;
  const detailed = fields.name === "quiz_attempted" && Object.hasOwn(fields, "first");
  if (detailed && (fields.correct || fields.hinted) && fields.distractor !== 0) return undefined;
  const expected = Object.entries(detailed ? detailedQuiz : schema[fields.name as EventName]);
  if (Object.keys(fields).length !== expected.length + 1 ||
    expected.some(([key, accept]) => !Object.hasOwn(fields, key) || !accept(fields[key]))) return undefined;
  return Object.fromEntries([["name", fields.name], ...expected.map(([key]) => [key, fields[key]])]) as StudyEvent;
}

type DayCount = { day: number; event: StudyEvent; count: number };
const retentionDays = 30;
const rowLimit = 400;
const countLimit = 10000;

export function studyDay(date = new Date()) {
  return Math.floor(date.getTime() / 86400000);
}

export function readStudyLog(input: unknown, today: number): DayCount[] {
  if (!Array.isArray(input)) return [];
  return input.slice(-rowLimit).flatMap(row => {
    if (!row || !Number.isInteger(row.day) || row.day > today || row.day <= today - retentionDays ||
      !Number.isInteger(row.count) || row.count < 1 || row.count > countLimit) return [];
    const event = readStudyEvent(row.event);
    return event ? [{ day: row.day, event, count: row.count }] : [];
  });
}

export function addStudyEvent(rows: DayCount[], event: StudyEvent, day: number): DayCount[] {
  const key = JSON.stringify(event);
  const existing = rows.find(row => row.day === day && JSON.stringify(row.event) === key);
  if (existing) existing.count = Math.min(existing.count + 1, countLimit);
  else rows.push({ day, event, count: 1 });
  return rows.slice(-rowLimit);
}

// Only a retained, complete seven-day observation window can contribute.
// Exclude search, navigation and lab controls from study-day evidence.
export function isStudyActivity(event: StudyEvent) {
  return ["lesson_started", "lesson_completed", "section_completed", "quiz_attempted", "flashcard_reviewed"].includes(event.name);
}

function observedWeek(rows: DayCount[], today: number) {
  const days = rows.filter(({ event }) => isStudyActivity(event)).map(row => row.day);
  const start = Math.min(...days);
  if (today <= start + 7) return null;
  return days.some(day => day > start && day <= start + 7);
}

export function studySummary(rows: DayCount[], today?: number) {
  const totals = new Map<string, { event: StudyEvent; count: number }>();
  for (const { event, count } of rows) {
    const key = JSON.stringify(event);
    const entry = totals.get(key);
    if (entry) entry.count += count;
    else totals.set(key, { event, count });
  }
  const counts = { daysRecorded: new Set(rows.map(row => row.day)).size, totals: [...totals.values()] };
  return today === undefined ? { version: 1, ...counts } : { version: 2, ...counts, observedWeek: observedWeek(rows, today) };
}
