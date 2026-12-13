import { lessonLabs, addStudyEvent, readStudyEvent, readStudyLog, studyDay, studySummary, type StudyEvent } from "./study-events.ts";

const consentKey = "vector-school.academy.study-consent";
const logKey = "vector-school.academy.study-counts";
const detailedConsent = "enabled-v2";

export function onStudyReset(reset: () => void) {
  const changed = (event: StorageEvent) => {
    if (event.key === null || event.key === consentKey) reset();
  };
  window.addEventListener("storage", changed);
  window.addEventListener("academy-study-reset", reset);
  return () => {
    window.removeEventListener("storage", changed);
    window.removeEventListener("academy-study-reset", reset);
  };
}

function readStoredLog(today: number) {
  const raw = localStorage.getItem(logKey);
  try {
    return readStudyLog(raw ? JSON.parse(raw) : [], today);
  } catch {
    return [];
  }
}

function consent() {
  const value = localStorage.getItem(consentKey);
  return value === "enabled" || value === detailedConsent ? value : undefined;
}

export function studyCountingEnabled() {
  return Boolean(consent());
}

export function setStudyCounting(enabled: boolean) {
  if (enabled) {
    if (!consent()) {
      localStorage.removeItem(logKey);
      localStorage.setItem(consentKey, detailedConsent);
    }
  } else {
    window.dispatchEvent(new Event("academy-study-reset"));
    localStorage.removeItem(consentKey);
    localStorage.removeItem(logKey);
  }
}

type Rows = ReturnType<typeof readStoredLog>;

function record(makeEvent: (rows: Rows, today: number, detailed: boolean) => StudyEvent | undefined) {
  try {
    const mode = consent();
    if (!mode) return;
    const today = studyDay();
    const rows = readStoredLog(today);
    const event = readStudyEvent(makeEvent(rows, today, mode === detailedConsent));
    if (event) localStorage.setItem(logKey, JSON.stringify(addStudyEvent(rows, event, today)));
  } catch {
    // Optional counts must never interrupt the learner's activity.
  }
}

export function recordStudyEvent(input: Exclude<StudyEvent, { name: "quiz_attempted" | "mastery_earned" | "lesson_health" }>) {
  record((_, __, detailed) => {
    if (!detailed && (input.name === "interactive_completed" ||
      ("labId" in input && !lessonLabs.some(id => id === input.labId)))) return;
    return input;
  });
}

export function recordQuizAttempt(
  quizId: string,
  { itemId, correct, confidence = 0 }: { itemId: string; correct: boolean; confidence?: number },
  distractor: number,
  hinted = false,
) {
  record((rows, _, detailed) => {
    const attempt = { name: "quiz_attempted", quizId, itemId, correct, confidence } as const;
    if (!detailed) return attempt;
    const first = !rows.some(({ event }) => event.name === "quiz_attempted" && event.quizId === quizId && event.itemId === itemId);
    const hintRecorded = hinted && rows.some(({ event }) =>
      event.name === "hint_used" && event.lessonId === quizId && event.itemId === itemId);
    return { ...attempt, first, distractor, hinted: hintRecorded };
  });
}

export function recordMastery(quizId: string) {
  record((rows, today, detailed) => {
    if (!detailed || rows.some(({ event }) => event.name === "mastery_earned" && event.quizId === quizId)) return;
    const start = Math.min(...rows.filter(({ event }) => event.name === "quiz_attempted" && event.quizId === quizId)
      .map(row => row.day));
    return { name: "mastery_earned", quizId, elapsedDays: Number.isFinite(start) ? today - start : null };
  });
}

// One observation per lesson document. Never read error payloads or the navigation URL.
export function observeLessonHealth() {
  try {
    if (consent() !== detailedConsent) return;
  } catch {
    return;
  }
  let cancelled = false;
  const stop = onStudyReset(() => { cancelled = true; });
  let scriptError = false;
  const flag = () => { scriptError = true; };
  window.addEventListener("error", flag);
  window.addEventListener("unhandledrejection", flag);
  window.addEventListener("pagehide", () => {
    window.removeEventListener("error", flag);
    window.removeEventListener("unhandledrejection", flag);
    stop();
    if (cancelled) return;
    record((_, __, detailed) => {
      if (!detailed) return;
      const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      const ms = navigation?.loadEventEnd;
      const load = !ms ? "unknown" : ms < 1000 ? "under-1s" : ms <= 3000 ? "1-to-3s" : "over-3s";
      return { name: "lesson_health", load, scriptError };
    });
  }, { once: true });
}

export function readStudySummary() {
  const mode = consent();
  const today = studyDay();
  const rows = mode ? readStoredLog(today) : [];
  if (rows.length) localStorage.setItem(logKey, JSON.stringify(rows));
  else localStorage.removeItem(logKey);
  return studySummary(rows, mode === detailedConsent ? today : undefined);
}
