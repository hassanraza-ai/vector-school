import { calendarTimestamp, daysSince, sevenDayWindow } from "./calendar-days.ts";

export const labStudyId = "gradient-descent-presentation-v1";
export const studyPresentations = ["2D", "3D", "Both", "Text and table"] as const;
type UsedPresentation = typeof studyPresentations[number];
type Assignment = "2D" | "3D";
type Stage = "immediate" | "delayed";
type Item = { prompt: string; options: string[]; correct: number };

export const labStudyItems: Record<Stage, Item[]> = {
  immediate: [
    {
      prompt: "An optimizer’s loss goes from 1.1 to 2.0 to 4.6 to 11.5. The parameter crosses the same valley on each step and lands farther from the bottom. What does the evidence support?",
      options: [
        "Every crossing is progress because the parameter changed direction.",
        "The updates are diverging in this run. The crossings widen and the loss grows.",
        "The optimizer has reached a local minimum because the loss changes after every step.",
      ],
      correct: 1,
    },
    {
      prompt: "How would you test whether the step size explains that behavior?",
      options: [
        "Use a smaller learning rate and a different starting position, then compare the last step only.",
        "Change the optimizer and the data together, then see whether the loss is lower.",
        "Start from the same parameters with the same loss and momentum, lower only the learning rate, and compare loss sequences.",
      ],
      correct: 2,
    },
  ],
  delayed: [
    {
      prompt: "An optimizer alternates across a low region and records losses of 0.8, 1.5, 3.7, and 8.4. Its steps grow farther from the low region. Which reading is best supported?",
      options: [
        "The growing losses and increasing distances are evidence that the run is diverging.",
        "Alternating directions shows that the run has stabilized.",
        "The run has found a minimum because all the losses are positive.",
      ],
      correct: 0,
    },
    {
      prompt: "Which comparison isolates whether a smaller learning rate helps this run?",
      options: [
        "Hold the start, loss, and momentum fixed, lower the rate, and compare losses after the same number of updates.",
        "Lower the rate and use a different loss, then compare the two final scores.",
        "Use the same rate, change the starting position and momentum, and compare how often the direction changes.",
      ],
      correct: 0,
    },
  ],
};

export type LabStudyRun = {
  assigned: Assignment;
  immediate?: { score: number; used: UsedPresentation; submittedOn: string };
  delayed?: { score: number; elapsedDays: number };
};

export function assignLabPresentation(draw: number): Assignment {
  return draw < 0.5 ? "2D" : "3D";
}

function validScore(score: unknown, stage: Stage): score is number {
  return typeof score === "number" && Number.isInteger(score) && score >= 0 && score <= labStudyItems[stage].length;
}

export function readLabStudy(input: unknown): LabStudyRun | undefined {
  if (!input || typeof input !== "object") return;
  const { assigned, immediate, delayed } = input as LabStudyRun;
  if (assigned !== "2D" && assigned !== "3D") return;
  const saved: LabStudyRun = { assigned };
  if (!immediate || !validScore(immediate.score, "immediate") || !studyPresentations.includes(immediate.used) ||
      !Number.isFinite(calendarTimestamp(immediate.submittedOn))) return saved;
  saved.immediate = { score: immediate.score, used: immediate.used, submittedOn: immediate.submittedOn };
  if (delayed && validScore(delayed.score, "delayed") && Number.isInteger(delayed.elapsedDays) &&
      delayed.elapsedDays >= sevenDayWindow.from && delayed.elapsedDays <= sevenDayWindow.to) {
    saved.delayed = { score: delayed.score, elapsedDays: delayed.elapsedDays };
  }
  return saved;
}

export function labStudyFollowup(run: LabStudyRun, today: string) {
  const elapsedDays = daysSince(run.immediate?.submittedOn, today);
  if (run.delayed) return "saved";
  if (elapsedDays > sevenDayWindow.to) return "closed";
  return elapsedDays >= sevenDayWindow.from ? "open" : "waiting";
}

export function recordLabStudy(run: LabStudyRun, stage: Stage, score: number, today: string, used?: UsedPresentation) {
  if (!validScore(score, stage) || !Number.isFinite(calendarTimestamp(today))) return run;
  if (stage === "immediate" && !run.immediate && used && studyPresentations.includes(used)) {
    return { ...run, immediate: { score, used, submittedOn: today } };
  }
  if (stage === "delayed" && labStudyFollowup(run, today) === "open") {
    return { ...run, delayed: { score, elapsedDays: daysSince(run.immediate?.submittedOn, today) } };
  }
  return run;
}

export function labStudyReport(run: LabStudyRun) {
  return {
    study: labStudyId,
    assigned: run.assigned,
    ...(run.immediate && { immediate: { score: run.immediate.score, used: run.immediate.used } }),
    ...(run.delayed && { delayed: run.delayed }),
  };
}
