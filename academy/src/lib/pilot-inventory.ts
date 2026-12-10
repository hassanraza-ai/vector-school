type Item = { prompt: string; options: string[]; correct: number };
type Inventory = { title: string; lessons: Array<[id: string, title: string]>; before: Item[]; after: Item[] };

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
  },
} satisfies Record<string, Inventory>;

export type PilotPath = keyof typeof pilotInventories;
export type PilotStage = "before" | "after";
export type PilotRun = Partial<Record<PilotPath, Partial<Record<PilotStage, number>>>>;

export function pilotReport(results: PilotRun, path: PilotPath) {
  const { before, after } = results[path] ?? {};
  if (before === undefined || after === undefined) return null;
  return { version: 1, path, before, after, possible: pilotInventories[path].before.length };
}
