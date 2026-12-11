import type { ChoiceQuestion as Question } from "./assessment-item";

interface Checks {
  retrievalQuestions: Question[];
  transferQuestions: Question[];
  reviewQuestions: Question[];
}

export const preparationEvidence = {
  retrievalQuestions: [
    {
      id: "prep-recall-1",
      prompt: "What makes a data preparation step reproducible?",
      options: ["It is specified as a repeatable transformation of preserved inputs.", "It is performed by editing whichever version is open.", "It always retains every raw row."],
      correct: 0,
      feedback: ["Document the rule, input, and output so someone can rerun it.", "Manual edits without a record are hard to verify.", "A reproducible rule can exclude invalid records and document the exclusions."],
    },
    {
      id: "prep-recall-2",
      prompt: "Why count the measurements removed by a cleaning rule?",
      options: ["To ensure every group has exactly the same count.", "To detect whether the rule removes a disproportionate share from a group.", "To recover access to the held-out labels."],
      correct: 1,
      feedback: ["Equal counts may not reflect the source population.", "A cleaning rule can create or amplify a coverage gap.", "Counting excluded rows is a data-quality measurement."],
    },
  ],
  transferQuestions: [
    {
      id: "prep-transfer-1",
      prompt: "Two devices report the same numeric temperature at the same time. When can you discard one as a duplicate?",
      options: ["Any time the temperatures are equal.", "Any time the timestamps are the same.", "When the input records represent the same underlying reading according to the defined identity."],
      correct: 2,
      feedback: ["Distinct devices can have equal values.", "A timestamp alone need not uniquely identify a reading.", "Deduplicate using the identity and meaning of the record."],
    },
    {
      id: "prep-transfer-2",
      prompt: "Most invalid readings come from older devices. How should the clean dataset documentation record this?",
      options: ["Record the device-specific exclusion rate and the likely coverage gap.", "Only report the total number of valid rows.", "Fill invalid values with zero without recording the reason."],
      correct: 0,
      feedback: ["This communicates a remaining limitation and allows further investigation.", "The overall count would obscure the device-specific gap.", "Zero may be a valid measurement, and replacing data needs an explicit rationale."],
    },
  ],
  reviewQuestions: [{
    id: "prep-review-1",
    prompt: "Which test checks a string-to-number cleaning rule?",
    options: ["Read the title of the data file.", "Run known inputs including a blank, a zero, and invalid text and inspect the retained rows.", "Change the field name and count the columns."],
    correct: 1,
    feedback: ["The filename does not test the conversion.", "Representative normal and edge cases verify the treatment of different input types.", "Counting columns tests shape but says little about the values."],
  }],
} satisfies Checks;

export const framingEvidence = {
  retrievalQuestions: [
    {
      id: "framing-recall-1",
      prompt: "What does recall measure for inspection?",
      options: ["The share of flagged parts that need inspection.", "The share of all parts whose prediction is correct.", "The share of actually positive parts that were flagged."],
      correct: 2,
      feedback: ["That describes precision.", "That describes accuracy.", "Recall uses actual positives as its denominator."],
    },
    {
      id: "framing-recall-2",
      prompt: "Why describe the decision before choosing a metric?",
      options: ["The costs and constraints determine which errors matter.", "It fixes the training score in advance.", "It gives every error the same importance."],
      correct: 0,
      feedback: ["Metrics should reflect the consequences of acting on the prediction.", "The training score is measured after fitting.", "A false negative and a false positive may have different consequences."],
    },
  ],
  transferQuestions: [
    {
      id: "framing-transfer-1",
      prompt: "Of 100 parts, 5 need review. Rule A flags none. Rule B flags all 5 and 7 extra. The team can review 10 parts. Which conclusion follows?",
      options: ["Rule A is best because it has high accuracy.", "Rule B finds positives but exceeds capacity. Evaluate a rule that can compare recall within 10 reviews.", "Deploy Rule B immediately because its recall is 100 percent."],
      correct: 1,
      feedback: ["Rule A misses every positive. Inspect the error costs.", "The decision requires considering both missed positives and available reviews.", "Twelve flags exceed the operational capacity."],
    },
    {
      id: "framing-transfer-2",
      prompt: "A false alert costs one unit and a miss costs four. A rule gives three false alerts and misses one positive. What is its error cost?",
      options: ["4 units.", "12 units.", "7 units."],
      correct: 2,
      feedback: ["The missed case costs four by itself. Include the false alerts.", "The three false alerts cost one each.", "Three false alerts cost three, and one miss costs four."],
    },
  ],
  reviewQuestions: [{
    id: "framing-review-1",
    prompt: "What makes a current manual rule a useful baseline?",
    options: ["It sets the minimum context for judging whether the new method improves the same decision.", "It always has zero errors.", "It uses a different evaluation set than the candidate."],
    correct: 0,
    feedback: ["Compare the current process and candidate on compatible cases and criteria.", "A useful baseline can make errors.", "Reusing the same evaluation conditions supports a fair comparison."],
  }],
} satisfies Checks;

export const leakageEvidence = {
  retrievalQuestions: [
    {
      id: "leakage-recall-1",
      prompt: "Why should you split examples before fitting a preprocessing step?",
      options: ["A test example’s value should always be removed from the output.", "Fitting on the full dataset lets test information influence the trained pipeline.", "Preprocessing can never change predictions."],
      correct: 1,
      feedback: ["The fitted transformation can still be applied to test inputs.", "Learn the transformation from training data, then apply it to the test set.", "The fitted preprocessing can change the model’s inputs and outputs."],
    },
    {
      id: "leakage-recall-2",
      prompt: "Which field cannot be used before a delivery is made?",
      options: ["The pre-dispatch route length.", "The promised delivery date.", "The final delivery time."],
      correct: 2,
      feedback: ["The route is known before dispatch.", "The promise is part of the prediction context.", "The final time becomes known after the prediction."],
    },
  ],
  transferQuestions: [
    {
      id: "leakage-transfer-1",
      prompt: "A model predicts final repair time at intake. The dataset includes the final repair category, assigned only after repair. How should it be handled?",
      options: ["Remove it from input features and evaluate using only fields available at intake.", "Keep it because it is categorical.", "Shuffle the same value between examples so the column remains."],
      correct: 0,
      feedback: ["The feature comes from the future relative to the intended decision.", "Column type does not determine timing or availability.", "Shuffling a future field does not make it a legitimate feature for the real workflow."],
    },
    {
      id: "leakage-transfer-2",
      prompt: "Multiple photos of each manufactured part are taken. The model will inspect unseen parts. How should the data be split?",
      options: ["Split individual photos randomly regardless of the part.", "Keep each part’s photos together on one side of the split.", "Copy difficult photos into the test set after training."],
      correct: 1,
      feedback: ["Nearly identical photos of the same part can appear on both sides.", "This ensures each test part is unseen during training.", "Test data need independence. Copying training examples breaks it."],
    },
  ],
  reviewQuestions: [{
    id: "leakage-review-1",
    prompt: "You learn the mean inspection temperature to fill missing values. Which rows determine that mean?",
    options: ["Training and test together.", "Only the test rows.", "Training rows only."],
    correct: 2,
    feedback: ["This uses held-out information to fit the pipeline.", "Test data are reserved for evaluating a pipeline that is already fit.", "The learned mean stays fixed when transforming held-out records."],
  }],
} satisfies Checks;

export const baselineEvidence = {
  retrievalQuestions: [
    {
      id: "baseline-recall-1",
      prompt: "What is the unit of mean absolute error for a prediction in minutes?",
      options: ["Minutes.", "Square minutes.", "Percent."],
      correct: 0,
      feedback: ["Mean absolute error averages differences in the target’s units.", "Squaring the error changes the units. This metric uses absolute differences.", "This metric is not divided by the target value."],
    },
    {
      id: "baseline-recall-2",
      prompt: "Why fit the baseline on training data?",
      options: ["To guarantee that the baseline loses.", "To reserve unseen cases for a fair comparison.", "So you never have to score it."],
      correct: 1,
      feedback: ["A good baseline can beat the fitted model.", "Fit both candidates before comparing them on the same held-out examples.", "The baseline must be measured on the same cases as the model."],
    },
  ],
  transferQuestions: [
    {
      id: "baseline-transfer-1",
      prompt: "Two delivery-time models have absolute errors [2, 4, 6] and [4, 4, 1] on the same cases. Which model has lower mean absolute error?",
      options: ["The first, because it misses by 2 once.", "They are equal.", "The second, with an average of 3 versus 4."],
      correct: 2,
      feedback: ["Compare every case. The first errors total 12.", "The sums are 12 and 9 over the same number of cases.", "Divide the sums by three. The second averages one minute less error."],
    },
    {
      id: "baseline-transfer-2",
      prompt: "A line predicts duration well on short routes but fails badly on long ones. How should this be reported?",
      options: ["Compare error by route length and explain what additional long-route evidence is needed.", "Remove long routes from the report.", "Use only the training score."],
      correct: 0,
      feedback: ["The slice results expose whether the model is suitable in the intended use.", "Omitting a failure hides a relevant limitation.", "The training score will not establish how the model behaves on unseen long routes."],
    },
  ],
  reviewQuestions: [{
    id: "baseline-review-1",
    prompt: "Which model family would you try first for expected time to complete a task?",
    options: ["Classification, because time can be positive.", "A regression baseline, because the target is a quantity.", "Clustering, because the target is already available."],
    correct: 1,
    feedback: ["A positive number can represent a quantity.", "Regression starts from the actual numerical target and an appropriate error metric.", "Clustering is generally used without a named supervised target."],
  }],
} satisfies Checks;
