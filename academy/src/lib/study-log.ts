import { addStudyEvent, readStudyEvent, readStudyLog, studyDay, studySummary, type StudyEvent } from "./study-events";

const consentKey = "vector-school.academy.study-consent";
const logKey = "vector-school.academy.study-counts";

function readStoredLog() {
  const raw = localStorage.getItem(logKey);
  try {
    return readStudyLog(raw ? JSON.parse(raw) : [], studyDay());
  } catch {
    return [];
  }
}

export function studyCountingEnabled() {
  return localStorage.getItem(consentKey) === "enabled";
}

export function setStudyCounting(enabled: boolean) {
  if (enabled) localStorage.setItem(consentKey, "enabled");
  else {
    localStorage.removeItem(consentKey);
    localStorage.removeItem(logKey);
  }
}

export function recordStudyEvent(input: StudyEvent) {
  try {
    if (!studyCountingEnabled()) return;
    const event = readStudyEvent(input);
    if (!event) return;
    localStorage.setItem(logKey, JSON.stringify(addStudyEvent(readStoredLog(), event, studyDay())));
  } catch {
    // Optional counts must never interrupt the learner's activity.
  }
}

export function readStudySummary() {
  const rows = studyCountingEnabled() ? readStoredLog() : [];
  if (rows.length) localStorage.setItem(logKey, JSON.stringify(rows));
  else localStorage.removeItem(logKey);
  return studySummary(rows);
}
