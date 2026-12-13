type ClaimLimits = {
  mistake: string;
  established: string;
  unknown: string;
  judgment: string;
};

// Each entry interprets the example in the corresponding lesson.
export const claimLimits: Partial<Record<string, ClaimLimits>> = {
  "what-counts-as-ai": {
    mistake: "Both systems chose Accounts, so both must have learned from examples.",
    established: "The employee wrote the invoice rule. The decision tree learned its routing rules from labeled tickets.",
    unknown: "Seeing both tools choose Accounts tells us nothing about which handles ambiguous tickets better.",
    judgment: "A team might favor the written rule for easy inspection or test the tree if requests use many different words for invoices.",
  },
  "sampling-gaps": {
    mistake: "More interviews at Central Station on weekday mornings will settle whether night riders have shelter.",
    established: "Four in five weekday morning respondents at Central Station reported a shelter at their usual stop.",
    unknown: "Even 200 more responses there could leave night riders’ access unknown.",
    judgment: "Add night shifts to study differences by time, or sample outlying stops first if distance from the center is the main concern.",
  },
  "classifier-generalization": {
    mistake: "A part wider than 50 mm always passes inspection.",
    established: "The 50 mm rule passed a 51 mm part that failed inspection. That single error disproves perfect performance on this batch.",
    unknown: "One failure cannot tell us how often the rule fails or why.",
    judgment: "Inspect parts near 50 mm to investigate the cutoff, or draw a representative batch to estimate the overall error rate.",
  },
  "forward-pass": {
    mistake: "A hidden value of −1 must contribute twice its magnitude to the final score.",
    established: "For inputs 1 and 2, ReLU turns −1 into 0. The score is 3. Keeping −1 instead gives 3 − 2 × (−1) = 5.",
    unknown: "Without a target, we cannot tell which score is closer to the desired answer.",
    judgment: "Keeping the negative signal makes sense if direction matters. Suppressing it may help if only positive differences matter.",
  },
  convolution: {
    mistake: "A response of −2 means the edge is weaker than one with a response of 2.",
    established: "Swapping the bright and dark rows changes the response from 2 to −2. Both patches have the same contrast magnitude.",
    unknown: "The patch alone cannot tell us whether the boundary belongs to an object or a shadow.",
    judgment: "Keep the sign to distinguish which side is brighter, or take the absolute value to detect either direction.",
  },
  "embedding-space": {
    mistake: "Points that overlap in the plot must be the closest pair.",
    established: "The overlapping point is 3 units away in the full vector space. The visibly separate point is only 1 unit away.",
    unknown: "Distance alone cannot establish whether either document answers the search question.",
    judgment: "A search tool could show only the nearer result for speed or include both for review when missing a useful document is costly.",
  },
  "safe-prompting": {
    mistake: "Replacing the customer’s details with placeholders makes every claim in the reply safe to send.",
    established: "Replacing the appointment details with placeholders lets a writer request a reminder without including the client’s name or actual appointment time.",
    unknown: "The placeholders cannot tell us whether the draft will invent a cancellation policy.",
    judgment: "A reusable template may be enough for routine reminders. Unusual instructions may warrant a staff-written message.",
  },
  "attention-context": {
    mistake: "Masking the value 8 means subtracting 6 from the original output and leaving everything else alone.",
    established: "Masking the value 8 removes its contribution of 6. The remaining value 4 gets all the weight, so the output drops from 7 to 4.",
    unknown: "We have no final prediction from the rest of the network for either run.",
    judgment: "The weight explains a contribution to this sum. Explaining a final decision would require checking what happens downstream.",
  },
  "verify-generated-claims": {
    mistake: "If the library opens at nine on weekdays, it is safe to promise that time every day.",
    established: "Saturday’s 10 a.m. opening alone refutes the claim that the library opens at 9 a.m. every day.",
    unknown: "The weekly schedule leaves special holiday hours unresolved.",
    judgment: "For a general directory, publish the weekly hours. For a holiday visit, seek a dated notice before recommending a time.",
  },
  "ai-risk-decisions": {
    mistake: "With 18 correct answers out of 20, the assistant must have answered at least one of the two branch questions correctly.",
    established: "The library assistant made two errors in 20 questions. Only two questions came from the branch with different rules.",
    unknown: "Both errors could belong to that branch, or neither could. The total fits either possibility.",
    judgment: "Staff could prioritize branch testing to investigate unequal service or measure maintenance time first to assess workload.",
  },
  "audit-an-ai-use-case": {
    mistake: "Four correct answers about opening hours are enough to trust the tool on assistance requests.",
    established: "The visitor tool answered four hours questions correctly and invented an exception in the assistance case.",
    unknown: "We have yet to see whether it can reliably recognize when a visitor needs staff help.",
    judgment: "A staff-only scheduling trial could gather evidence. A reviewer might defer even that trial if staff cannot check every draft.",
  },
  "prepare-reproducible-data": {
    mistake: "Every row that passes the range check represents a different observation.",
    established: "Both A03 rows pass the measurement check. The duplicate rule removes one, so only one A03 contributes to the result.",
    unknown: "Matching rows alone cannot explain whether the source repeated a record or reused an ID.",
    judgment: "Keep one copy when IDs uniquely identify events. If IDs can repeat, investigate the source before discarding an observation.",
  },
  "frame-a-prediction": {
    mistake: "Avoiding all false alarms is always cheapest.",
    established: "Missing both inspections costs 2 × 4 = 8 units. Catching both with one false alarm costs 1 unit under the stated prices.",
    unknown: "The eight cases cannot establish what missed inspections actually cost the team.",
    judgment: "If each false alarm instead cost 9 units, the ranking would reverse. The team must justify the costs before choosing a rule.",
  },
  "prevent-data-leakage": {
    mistake: "Once batches are separate, every feature is safe to use.",
    established: "Training on batches 1–6 and reserving 7–8 keeps every batch on one side of the split.",
    unknown: "Batch separation alone cannot prove that every measurement was available before inspection.",
    judgment: "Reserve the latest batches to test future use. Hold out entire machines instead if the intended use is on unfamiliar equipment.",
  },
  "fit-a-first-model": {
    mistake: "An average error of one guarantees that the next estimate will be within one unit.",
    established: "On the same two cases, the fitted line reduces mean absolute error from 6 to 1, a gain of 5 units.",
    unknown: "Two errors of 1 give little evidence about how large the worst future error could be.",
    judgment: "Average error may guide routine estimates. If a single large miss matters, also compare the largest errors on a wider test set.",
  },
  "gradient-descent": {
    mistake: "Following the negative gradient guarantees a smaller loss at the next step, whatever the step size.",
    established: "Loss rises from 1 to 4 to 16. Each of these two updates multiplies it by four.",
    unknown: "Those values alone cannot distinguish an excessive learning rate from momentum carrying the update too far.",
    judgment: "Try a smaller rate first if the initial step overshoots. If instability appears as speed builds, test lower momentum first. Change one setting per run.",
  },
  "estimate-generalization": {
    mistake: "A mean score of 0.7 means every held-out group scored at least 0.7.",
    established: "The three scores average 0.7, but the best and worst folds differ by 0.2.",
    unknown: "The scores alone cannot explain whether the low fold contains harder cases or simply fewer examples.",
    judgment: "Equal fold weights give each group equal influence when each fold is one group. For per-case accuracy, weight by the number of cases instead.",
  },
  "evaluate-classifier": {
    mistake: "Reviewing seven extra alerts must catch more positive cases.",
    established: "Both cutoffs catch six positives. The eight-alert option fits ten review slots and saves seven reviews compared with the other cutoff.",
    unknown: "The totals leave open whether one machine accounts for all four misses.",
    judgment: "The smaller queue fits today’s limit. A team concerned about concentrated misses may require a machine-level check before adopting it.",
  },
  "build-a-pipeline": {
    mistake: "Producing the expected four features proves the model will work on the new machine.",
    established: "For machine C, the pipeline fills the temperature with 50 and sets both machine indicators to zero. The input still has four features.",
    unknown: "A valid feature count gives no evidence of prediction quality for C.",
    judgment: "A team could log unfamiliar machines during a trial or route them directly to staff when a wrong prediction is costly.",
  },
  "compare-tree-ensemble": {
    mistake: "A positive average gain means the forest wins on every fold.",
    established: "The forest gains 0.07 and 0.01 on two folds and loses 0.03 on the other. Its mean gain is about 0.017.",
    unknown: "Three folds cannot establish whether the second fold’s loss will recur.",
    judgment: "The mean favors the forest. Keeping the baseline is defensible if the second fold represents a group where mistakes carry greater costs.",
  },
  "evaluate-clusters": {
    mistake: "The higher silhouette score proves the hot group is a stable category.",
    established: "Adding a third cluster raises silhouette by 0.02, but changing the starting seed makes the hot group disappear.",
    unknown: "The score cannot establish whether the hot readings reflect a distinct operating condition.",
    judgment: "An analyst might investigate the hot readings as a lead while an operator waits for a repeatable group before assigning a permanent label.",
  },
  "serve-a-model": {
    mistake: "The service accepted the complete request, so we know the part passed inspection.",
    established: "The local service returns a score of 0.21355, below the 0.5 review threshold. Omitting vibration produces a 400 error.",
    unknown: "Neither response tells us whether the complete part actually needed inspection.",
    judgment: "Rejecting incomplete requests exposes missing data. A separate manual queue may suit callers who cannot immediately recover the measurement.",
  },
  "plan-for-deployment-failures": {
    mistake: "With only one verified error, the team can ignore the missing measurements.",
    established: "Nine missing readings in 60 requests yield 15%, above the 10% trigger. One verified error falls below the limit of three.",
    unknown: "The alert cannot distinguish a sensor failure from a change in how callers send readings.",
    judgment: "Investigate a shared input change first if many machines are affected. Start with the sensor if missing readings cluster on one machine.",
  },
  "build-an-ml-service": {
    mistake: "The service caught over a third of positives, so it caught at least one on each machine.",
    established: "The service catches three of eight positives. All three detections come from machine B, while all three positives on A go unflagged.",
    unknown: "Three positive cases on A cannot establish whether the gap will persist in later batches.",
    judgment: "A team could run a staff-checked trial on B alone or postpone the trial until it understands the misses on A. Both choices need a fallback for missed cases.",
  },
};
