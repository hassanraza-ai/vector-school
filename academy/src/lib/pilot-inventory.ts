type Item = { prompt: string; options: string[]; correct: number };
export const followupWindows = { day7: { from: 7, to: 13 }, day30: { from: 30, to: 37 } } as const;
export type FollowupStage = keyof typeof followupWindows;
export type PilotStage = "before" | "after" | FollowupStage;
type Inventory = { title: string; lessons: Array<[id: string, title: string]> } & Record<PilotStage, Item[]>;

export const pilotInventories = {
  foundations: {
    title: "AI Foundations",
    lessons: [
      ["what-counts-as-ai", "What counts as AI?"],
      ["sampling-gaps", "Who is missing from the data?"],
      ["classifier-generalization", "Will the classifier generalize?"],
    ],
    before: [
      { prompt: "A model copies patterns from labeled examples to classify new photographs. Which property makes this machine learning?", options: ["The system runs on a phone.", "A rule was fitted from the labeled examples.", "It accepts photographs."], correct: 1 },
      { prompt: "A survey of all bus riders reaches weekday commuters at one station. Which group may be missing systematically?", options: ["People who ride exclusively on weekends.", "People who already answered the survey.", "Weekday commuters at that station."], correct: 0 },
      { prompt: "A model gets every training label right. What evidence would better establish how it predicts in a new batch?", options: ["A second count of the training successes.", "The training set’s filename.", "Labels and outcomes from new examples not used in fitting."], correct: 2 },
    ],
    after: [
      { prompt: "An email filter fits statistical weights from old messages. A second tool follows a handwritten blocked-word list. Which has a learned decision rule?", options: ["Only the fitted filter.", "Only the blocked-word list.", "Both, because both produce a result."], correct: 0 },
      { prompt: "A city estimates satisfaction from residents who responded in a smartphone app. Whose experience needs another collection channel?", options: ["Residents who already used that channel.", "Residents who cannot use the app.", "The people who wrote the question."], correct: 1 },
      { prompt: "A classifier fitted to older parts is checked on newly delivered parts. Why do the labels from the later batch matter?", options: ["They can be used to change the original training score.", "They establish that every future prediction will be correct.", "They give independent evidence about predictions on those new parts."], correct: 2 },
    ],
    day7: [
      { prompt: "A labeler learns a rule from previously checked packages. An alarm uses a fixed timer. Which one learns from data?", options: ["The alarm.", "Both tools.", "The package labeler."], correct: 2 },
      { prompt: "A transit survey runs only on buses. The intended population also includes people who gave up riding. Who is least likely to be heard?", options: ["People who stopped riding.", "Riders already on a bus.", "Drivers invited to share the survey."], correct: 0 },
      { prompt: "A camera model was fitted on sunny pictures. What should you test before predicting its performance after dark?", options: ["The original sunny images again.", "Separately labeled night pictures.", "The size of the camera case."], correct: 1 },
    ],
    day30: [
      { prompt: "A sorting tool adjusts its decision thresholds from labeled examples. Why is it a machine-learning system?", options: ["It arrived with a printed manual.", "The decision thresholds were fitted using data.", "It displays a number."], correct: 1 },
      { prompt: "A school surveys students only during an optional lunchtime club. Whose availability might make that sample unrepresentative?", options: ["Members already attending the club.", "The people who compiled the responses.", "Students who cannot attend at lunchtime."], correct: 2 },
      { prompt: "A text classifier scores 95% on the same examples it used to fit its rule. Which test best estimates performance in a new department?", options: ["Keep an independent labeled sample from the new department.", "Remove the mistakes from the old examples.", "Calculate the training score with more decimal places."], correct: 0 },
    ],
  },
  engineer: {
    title: "Machine Learning Engineer",
    lessons: [
      ["prepare-reproducible-data", "Prepare reproducible data"],
      ["frame-a-prediction", "Frame a prediction problem"],
      ["prevent-data-leakage", "Prevent data leakage"],
    ],
    before: [
      { prompt: "Two devices report the same value at the same time. When is it safe to collapse their rows?", options: ["When the documented record identity shows they are copies of one observation.", "Whenever the measured values match.", "Whenever the timestamps match."], correct: 0 },
      { prompt: "An inspection rule flags none of the 4 defective parts in a batch of 100. What does its 96% accuracy hide?", options: ["It correctly flagged every defect.", "It missed all actual positives.", "It flagged most of the parts."], correct: 1 },
      { prompt: "A model predicts delays at dispatch. Which feature would leak outcome information?", options: ["Planned route length.", "Departure time.", "The time the delivery actually arrived."], correct: 2 },
    ],
    after: [
      { prompt: "A cleaning rule removes most invalid records from one machine. What additional statistic tells the reviewer about the remaining coverage?", options: ["The dataset filename.", "The validated device-specific exclusion rate.", "The number of columns before cleaning."], correct: 1 },
      { prompt: "A dispatch team has capacity for 10 alerts. A rule catches all seven high-risk cases and flags 13 in total. Which concern is established?", options: ["It exceeds operational capacity.", "It misses all seven.", "It never creates a false alert."], correct: 0 },
      { prompt: "Photos of each part are taken twice. The model will be used on unseen parts. Which test split protects that goal?", options: ["Randomly split the duplicated photos.", "Put both photos in the training set and copy them into test.", "Place all images of each part together on one side of the split."], correct: 2 },
    ],
    day7: [
      { prompt: "Cleaning drops many records from one night shift. What should you compare before treating the remaining sample as representative?", options: ["Excluded fractions by shift and machine.", "The total file size before cleaning.", "How many columns are in the output."], correct: 0 },
      { prompt: "A screening policy finds 8 of 10 relevant cases and flags 25. The team can review 20. What does the count establish?", options: ["The policy misses all ten relevant cases.", "The policy exceeds the review limit.", "Exactly eight cases will always be relevant."], correct: 1 },
      { prompt: "Several photos show each shipment. The model will see new shipments in use. Which split matches that goal?", options: ["Assign individual photos at random.", "Put the brightest photos in training.", "Keep all photos of a shipment on one side of the split."], correct: 2 },
    ],
    day30: [
      { prompt: "Two sensors happen to report the same temperature and timestamp. What is the best basis for removing a duplicate?", options: ["Equal timestamps alone.", "Evidence that both records have the same observation identity.", "Equal temperatures alone."], correct: 1 },
      { prompt: "A rule predicts no positive outcomes and gets 98% accuracy. What would accuracy alone leave hidden?", options: ["Whether it catches any actual positives.", "Whether 98 is greater than 90.", "How many features appear in the spreadsheet header."], correct: 0 },
      { prompt: "A repair budget is estimated when a request arrives. Which input would leak information from after that decision?", options: ["The request category.", "The equipment type given at intake.", "The final amount on the completed invoice."], correct: 2 },
    ],
  },
} satisfies Record<string, Inventory>;

export type PilotPath = keyof typeof pilotInventories;
export type ConfidenceLevel = "1" | "2" | "3";
export type ConfidenceBins = Partial<Record<ConfidenceLevel, { correct: number; attempts: number }>>;
type PilotCalibration = Partial<Record<"early" | "later", ConfidenceBins>>;
type Followup = { score: number; elapsedDays: number };
type PilotScores = {
  before?: number;
  after?: number;
  afterDate?: string;
  followups?: Partial<Record<FollowupStage, Followup>>;
  calibration?: PilotCalibration;
};
export type PilotRun = Partial<Record<PilotPath, PilotScores>>;

function readConfidenceBins(input: unknown, score: number, possible: number): ConfidenceBins | undefined {
  if (!input || typeof input !== "object" || Array.isArray(input)) return;
  const bins: ConfidenceBins = {};
  let right = 0;
  let wrong = 0;
  for (const [level, value] of Object.entries(input as Record<string, unknown>)) {
    if ((level !== "1" && level !== "2" && level !== "3") || !value || typeof value !== "object" ||
        !("correct" in value) || !("attempts" in value) || Object.keys(value).length !== 2) return;
    const { correct, attempts } = value;
    if (typeof correct !== "number" || typeof attempts !== "number" || !Number.isInteger(correct) ||
        !Number.isInteger(attempts) || correct < 0 || attempts < 1 || correct > attempts) return;
    bins[level] = { correct, attempts };
    right += correct;
    wrong += attempts - correct;
  }
  if (right <= score && wrong <= possible - score && right + wrong > 0) return bins;
}

export function readPilotRun(input: unknown): PilotRun {
  const result: PilotRun = {};
  if (typeof input !== "object" || input === null) return result;
  const stored = input as Partial<Record<PilotPath, PilotScores>>;
  for (const path of Object.keys(pilotInventories) as PilotPath[]) {
    const record = stored[path];
    if (!record || record.before === undefined || !Number.isInteger(record.before) || record.before < 0 || record.before > pilotInventories[path].before.length) continue;
    const saved: PilotScores = { before: record.before };
    result[path] = saved;
    const early = readConfidenceBins(record.calibration?.early, record.before, pilotInventories[path].before.length);
    if (early) saved.calibration = { early };
    if (record.after === undefined || !Number.isInteger(record.after) || record.after < 0 || record.after > pilotInventories[path].after.length) continue;
    saved.after = record.after;
    const later = readConfidenceBins(record.calibration?.later, record.after, pilotInventories[path].after.length);
    if (later) saved.calibration = { ...saved.calibration, later };
    if (!Number.isFinite(calendarTimestamp(record.afterDate))) continue;
    saved.afterDate = record.afterDate;
    for (const stage of Object.keys(followupWindows) as FollowupStage[]) {
      const followup = record.followups?.[stage];
      const { from, to } = followupWindows[stage];
      if (followup && Number.isInteger(followup.score) && followup.score >= 0 && followup.score <= pilotInventories[path][stage].length &&
        Number.isInteger(followup.elapsedDays) && followup.elapsedDays >= from && followup.elapsedDays <= to) {
        saved.followups ??= {};
        saved.followups[stage] = { score: followup.score, elapsedDays: followup.elapsedDays };
      }
    }
  }
  return result;
}

function calendarTimestamp(value: unknown) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return NaN;
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) && new Date(timestamp).toISOString().slice(0, 10) === value ? timestamp : NaN;
}

function daysSince(afterDate: unknown, today: string) {
  return (calendarTimestamp(today) - calendarTimestamp(afterDate)) / 86400000;
}

export function pilotFollowups(record: PilotScores | undefined, today: string) {
  const elapsedDays = daysSince(record?.afterDate, today);
  return (Object.keys(followupWindows) as FollowupStage[]).map(stage => {
    const { from, to } = followupWindows[stage];
    const saved = record?.followups?.[stage];
    const state = saved ? "saved" : elapsedDays > to ? "missed" : elapsedDays >= from ? "open" : "waiting";
    return { stage, from, to, saved, state };
  });
}

export function recordPilotScore(results: PilotRun, path: PilotPath, stage: PilotStage, score: number, today: string, confidence?: ConfidenceBins): PilotRun {
  const record = results[path] ?? {};
  const possible = pilotInventories[path][stage].length;
  if (!Number.isInteger(score) || score < 0 || score > possible) return results;
  if (stage === "before" && record.before === undefined) {
    const early = readConfidenceBins(confidence, score, possible);
    return { ...results, [path]: { before: score, ...(early && { calibration: { early } }) } };
  }
  if (stage === "after" && record.before !== undefined && record.after === undefined && Number.isFinite(calendarTimestamp(today))) {
    const later = readConfidenceBins(confidence, score, possible);
    return {
      ...results,
      [path]: { ...record, after: score, afterDate: today, ...(later && { calibration: { ...record.calibration, later } }) },
    };
  }
  if (stage === "before" || stage === "after" || record.before === undefined || record.after === undefined) return results;
  if (!pilotFollowups(record, today).some(form => form.stage === stage && form.state === "open")) return results;
  const followups = { ...record.followups, [stage]: { score, elapsedDays: daysSince(record.afterDate, today) } };
  return { ...results, [path]: { ...record, followups } };
}

export function pilotReport(results: PilotRun, path: PilotPath) {
  const { before, after, followups, calibration } = results[path] ?? {};
  if (before === undefined || after === undefined) return null;
  const possible = pilotInventories[path].before.length;
  if (calibration) return { version: 3, path, before, after, possible, followups: followups ?? {}, calibration };
  return followups && Object.keys(followups).length
    ? { version: 2, path, before, after, possible, followups }
    : { version: 1, path, before, after, possible };
}
