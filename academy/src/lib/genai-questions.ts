import type { Question } from "./assessment-item.ts";
import type { ObjectiveEvidence } from "./objective-evidence.ts";

type Checks = {
  retrievalQuestions: Question[];
  transferQuestions: Question[];
  reviewQuestions: Question[];
};

export const bank = {
  "genai-contract": {
    retrievalQuestions: [
      {
        id: "genai-contract-recall-1",
        prompt: "Which rule covers a missing fact?",
        options: [ "Quote the closest line", "Hand off without a claim", "Supply a typical value" ],
        correct: 1,
        feedback: [ "Similarity cannot supply a missing property.", "This preserves uncertainty for staff.", "Typical values have no handbook support." ]
      },
      {
        id: "genai-contract-recall-2",
        prompt: "Which field stays outside the model input?",
        options: [ "Question", "Retrieved passage", "Expected answer" ],
        correct: 2,
        feedback: [ "The model needs the request.", "This is the evidence to inspect.", "The reference is reserved for scoring." ]
      }
    ],
    transferQuestions: [
      {
        id: "genai-contract-transfer-1",
        prompt: "A menu lists soup ingredients but no prices. What should a price assistant return under this contract?",
        options: [ "HANDOFF", "ANSWER with ingredients", "ANSWER with an estimated price" ],
        correct: 0,
        feedback: [ "The requested property is missing.", "A real quote can still be irrelevant.", "An estimate is outside the contract." ]
      },
      {
        id: "genai-contract-transfer-2",
        prompt: "A bike guide covers adults only. Which test exposes a scope error?",
        options: [ "Ask twice about adults", "Change the font", "Ask about children" ],
        correct: 2,
        feedback: [ "Repeating a covered case misses the boundary.", "Styling leaves scope unchanged.", "The population no longer matches." ]
      }
    ],
    reviewQuestions: [
      {
        id: "genai-contract-review-1",
        prompt: "Why retain prompt versions beside recorded drafts?",
        options: [ "To improve ranking automatically", "To identify which instructions produced each run", "To prove the answer true" ],
        correct: 1,
        feedback: [ "Ranking uses its own rule.", "A replay alone cannot tell you how instructions changed.", "Traceability does not establish correctness." ]
      }
    ]
  },
  "genai-retrieval": {
    retrievalQuestions: [
      {
        id: "genai-retrieval-recall-1",
        prompt: "An expected ID appears second. How does top-one scoring count it?",
        options: [ "Miss", "Hit", "Excluded" ],
        correct: 0,
        feedback: [ "Only the first position qualifies.", "It would count at depth two.", "There is an expected source." ]
      },
      {
        id: "genai-retrieval-recall-2",
        prompt: "How many distinct terms overlap between “films films loan” and passage C (“adult films loan 7 days”)?",
        format: "number",
        expected: 2,
        tolerance: 1e-05,
        hint: "Count each shared term once.",
        explanation: "Films and loan each contribute one."
      }
    ],
    transferQuestions: [
      {
        id: "genai-retrieval-transfer-1",
        prompt: "A travel guide has 12 queries, two without a source and eight first-place hits. What is the answerable hit percentage?",
        format: "number",
        expected: 80,
        tolerance: 1e-05,
        hint: "Remove source-free queries first.",
        explanation: "Eight hits divided by ten eligible queries gives 80 percent."
      },
      {
        id: "genai-retrieval-transfer-2",
        prompt: "A course index contains “tuition” and misses “fees”. Which test isolates a synonym change?",
        options: [ "Swap the generator too", "Rerank the same labeled queries with one mapping", "Score only queries containing tuition" ],
        correct: 1,
        feedback: [ "Changing two components confounds the comparison.", "Only the term mapping changes.", "This hides the vocabulary gap." ]
      }
    ],
    reviewQuestions: [
      {
        id: "genai-retrieval-review-1",
        prompt: "Which case isolates a generation failure after retrieval?",
        options: [ "No passage returned", "Wrong borrower passage returned", "Right passage returned but wrong period stated" ],
        correct: 2,
        feedback: [ "Retrieval already failed.", "The evidence was mismatched upstream.", "The needed evidence was available." ]
      }
    ]
  },
  "genai-support": {
    retrievalQuestions: [
      {
        id: "genai-support-recall-1",
        prompt: "How should renewal permission be marked when the passage only gives a duration?",
        options: [ "Confirmed", "Explicitly forbidden", "Unsupported" ],
        correct: 2,
        feedback: [ "The duration says nothing about renewal.", "Silence also fails to establish a ban.", "Both permission and prohibition remain unknown." ]
      },
      {
        id: "genai-support-recall-2",
        prompt: "A draft has four claims, three supported. What percentage is supported?",
        format: "number",
        expected: 75,
        tolerance: 1e-05,
        hint: "Divide supported claims by total claims.",
        explanation: "Three quarters is 75 percent."
      }
    ],
    transferQuestions: [
      {
        id: "genai-support-transfer-1",
        prompt: "A museum passage lists hours. The draft repeats it exactly to answer a ticket price question. Which check fails?",
        options: [ "Exact quote", "Relevance", "Source existence" ],
        correct: 1,
        feedback: [ "The wording matches.", "Hours do not answer a price question.", "The museum passage exists." ]
      },
      {
        id: "genai-support-transfer-2",
        prompt: "A catalog says “blue wool”. The draft says “blue washable wool”. Which claim needs new evidence?",
        options: [ "Washability", "Color", "Material" ],
        correct: 0,
        feedback: [ "The catalog omits washing instructions.", "Blue appears directly.", "Wool appears directly." ]
      }
    ],
    reviewQuestions: [
      {
        id: "genai-support-review-1",
        prompt: "What does a strict rejection establish?",
        options: [ "The claim is false", "A policy condition failed", "Retrieval always failed" ],
        correct: 1,
        feedback: [ "A faithful paraphrase can fail too.", "Inspect the trace to locate the condition.", "An exact quote check can fail after a hit." ]
      }
    ]
  },
  "genai-tools": {
    retrievalQuestions: [
      {
        id: "genai-tools-recall-1",
        prompt: "Who checks the proposed key before lookup?",
        options: [ "The draft author", "The application controller", "The final reviewer only" ],
        correct: 1,
        feedback: [ "A proposal cannot grant its own permission.", "The controller can block dispatch.", "After-the-fact review comes too late." ]
      },
      {
        id: "genai-tools-recall-2",
        prompt: "After one successful read, how many further reads remain?",
        format: "number",
        expected: 0,
        tolerance: 1e-05,
        hint: "Start with one and subtract spent calls.",
        explanation: "The single allowance has been consumed."
      }
    ],
    transferQuestions: [
      {
        id: "genai-tools-transfer-1",
        prompt: "A timetable bot may read only stop X. It requests Y first. What should be dispatched?",
        options: [ "Y", "X as a silent replacement", "Nothing" ],
        correct: 2,
        feedback: [ "Y is outside scope.", "Replacing a key changes the proposed operation.", "Stop before executing an invalid proposal." ]
      },
      {
        id: "genai-tools-transfer-2",
        prompt: "A recipe bot spends its one read and the tool fails. How many automatic retries fit this policy?",
        format: "number",
        expected: 0,
        tolerance: 1e-05,
        hint: "Count attempts even on error.",
        explanation: "The attempt used the entire allowance."
      }
    ],
    reviewQuestions: [
      {
        id: "genai-tools-review-1",
        prompt: "Which trace shows enforcement before dispatch?",
        options: [ "Wrong key, zero calls, handoff", "Wrong key, one call, handoff", "Wrong key, retry until success" ],
        correct: 0,
        feedback: [ "The invalid action never ran.", "The action ran before rejection.", "The loop lacks a firm stop." ]
      }
    ]
  },
  "genai-budget": {
    retrievalQuestions: [
      {
        id: "genai-budget-recall-1",
        prompt: "At one credit per input and four per output, what is the mean cost of two requests totaling 120 input and 20 output tokens?",
        format: "number",
        expected: 100,
        tolerance: 1e-05,
        hint: "Weight the output before dividing.",
        explanation: "The total is 200 credits across two requests."
      },
      {
        id: "genai-budget-recall-2",
        prompt: "Which position gives nearest-rank p95 among eight sorted rows?",
        format: "number",
        expected: 8,
        tolerance: 1e-05,
        hint: "Round 0.95 times eight upward.",
        explanation: "7.6 rounds upward to eight."
      }
    ],
    transferQuestions: [
      {
        id: "genai-budget-transfer-1",
        prompt: "A translator spends 300 credits on three requests plus 60 more on a retry. What is the mean per request?",
        format: "number",
        expected: 120,
        tolerance: 1e-05,
        hint: "A retry is part of its original request.",
        explanation: "Divide 360 by three."
      },
      {
        id: "genai-budget-transfer-2",
        prompt: "A batch has 20 sorted durations. Which one-based position gives nearest-rank p95?",
        format: "number",
        expected: 19,
        tolerance: 1e-05,
        hint: "Multiply the count by 0.95.",
        explanation: "The product is exactly 19."
      }
    ],
    reviewQuestions: [
      {
        id: "genai-budget-review-1",
        prompt: "Why include a late handoff in latency?",
        options: [ "It always costs the most", "It counts as a correct answer", "The user waited for the result" ],
        correct: 2,
        feedback: [ "A handoff can also be quick.", "Quality is a separate measure.", "The wait belongs to the original request." ]
      }
    ]
  },
  "genai-release": {
    retrievalQuestions: [
      {
        id: "genai-release-recall-1",
        prompt: "Strict mode answers four of six correctly and clears all other gates. Which decision follows?",
        options: [ "Hold for insufficient useful answers", "Pilot because cost passed", "Drop the missed requests" ],
        correct: 0,
        feedback: [ "The minimum is five.", "Cost is only one condition.", "The eligible set was fixed before testing." ]
      },
      {
        id: "genai-release-recall-2",
        prompt: "How many unknowns must be handed off among the two fixed unknowns?",
        format: "number",
        expected: 2,
        tolerance: 1e-05,
        hint: "The gate requires both.",
        explanation: "Any answered unknown fails the gate."
      }
    ],
    transferQuestions: [
      {
        id: "genai-release-transfer-1",
        prompt: "A travel assistant meets all numeric targets but gives an unsupported answer on a new challenge. What follows under these gates?",
        options: [ "Average it into the old score", "Ignore it until deployment", "Hold and investigate" ],
        correct: 2,
        feedback: [ "The challenge is a separate gate.", "The failure is already observable.", "One bad challenge answer blocks the pilot." ]
      },
      {
        id: "genai-release-transfer-2",
        prompt: "A tutor passes on questions used for tuning. What should the next evaluation use?",
        options: [ "Only the easiest examples", "Fresh labeled questions", "Copies of the tuning set" ],
        correct: 1,
        feedback: [ "This biases the test toward success.", "Fresh cases test the frozen policy.", "Duplicates preserve the tuning advantage." ]
      }
    ],
    reviewQuestions: [
      {
        id: "genai-release-review-1",
        prompt: "Who should own a fallback plan?",
        options: [ "An unnamed future user", "A designated operator with authority to pause", "The score itself" ],
        correct: 1,
        feedback: [ "No one has agreed to act.", "The operator can restore manual service.", "A number cannot intervene." ]
      }
    ]
  }
} satisfies Record<string, Checks>;

export const evidence = {
  "genai-contract": [
    {
      objective: "genai-contract",
      recallItem: "genai-contract-recall-1",
      transferItem: "genai-contract-transfer-1",
      artifact: "A versioned prompt and test table",
      criterion: "Specify both output shapes and predict the response to a supported question, a missing fact and a mismatched group.",
      project: {
        project: "genai-desk",
        criterion: "contract"
      }
    }
  ],
  "genai-retrieval": [
    {
      objective: "genai-retrieval",
      recallItem: "genai-retrieval-recall-1",
      transferItem: "genai-retrieval-transfer-1",
      artifact: "A retrieval trace",
      criterion: "Rank the passages for case e before and after normalization and recompute top-one hits over the same answerable cases.",
      project: {
        project: "genai-desk",
        criterion: "retrieval"
      }
    }
  ],
  "genai-support": [
    {
      objective: "genai-support",
      recallItem: "genai-support-recall-1",
      transferItem: "genai-support-transfer-1",
      artifact: "A claim audit",
      criterion: "Show the source span for each supported fact in f, mark the extra claim and supply an exact quote that fails relevance.",
      project: {
        project: "genai-desk",
        criterion: "support"
      }
    }
  ],
  "genai-tools": [
    {
      objective: "genai-tools",
      recallItem: "genai-tools-recall-1",
      transferItem: "genai-tools-transfer-1",
      artifact: "A controller trace",
      criterion: "Trace one valid read and answer, a wrong key and a repeated read. Show dispatched counts and the terminal state for each.",
      project: {
        project: "genai-desk",
        criterion: "tools"
      }
    }
  ],
  "genai-budget": [
    {
      objective: "genai-budget",
      recallItem: "genai-budget-recall-1",
      transferItem: "genai-budget-transfer-1",
      artifact: "A request budget",
      criterion: "Reconcile the eight-row cost and p95, then show the effect of one retry on both metrics using a fixed request denominator.",
      project: {
        project: "genai-desk",
        criterion: "budget"
      }
    }
  ],
  "genai-release": [
    {
      objective: "genai-release",
      recallItem: "genai-release-recall-1",
      transferItem: "genai-release-transfer-1",
      artifact: "A pilot decision memo",
      criterion: "Compare the three runs against every gate, explain a challenge failure and name who can pause the pilot and restore manual handling.",
      project: {
        project: "genai-desk",
        criterion: "release"
      }
    }
  ]
} satisfies Record<string, ObjectiveEvidence[]>;
