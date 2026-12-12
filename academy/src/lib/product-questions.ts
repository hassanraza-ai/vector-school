import type { Question } from "./assessment-item.ts";
import type { ObjectiveEvidence } from "./objective-evidence.ts";

type Checks = {
  retrievalQuestions: Question[];
  transferQuestions: Question[];
  reviewQuestions: Question[];
};

export const productBank = {
  "product-workflow": {
    "retrievalQuestions": [
      {
        "id": "product-workflow-recall-1",
        "prompt": "What closes a checked-reply timer?",
        "correct": 1,
        "options": [
          "First keystroke",
          "Delivery after verification",
          "Draft creation"
        ],
        "feedback": [
          "Work has just started.",
          "The patron can use the checked answer.",
          "Review remains."
        ]
      },
      {
        "id": "product-workflow-recall-2",
        "prompt": "Of 20 arrivals, 15 get timely checked replies. What percent qualify?",
        "format": "number",
        "expected": 75,
        "tolerance": 1e-05,
        "explanation": "15 divided by 20 gives 75 percent.",
        "hint": "Use all arrivals."
      }
    ],
    "transferQuestions": [
      {
        "id": "product-workflow-transfer-1",
        "prompt": "A café promises pickup within five minutes of ordering. Which event ends the wait?",
        "correct": 2,
        "options": [
          "Ticket printed",
          "Payment taken",
          "Drink handed over"
        ],
        "feedback": [
          "Preparation follows.",
          "The drink may still be missing.",
          "The customer has received the order."
        ]
      },
      {
        "id": "product-workflow-transfer-2",
        "prompt": "A repair desk sees 30 jobs and 6 remain open past target. All others qualify. How many qualify?",
        "format": "number",
        "expected": 24,
        "tolerance": 1e-05,
        "explanation": "Subtract six from thirty.",
        "hint": "Exclude the late jobs from the numerator."
      }
    ],
    "reviewQuestions": [
      {
        "id": "product-workflow-review-1",
        "prompt": "What can a morning observation support?",
        "correct": 0,
        "options": [
          "A description of that shift",
          "A claim about all nights",
          "Proof of the cause"
        ],
        "feedback": [
          "Its scope matches the sample.",
          "No nights were sampled.",
          "Timing alone cannot isolate a cause."
        ]
      }
    ]
  },
  "product-priority": {
    "retrievalQuestions": [
      {
        "id": "product-priority-recall-1",
        "prompt": "How do you estimate monthly minutes freed?",
        "correct": 0,
        "options": [
          "Reach times minutes saved each",
          "Reach plus minutes",
          "Minutes divided by reach"
        ],
        "feedback": [
          "The request units cancel.",
          "The units differ.",
          "This shrinks savings as use grows."
        ]
      },
      {
        "id": "product-priority-recall-2",
        "prompt": "How many minutes do 80 uses saving three minutes each free?",
        "format": "number",
        "expected": 240,
        "tolerance": 1e-05,
        "explanation": "80 times three is 240.",
        "hint": "Scale the per-use gain."
      }
    ],
    "transferQuestions": [
      {
        "id": "product-priority-transfer-1",
        "prompt": "A sorter saves four minutes per parcel. How many parcels tie a 360-minute saving?",
        "format": "number",
        "expected": 90,
        "tolerance": 1e-05,
        "explanation": "360 divided by four is 90.",
        "hint": "Divide the target by the saving per parcel."
      },
      {
        "id": "product-priority-transfer-2",
        "prompt": "A warehouse already uses barcode labels. Which comparator tests added value from visual sorting?",
        "correct": 1,
        "options": [
          "An empty warehouse",
          "Current barcode sorting",
          "Manual sorting abandoned last year"
        ],
        "feedback": [
          "No comparable work occurs.",
          "This captures the option being displaced.",
          "That overstates gains if labels already help."
        ]
      }
    ],
    "reviewQuestions": [
      {
        "id": "product-priority-review-1",
        "prompt": "What should a reach forecast earn?",
        "correct": 2,
        "options": [
          "Automatic release",
          "A claim of measured impact",
          "A test priority"
        ],
        "feedback": [
          "Quality remains unknown.",
          "A forecast is an assumption.",
          "Use observations to challenge the forecast."
        ]
      }
    ]
  },
  "product-data": {
    "retrievalQuestions": [
      {
        "id": "product-data-recall-1",
        "prompt": "Which field belongs in the hidden scoring key?",
        "correct": 2,
        "options": [
          "Permitted request code",
          "Applicable policy",
          "Required action"
        ],
        "feedback": [
          "This describes the task.",
          "The clerk can consult it.",
          "This is the target."
        ]
      },
      {
        "id": "product-data-recall-2",
        "prompt": "Who should resolve a disputed action before testing?",
        "correct": 0,
        "options": [
          "A designated policy reviewer",
          "The candidate model",
          "The fastest respondent"
        ],
        "feedback": [
          "They can document the ruling.",
          "This lets it grade itself.",
          "Speed cannot settle policy."
        ]
      }
    ],
    "transferQuestions": [
      {
        "id": "product-data-transfer-1",
        "prompt": "A translation of a tuning ticket enters the final set. What preserves independence?",
        "correct": 1,
        "options": [
          "Rename the ticket",
          "Reserve an unrelated ticket",
          "Remove the language tag"
        ],
        "feedback": [
          "The incident remains familiar.",
          "Keep translations grouped with their original.",
          "The same case remains."
        ]
      },
      {
        "id": "product-data-transfer-2",
        "prompt": "A demo permits only synthetic sizes. Which input fits?",
        "correct": 0,
        "options": [
          "Invented size M",
          "Customer email",
          "Order transcript"
        ],
        "feedback": [
          "This follows the allowed scope.",
          "This identifies someone.",
          "The permission excludes raw text."
        ]
      }
    ],
    "reviewQuestions": [
      {
        "id": "product-data-review-1",
        "prompt": "What helps reproduce a reference ruling?",
        "correct": 1,
        "options": [
          "Screen brightness",
          "Policy version",
          "Model latency"
        ],
        "feedback": [
          "Display settings do not record policy.",
          "It identifies the applicable instructions.",
          "Time does not determine the expected action."
        ]
      }
    ]
  },
  "product-evaluation": {
    "retrievalQuestions": [
      {
        "id": "product-evaluation-recall-1",
        "prompt": "What denominator measures exception accuracy?",
        "correct": 1,
        "options": [
          "All requests",
          "All exceptions",
          "Only successful exceptions"
        ],
        "feedback": [
          "This dilutes the slice.",
          "Every relevant case contributes.",
          "Failures would disappear."
        ]
      },
      {
        "id": "product-evaluation-recall-2",
        "prompt": "Six of eight checks finish on time. What percentage is timely?",
        "format": "number",
        "expected": 75,
        "tolerance": 1e-05,
        "explanation": "Six eighths equals 75 percent.",
        "hint": "Multiply the fraction by 100."
      }
    ],
    "transferQuestions": [
      {
        "id": "product-evaluation-transfer-1",
        "prompt": "A courier requires all fragile parcels intact. One fragile parcel breaks among 99 intact deliveries. What follows?",
        "correct": 2,
        "options": [
          "Pass on total volume",
          "Remove that parcel",
          "Hold the change"
        ],
        "feedback": [
          "The special rule still applies.",
          "This drops the failure.",
          "One break violates the gate."
        ]
      },
      {
        "id": "product-evaluation-transfer-2",
        "prompt": "A printer passes 17 of 20 jobs including 4 of 5 posters. How many non-poster jobs pass?",
        "format": "number",
        "expected": 13,
        "tolerance": 1e-05,
        "explanation": "17 minus four gives 13.",
        "hint": "Subtract successful posters only."
      }
    ],
    "reviewQuestions": [
      {
        "id": "product-evaluation-review-1",
        "prompt": "When should a team freeze its acceptance rule?",
        "correct": 0,
        "options": [
          "Before scoring",
          "After seeing misses",
          "Only after launch"
        ],
        "feedback": [
          "This protects the agreed comparison.",
          "This can excuse observed failures.",
          "Then the rule cannot inform launch."
        ]
      }
    ]
  },
  "product-economics": {
    "retrievalQuestions": [
      {
        "id": "product-economics-recall-1",
        "prompt": "Gross value is 140 credits and added spend is 90. What is net value?",
        "format": "number",
        "expected": 50,
        "tolerance": 1e-05,
        "explanation": "140 minus 90 gives 50.",
        "hint": "Deduct the added expense."
      },
      {
        "id": "product-economics-recall-2",
        "prompt": "Which quantity is the denominator of return on added spend?",
        "correct": 2,
        "options": [
          "Gross benefit",
          "Request count",
          "Additional spend"
        ],
        "feedback": [
          "That gives a different ratio.",
          "That gives net per request.",
          "Compare the gain to its cost."
        ]
      }
    ],
    "transferQuestions": [
      {
        "id": "product-economics-transfer-1",
        "prompt": "A studio frees 300 minutes at 20 credits per hour. After 65 credits of costs, how many net credits remain?",
        "format": "number",
        "expected": 35,
        "tolerance": 1e-05,
        "explanation": "Five hours yield 100 less 65.",
        "hint": "Convert minutes to hours before pricing."
      },
      {
        "id": "product-economics-transfer-2",
        "prompt": "An editor gains 30 net credits on 150 added spend. What is the percent return?",
        "format": "number",
        "expected": 20,
        "tolerance": 1e-05,
        "explanation": "30 divided by 150 is 0.20.",
        "hint": "Scale the net-to-spend ratio by 100."
      }
    ],
    "reviewQuestions": [
      {
        "id": "product-economics-review-1",
        "prompt": "What supports a claim of lower payroll?",
        "correct": 1,
        "options": [
          "A faster replay",
          "A recorded drop in paid hours at the same rate",
          "More drafts"
        ],
        "feedback": [
          "This only estimates time.",
          "The cost actually fell.",
          "Volume alone gives no payroll figure."
        ]
      }
    ]
  },
  "product-brief": {
    "retrievalQuestions": [
      {
        "id": "product-brief-recall-1",
        "prompt": "What makes a stop rule actionable?",
        "correct": 0,
        "options": [
          "Trigger, owner and fallback",
          "A general concern",
          "A benefit forecast"
        ],
        "feedback": [
          "Staff know when and how to act.",
          "There is no trigger.",
          "This omits the response."
        ]
      },
      {
        "id": "product-brief-recall-2",
        "prompt": "Which evidence supports a revised design?",
        "correct": 1,
        "options": [
          "Only examples used for fixes",
          "Fresh cases under frozen rules",
          "A rewritten promise"
        ],
        "feedback": [
          "Those guided development.",
          "They test the change independently.",
          "No behavior was measured."
        ]
      }
    ],
    "transferQuestions": [
      {
        "id": "product-brief-transfer-1",
        "prompt": "A translation pilot misses a mandatory escalation. The shift lead can restore interpreters. What should the memo direct?",
        "correct": 2,
        "options": [
          "Wait for an average",
          "Raise the tolerance",
          "Pause and restore interpreters"
        ],
        "feedback": [
          "The trigger already occurred.",
          "Changing the rule hides the miss.",
          "The lead can execute the agreed fallback."
        ]
      },
      {
        "id": "product-brief-transfer-2",
        "prompt": "A hotel tests only weekday bookings. What next addresses weekend uncertainty?",
        "correct": 0,
        "options": [
          "Run an independent weekend replay",
          "Repeat Monday records",
          "Remove date labels"
        ],
        "feedback": [
          "This covers the missing period.",
          "Weekend work remains unseen.",
          "This hides the gap."
        ]
      }
    ],
    "reviewQuestions": [
      {
        "id": "product-brief-review-1",
        "prompt": "What belongs beside a hold decision?",
        "correct": 2,
        "options": [
          "A vague delay",
          "Only expected savings",
          "Evidence required to reconsider"
        ],
        "feedback": [
          "No restart condition is given.",
          "The blocker remains unexplained.",
          "The owner can plan a retest."
        ]
      }
    ]
  }
} satisfies Record<string, Checks>;

export const productEvidence = {
  "product-workflow": [
    {
      "objective": "product-workflow",
      "recallItem": "product-workflow-recall-1",
      "transferItem": "product-workflow-transfer-1",
      "artifact": "A service outcome statement",
      "criterion": "Name the user, start and end events, denominator and time target. Quote one observation and ask a follow-up about a missing shift.",
      "project": {
        "project": "product-spec",
        "criterion": "discovery"
      }
    }
  ],
  "product-priority": [
    {
      "objective": "product-priority",
      "recallItem": "product-priority-recall-1",
      "transferItem": "product-priority-transfer-1",
      "artifact": "A priority comparison",
      "criterion": "Multiply monthly reach by saving for each option, change one assumption to reverse the order and name the comparator.",
      "project": {
        "project": "product-spec",
        "criterion": "discovery"
      }
    }
  ],
  "product-data": [
    {
      "objective": "product-data",
      "recallItem": "product-data-recall-1",
      "transferItem": "product-data-transfer-1",
      "artifact": "A case register",
      "criterion": "Map one code to its expected action, name the label owner, exclude identifying fields and set dispute, deletion and fresh-case rules.",
      "project": {
        "project": "product-spec",
        "criterion": "records"
      }
    }
  ],
  "product-evaluation": [
    {
      "objective": "product-evaluation",
      "recallItem": "product-evaluation-recall-1",
      "transferItem": "product-evaluation-transfer-1",
      "artifact": "A paired score sheet",
      "criterion": "Record each expected action, both match and time flags and both workflows’ overall and slice fractions. Mark each gate pass or fail.",
      "project": {
        "project": "product-spec",
        "criterion": "gates"
      }
    }
  ],
  "product-economics": [
    {
      "objective": "product-economics",
      "recallItem": "product-economics-recall-1",
      "transferItem": "product-economics-transfer-1",
      "artifact": "A two-volume operating estimate",
      "criterion": "Average the eight paired time differences. Show capacity value, fixed and usage costs, net and return at both volumes.",
      "project": {
        "project": "product-spec",
        "criterion": "value"
      }
    }
  ],
  "product-brief": [
    {
      "objective": "product-brief",
      "recallItem": "product-brief-recall-1",
      "transferItem": "product-brief-transfer-1",
      "artifact": "A release memo",
      "criterion": "State the decision and decisive row, assign an owner, specify a stop trigger and fallback and describe a fresh test after revision.",
      "project": {
        "project": "product-spec",
        "criterion": "release"
      }
    }
  ]
} satisfies Record<string, ObjectiveEvidence[]>;

export { productBank as bank, productEvidence as evidence };
