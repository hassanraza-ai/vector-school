import { checks } from "./question-bank.ts";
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
  },
  "product-interviews": checks(
    "product-interviews",
    [
      [
        "Which opening best elicits a recent event without suggesting a cause?",
        [
          "Would a template save time?",
          "Walk me through your last delayed reply.",
          "Why did the search tool fail?",
        ],
        1,
        [
          "A template primes the clerk to discuss one solution.",
          "A specific event anchors the account and leaves the cause open.",
          "The question assumes a search failure before hearing the sequence.",
        ],
      ],
      [
        "What does a contrasting smooth case add?",
        [
          "A clue about which step changed",
          "Proof of the average duration",
          "A count of all abandoned requests",
        ],
        0,
        [
          "Comparing steps can expose a wait absent from the smooth case.",
          "Two selected cases cannot establish a representative average.",
          "People who left may be absent from both accounts.",
        ],
      ],
    ],
    [
      [
        "A florist blames slow card writing for missed deliveries. Which follow-up tests that explanation?",
        [
          "Ask drivers to rate a writing app.",
          "Collect examples of elegant cards.",
          "Compare writing and dispatch times for late and timely orders.",
        ],
        2,
        [
          "An app rating captures interest without locating the delay.",
          "Style samples leave elapsed time unknown.",
          "Both stages and a contrasting order help distinguish composition from dispatch.",
        ],
      ],
      [
        "A pool interviews only swimmers who renewed online. Whose account most directly tests a claim that checkout is easy for everyone?",
        [
          "A swimmer who abandoned payment",
          "The designer who chose the form",
          "A member who renewed online twice",
        ],
        0,
        [
          "An abandoned attempt can expose a barrier missing from successful checkouts.",
          "The designer can explain intent but lacks the missing user experience.",
          "Another successful renewal repeats the selection rule.",
        ],
      ],
    ],
    [
      "A clerk receives a request at minute zero, finishes typing at minute two and delivers the verified answer at minute five. What duration measures receipt to checked answer?",
      ["Two minutes", "Three minutes", "Five minutes"],
      2,
      [
        "The typing endpoint omits verification.",
        "Three minutes covers only the final checking interval.",
        "The service clock includes both composition and checking.",
      ],
    ],
  ),
  "product-access": checks(
    "product-access",
    [
      [
        "What makes an access proposal reviewable?",
        [
          "A promise that the model will improve",
          "A list of every available field",
          "A stated task, minimum fields, recipients and expiry",
        ],
        2,
        [
          "Potential benefit leaves the requested permissions unclear.",
          "An inventory alone does not explain why each field is needed.",
          "The owner can approve or narrow a defined use and access window.",
        ],
      ],
      [
        "How can a team demonstrate the end of temporary access?",
        [
          "Assign a lead to verify removal and record completion.",
          "Close the editor after testing.",
          "Rename the working folder.",
        ],
        0,
        [
          "A named check creates evidence that the agreed cleanup happened.",
          "Closing an application can leave copies on disk.",
          "The renamed folder still contains the records.",
        ],
      ],
    ],
    [
      [
        "An orchard permits invented fruit grades for local sorting tests. A supplier wants real inspection notes. What should the team do?",
        [
          "Remove inspector initials and send.",
          "Keep the local test and request a separate decision on sharing.",
          "Send only notes from the latest week.",
        ],
        1,
        [
          "Removing initials leaves real notes outside the permitted scope.",
          "The recipient and data type both change, so keep the transfer pending.",
          "A smaller period still contains unapproved records.",
        ],
      ],
      [
        "A tutor can test invented quiz topics locally. Which design tests routing while protecting the scoring key?",
        [
          "Give the router the topic and expected class.",
          "Give the router student essays.",
          "Give the router the topic and let an independent scorer compare classes.",
        ],
        2,
        [
          "The expected class supplies the answer during prediction.",
          "Actual essays exceed permission for invented topics.",
          "The topic stays within scope and the scorer alone uses the reference.",
        ],
      ],
    ],
    [
      "A designer expects a shortcut to save two minutes on 70 monthly cases. What status belongs beside 140 minutes?",
      ["Measured staff savings", "A planning estimate", "Approved monthly spending"],
      1,
      [
        "No timed observations support a measured effect.",
        "Multiplying assumed reach by assumed savings produces a forecast.",
        "Minutes describe capacity and give no budget approval.",
      ],
    ],
  ),
  "product-bounds": checks(
    "product-bounds",
    [
      [
        "How do you calculate the highest possible match rate with missing outcomes?",
        [
          "Divide known matches by known results.",
          "Add unknowns to known matches and divide by all cases.",
          "Divide known matches by all cases.",
        ],
        1,
        [
          "Dropping unknowns changes the denominator and may miss the best case.",
          "Every missing result could be a match, while the assigned total stays fixed.",
          "That gives the lowest rate by awarding no unknown matches.",
        ],
      ],
      [
        "A gate requires at least nine matches. Even the best case gives eight. What is settled?",
        ["The gate fails.", "The result depends on recovery.", "The next batch will fail."],
        0,
        [
          "Every completion falls below the required count.",
          "Recovery cannot lift the count past the upper bound of eight.",
          "The bounds describe this batch alone.",
        ],
      ],
    ],
    [
      [
        "A parcel desk requires 85% timely scans. Of 20 parcels, 16 are timely, two late and two unknown. Which conclusion follows?",
        [
          "The gate passes at 16/18.",
          "The gate fails at 16/20.",
          "The range is 80% to 90%, so the gate is unresolved.",
        ],
        2,
        [
          "Both unrecorded parcels belong in the assigned total.",
          "Sixteen is the minimum count and one more timely scan would suffice.",
          "Seventeen timely scans are required and either missing scan could provide the seventeenth.",
        ],
      ],
      [
        "A translation queue needs 18 of 20 matches and all four urgent matches. Eighteen matches include three urgent ones. Two results are unknown, one urgent. Which gate is secure?",
        ["Both gates", "Only the overall gate", "Only the urgent gate"],
        1,
        [
          "The last urgent result could still be wrong.",
          "Eighteen known matches secure the total while urgent matches range from three to four.",
          "The uncertain outcome is in the urgent subset and the total already meets its minimum.",
        ],
      ],
    ],
    [
      "A replay records a wrong first action, then a successful correction within the deadline. How should the two flags read?",
      ["Mismatch and timely", "Match and timely", "Mismatch and late"],
      0,
      [
        "The correction preserves the original error while satisfying the clock.",
        "A corrected answer cannot replace the initial action for scoring.",
        "The deadline was met even with correction time included.",
      ],
    ],
  ),
  "product-pilot": checks(
    "product-pilot",
    [
      [
        "Which allocation reduces the chance that a shift difference drives the comparison?",
        [
          "Use the new option only on busy shifts.",
          "Let staff choose after reading each case.",
          "Randomize eligible requests within each shift.",
        ],
        2,
        [
          "Workload would change together with the option.",
          "Staff could steer difficult requests toward a preferred option.",
          "Each shift contributes to both groups and staff cannot pick the next assignment.",
        ],
      ],
      [
        "A suggestion times out and a clerk switches to cards. Where should its time go?",
        [
          "Drop the request as incomplete.",
          "Count the whole duration under suggestions.",
          "Count only the card minutes under cards.",
        ],
        1,
        [
          "Dropping failures can make the candidate appear faster.",
          "The assigned workflow incurred the timeout and recovery cost.",
          "Reassigning the fallback hides the cost of trying suggestions.",
        ],
      ],
    ],
    [
      [
        "A print shop gives the new preview tool to senior operators and the old one to trainees. Which change best separates skill from tool effect?",
        [
          "Randomly allocate jobs to both tools within each operator’s workload.",
          "Give seniors twice as many jobs.",
          "Compare only jobs completed before noon with the same assignments.",
        ],
        0,
        [
          "Each operator now contributes results under both tools.",
          "More jobs preserve the original skill difference.",
          "A time restriction still leaves each tool tied to one skill group.",
        ],
      ],
      [
        "A repair team logs baseline times of 6 and 8 minutes. The candidate takes 3 minutes once and 13 including recovery once. What is the candidate saving per assigned job?",
        ["Four minutes saved", "One minute saved", "One minute lost"],
        2,
        [
          "Four minutes compares the baseline mean to the single quick run.",
          "Subtract the candidate mean from the baseline mean to keep the sign.",
          "The baseline averages seven and the candidate averages eight, giving a saving of minus one.",
        ],
      ],
    ],
    [
      "A service frees 30 staff hours but has no change to payroll. What belongs in the memo?",
      [
        "Thirty hours of cash savings",
        "Thirty hours of potential capacity",
        "Thirty hours of confirmed additional output",
      ],
      1,
      [
        "The payroll amount has not changed.",
        "The time may be reusable if there is work to absorb it.",
        "Additional output requires evidence of what staff did with the time.",
      ],
    ],
  ),
  "product-drill": checks(
    "product-drill",
    [
      [
        "What would verify that a pause reached all desks?",
        [
          "Run a fresh fallback check at each desk.",
          "Read the pause announcement aloud.",
          "Check the original error again.",
        ],
        0,
        [
          "A new request tests the actual workflow at every affected desk.",
          "A message can arrive while the interface remains active.",
          "The original case cannot reveal another desk’s current state.",
        ],
      ],
      [
        "What evidence supports restarting after a fix?",
        [
          "The repaired example succeeds once.",
          "The team receives no complaints for an hour.",
          "Fresh cases clear every gate and the responsible lead approves.",
        ],
        2,
        [
          "A repair tuned to one example may miss adjacent failures.",
          "Silence may simply reflect low traffic or the pause itself.",
          "Independent checks and an accountable decision satisfy the restart conditions.",
        ],
      ],
    ],
    [
      [
        "A catalogue service pauses after a wrong rare-book route. Five drafts await review and two replies went out since the last good check. Which response covers the exposure?",
        [
          "Review only the five drafts.",
          "Hold and recheck the five, inspect both sent replies and assign any corrections.",
          "Discard the queue and reopen the service.",
        ],
        1,
        [
          "The two sent replies may also contain the failure.",
          "This accounts for all seven items and gives sent errors a correction path.",
          "Discarding drafts abandons requests and supplies no restart evidence.",
        ],
      ],
      [
        "A depot reports its assistant disabled at noon. At 12:08 another terminal produces a suggestion. What should the incident lead do?",
        [
          "Extend the review window, use manual routing and verify each terminal.",
          "Keep noon as the end because the dashboard recorded it.",
          "Resume on that terminal to collect more examples.",
        ],
        0,
        [
          "The observed exposure continues beyond the recorded pause and needs containment.",
          "The later output contradicts a verified noon stop.",
          "Further use increases exposure before the fallback has been confirmed.",
        ],
      ],
    ],
    [
      "A scheduling team cleared its cost gate but missed a required priority case. What follows under an all-gates rule?",
      [
        "Launch because the savings are positive.",
        "Average the cost and priority scores.",
        "Hold because priority is a separate requirement.",
      ],
      2,
      [
        "A cost surplus cannot satisfy the priority requirement.",
        "Combining the scores changes the decision rule after scoring.",
        "A single failed mandatory condition blocks launch.",
      ],
    ],
  ),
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
  ],
  "product-interviews": [
    {
      "objective": "product-interviews",
      "recallItem": "product-interviews-recall-1",
      "transferItem": "product-interviews-transfer-1",
      "artifact": "An interview guide",
      "criterion": "Separate one quoted observation from a hypothesis. Write an incident question and a contrasting follow-up for an evening clerk. Specify two stages to time and a result that would reverse your priority. Keep the interview simulated.",
      "project": {
        "project": "product-spec",
        "criterion": "discovery"
      }
    }
  ],
  "product-access": [
    {
      "objective": "product-access",
      "recallItem": "product-access-recall-1",
      "transferItem": "product-access-transfer-1",
      "artifact": "An access counteroffer",
      "criterion": "State the allowed purpose and inputs, exclude raw text, separate the answer key and name the owner. Propose a deletion check and respond to a hypothetical request for external training, including a fallback if refused.",
      "project": {
        "project": "product-spec",
        "criterion": "records"
      }
    }
  ],
  "product-bounds": [
    {
      "objective": "product-bounds",
      "recallItem": "product-bounds-recall-1",
      "transferItem": "product-bounds-transfer-1",
      "artifact": "A missing-outcome analysis",
      "criterion": "Keep the original sheet intact. On a copy hide AI times for 01, 02 and 04. Count known timely, late and unknown cases, bound the timely fraction, compare both ends to the gate and restore the records. Explain why the exception verdict stays fixed.",
      "project": {
        "project": "product-spec",
        "criterion": "gates"
      }
    }
  ],
  "product-pilot": [
    {
      "objective": "product-pilot",
      "recallItem": "product-pilot-recall-1",
      "transferItem": "product-pilot-transfer-1",
      "artifact": "A conditional pilot protocol",
      "criterion": "Explain why the current replay cannot authorize a pilot. For a future candidate that clears every gate, define eligibility, a random assignment rule within shifts, the card comparator, timing through fallback, a stop trigger and the comparison you will report.",
      "project": {
        "project": "product-spec",
        "criterion": "gates"
      }
    }
  ],
  "product-drill": [
    {
      "objective": "product-drill",
      "recallItem": "product-drill-recall-1",
      "transferItem": "product-drill-transfer-1",
      "artifact": "A shift handoff drill",
      "criterion": "Use row 05 as a simulated alert. Name the mismatch, the owner who pauses suggestions, a card fallback check, how to handle queued work and what both shifts hear. Require a fresh retest and an explicit restart decision. Keep the drill local.",
      "project": {
        "project": "product-spec",
        "criterion": "release"
      }
    }
  ]
} satisfies Record<string, ObjectiveEvidence[]>;

export { productBank as bank, productEvidence as evidence };
