import { onStudyReset, recordStudyEvent, studyCountingEnabled } from "../lib/study-log.ts";
import type { StudyLab } from "../lib/study-events";

// Page-local only. A new page starts a fresh comparison, even for the same lab.
const phases = new Map<StudyLab, "started" | "experimented" | "completed">();

function counting(labId: StudyLab) {
  try {
    if (studyCountingEnabled()) return true;
  } catch {
    // Storage can be unavailable in private browsing.
  }
  phases.delete(labId);
  return false;
}

export function observeLabControls(frame: HTMLElement, labId: StudyLab) {
  const stop = onStudyReset(() => phases.delete(labId));
  function record(control: "view" | "experiment" | "reset" | "step" | "playback", changed: boolean) {
    if (!counting(labId)) return;
    if (!phases.has(labId)) {
      recordStudyEvent({ name: "interactive_started", labId });
      phases.set(labId, "started");
    }
    if (changed && phases.get(labId) === "started") phases.set(labId, "experimented");
    recordStudyEvent({ name: "interactive_interaction", labId, control });
  }

  function change(event: Event) {
    if (!(event.target instanceof Element)) return;
    if (event.target.closest(".scene-controls")) record("view", false);
    else if (event.target.matches("[data-lab-control=playback]")) record("playback", false);
    else record("experiment", true);
  }
  function click(event: Event) {
    if (!(event.target instanceof Element)) return;
    const control = event.target.closest("button")?.dataset.labControl;
    if (control === "view" || control === "reset") record(control, false);
    if (control === "step" || control === "playback") record(control, true);
  }
  frame.addEventListener("change", change);
  frame.addEventListener("click", click);
  return () => {
    stop();
    phases.delete(labId);
    frame.removeEventListener("change", change);
    frame.removeEventListener("click", click);
  };
}

export function recordLabApplication(labId: StudyLab, success: boolean) {
  if (!counting(labId)) return;
  recordStudyEvent({ name: "lab_application_attempted", labId, success });
  if (phases.get(labId) === "experimented") {
    phases.set(labId, "completed");
    recordStudyEvent({ name: "interactive_completed", labId, success });
  }
}
