import type { Question } from "./assessment-item";
import type { ObjectiveEvidence } from "./objective-evidence";

type Checks = {
  retrievalQuestions: Question[];
  transferQuestions: Question[];
  reviewQuestions: Question[];
};

function choice(id: string, prompt: string, correct: number, options: string[], feedback: string[]): Question {
  return { id, prompt, correct, options, feedback };
}

function numeric(id: string, prompt: string, expected: number, explanation: string, hint: string): Question {
  return { id, prompt, format: "number", expected, tolerance: 0, explanation, hint };
}

export const extensionBank: Record<string, Checks> = {
  "rules-or-learning": {
    retrievalQuestions: [
      choice("rules-or-learning-recall-1", "Which input best supports applying an explicit age limit?", 0,
        ["Verified age", "Past admissions"],
        ["Compare it directly with the policy.", "Old outcomes can encode earlier rules."]),
      choice("rules-or-learning-recall-2", "What does a strong score on one task establish?", 1,
        ["General competence", "Performance under the tested conditions"],
        ["Other tasks still need evidence.", "The sample and task bound the claim."]),
    ],
    transferQuestions: [
      choice("rules-or-learning-transfer-1", "A coupon expires at midnight. Its timestamp is known. What should enforce the cutoff?", 1,
        ["A predictor fitted on redemptions", "A time comparison in the specified zone"],
        ["Past behavior may include exceptions.", "The policy defines an exact boundary."]),
      choice("rules-or-learning-transfer-2", "A model sorts typed requests well. Which evidence would support use with audio?", 0,
        ["Test the audio workflow on representative recordings", "Repeat the typed benchmark"],
        ["Speech adds a new input and possible errors.", "It omits the new input."]),
    ],
    reviewQuestions: [
      choice("rules-or-learning-review-1", "How can you tell if a routing rule was learned?", 0,
        ["Check how its parameters were obtained", "Count the possible destinations"],
        ["Fitting to examples is evidence of learning.", "A fixed table can have many entries."]),
    ],
  },
  "base-rates": {
    retrievalQuestions: [
      choice("base-rates-recall-1", "Which cases form the denominator for precision?", 1,
        ["All actual events", "All alerts"],
        ["That denominator belongs to recall.", "Include both true and false alerts."]),
      numeric("base-rates-recall-2", "Of 200 returns, 8 have damage. What is the base rate in percent?", 4,
        "Eight divided by 200 is 0.04.", "Divide the damaged count by all returns and multiply by 100."),
    ],
    transferQuestions: [
      numeric("base-rates-transfer-1", "A detector gives 12 true alerts and 28 false alarms. What percent of alerts are true?", 30,
        "Twelve of forty alerts are true.", "Add both kinds of alerts before dividing."),
      numeric("base-rates-transfer-2", "Among 600 packages, 20 are damaged. A check flags 5% of intact packages. How many false alarms occur?", 29,
        "Five percent of 580 gives 29.", "Remove damaged packages first."),
    ],
    reviewQuestions: [
      choice("base-rates-review-1", "Which result is more sensitive to one extra failure?", 1,
        ["Two hundred successes in two hundred checks", "Two successes in two checks"],
        ["One extra case changes a large sample less.", "One failure takes the rate to two thirds."]),
    ],
  },
  "spot-overfitting": {
    retrievalQuestions: [
      choice("spot-overfitting-recall-1", "What pattern suggests overfitting as training continues?", 0,
        ["Training improves while validation worsens", "Both improve together"],
        ["The learned gain fails to carry over.", "The observed validation gain supports generalization on that set."]),
      choice("spot-overfitting-recall-2", "Which set should guide version choice?", 1,
        ["Final test", "Validation"],
        ["Repeated choices would compromise the final estimate.", "It is reserved for development decisions."]),
    ],
    transferQuestions: [
      numeric("spot-overfitting-transfer-1", "Training accuracy is 93% and validation accuracy is 76%. How large is the gap in percentage points?", 17,
        "Subtract 76 from 93.", "Use a difference of percentages."),
      choice("spot-overfitting-transfer-2", "A camera may be a shortcut. What comparison isolates it?", 0,
        ["Capture the same scene with two cameras", "Compare daytime camera A with nighttime camera B"],
        ["The scene stays fixed.", "Lighting also changes."]),
    ],
    reviewQuestions: [
      choice("spot-overfitting-review-1", "Where should near-duplicate frames from one clip go when testing new clips?", 0,
        ["In one split together", "Across training and test"],
        ["This limits memorization across splits.", "A familiar frame can inflate performance."]),
    ],
  },
  "check-a-generated-table": {
    retrievalQuestions: [
      choice("check-a-generated-table-recall-1", "Which rows belong in a mean over recorded counts?", 1,
        ["Only positive counts", "All known counts including zeros"],
        ["Excluding zeros can raise the mean.", "A measured zero is evidence."]),
      choice("check-a-generated-table-recall-2", "What verifies a generated formula independently?", 0,
        ["Recompute from original rows", "Ask for a more confident answer"],
        ["This checks both selection and arithmetic.", "Confidence supplies no new records."]),
    ],
    transferQuestions: [
      numeric("check-a-generated-table-transfer-1", "Known values are 6, blank, 0 and 12. What is the mean over recorded values?", 6,
        "Eighteen divided by three is six.", "Include the observed zero and exclude the blank."),
      numeric("check-a-generated-table-transfer-2", "A source total of 180 seconds appears under minutes. What value belongs there?", 3,
        "Each minute contains 60 seconds.", "Divide seconds by 60."),
    ],
    reviewQuestions: [
      choice("check-a-generated-table-review-1", "Why preserve row IDs in an audit?", 1,
        ["To prove every value is correct", "To reconstruct inclusion decisions"],
        ["Identity alone cannot verify measurement.", "The reviewer can find omissions and duplicates."]),
    ],
  },
  "compare-pilot-costs": {
    retrievalQuestions: [
      choice("compare-pilot-costs-recall-1", "Which time measure captures transferred work?", 0,
        ["Time saved minus added review time", "Drafting time saved alone"],
        ["Corrections consume staff capacity.", "This omits downstream work."]),
      choice("compare-pilot-costs-recall-2", "What does a local meter omit for a hosted assistant?", 1,
        ["Local device draw", "Remote computation"],
        ["That is what the meter records.", "The server sits outside the measurement boundary."]),
    ],
    transferQuestions: [
      numeric("compare-pilot-costs-transfer-1", "Drafting saves 120 minutes and corrections cost 95. How many staff minutes are saved overall?", 25,
        "Subtract the new correction workload.", "Count correction time against the saving."),
      choice("compare-pilot-costs-transfer-2", "A limit of 8% applies per shift. One shift misses 2 of 20 deadlines. What should the owner do?", 0,
        ["Pause under the rule", "Wait for the combined rate"],
        ["Ten percent exceeds the shift limit.", "Pooling shifts changes the rule."]),
    ],
    reviewQuestions: [
      choice("compare-pilot-costs-review-1", "What makes a pilot safeguard actionable?", 0,
        ["A trigger, owner and response", "A promise to be careful"],
        ["These identify when and how to intervene.", "It gives staff no decision procedure."]),
    ],
  },
  "audit-table-joins": {
    retrievalQuestions: [
      choice("audit-table-joins-recall-1", "Which side must be unique in a many-to-one merge?", 1,
        ["Left event machine keys", "Right lookup keys"],
        ["A machine may repeat across events.", "Many events can share a single lookup row."]),
      choice("audit-table-joins-recall-2", "What does left_only mean on a left merge?", 0,
        ["No matching lookup row", "Two matching rows"],
        ["The left row survives with missing right fields.", "Multiple matches would each be marked both."]),
    ],
    transferQuestions: [
      numeric("audit-table-joins-transfer-1", "Three events share a key with two lookup matches. A fourth event has no match. How many left-join rows result?", 7,
        "Three times two plus one yields seven.", "Each unmatched left row survives once."),
      choice("audit-table-joins-transfer-2", "One device moved sites. Which lookup record is appropriate?", 1,
        ["The latest site today", "The site effective at event time"],
        ["Later changes can leak future information.", "The assignment matches the prediction context."]),
    ],
    reviewQuestions: [
      choice("audit-table-joins-review-1", "What catches unmatched rows after uniqueness validation?", 1,
        ["Count lookup columns", "Count left_only indicators"],
        ["Schema width gives no coverage evidence.", "Relationship validation does not require coverage."]),
    ],
  },
  "design-labels": {
    retrievalQuestions: [
      choice("design-labels-recall-1", "When is an absent event a confirmed negative?", 0,
        ["After complete observation through the window", "As soon as prediction occurs"],
        ["Complete follow-up rules out a qualifying event.", "The outcome can still happen."]),
      choice("design-labels-recall-2", "What can create label selection bias?", 1,
        ["Randomly auditing across score bands with equal probability", "Checking only flagged parts"],
        ["Equal sampling avoids this specific selection mechanism.", "Unflagged outcomes stay hidden."]),
    ],
    transferQuestions: [
      choice("design-labels-transfer-1", "A 72-hour window has 50 observed hours and no event. Which state applies?", 1,
        ["Negative", "Unknown"],
        ["Absence so far is insufficient.", "Twenty-two hours remain unobserved."]),
      numeric("design-labels-transfer-2", "Two reviewers disagree on 6 of 40 examples. What is raw agreement in percent?", 85,
        "They agree on 34 out of 40.", "Subtract disagreements before dividing."),
    ],
    reviewQuestions: [
      choice("design-labels-review-1", "Why freeze a fully observed cohort?", 0,
        ["To include comparable follow-up opportunities", "To maximize positive examples"],
        ["Early positives alone distort recent cohorts.", "The goal is comparable observation time."]),
    ],
  },
  "linear-residuals": {
    retrievalQuestions: [
      choice("linear-residuals-recall-1", "With observed minus predicted, what does a positive residual mean?", 1,
        ["Overprediction", "Underprediction"],
        ["That would produce a negative residual.", "The observed value is larger."]),
      choice("linear-residuals-recall-2", "Which quantity does ordinary least squares minimize?", 0,
        ["Sum of squared training residuals", "Mean signed residual"],
        ["Squaring prevents cancellation.", "Opposite misses can cancel."]),
    ],
    transferQuestions: [
      numeric("linear-residuals-transfer-1", "A line predicts 5 + 4x. At x = 3 the observed value is 14. What is the signed residual?", -3,
        "Fourteen minus seventeen gives −3.", "Subtract the fitted value from the observation."),
      numeric("linear-residuals-transfer-2", "Residuals are −3 and +4. What is the squared error sum?", 25,
        "Nine plus sixteen equals twenty-five.", "Square each residual separately."),
    ],
    reviewQuestions: [
      choice("linear-residuals-review-1", "What can a zero mean signed residual conceal?", 1,
        ["Only exact predictions", "Large errors of opposite signs"],
        ["Opposite misses also average to zero.", "Cancellation hides magnitude."]),
    ],
  },
  "logistic-scores": {
    retrievalQuestions: [
      numeric("logistic-scores-recall-1", "What probability corresponds to a raw logistic score of zero?", 0.5,
        "The denominator is one plus one.", "At zero, the exponential is one."),
      choice("logistic-scores-recall-2", "What changes directly when you raise a decision threshold?", 1,
        ["The fitted weights", "Which cases are flagged"],
        ["Changing policy requires no refit.", "The same estimates face a stricter rule."]),
    ],
    transferQuestions: [
      numeric("logistic-scores-transfer-1", "For z = −6 + 2x, which x gives an estimated probability of 0.5?", 3,
        "At three the raw score equals zero.", "Set the linear expression to zero."),
      choice("logistic-scores-transfer-2", "A case has p = 0.62. The cutoff rises from 0.6 to 0.7. What happens?", 0,
        ["It loses its flag", "Its probability falls"],
        ["The estimate now falls below the cutoff.", "The cutoff leaves the estimate intact."]),
    ],
    reviewQuestions: [
      choice("logistic-scores-review-1", "Can a raw logistic score exceed one?", 0,
        ["Yes", "No"],
        ["The linear predictor is unbounded in general.", "The probability is bounded, unlike the raw score."]),
    ],
  },
  "regularization": {
    retrievalQuestions: [
      choice("regularization-recall-1", "What does an L2 penalty add to squared error for one slope?", 1,
        ["A multiple of the signed slope", "A multiple of the squared slope"],
        ["Negative slopes would receive a reward.", "Either sign incurs a cost."]),
      numeric("regularization-recall-2", "For slope −3 and alpha 2, how much penalty is added?", 18,
        "Two times nine gives eighteen.", "Square the slope before multiplying."),
    ],
    transferQuestions: [
      numeric("regularization-transfer-1", "A training error sum is 12, slope 2 and alpha 3. What is the penalized objective?", 24,
        "Add three times four to twelve.", "Include both the training error and the penalty."),
      numeric("regularization-transfer-2", "Alpha 1 gives validation error 8. Alpha 5 gives 6. Which alpha minimizes this validation measure?", 5,
        "Six is the smaller error.", "Enter the setting, rather than the error."),
    ],
    reviewQuestions: [
      choice("regularization-review-1", "Why fit scaling inside each training fold?", 1,
        ["To make penalties vanish", "To keep validation statistics out of fitting"],
        ["Scaling preserves the penalty term.", "Feature scales affect the penalty trade-off."]),
    ],
  },
  "roc-ranking": {
    retrievalQuestions: [
      numeric("roc-ranking-recall-1", "How much credit does a tied positive–negative pair earn in binary AUC?", 0.5,
        "Half credit splits the tie evenly.", "A tie sits midway between a win and a loss."),
      choice("roc-ranking-recall-2", "Which cases form the denominator of false positive rate?", 1,
        ["All flagged cases", "Actual negatives"],
        ["That would give the false share among alerts.", "Only these can become false positives."]),
    ],
    transferQuestions: [
      numeric("roc-ranking-transfer-1", "Positive scores are 5 and 2. The only negative scores 2. What is AUC as a decimal?", 0.75,
        "A win and a tie earn 1.5 of 2.", "Give a half point to the tie and divide by two pairs."),
      numeric("roc-ranking-transfer-2", "Scores are 9, 7, 7 and 1. How many alerts fire at an inclusive cutoff of 7?", 3,
        "Both tied scores meet the cutoff.", "Include scores equal to the cutoff."),
    ],
    reviewQuestions: [
      choice("roc-ranking-review-1", "Which transformation preserves AUC on finite scores?", 0,
        ["Add 10 to every score", "Reverse the ranking"],
        ["All pair comparisons stay fixed.", "Wins become losses."]),
    ],
  },
  "check-calibration": {
    retrievalQuestions: [
      choice("check-calibration-recall-1", "What comparison checks calibration in a bin?", 1,
        ["Highest score against lowest score", "Mean forecast against observed event rate"],
        ["Spread alone uses no outcomes.", "Both refer to the same cases."]),
      choice("check-calibration-recall-2", "Which bin statistic reveals sensitivity to one label change?", 0,
        ["Case count", "Maximum probability"],
        ["One change moves the rate by one divided by count.", "It does not give sample size."]),
    ],
    transferQuestions: [
      numeric("check-calibration-transfer-1", "A bin averages 65% predicted. Nine of twenty cases are positive. What is predicted minus observed in percentage points?", 20,
        "Observed is 45%, leaving a 20-point gap.", "Convert the count to a percentage first."),
      numeric("check-calibration-transfer-2", "Fifty cases each have probability 0.3. How many events are expected?", 15,
        "Summing forecasts gives fifteen.", "Multiply the common probability by the case count."),
    ],
    reviewQuestions: [
      choice("check-calibration-review-1", "Where should a fitted calibration correction be evaluated?", 1,
        ["Only on cases used to fit the correction", "On untouched cases"],
        ["That would reward fitting the observed noise.", "These test the corrected system independently."]),
    ],
  },
  "measure-score-uncertainty": {
    retrievalQuestions: [
      choice("measure-score-uncertainty-recall-1", "What unit should be resampled for an equal-batch estimate with independent batches?", 0,
        ["Whole batches", "Individual parts independently"],
        ["This preserves shared variation within batches.", "That breaks the dependence structure."]),
      choice("measure-score-uncertainty-recall-2", "What does sampling with replacement permit?", 1,
        ["Exactly one appearance per unit", "Repeated batch IDs"],
        ["That would only reorder the data.", "A drawn unit remains available."]),
    ],
    transferQuestions: [
      numeric("measure-score-uncertainty-transfer-1", "A and B have paired gains of +6 and −3 points. What is the mean gain in the draw A, B, B?", 0,
        "Six minus three minus three sums to zero.", "Include both appearances of B."),
      choice("measure-score-uncertainty-transfer-2", "A large batch dominates a pooled part score. Which estimate gives each batch equal influence?", 0,
        ["Average the batch scores", "Pool every correct part count over all parts"],
        ["Each batch contributes one term.", "Larger batches then carry more weight."]),
    ],
    reviewQuestions: [
      choice("measure-score-uncertainty-review-1", "Can resampling observed batches reveal performance in a missing environment?", 0,
        ["No", "Yes, given enough draws"],
        ["Every draw reuses observed conditions.", "More draws do not supply unseen environments."]),
    ],
  },
  "feature-ablation": {
    retrievalQuestions: [
      choice("feature-ablation-recall-1", "What changes in a controlled feature ablation?", 1,
        ["Both the feature group and the validation rows", "One feature group is removed and the model refitted"],
        ["Row changes confound the comparison.", "This isolates its incremental value."]),
      choice("feature-ablation-recall-2", "Where should supervised feature selection run?", 0,
        ["Inside each training fold", "Once on the complete dataset"],
        ["Selection uses labels and must exclude validation outcomes.", "Validation labels would guide selection."]),
    ],
    transferQuestions: [
      numeric("feature-ablation-transfer-1", "Full scores 0.84 and reduced scores 0.79 on a fold. What is the gain in percentage points?", 5,
        "Eighty-four minus seventy-nine is five.", "Express both scores as percentages."),
      choice("feature-ablation-transfer-2", "A new site arrives with unknowns ignored and no dropped category. Which site indicators are active?", 1,
        ["Every indicator", "None"],
        ["That would encode all known categories together.", "The new site has no fitted column."]),
    ],
    reviewQuestions: [
      choice("feature-ablation-review-1", "Does a near-zero ablation effect prove the feature contains no signal?", 1,
        ["Yes", "No"],
        ["The experiment measures incremental value in one pipeline.", "Correlated inputs can substitute for it."]),
    ],
  },
  "tune-boosting": {
    retrievalQuestions: [
      choice("tune-boosting-recall-1", "What does a new tree fit in ordinary squared-error gradient boosting?", 0,
        ["Current residuals", "Only the initial prediction"],
        ["The stage attempts to correct remaining errors.", "Corrections depend on the current ensemble."]),
      choice("tune-boosting-recall-2", "Which quantity scales a tree contribution?", 1,
        ["Validation fold count", "Learning rate"],
        ["Fold count affects evaluation design.", "It shrinks each added prediction."]),
    ],
    transferQuestions: [
      numeric("tune-boosting-transfer-1", "A prediction of 7 receives a tree correction of −4 at rate 0.25. What is the new estimate?", 6,
        "Seven plus a quarter of negative four gives six.", "Scale the correction before adding."),
      numeric("tune-boosting-transfer-2", "Validation errors at 5, 10 and 20 stages are 4, 2 and 3. Which stage count minimizes error?", 10,
        "The second run has the smallest error.", "Enter the number of stages at the minimum."),
    ],
    reviewQuestions: [
      choice("tune-boosting-review-1", "Why revisit stage count after changing the learning rate?", 0,
        ["Each stage now contributes a different amount", "The validation labels have changed"],
        ["Rate and count interact.", "The same labels can still be used."]),
    ],
  },
  "pca-projection": {
    retrievalQuestions: [
      choice("pca-projection-recall-1", "How do you obtain a component score from a centered row?", 1,
        ["Add the training mean again", "Take its dot product with the unit axis"],
        ["That reverses centering.", "This measures signed distance along the axis."]),
      choice("pca-projection-recall-2", "What determines the first principal direction?", 0,
        ["Largest variance among unit directions", "Largest class separation"],
        ["PCA uses the feature distribution.", "Ordinary PCA does not use class labels."]),
    ],
    transferQuestions: [
      numeric("pca-projection-transfer-1", "A centered pair is (2, 1) and the axis is (0.6, 0.8). What is the projected score?", 2,
        "One point two plus zero point eight equals two.", "Multiply matching coordinates and add."),
      numeric("pca-projection-transfer-2", "A reconstruction misses by (−2, 3). What is the squared reconstruction error?", 13,
        "Four plus nine gives thirteen.", "Sum squared coordinate errors."),
    ],
    reviewQuestions: [
      choice("pca-projection-review-1", "Can a low-variance direction contain a useful class signal?", 1,
        ["No", "Yes"],
        ["A small systematic difference can separate groups.", "Variance alone is independent of the prediction objective."]),
    ],
  },
  "anomaly-alerts": {
    retrievalQuestions: [
      choice("anomaly-alerts-recall-1", "What does a high anomaly score prove under a larger-is-stranger convention?", 0,
        ["The detector considers the case unusual", "The case is defective"],
        ["A separate check establishes the cause.", "Unusual legitimate cases also exist."]),
      choice("anomaly-alerts-recall-2", "Which denominator defines Jaccard overlap?", 1,
        ["Only IDs common to both runs", "Distinct IDs selected by either run"],
        ["That is the numerator.", "This is the union."]),
    ],
    transferQuestions: [
      numeric("anomaly-alerts-transfer-1", "Two queues share 2 cases among 5 distinct selected IDs. What is Jaccard overlap as a decimal?", 0.4,
        "Two divided by five equals 0.4.", "Divide shared IDs by the union size."),
      choice("anomaly-alerts-transfer-2", "One review slot remains with three tied scores. What respects capacity?", 0,
        ["Apply the stated tie rule to select one", "Accept all three"],
        ["A predeclared policy resolves the boundary.", "That exceeds the remaining capacity."]),
    ],
    reviewQuestions: [
      choice("anomaly-alerts-review-1", "How can you investigate missed anomalies?", 0,
        ["Audit a sample outside the queue", "Review alerts more quickly"],
        ["This supplies outcomes for unflagged cases.", "The unflagged cases remain unobserved."]),
    ],
  },
  "container-release": {
    retrievalQuestions: [
      choice("container-release-recall-1", "What identifies an exact built image for recovery?", 1,
        ["A moving latest tag", "Its recorded digest"],
        ["The tag can later point elsewhere.", "The digest identifies the particular artifact."]),
      choice("container-release-recall-2", "What does the 95th latency percentile summarize?", 0,
        ["A time at or below which roughly 95% of measured requests finish", "Average time over all requests"],
        ["It describes the upper part of the latency distribution.", "The mean can hide a slow tail."]),
    ],
    transferQuestions: [
      numeric("container-release-transfer-1", "Six of 400 valid requests fail. What is the error rate in percent?", 1.5,
        "Six divided by four hundred times one hundred gives 1.5.", "Divide failures by total valid requests and convert to percent."),
      choice("container-release-transfer-2", "The error gate passes but the latency limit is exceeded. Both are required. What should happen?", 1,
        ["Promote because errors are rare", "Stop the trial and restore the prior release"],
        ["Passing only one gate is insufficient.", "The latency gate failed."]),
    ],
    reviewQuestions: [
      choice("container-release-review-1", "Why repeat a workload after rollback?", 1,
        ["To establish the candidate version was correct", "To check recovery under comparable conditions"],
        ["The restored version is the one being measured.", "Starting a process does not confirm service quality."]),
    ],
  },
};

export const extensionEvidence: Record<string, ObjectiveEvidence[]> = {
  "rules-or-learning": [{
    objective: "rules-or-learning", recallItem: "rules-or-learning-recall-1", transferItem: "rules-or-learning-transfer-1",
    artifact: "A two-part decision specification.",
    criterion: "Distinguish policy from inference and limit a performance claim to the tested task.",
    project: { project: "ai-use-case-audit", criterion: "scope" },
  }],
  "base-rates": [{
    objective: "base-rates", recallItem: "base-rates-recall-1", transferItem: "base-rates-transfer-1",
    artifact: "An alert count and precision estimate.",
    criterion: "Separate the two starting groups, divide true alerts by total alerts and state a limit on reuse.",
    project: { project: "ai-use-case-audit", criterion: "evidence" },
  }],
  "spot-overfitting": [{
    objective: "spot-overfitting", recallItem: "spot-overfitting-recall-1", transferItem: "spot-overfitting-transfer-1",
    artifact: "A score comparison and a controlled input test.",
    criterion: "Compute both gaps in percentage points and isolate a suspected shortcut while holding the label fixed.",
    project: { project: "ai-use-case-audit", criterion: "evidence" },
  }],
  "check-a-generated-table": [{
    objective: "check-a-generated-table", recallItem: "check-a-generated-table-recall-1", transferItem: "check-a-generated-table-transfer-1",
    artifact: "A corrected report with a calculation trace.",
    criterion: "Keep observed zeros, identify missing records and state exactly which rows support the mean.",
    project: { project: "ai-use-case-audit", criterion: "evidence" },
  }],
  "compare-pilot-costs": [{
    objective: "compare-pilot-costs", recallItem: "compare-pilot-costs-recall-1", transferItem: "compare-pilot-costs-transfer-1",
    artifact: "A pilot recommendation with a named stop rule.",
    criterion: "Compute net time, state the energy boundary and connect a group-specific failure to an owner and action.",
    project: { project: "ai-use-case-audit", criterion: "recommendation" },
  }],
  "audit-table-joins": [{
    objective: "audit-table-joins", recallItem: "audit-table-joins-recall-1", transferItem: "audit-table-joins-transfer-1",
    artifact: "A join reconciliation with a repair rule.",
    criterion: "Report row and unmatched counts, diagnose repeated keys and justify a repair that preserves event identity.",
    project: { project: "ml-service", criterion: "data" },
  }],
  "design-labels": [{
    objective: "design-labels", recallItem: "design-labels-recall-1", transferItem: "design-labels-transfer-1",
    artifact: "A labeling guide and three classifications.",
    criterion: "Specify time bounds, separate unresolved records and identify an ambiguity for independent review.",
    project: { project: "ml-service", criterion: "problem" },
  }],
  "linear-residuals": [{
    objective: "linear-residuals", recallItem: "linear-residuals-recall-1", transferItem: "linear-residuals-transfer-1",
    artifact: "A residual table and follow-up hypothesis.",
    criterion: "Use observed minus predicted consistently, square before summing and identify a slice worth checking.",
    project: { project: "ml-service", criterion: "data" },
  }],
  "logistic-scores": [{
    objective: "logistic-scores", recallItem: "logistic-scores-recall-1", transferItem: "logistic-scores-transfer-1",
    artifact: "A score-to-action table.",
    criterion: "Apply the sigmoid before thresholding and identify the decisions changed by the cutoff alone.",
    project: { project: "ml-service", criterion: "problem" },
  }],
  "regularization": [{
    objective: "regularization", recallItem: "regularization-recall-1", transferItem: "regularization-transfer-1",
    artifact: "A penalty comparison on fixed validation rows.",
    criterion: "Separate the fitting penalty from validation error and select the smallest validation error without using test outcomes.",
    project: { project: "ml-service", criterion: "data" },
  }],
  "roc-ranking": [{
    objective: "roc-ranking", recallItem: "roc-ranking-recall-1", transferItem: "roc-ranking-transfer-1",
    artifact: "A pair table and a threshold recommendation.",
    criterion: "Give ties half credit and compare alerts, true positive rate and false positive rate under the same cutoff.",
    project: { project: "ml-service", criterion: "problem" },
  }],
  "check-calibration": [{
    objective: "check-calibration", recallItem: "check-calibration-recall-1", transferItem: "check-calibration-transfer-1",
    artifact: "A two-bin reliability table.",
    criterion: "Include counts, mean forecasts, observed rates and signed gaps before interpreting pooled totals.",
    project: { project: "ml-service", criterion: "problem" },
  }],
  "measure-score-uncertainty": [{
    objective: "measure-score-uncertainty", recallItem: "measure-score-uncertainty-recall-1", transferItem: "measure-score-uncertainty-transfer-1",
    artifact: "A paired resampling note.",
    criterion: "Keep both scores together, compute the equal-batch mean and demonstrate sensitivity without claiming guaranteed coverage.",
    project: { project: "ml-service", criterion: "data" },
  }],
  "feature-ablation": [{
    objective: "feature-ablation", recallItem: "feature-ablation-recall-1", transferItem: "feature-ablation-transfer-1",
    artifact: "An ablation table and unknown-category test.",
    criterion: "Isolate the feature group, fit within folds and apply the stated worst-fold constraint.",
    project: { project: "ml-service", criterion: "data" },
  }],
  "tune-boosting": [{
    objective: "tune-boosting", recallItem: "tune-boosting-recall-1", transferItem: "tune-boosting-transfer-1",
    artifact: "A stage comparison with controls.",
    criterion: "Apply the learning rate to a tree correction and compare stage counts on the same folds under the maximum-error rule.",
    project: { project: "ml-service", criterion: "data" },
  }],
  "pca-projection": [{
    objective: "pca-projection", recallItem: "pca-projection-recall-1", transferItem: "pca-projection-transfer-1",
    artifact: "A projection trace and loss comparison.",
    criterion: "Center with the given mean, reconstruct both points and name a discarded difference relevant to use.",
    project: { project: "ml-service", criterion: "data" },
  }],
  "anomaly-alerts": [{
    objective: "anomaly-alerts", recallItem: "anomaly-alerts-recall-1", transferItem: "anomaly-alerts-transfer-1",
    artifact: "An alert list and stability audit.",
    criterion: "Respect score direction and capacity, compute intersection over union and sample outside the queue.",
    project: { project: "ml-service", criterion: "operation" },
  }],
  "container-release": [{
    objective: "container-release", recallItem: "container-release-recall-1", transferItem: "container-release-transfer-1",
    artifact: "A release manifest and rollback rehearsal.",
    criterion: "Identify the image and matching configuration, apply both gates and verify recovery under the same workload.",
    project: { project: "ml-service", criterion: "operation" },
  }],
};
