export type Attempt = {
  itemId: string;
  correct: boolean;
  confidence?: number;
  at: string;
  reviewDay?: string;
};

export type LessonProgress = {
  attempts: Attempt[];
  prediction: string;
  reflection: string;
  notes?: string;
  lastSection: string;
  lastAccessed: string;
  reviewDue?: string;
};

export const rubricLevels = ["emerging", "developing", "proficient", "exemplary"] as const;
export type RubricLevel = typeof rubricLevels[number];
export type ProjectProgress = { levels: Record<string, RubricLevel>; reflection: string; updatedAt: string };
export type GuestProgress = { version: 1; lessons: Record<string, LessonProgress>; projects?: Record<string, ProjectProgress> };

export function emptyProgress(): GuestProgress {
  return { version: 1, lessons: {} };
}

export function emptyLesson(): LessonProgress {
  return { attempts: [], prediction: "", reflection: "", lastSection: "", lastAccessed: "" };
}

export function lessonEvidence(lesson: LessonProgress | undefined, recallIds: string[], applicationIds: string[]) {
  const attempts = lesson?.attempts ?? [];
  const recall = attempts.filter(item => recallIds.includes(item.itemId));
  const application = attempts.filter(item => applicationIds.includes(item.itemId));
  const recallPassed = recall.some(item => item.correct);
  const applicationPassed = application.some(item => item.correct);
  const finished = recall.length > 0 && application.length > 0 && Boolean(lesson?.reflection.trim());
  const state = recallPassed && applicationPassed ? "Mastered" : finished ? "Completed" : lesson ? "In progress" : "Not started";
  const next = state === "Mastered" ? "" :
    !recall.length ? "Try recall" :
    !application.length ? "Try application" :
    !finished ? "Save a reflection" :
    !recallPassed && !applicationPassed ? "Pass recall and application" :
    !recallPassed ? "Pass recall" : "Pass application";
  return { state, next, recallPassed, applicationPassed };
}

export function calendarDay(date = new Date()) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function nextReview(now = new Date()) {
  const due = new Date(now);
  due.setDate(due.getDate() + 1);
  return calendarDay(due);
}

const reviewIntervals = [1, 3, 7, 21, 60];

export function reviewSchedule(lesson: LessonProgress) {
  if (!lesson.reviewDue) return undefined;
  let due = lesson.reviewDue;
  let stage = 0;
  let reviewedOn: string | undefined;
  let count = 0;
  let interval = 1;
  const reviews = lesson.attempts.filter(attempt => attempt.reviewDay || (attempt.correct && /-review-\d+$/.test(attempt.itemId)))
    .sort((a, b) => a.at.localeCompare(b.at));

  for (const attempt of reviews) {
    const day = attempt.reviewDay ?? calendarDay(new Date(attempt.at));
    if (day < due) continue;
    reviewedOn = day;
    count++;
    stage = attempt.correct ? Math.min(stage + 1, reviewIntervals.length - 1) : Math.max(0, stage - 1);
    interval = attempt.correct ? reviewIntervals[stage] : 1;
    const date = new Date(`${day}T00:00:00.000Z`);
    date.setUTCDate(date.getUTCDate() + interval);
    due = date.toISOString().slice(0, 10);
  }
  return { due, reviewedOn, count, interval };
}

export function pendingReview(lesson: LessonProgress) {
  return reviewSchedule(lesson)?.due;
}

export function addReviewAttempt(lesson: LessonProgress, attempt: Attempt, day: string): LessonProgress {
  const due = pendingReview(lesson);
  if (!due || day < due) return lesson;
  return {
    ...lesson,
    attempts: [...lesson.attempts, { ...attempt, reviewDay: day }],
    lastAccessed: attempt.at,
    lastSection: "review",
  };
}

const lessonSections = new Set(["practice", "retrieval", "application", "reflection", "review", "lesson-notes"]);

export function resumeLesson(progress: GuestProgress, lessonIds: string[]) {
  let latest: { id: string; record: LessonProgress } | undefined;
  for (const id of lessonIds) {
    if (!Object.hasOwn(progress.lessons, id)) continue;
    const record = progress.lessons[id];
    if (record.lastAccessed && (!latest || record.lastAccessed > latest.record.lastAccessed)) latest = { id, record };
  }
  if (!latest) return undefined;
  const section = latest.record.lastSection;
  return { id: latest.id, section: lessonSections.has(section) && (section !== "review" || Boolean(latest.record.reviewDue)) ? section : "" };
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const dueDate = /^\d{4}-\d{2}-\d{2}$/;
const isoDate = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;

function isTimestamp(value: unknown): value is string {
  if (typeof value !== "string" || !isoDate.test(value)) return false;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.toISOString() === value;
}

function isCalendarDay(value: unknown): value is string {
  return typeof value === "string" && dueDate.test(value) && isTimestamp(`${value}T00:00:00.000Z`);
}

function isAttempt(value: unknown): value is Attempt {
  return isObject(value) &&
    typeof value.itemId === "string" && slug.test(value.itemId) &&
    typeof value.correct === "boolean" &&
    isTimestamp(value.at) &&
    (value.reviewDay === undefined || isCalendarDay(value.reviewDay)) &&
    (value.confidence === undefined || value.confidence === 1 || value.confidence === 2 || value.confidence === 3);
}

function isLesson(value: unknown): value is LessonProgress {
  return isObject(value) &&
    Array.isArray(value.attempts) && value.attempts.every(isAttempt) &&
    typeof value.prediction === "string" && value.prediction.length <= 1000 &&
    typeof value.reflection === "string" && value.reflection.length <= 1000 &&
    (value.notes === undefined || typeof value.notes === "string" && value.notes.length <= 4000) &&
    (value.lastAccessed === "" || isTimestamp(value.lastAccessed)) &&
    typeof value.lastSection === "string" && (value.lastSection === "" || slug.test(value.lastSection)) &&
    (value.reviewDue === undefined || isCalendarDay(value.reviewDue));
}

export function parseProgress(value: unknown): GuestProgress {
  if (!isObject(value) || value.version !== 1 || !isObject(value.lessons)) {
    throw new Error("Choose a version 1 academy backup.");
  }
  const lessons: GuestProgress["lessons"] = {};
  for (const [id, lesson] of Object.entries(value.lessons)) {
    if (!slug.test(id) || !isLesson(lesson)) throw new Error("The backup contains an invalid lesson record.");
    lessons[id] = lesson;
  }
  if (value.projects === undefined) return { version: 1, lessons };
  if (!isObject(value.projects)) throw new Error("The backup contains invalid project records.");
  const projects: Record<string, ProjectProgress> = {};
  for (const [id, project] of Object.entries(value.projects)) {
    if (!slug.test(id) || !isObject(project) || !isObject(project.levels) ||
        typeof project.reflection !== "string" || project.reflection.length > 4000 ||
        !isTimestamp(project.updatedAt)) {
      throw new Error("The backup contains an invalid project record.");
    }
    const levels: ProjectProgress["levels"] = {};
    for (const [criterion, level] of Object.entries(project.levels)) {
      if (!slug.test(criterion) || !rubricLevels.some(candidate => candidate === level)) {
        throw new Error("The backup contains an invalid rubric level.");
      }
      levels[criterion] = level as RubricLevel;
    }
    projects[id] = { levels, reflection: project.reflection, updatedAt: project.updatedAt };
  }
  return { version: 1, lessons, projects };
}

function mergeLesson(current: LessonProgress, incoming: LessonProgress): LessonProgress {
  const attempts = new Map<string, Attempt>();
  for (const attempt of [...current.attempts, ...incoming.attempts]) {
    const key = `${attempt.itemId}:${attempt.at}:${attempt.correct}`;
    if (attempt.reviewDay || !attempts.get(key)?.reviewDay) attempts.set(key, attempt);
  }
  const latest = current.lastAccessed >= incoming.lastAccessed ? current : incoming;
  const reviewDue = [current.reviewDue, incoming.reviewDue].filter(Boolean).sort().at(0);
  return {
    lastAccessed: latest.lastAccessed,
    lastSection: latest.lastSection,
    prediction: current.prediction || incoming.prediction,
    reflection: current.reflection || incoming.reflection,
    notes: current.notes || incoming.notes,
    attempts: [...attempts.values()].sort((a, b) => a.at.localeCompare(b.at)),
    reviewDue,
  };
}

export function mergeProgress(current: GuestProgress, incoming: GuestProgress): GuestProgress {
  const lessons = { ...current.lessons };
  for (const [id, record] of Object.entries(incoming.lessons)) {
    lessons[id] = Object.hasOwn(lessons, id) ? mergeLesson(lessons[id], record) : record;
  }
  const projects = { ...incoming.projects, ...current.projects };
  for (const [id, incomingDraft] of Object.entries(incoming.projects ?? {})) {
    const currentDraft = current.projects && Object.hasOwn(current.projects, id) ? current.projects[id] : undefined;
    if (currentDraft) {
      projects[id] = {
        levels: { ...incomingDraft.levels, ...currentDraft.levels },
        reflection: currentDraft.reflection || incomingDraft.reflection,
        updatedAt: [currentDraft.updatedAt, incomingDraft.updatedAt].sort()[1],
      };
    }
  }
  return Object.keys(projects).length ? { version: 1, lessons, projects } : { version: 1, lessons };
}
