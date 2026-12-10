import type { Question } from "../components/KnowledgeCheck";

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
      prompt: "An inspection model is tested on bright photographs only but will be used in warehouses with mixed lighting. What result would justify broader use?",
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
