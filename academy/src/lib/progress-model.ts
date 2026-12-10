export type Attempt = {
  itemId: string;
  correct: boolean;
  confidence?: number;
  at: string;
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

export type GuestProgress = { version: 1; lessons: Record<string, LessonProgress> };

export function emptyProgress(): GuestProgress {
  return { version: 1, lessons: {} };
}

export function emptyLesson(): LessonProgress {
  return { attempts: [], prediction: "", reflection: "", lastSection: "", lastAccessed: "" };
}

export function nextReview(now = new Date()) {
  const due = new Date(now);
  due.setDate(due.getDate() + 1);
  const month = String(due.getMonth() + 1).padStart(2, "0");
  const day = String(due.getDate()).padStart(2, "0");
  return `${due.getFullYear()}-${month}-${day}`;
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const dueDate = /^\d{4}-\d{2}-\d{2}$/;
const isoDate = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;

function isAttempt(value: unknown): value is Attempt {
  return isObject(value) &&
    typeof value.itemId === "string" && slug.test(value.itemId) &&
    typeof value.correct === "boolean" &&
    typeof value.at === "string" && isoDate.test(value.at) &&
    (value.confidence === undefined || value.confidence === 1 || value.confidence === 2 || value.confidence === 3);
}

function isLesson(value: unknown): value is LessonProgress {
  return isObject(value) &&
    Array.isArray(value.attempts) && value.attempts.every(isAttempt) &&
    typeof value.prediction === "string" && value.prediction.length <= 1000 &&
    typeof value.reflection === "string" && value.reflection.length <= 1000 &&
    (value.notes === undefined || typeof value.notes === "string" && value.notes.length <= 4000) &&
    typeof value.lastAccessed === "string" && (value.lastAccessed === "" || isoDate.test(value.lastAccessed)) &&
    typeof value.lastSection === "string" && (value.lastSection === "" || slug.test(value.lastSection)) &&
    (value.reviewDue === undefined || typeof value.reviewDue === "string" && dueDate.test(value.reviewDue));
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
  return { version: 1, lessons };
}

function mergeLesson(current: LessonProgress, incoming: LessonProgress): LessonProgress {
  const attempts = new Map<string, Attempt>();
  for (const attempt of [...current.attempts, ...incoming.attempts]) {
    attempts.set(`${attempt.itemId}:${attempt.at}:${attempt.correct}`, attempt);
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
  return { version: 1, lessons };
}
