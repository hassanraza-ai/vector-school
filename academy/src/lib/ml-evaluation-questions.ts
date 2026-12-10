import type { Question } from "../components/KnowledgeCheck";

type DraftItem = [prompt: string, options: [string, string, string], correct: number, feedback: [string, string, string]];

function checks(id: string, recall: DraftItem[], transfer: DraftItem[], review: DraftItem) {
  const bank = (stage: string, items: DraftItem[]): Question[] => items.map(([prompt, options, correct, feedback], index) => ({
    id: `${id}-${stage}-${index + 1}`,
    prompt, options, correct, feedback,
  }));
  return { retrievalQuestions: bank("recall", recall), transferQuestions: bank("transfer", transfer), reviewQuestions: bank("review", [review]) };
}

export const validationEvidence = checks("validation", [
  ["Why keep a group together when building folds?", ["To avoid evaluating related examples in both fit and validation.", "To give every fold the same accuracy.", "To observe the final test labels during fitting."], 0, [
    "This controls leakage across dependent observations.", "Keeping groups intact can leave differences between folds.", "The final test remains separate.",
  ]],
  ["Why report both the fold scores and their mean?", ["To avoid explaining low scores.", "To see variation the average conceals.", "To infer a guaranteed future score."], 1, [
    "The individual scores help investigate low folds.", "A low fold identifies conditions worth closer analysis.", "Observed folds do not guarantee future performance.",
  ]],
], [
  ["A farm model uses several readings per field. It will be used on new fields. Which validation is appropriate?", ["Split individual readings at random.", "Copy the lowest readings into every fold.", "Keep all readings from each field together."], 2, [
    "This can expose the same field to fitting and validation.", "Copies create overlap, not independence.", "Field-level grouping reflects the intended unseen field.",
  ]],
  ["Scores are 0.81, 0.83, and 0.56. What is the best next step?", ["Check the low-scoring fold’s conditions and errors.", "Delete that fold.", "Report only the best score."], 0, [
    "Find what differs before deciding whether the problem is data, split design, or model.", "Omitting the result hides evidence.", "A maximum can exaggerate reliability.",
  ]],
], ["When should a forward-in-time split be preferred?", ["When the prediction comes after observing future labels.", "When the deployment predicts on later data and time changes the conditions.", "Whenever the target is numeric."], 1, [
  "The label comes after the prediction.", "Respect the deployment time boundary in validation.", "Target type does not determine the time structure.",
]]);

export const thresholdEvidence = checks("threshold", [
  ["What is precision?", ["The share of actual positives found.", "The fraction of flagged cases that are positive.", "The share of all correct predictions."], 1, [
    "That denominator gives recall.", "Precision measures how many alerts are useful.", "That denominator gives accuracy.",
  ]],
  ["Which data can guide picking a threshold?", ["The reserved final test.", "Private guesses after launch only.", "Validation predictions from the development data."], 2, [
    "Using that set to choose the threshold compromises its role as final evidence.", "Validate before deciding to deploy.", "Use separate development evidence to make the choice.",
  ]],
], [
  ["Two thresholds both catch six true cases. One flags eight cases and one flags fifteen. Capacity is ten. Which statement follows?", ["The eight-alert rule meets capacity on these cases.", "The fifteen-alert rule is always better.", "The rules have different recall here."], 0, [
    "It captures the same positives while making fewer unnecessary alerts.", "Fifteen exceeds the capacity.", "Both catch the same number of actual positives.",
  ]],
  ["A classifier flags 12 cases and 9 are positive. There were 10 actual positives. Which are the precision and recall?", ["0.90 and 0.75.", "0.75 and 0.90.", "0.75 and 0.75."], 1, [
    "These denominators are reversed.", "Precision is 9/12 and recall is 9/10.", "Recall divides by all ten positives.",
  ]],
], ["If you raise the threshold with the same scores, what can happen?", ["The model trains itself again.", "More cases must be flagged.", "Fewer cases can be flagged, including some positives no longer reviewed."], 2, [
  "The threshold applies to fixed model scores.", "A stricter threshold cannot increase the flagged count.", "This can reduce workload while lowering recall.",
]]);

export const pipelineEvidence = checks("pipeline", [
  ["What remains fixed when a fitted pipeline handles a new case?", ["Parameters such as the training median and known category columns.", "The actual measured temperature.", "The predicted outcome for all cases."], 0, [
    "These transformations were fit before inference.", "New measurements vary per case.", "Output varies with the inputs.",
  ]],
  ["What does a column-wise transformer do?", ["Uses only one feature regardless of the task.", "Applies different transformation steps to different feature groups.", "Runs preprocessing after calculating the label."], 1, [
    "The groups can contain several columns.", "Use it to distinguish numeric preprocessing from category encoding.", "Features are prepared before scoring or prediction.",
  ]],
], [
  ["A pipeline fills missing test values with the median from the full dataset. How should it be repaired?", ["Replace the result with the test median.", "Remove all test outputs from the report.", "Fit the median on each fold’s training inputs and apply it to that fold’s validation rows."], 2, [
    "That would still use validation information to fit the transformation.", "Keep the evaluation and fix the transformation.", "This keeps validation data outside fitting.",
  ]],
  ["A new machine identifier appears at inference. The fitted encoder ignores unseen categories. What should the model operator record?", ["The prediction can run, but unseen-machine frequency and errors should be monitored.", "Retrain with the example automatically.", "Assume this machine has identical errors to known machines."], 0, [
    "Accepting an input and verifying reliable predictions are separate checks.", "Automatic retraining changes a fitted model without evaluation.", "Monitor performance because this group was absent in training.",
  ]],
], ["What must be saved alongside a classifier to reproduce its predictions?", ["A screenshot of its score.", "The exact fitted preprocessing and information on the input contract.", "Only its feature names."], 1, [
  "A screenshot cannot reconstruct a prediction.", "The fitted statistics and transformations affect the classifier’s inputs.", "Feature names do not provide fitted medians or encodings.",
]]);

export const ensembleEvidence = checks("ensemble", [
  ["What is a random forest?", ["A set of trees combined to make predictions.", "A training protocol that has no model.", "A single model that ignores splits."], 0, [
    "Diversified trees combine to make the final prediction.", "A random forest is a model fitted to data.", "A forest uses multiple trees with decision splits.",
  ]],
  ["Which comparison isolates the model choice?", ["Fit the forest with additional outcome fields.", "Use the same folds, prediction-time columns, and metric.", "Choose the best previous run for each model on unrelated datasets."], 1, [
    "Changing information changes the experiment.", "Hold these factors fixed to assess the model choice.", "Unrelated runs do not provide a controlled comparison.",
  ]],
], [
  ["A forest improves mean accuracy but performs much worse on the newest batch. What should you do before adopting it?", ["Ignore the latest batch.", "Use the mean as the only criterion.", "Inspect the new-batch errors and decide whether the improvement serves deployment conditions."], 2, [
    "A late batch may be particularly relevant for future predictions.", "The mean can hide an important difference.", "You need the slice results and the consequences of each model’s errors.",
  ]],
  ["A simpler model and a forest have equal evaluation scores and the forest is much slower. Which claim is supported?", ["The extra latency needs a separate benefit to justify it.", "The forest must be preferred.", "Equal observed results prove the two models are identical."], 0, [
    "If quality is similar, verify that any additional cost buys something useful.", "Complexity alone is not an advantage.", "Models can agree on a metric while differing in decisions or costs.",
  ]],
], ["Where should you tune forest depth and number of trees?", ["On final test results repeatedly.", "Within the development data before final evaluation.", "On metrics from a different target."], 1, [
  "Repeated use turns the final set into part of selection.", "Tune in development folds and evaluate the settled pipeline independently.", "Use evidence aligned with the current decision.",
]]);

export const clusteringEvidence = checks("clustering", [
  ["What does setting k = 3 ask k-means to do?", ["Predict one of three known labels.", "Create three groups using feature distances.", "Find three train/test splits."], 1, [
    "K-means does not use target labels.", "It assigns cases to groups built around three centers.", "The setting controls groups, not validation folds.",
  ]],
  ["Why scale inputs before calculating distance?", ["To prevent every cluster from being a different size.", "To hide how inputs were measured.", "So one field does not dominate solely because it uses larger numerical units."], 2, [
    "Clusters can still have different sizes.", "Record scaling so the output can be interpreted.", "Distance depends on the sizes of coordinate changes.",
  ]],
], [
  ["Changing the random seed makes a small group vanish. What can you conclude?", ["This group was sensitive to the fit and needs independent checks.", "The group is now proven permanent.", "The points have different original measurements."], 0, [
    "This result exposes instability in the partition.", "The effect suggests the opposite.", "The observations stayed fixed in this comparison.",
  ]],
  ["A cluster has a high silhouette score. What would show it is useful for a maintenance decision?", ["A strong color choice on a plot.", "Separate evidence that actions based on the group improve the maintenance outcome.", "An arbitrary name such as Critical."], 1, [
    "Presentation cannot establish decision value.", "Separation is a property of the fit. Use task evidence to verify practical value.", "A name does not establish what the group means.",
  ]],
], ["How can you check whether a cluster reflects a stable pattern?", ["Ignore other parameter settings.", "Rename the labels everyday.", "Compare settings or seeds and check similar structure on independently collected data."], 2, [
  "A single setting can hide instability.", "Label names can change even if memberships stay the same.", "Stability tests show whether similar groupings recur.",
]]);
