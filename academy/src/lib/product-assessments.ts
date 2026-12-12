import { assessModule } from "./path-assessments.ts";

const workflow = "product-workflow";
const priority = "product-priority";
const data = "product-data";
const evaluation = "product-evaluation";
const economics = "product-economics";
const brief = "product-brief";

const discovery = assessModule("product-discovery", [
  [workflow, "Queue time", 1, ["A request waits three minutes before a clerk spends two minutes answering it correctly. What wait does the visitor experience?", 2, [
    ["Two minutes", "That measures staff handling only."],
    ["Three minutes", "The visitor still waits during handling."],
    ["Five minutes", "Queue and handling both contribute to the wait."],
  ]]],
  [workflow, "Discovery evidence", 1, ["A clerk blames slow searches for late replies. Which observation directly tests that explanation?", 0, [
    ["Time searches within late requests", "This reveals how much of the delay lookup accounts for."],
    ["Count handbook entries", "Book size alone gives no lookup duration."],
    ["Count replies per shift", "Throughput combines several sources of delay."],
  ]]],
  [workflow, "Eligible arrivals", 2, ["After the deadline, 18 requests have timely checked answers, four have late ones and three are open. What share met the promise?", 1, [
    ["18/22", "This excludes people still waiting."],
    ["18/25", "All 25 arrivals had a chance to qualify."],
    ["22/25", "This credits late replies."],
  ]]],
  [workflow, "Shift boundaries", 3, ["A desk promises replies within six minutes. At noon, two requests from 11:58 remain open. How should the morning report treat them?", 2, [
    ["Record both as late at noon", "Only two minutes have elapsed."],
    ["Move both into the afternoon cohort", "That changes the cohort from arrivals to completions."],
    ["Keep both in the morning and follow through 12:04", "Each arrival gets the full six minutes."],
  ]]],
  [priority, "Reach", 1, ["A shortcut was clicked 90 times on 55 requests. Only 40 requests finished faster. What is the observed reach of the saving?", 1, [
    ["55 requests", "Some users tried it without benefiting."],
    ["40 requests", "Only these requests saw a saving."],
    ["90 requests", "Repeated clicks inflate the count."],
  ]]],
  [priority, "Review cost", 2, ["A draft cuts typing by five minutes but adds two minutes of checking per case. What does it free over 70 cases?", 0, [
    ["210 minutes", "Each case frees three minutes after review."],
    ["350 minutes", "That ignores the extra checks."],
    ["140 minutes", "That is time spent on additional review."],
  ]]],
  [priority, "Ranking reversal", 3, ["A guide frees 250 minutes monthly. Suggestions free four minutes per beneficiary. How many beneficiaries first put suggestions ahead?", 2, [
    ["62", "That frees 248 minutes, still short."],
    ["64", "This wins but a smaller whole count already wins."],
    ["63", "The comparison crosses 250 at 252 minutes."],
  ]]],
  [priority, "Incremental benefit", 2, ["Manual lookup takes nine minutes, a directory takes six and assisted lookup takes five, including checks. What does replacing the directory save per lookup?", 0, [
    ["One minute", "The current six minutes fall to five."],
    ["Four minutes", "That compares against manual lookup."],
    ["Three minutes", "That was the directory’s gain over manual lookup."],
  ]]],
  [data, "Case identifiers", 1, ["Which identifier lets a scorer join rows without hinting at the answer or naming a patron?", 1, [
    ["REFER-17", "The prefix suggests a referral."],
    ["Random code Q8P", "An opaque unique code can link records privately."],
    ["Patron email", "An email identifies a person and may cover several cases."],
  ]]],
  [data, "Input permissions", 2, ["Approval covers fabricated branch codes and a public schedule only. Which proposed addition requires wider permission?", 2, [
    ["A fictional branch code", "Fabricated codes are within scope."],
    ["The published holiday schedule", "This is a public schedule."],
    ["A real chat with names removed", "Redaction does not grant permission to use real chats."],
  ]]],
  [data, "Label coverage", 3, ["The only renewal exception lacks an agreed reference. Renewal exceptions are required. What can the test report?", 0, [
    ["Report the gap and defer approval", "No agreed key exists for the required subset."],
    ["Pass the subset if both tools agree", "Tools may agree on the same wrong action."],
    ["Use the routine score for renewals", "Routine examples cannot establish exception performance."],
  ]]],
  [data, "Policy alignment", 2, ["A replay uses a revised guide that redirects lost cards. What must happen before scoring against last year’s key?", 1, [
    ["Keep the old key for continuity", "It could penalize the newly required action."],
    ["Review affected labels under the revised guide", "Both systems need a key aligned with the guide they use."],
    ["Adopt whichever route is faster", "Speed does not determine the required route."],
  ]]],
], [
  [workflow, "Measure service quality", 1,
    ["A chatbot acknowledges every request instantly. Which measure captures timely resolution?", 1, [
      ["Median acknowledgment time", "A greeting can leave the question open."],
      ["Share of arrivals receiving correct checked answers by deadline", "This measures the promised result for all arrivals."],
      ["Share of drafts accepted by clerks", "Acceptance gives no delivery time."],
    ]],
    ["A desk wants to know whether visitors get reliable directions in three minutes. Which log suffices?", 2, [
      ["Arrival and draft time for every request", "Drafts can change during review."],
      ["Correctness and delivery time for completed requests", "Start times and open requests are missing."],
      ["All arrivals with arrival time, checked delivery time if any and correctness", "These fields support both elapsed time and outcome scoring."],
    ]]],
  [priority, "Compare monthly savings", 2,
    ["A map saves two minutes on 180 visits. A guide saves three on 110. Which leads monthly?", 0, [
      ["Map by 30 minutes", "360 exceeds 330 by 30."],
      ["Guide by 30 minutes", "The guide reaches fewer visits and saves less in total."],
      ["Map by 70 minutes", "Seventy is the difference in visits."],
    ]],
    ["A menu saves one minute on 420 calls. A router saves six on 75. Which leads monthly?", 2, [
      ["Menu by 345 minutes", "This compares call counts without weighting savings."],
      ["Menu by 30 minutes", "The menu frees 420 minutes, the smaller total."],
      ["Router by 30 minutes", "Six times 75 gives 450 against 420."],
    ]]],
  [priority, "Test assumptions", 3,
    ["A tool reaches 95 cases. What minimum whole minutes saved per case would beat 380 minutes monthly?", 1, [
      ["Four", "Four only ties the target."],
      ["Five", "Five gives 475, the first whole-minute rate above the tie."],
      ["Three", "Three gives just 285."],
    ]],
    ["A tool reaches 65 cases. Which is the largest whole-minute saving per case that still loses to 390 monthly minutes?", 0, [
      ["Five", "Five gives 325 and six ties."],
      ["Six", "Exactly 390 is a tie."],
      ["Seven", "455 beats the comparator."],
    ]]],
  [data, "Protect the answer key", 1,
    ["A case export contains a reviewer’s recommended destination. Where should that column go?", 2, [
      ["In the shared prompt", "It gives both systems the solution."],
      ["In a hint for uncertain cases", "Hints would disclose the desired result selectively."],
      ["In the scorer’s separate table", "The scorer can compare actions after both are recorded."],
    ]],
    ["Which input would leak the solution to a ticket routing test?", 0, [
      ["Folder name showing the final department", "The destination is the prediction target."],
      ["Approved opening message", "The initial question is available at routing time."],
      ["Public list of possible departments", "The list describes choices without selecting one."],
    ]]],
  [data, "Independent cases", 2,
    ["Staff used several messages from a single complaint to refine a prompt. How should they handle its final follow-up?", 1, [
      ["Test on it because the wording differs", "The same incident can supply familiar clues."],
      ["Keep the whole complaint in development", "Reserve unrelated complaints for evaluation."],
      ["Change its ID and test on it", "An ID change leaves the incident intact."],
    ]],
    ["A team adjusts a rule after seeing one evaluation failure. Which result independently tests the new rule?", 2, [
      ["A pass on the original failure", "This checks the specific repair."],
      ["A pass on a rewritten version of that case", "The rewrite still shares the incident."],
      ["A pass on unseen cases from different incidents", "The new cases did not inform the rule."],
    ]]],
], [
  ["A desk sees 500 requests monthly. A checklist saves one minute on each. A generator helps 120, cutting typing by six minutes and adding three for checks. Which trial should lead on projected time?", 0, [
    ["Checklist, ahead by 140 minutes", "500 exceeds the generator’s 120 × 3 by 140. Verify savings in a trial."],
    ["Generator, ahead by 220 minutes", "720 minutes counts typing alone."],
    ["Generator, ahead by 1,000 minutes", "Only 120 requests benefit from the generator."],
  ]],
  ["A help desk tests faster replies. The export contains only resolved tickets and includes staff resolutions in the prompt. Which repair addresses both biases?", 1, [
    ["Hide resolutions and keep completed tickets", "Unresolved arrivals still disappear."],
    ["Sample all eligible arrivals and keep resolutions with the scorer", "This restores the denominator and prevents answer leakage."],
    ["Include open tickets and show both tools past resolutions for each test ticket", "Equal access to the answer still invalidates the test."],
  ]],
]);

const launch = assessModule("product-launch", [
  [evaluation, "Matched cases", 1, ["Which comparison isolates workflow differences from differences in request mix?", 1, [
    ["Give each workflow a different shift", "Shifts may receive different questions."],
    ["Replay the same requests under the same policy", "Both workflows face identical tasks and rules."],
    ["Give each workflow the same number of requests", "Equal counts can hide different complexity."],
  ]]],
  [evaluation, "Separate scores", 2, ["A wrong initial route is fixed and delivered at minute five against a six-minute limit. How does this row score?", 0, [
    ["First miss, timely reply", "The initial choice remains wrong and delivery beats the deadline."],
    ["First match, timely reply", "A repair cannot change the recorded first choice."],
    ["First miss, late reply", "The correction finished inside the time window."],
  ]]],
  [evaluation, "Overlapping groups", 2, ["Of 24 cases, six are exceptions. There are 16 routine matches and five exception matches. What overall score belongs on the sheet?", 2, [
    ["21/30", "The six exceptions are already in the 24."],
    ["16/18", "That reports routine performance alone."],
    ["21/24", "Combine the disjoint match counts over all requests."],
  ]]],
  [evaluation, "Minimum scores", 3, ["A replay needs at least 85% first matches, all four exceptions right and 80% timely. Of 20 cases, 17 match including all exceptions and 15 are timely. What fails?", 1, [
    ["Overall matching", "17/20 meets 85% exactly."],
    ["Timeliness only", "Sixteen timely replies are required and both quality rules pass."],
    ["No gate", "15/20 is only 75% timely."],
  ]]],
  [economics, "Capacity value", 1, ["Four hours become available for a catalog backlog. Scheduled hours stay constant. What benefit can the desk report?", 2, [
    ["Four fewer paid hours", "The schedule has not changed."],
    ["Four hours of completed catalog work", "Availability alone does not show completion."],
    ["Four hours of available capacity", "Staff can redirect those hours to the backlog."],
  ]]],
  [economics, "Usage costs", 2, ["Monthly support costs 45 credits plus 0.15 per request. What does 300 requests cost?", 0, [
    ["90 credits", "Usage adds 45 to the fixed 45."],
    ["45 credits", "This covers only one of two equal components."],
    ["345 credits", "Each request costs a fraction of a credit."],
  ]]],
  [economics, "Break-even volume", 3, ["Each request frees 1.20 credits of capacity and costs 0.40 in usage. How many requests cover 50 fixed credits for the first time?", 1, [
    ["42", "This uses gross value before usage fees."],
    ["63", "50 divided by 0.80 is 62.5, requiring 63 whole requests."],
    ["62", "The contribution is 49.60, short of 50."],
  ]]],
  [economics, "Paired differences", 2, ["Baseline times are 8, 5 and 7 minutes. Corresponding candidate times are 4, 6 and 4. What is the mean saving?", 2, [
    ["3.5 minutes", "This drops the slower case."],
    ["2.67 minutes", "This treats a one-minute loss as a gain."],
    ["2 minutes", "The differences are 4, −1 and 3, totaling six across three cases."],
  ]]],
  [brief, "Evidence limits", 1, ["A frozen replay passes every gate. Which sentence is supported?", 0, [
    ["The candidate met the rules on the replay", "The claim stays within the observed evidence."],
    ["Visitors already wait less", "No live waits have been observed."],
    ["Every future exception will be correct", "A finite sample cannot guarantee future results."],
  ]]],
  [brief, "Operational ownership", 1, ["Who can carry out an immediate pause during a night shift?", 2, [
    ["A daytime analyst with switch access", "The analyst is absent when the trigger occurs."],
    ["An on-duty observer with read-only access", "Observation alone cannot switch the service."],
    ["An on-duty supervisor authorized to restore the guide", "The supervisor has both availability and authority."],
  ]]],
  [brief, "Pending work", 2, ["Suggestions pause after a routing error. Three unsent drafts remain in the queue. What should the lead do with them?", 1, [
    ["Release them in arrival order", "Earlier drafts may share the defect."],
    ["Check each against the fallback guide before delivery", "Pending replies need the same protection as new requests."],
    ["Delete the requests with the drafts", "Visitors would lose their place and their answers."],
  ]]],
  [brief, "Restart conditions", 3, ["After a fix, fresh tests pass speed and overall quality but contain no required transfer cases. Which restart decision follows?", 0, [
    ["Remain paused until fresh transfer cases also pass review", "A mandatory gate still lacks independent evidence."],
    ["Restart because the fresh sample has no missed transfers", "There were no opportunities to demonstrate a correct transfer."],
    ["Fill the gap with transfer cases used to tune the fix", "Those examples influenced the repair."],
  ]]],
], [
  [evaluation, "Count timely replies", 1,
    ["Checked deliveries take 2, 3, 3 and 6 minutes. How many meet a limit of at most three minutes?", 1, [
      ["One", "The two deliveries exactly at three also count."],
      ["Three", "Only the six-minute delivery misses."],
      ["Two", "The faster delivery also qualifies."],
    ]],
    ["A strict target requires delivery in under five minutes. Verified waits are 4, 5, 5 and 7. How many qualify?", 0, [
      ["One", "Only four minutes is strictly below five."],
      ["Three", "This would include the boundary."],
      ["Two", "The two five-minute replies miss the strict target."],
    ]]],
  [evaluation, "Interpret subset results", 2,
    ["Two tools each match 28 of 30 cases. A misses two routine cases and B misses two of five exceptions. Which clears a 4/5 exception minimum?", 2, [
      ["Both", "Equal totals do not imply equal exception scores."],
      ["B alone", "B has just three exception matches."],
      ["A alone", "A gets five exceptions right and B gets three."],
    ]],
    ["X matches 12 routine cases and three of four exceptions. Y matches ten routine cases and all four exceptions. Who meets both 14 total matches and four exception matches?", 1, [
      ["X alone", "X leads overall but misses one exception."],
      ["Y alone", "Y reaches 14 with every exception correct."],
      ["Neither", "Exactly 14 meets the stated minimum."],
    ]]],
  [economics, "Monthly return", 2,
    ["Gross capacity value is 240 credits. Added spend is 160. What is the monthly return on spend?", 0, [
      ["50%", "Net 80 divided by 160 gives half."],
      ["33.3%", "This divides net by gross value."],
      ["150%", "This divides gross value by spend before subtracting costs."],
    ]],
    ["A service creates 90 credits of capacity for 120 credits of spend. What return does that imply?", 2, [
      ["75%", "This is the fraction of spend recovered."],
      ["−33.3%", "This divides the loss by capacity value."],
      ["−25%", "The loss of 30 is one quarter of spend."],
    ]]],
  [economics, "Volume sensitivity", 3,
    ["Each use generates two credits and costs 0.50. Fixed cost is 100. If 120 uses fall to 60, what is the new net?", 1, [
      ["40 credits", "Halving the original net incorrectly halves fixed costs."],
      ["−10 credits", "60 × 1.50 leaves 90 against 100 fixed."],
      ["20 credits", "This omits the 30 usage charge."],
    ]],
    ["Each use contributes 0.75 credits after usage fees. Fixed spend is 90. Volume rises from 80 to 160. What is the new net?", 0, [
      ["30 credits", "160 × 0.75 gives 120 before subtracting 90."],
      ["−60 credits", "Doubling the original loss also doubles fixed spend."],
      ["120 credits", "The contribution must still cover fixed spend."],
    ]]],
  [brief, "Rehearse the response", 2,
    ["One missed handoff must stop a pilot immediately. Which instruction makes that possible?", 2, [
      ["Record errors for Friday’s meeting", "Waiting until Friday delays the stop."],
      ["Warn the next shift after a miss", "The current shift could continue sending faulty replies."],
      ["On the first miss, the shift lead disables drafts and restores manual routing", "This names the trigger, actor and immediate alternative."],
    ]],
    ["A fallback drill shows the only printed guide is obsolete. What should happen before the pilot starts?", 1, [
      ["Tell clerks to recall the changed rules", "Memory gives staff no verifiable reference."],
      ["Supply the current guide and rehearse the switch on each shift", "This tests whether every shift can recover."],
      ["Schedule a guide update after the first incident", "A failure could occur before the replacement arrives."],
    ]]],
], [
  ["A pilot requires every exception correct and positive projected net. All exceptions pass. At 90 uses, each saves two minutes valued at 24 credits per hour. Fixed spend is 60 plus 0.20 per use. What should the memo say?", 2, [
    ["Proceed with 12 credits net", "That omits 18 credits in usage fees."],
    ["Proceed with 72 credits net", "72 is gross capacity value before any costs."],
    ["Hold with a six-credit shortfall", "Three hours yield 72 against 78 in spend. The financial gate fails."],
  ]],
  ["Release requires 90% first matches, every referral correct initially and positive net. Of 40 cases, 39 match. The sole miss is a referral corrected before delivery. Net is 35 credits. What should the lead do?", 0, [
    ["Keep manual routing and retest after fixing referrals", "The referral gate fails even though 97.5% match overall and net is positive."],
    ["Release because the final referral was correct", "The gate measures the first action."],
    ["Release because quality exceeds 90% and net is positive", "That overlooks the mandatory referral minimum."],
  ]],
]);

export const diagnostic = [discovery.diagnostic, launch.diagnostic];
export const assessments = {
  "product-discovery": discovery.assessment,
  "product-launch": launch.assessment,
};

export const writing = [
  {
    id: "write-product-queue", lesson: workflow,
    prompt: "An archive reports that staff draft replies in two minutes. Visitors say they wait too long. Define a five-minute service measure and describe one observation that would help explain the gap.",
    example: "For every eligible arrival, time from submission to delivery of a correct checked reply. Divide those delivered within five minutes by all arrivals, counting open cases after five minutes as misses. Observe evening handoffs to find out how long drafts wait for approval.",
    criteria: ["I defined the visitor’s start and end events.", "I specified a five-minute numerator and a denominator including unresolved arrivals.", "I identified a delay that draft times could hide and how to observe it."],
  },
  {
    id: "write-product-register", lesson: data,
    prompt: "A toy help desk may use invented request codes and public guide v6. A spreadsheet also contains reviewer actions and variants of development cases. Describe how you would prepare the final test.",
    example: "Show only invented codes and guide v6. Link each case by a random ID to a hidden action verified by a reviewer under v6. Keep variants with their development incidents and reserve unrelated incidents for the final replay.",
    criteria: ["I limited inputs to the permitted fields.", "I explained how to join a hidden, versioned key for scoring.", "I kept related development examples out of the final set."],
  },
  {
    id: "write-product-restart", lesson: brief,
    prompt: "One missed priority referral triggers a stop. An operator catches a miss before delivery and two drafts are still waiting. Write the instruction for this shift and the condition for restarting.",
    example: "The shift supervisor pauses suggestions immediately because the first route was wrong. Use the current handbook to correct the referral, check both pending drafts and handle new cases. After repair, an independent reviewer must confirm all original gates on fresh cases including priority referrals before restart.",
    criteria: ["I assigned the stop to a specific role and applied the trigger despite the correction.", "I covered pending and new requests with an available fallback.", "I named a verifier and required a fresh test covering referrals under unchanged gates."],
  },
];
