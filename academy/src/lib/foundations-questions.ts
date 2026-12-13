import type { ChoiceQuestion as Question } from "./assessment-item";

interface Checks {
  retrievalQuestions: Question[];
  transferQuestions: Question[];
  reviewQuestions: Question[];
}

export const aiSystems = {
  retrievalQuestions: [
    {
      id: "ai-systems-recall-1",
      prompt: "What evidence shows that a classifier uses machine learning?",
      options: ["It runs on a computer.", "Its prediction rule was fitted using examples.", "It displays a confidence percentage."],
      correct: 1,
      feedback: [
        "Both handwritten rules and learned rules can run on a computer.",
        "Fitting the prediction rule from examples is the distinguishing evidence here.",
        "A percentage in the interface does not tell you how the decision rule was made.",
      ],
    },
    {
      id: "ai-systems-recall-2",
      prompt: "How does a trained deep neural network relate to machine learning?",
      options: ["It is a type of machine learning.", "It replaces machine learning with handwritten rules.", "Every machine learning model must be a deep neural network."],
      correct: 0,
      feedback: [
        "Deep learning uses trained neural networks with multiple processing layers. It is a branch of machine learning.",
        "The network learns parameters from examples or feedback.",
        "A fitted decision tree or a small linear model also qualifies as machine learning.",
      ],
    },
  ],
  transferQuestions: [
    {
      id: "ai-systems-transfer-1",
      prompt: "A maintenance tool flags unusual vibration. Its documentation says a shallow decision tree was fitted on labeled sensor readings. Which description has the strongest evidence?",
      options: ["A fixed threshold written by hand.", "Deep learning, because the product gives automatic alerts.", "Machine learning, because a decision rule was fitted from examples."],
      correct: 2,
      feedback: [
        "The description explicitly identifies a fitted tree, so the decision rule comes from examples.",
        "Automatic alerts reveal how the output is used. The documentation identifies a shallow tree.",
        "The training method supports the machine-learning label. A shallow decision tree is a different model family from a deep neural network.",
      ],
    },
    {
      id: "ai-systems-transfer-2",
      prompt: "A city app finds the cheapest route by searching a hand-authored map. It was given road costs and never trained. Which claim can you make?",
      options: ["It necessarily uses deep learning.", "It uses search. The evidence does not establish that it uses machine learning.", "It learns its decision rule from examples whenever someone opens it."],
      correct: 1,
      feedback: [
        "Finding a good route could be accomplished by a search algorithm on the supplied costs.",
        "The method described is search over supplied inputs. There is no described training step.",
        "Receiving a new query does not mean the app updates or fits a model.",
      ],
    },
  ],
  reviewQuestions: [{
    id: "ai-systems-review-1",
    prompt: "Two spam tools have equally accurate predictions. One tests fixed keyword rules and one fits weights from labeled email. Which one has a learned decision rule?",
    options: ["Only the model that fits weights.", "Both, because their accuracy matches.", "Only the tool with fixed rules."],
    correct: 0,
    feedback: [
      "Fitting weights from examples is the evidence for learning in this case.",
      "Accuracy measures outcomes. The way the rule was obtained distinguishes these tools.",
      "The first tool applies a rule supplied by a person.",
    ],
  }],
} satisfies Checks;

export const samplingGaps = {
  retrievalQuestions: [
    {
      id: "sampling-gap-recall-1",
      prompt: "Which detail describes the sample, the evidence you actually observed?",
      options: ["Every rider the city wants to serve.", "Only the travelers who answered at Central Station on weekdays.", "The prediction about future riders."],
      correct: 1,
      feedback: [
        "All riders are the target population. Check which of them appear in the observations.",
        "Those are the actual observations. Their collection time and location affect what can be inferred.",
        "A prediction is a conclusion based on available evidence, not an observation in the sample.",
      ],
    },
    {
      id: "sampling-gap-recall-2",
      prompt: "Will collecting more answers in the same weekday time window resolve uncertainty about weekend riders?",
      options: ["Yes, any additional answers cover weekends indirectly.", "Yes, because a precise average is representative.", "No, weekend riders still need to be observed or studied another way."],
      correct: 2,
      feedback: [
        "Extra weekday answers do not describe riders who are only encountered on weekends.",
        "A more precise estimate for the sampled group can still miss the target group.",
        "The missing part of the target population remains missing.",
      ],
    },
  ],
  transferQuestions: [
    {
      id: "sampling-gap-transfer-1",
      prompt: "A school evaluates an attendance reminder. Its survey reaches only families who use the school app. What should the evaluation add?",
      options: ["Responses from families who do not use the app, collected through another channel.", "More app responses from the same families.", "A confidence percentage calculated from app responses alone."],
      correct: 0,
      feedback: [
        "The additional channel reaches an excluded group. Compare the responses by access channel.",
        "Resampling the same group can improve precision for app users. It leaves non-users missing.",
        "A percentage does not recover evidence from people who could not get the survey.",
      ],
    },
    {
      id: "sampling-gap-transfer-2",
      prompt: "An inspection model is tested on bright photographs only but will be used in warehouses with mixed lighting. Which test would address the gap in lighting coverage?",
      options: ["Excellent results on a larger set of bright photos.", "A separate held-out test in both bright and dim conditions.", "A single score with the lighting information removed."],
      correct: 1,
      feedback: [
        "This still leaves performance under dim lighting unknown.",
        "Testing on both conditions while keeping them identifiable reveals a possible performance gap.",
        "One aggregate can hide a failure mode. Keep the lighting categories in the evaluation.",
      ],
    },
  ],
  reviewQuestions: [{
    id: "sampling-gap-review-1",
    prompt: "A library survey runs only through its website. The library wants estimates about all patrons. Whose experience needs a separate check?",
    options: ["Patrons who already answered twice.", "People who use the library but rarely go to the website.", "Only the people who designed the survey."],
    correct: 1,
    feedback: [
      "Repeated respondents can add duplicate observations rather than fill the coverage gap.",
      "These patrons could be systematically missing from the collection channel.",
      "The decision concerns patrons. The relevant missing group is excluded by the website collection method.",
    ],
  }],
} satisfies Checks;

export const classifierEvidence = {
  retrievalQuestions: [
    {
      id: "classifier-recall-1",
      prompt: "Which action is inference?",
      options: ["Finding a threshold using labeled parts.", "Using the fitted threshold to predict a label for a new part.", "Changing the threshold to match another training label."],
      correct: 1,
      feedback: [
        "Choosing a threshold from examples changes the model. This is training.",
        "Applying the already-fitted rule to a new input is inference.",
        "Adjusting the rule is training or tuning rather than applying a fixed model.",
      ],
    },
    {
      id: "classifier-recall-2",
      prompt: "What is a held-out test set for?",
      options: ["Choosing the best model parameters.", "Copying the training examples into a separate file.", "Checking a fixed model on examples it did not learn from."],
      correct: 2,
      feedback: [
        "Fit or tune using other data. Reserve the test set for a later check.",
        "Moving a copy does not make those examples new to the model.",
        "A held-out set gives evidence about predictions on new examples from the conditions sampled.",
      ],
    },
  ],
  transferQuestions: [
    {
      id: "classifier-transfer-1",
      prompt: "A recycling classifier gets 19 of 20 examples right in its training photos. In 20 new photos from a later collection it gets only 11 right. What can you conclude?",
      options: ["The training number establishes that the classifier is ready to use.", "The result is weaker on new photos. Record the failures and check image conditions before relying on it.", "Add the failed test images to training and report the earlier training score."],
      correct: 1,
      feedback: [
        "The 19 of 20 score is from the examples used to fit the classifier.",
        "The held-out result is direct evidence about these new photos. Investigate the errors and evaluate again on new cases after changes.",
        "Once those images are used for training, they cannot serve as the final independent test.",
      ],
    },
    {
      id: "classifier-transfer-2",
      prompt: "An email classifier works well on new messages in English. It will also be used with messages in Urdu. What evidence would address this change in use?",
      options: ["A held-out Urdu set with labeled examples relevant to the new use.", "More training examples in English followed by the old test.", "A chart of training accuracy with no information about language."],
      correct: 0,
      feedback: [
        "A new test represents an intended condition whose performance is still uncertain.",
        "The English test cannot establish performance on Urdu messages.",
        "Without a language breakdown, the chart cannot answer how well the classifier handles the new use.",
      ],
    },
  ],
  reviewQuestions: [{
    id: "classifier-review-1",
    prompt: "You adjust a model after seeing which examples it missed in its final test. How should you confirm the improvement?",
    options: ["Treat the old score as the new score.", "Fit the final model on every available example and report its training score.", "Evaluate the changed model on a fresh labeled set withheld from those decisions."],
    correct: 2,
    feedback: [
      "The old score describes the old model.",
      "Training accuracy tells you how the model fit examples it already used.",
      "The fresh held-out set checks whether the changes help on examples still unseen.",
    ],
  }],
} satisfies Checks;

export const networkEvidence = {
  retrievalQuestions: [
    {
      id: "network-recall-1",
      prompt: "What is the result of applying ReLU to a raw hidden value of −3?",
      options: ["−3", "0", "3"],
      correct: 1,
      feedback: [
        "A linear activation would keep −3. ReLU clamps negative values to zero.",
        "ReLU returns the larger of zero and its input.",
        "ReLU does not flip the sign of a negative value.",
      ],
    },
    {
      id: "network-recall-2",
      prompt: "During a forward pass, what happens after hidden units compute their activations?",
      options: ["The next layer reads their values.", "The inputs are permanently overwritten.", "The weights are automatically retrained."],
      correct: 0,
      feedback: [
        "Each layer transforms its current inputs and passes its outputs forward.",
        "The derived values flow to another layer. The original input values remain those supplied to the network.",
        "Applying a fitted network and learning its weights are different operations.",
      ],
    },
  ],
  transferQuestions: [
    {
      id: "network-transfer-1",
      prompt: "A network has hidden raw sums of 4 and −2. Its output is the activated first value minus twice the activated second. Which score follows after changing both hidden activations from ReLU to linear?",
      options: ["The score falls from 4 to 0.", "The score stays at 4.", "The score rises from 4 to 8."],
      correct: 2,
      feedback: [
        "Under linear activation the second value is −2. Subtracting twice a negative value increases the output.",
        "ReLU makes the second value zero. Linear activation lets its negative value contribute.",
        "ReLU gives 4 − 2 × 0 = 4. Linear gives 4 − 2 × (−2) = 8.",
      ],
    },
    {
      id: "network-transfer-2",
      prompt: "A sensor network uses ReLU and its output subtracts twice the second hidden activation. The hidden raw sums are 1 and 3. What happens if you disconnect the second unit?",
      options: ["The score moves from −5 to 1.", "The score moves from 7 to 1.", "The score stays at −5."],
      correct: 0,
      feedback: [
        "Both raw sums are positive. The original output is 1 − 6 = −5. With the second unit disconnected, only 1 remains.",
        "The second activation has a negative output weight. Its contribution is subtracted.",
        "Disconnecting a unit removes its contribution even if its activation was positive.",
      ],
    },
  ],
  reviewQuestions: [{
    id: "network-review-1",
    prompt: "A ReLU network’s first hidden unit produces 2 and its second raw sum is −5. A layer adds both activated values. What is the result?",
    options: ["−3", "2", "7"],
    correct: 1,
    feedback: [
      "The negative raw value is replaced by zero before the next layer reads it.",
      "The next layer adds 2 and 0.",
      "ReLU does not take the absolute value. The contribution of −5 is zero.",
    ],
  }],
} satisfies Checks;

export const convolutionEvidence = {
  retrievalQuestions: [
    {
      id: "convolution-recall-1",
      prompt: "What produces one output value when a filter covers an image patch?",
      options: ["The sum of pixel–weight products at matching positions.", "The sum of every pixel in the image.", "The number of times the filter has moved."],
      correct: 0,
      feedback: [
        "Multiply corresponding pixels and weights, then add the products.",
        "One filter response uses the pixels under the filter.",
        "The number of moves tells you where the filter is, not the response there.",
      ],
    },
    {
      id: "convolution-recall-2",
      prompt: "What changes when the stride goes from one cell to two?",
      options: ["The filter weights double.", "The filter evaluates fewer overlapping positions.", "The image gets a new border."],
      correct: 1,
      feedback: [
        "Stride determines how far the filter moves. It does not alter the weights.",
        "Every move spans two cells, so some positions are skipped.",
        "Padding adds border values. Stride changes the spacing between positions.",
      ],
    },
  ],
  transferQuestions: [
    {
      id: "convolution-transfer-1",
      prompt: "A filter adds both left pixels and subtracts both right pixels. In a new patch, both left pixels are 0 and both right pixels are 1. What response do you predict?",
      options: ["2", "0", "−2"],
      correct: 2,
      feedback: [
        "A positive result would require more brightness on the positively weighted left side.",
        "The two sides contribute different totals. The left contributes zero and the right contributes −2.",
        "The left contributes nothing. Each right pixel contributes −1, giving −2.",
      ],
    },
    {
      id: "convolution-transfer-2",
      prompt: "A two-by-two filter with all weights equal to 1 overlaps a corner. Three positions contain zero padding and one position contains a pixel of 4. What is the output there?",
      options: ["4", "16", "1"],
      correct: 0,
      feedback: [
        "The products from padding are zero. The one image pixel contributes 4 × 1 = 4.",
        "Only one of the four positions contains the image pixel of 4.",
        "The weights multiply the pixel values. The filter then sums all four products.",
      ],
    },
  ],
  reviewQuestions: [{
    id: "convolution-review-1",
    prompt: "A filter gives a high response on one patch and no response on another. The weights are unchanged. What should you compare?",
    options: ["The number of weights printed in the filter.", "The matching pixel values and their signed contributions.", "The page position of the filter’s response table."],
    correct: 1,
    feedback: [
      "The same filter has the same number of weights at both positions.",
      "The pixels under the filter changed. Their signed products explain the two results.",
      "The table displays the calculation. It does not determine it.",
    ],
  }],
} satisfies Checks;

export const embeddingEvidence = {
  retrievalQuestions: [
    {
      id: "embedding-recall-1",
      prompt: "Why can two items overlap in a 2D view but have a positive full distance?",
      options: ["Their omitted coordinates can differ.", "Distance is random every time it is computed.", "A 2D view shows all coordinates at once."],
      correct: 0,
      feedback: [
        "The 2D view uses two coordinates. Extra dimensions can separate items that share those two.",
        "The same measurement and same vectors yield the same result.",
        "The view displays a subset or transformation of the original coordinates.",
      ],
    },
    {
      id: "embedding-recall-2",
      prompt: "What does a smaller Euclidean distance tell you here?",
      options: ["The items are identical in meaning.", "The vectors are closer according to the chosen calculation.", "Every model will place the items at the same distance."],
      correct: 1,
      feedback: [
        "Proximity is evidence about a representation and its metric. It does not prove identical meaning.",
        "Euclidean distance measures straight-line separation in the coordinates used.",
        "Different training tasks and models can produce different representations.",
      ],
    },
  ],
  transferQuestions: [
    {
      id: "embedding-transfer-1",
      prompt: "A query is [1, 1, 0, 2]. Candidate A is [1, 1, 0, 0]. Candidate B is [1, 2, 0, 2]. Which is closer across all four coordinates?",
      options: ["A, because both begin with [1, 1].", "They are equally far away.", "B, because its only difference is 1 and A’s only difference is 2."],
      correct: 2,
      feedback: [
        "The first two entries match, but A differs by 2 in the fourth coordinate.",
        "Each has one differing coordinate, and the size of that difference is different.",
        "Candidate B is 1 unit away, while A is 2 units away.",
      ],
    },
    {
      id: "embedding-transfer-2",
      prompt: "A library search returns a nearby result that is irrelevant to the user’s question. How could you test whether this is a recurring issue?",
      options: ["Label several relevant and irrelevant results for queries like this and compare those judgments with the rankings.", "Use only a 2D screenshot to decide whether all ranks are correct.", "Treat a small distance as evidence that the content answers the question."],
      correct: 0,
      feedback: [
        "Independent relevance judgments let you check whether vector proximity matches the intended retrieval task.",
        "A projection can hide differences and gives no direct evidence about the users’ task.",
        "Distance measures the representation. Check the actual content and the ranking’s performance.",
      ],
    },
  ],
  reviewQuestions: [{
    id: "embedding-review-1",
    prompt: "A 3D plot draws two four-dimensional items at the same point. Which measurement will reveal whether they also match in the missing coordinate?",
    options: ["The number of labels on the plot.", "Their distance computed using all coordinates.", "The zoom level of the camera."],
    correct: 1,
    feedback: [
      "A plot may group labels without showing how the original vectors differ.",
      "Full distance accounts for differences in the omitted coordinate.",
      "Zoom only changes the view. It cannot recover the missing coordinate.",
    ],
  }],
} satisfies Checks;

export const attentionEvidence = {
  retrievalQuestions: [
    {
      id: "attention-recall-1",
      prompt: "What determines the weights in this attention example?",
      options: ["How the query matches each allowed key.", "How large each value number is.", "The order in which the rows are displayed."],
      correct: 0,
      feedback: [
        "The query–key comparisons are normalized into weights.",
        "Values are combined after weights have been computed.",
        "Display order does not determine the key–query comparison.",
      ],
    },
    {
      id: "attention-recall-2",
      prompt: "What happens to a masked token's contribution?",
      options: ["It is doubled to compensate for being hidden.", "It contributes zero to the output.", "Its weight stays the same but is hidden from the table."],
      correct: 1,
      feedback: [
        "The mask excludes the token from the weighted sum.",
        "The mask sets that position's weight to zero.",
        "Masking changes the calculation, not just the display.",
      ],
    },
  ],
  transferQuestions: [
    {
      id: "attention-transfer-1",
      prompt: "A query gives weights of 0.75 and 0.25 to values 4 and 0. What will the attention output be?",
      options: ["4", "1", "3"],
      correct: 2,
      feedback: [
        "A weight below one reduces the contribution of the value 4.",
        "The value 4 has the larger weight, 0.75.",
        "The output is 0.75 × 4 + 0.25 × 0 = 3.",
      ],
    },
    {
      id: "attention-transfer-2",
      prompt: "A later token strongly matches the query. What changes when you mask it?",
      options: ["Its weight becomes zero and the allowed weights are normalized again.", "Its value is automatically copied to the other positions.", "The query becomes an attention weight."],
      correct: 0,
      feedback: [
        "The masked token contributes nothing. The remaining positions share the total weight.",
        "Values stay attached to their own positions in this calculation.",
        "The query still compares with the allowed keys to produce scores.",
      ],
    },
  ],
  reviewQuestions: [{
    id: "attention-review-1",
    prompt: "Two keys and values remain fixed. A different query changes their relative weights. What can change downstream?",
    options: ["Only the spelling of the tokens.", "The combination of values passed to the next computation.", "The earlier token values are replaced with the query."],
    correct: 1,
    feedback: [
      "The weights affect the numerical result.",
      "The output is a weighted combination, so changing the weights can change that output.",
      "The query determines comparisons. The values remain the information being combined.",
    ],
  }],
} satisfies Checks;
