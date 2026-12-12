import { assessModule } from "./path-assessments.ts";

const manifest = "mlops-manifest";
const contract = "mlops-contract";
const canary = "mlops-canary";
const telemetry = "mlops-telemetry";
const drift = "mlops-drift";
const rollback = "mlops-rollback";

const first = assessModule("mlops-release", [
  [manifest, "Training provenance", 1, ["An auditor needs the exact examples used to fit a router. Which manifest field should lead there?", 1, [
    ["Inference revision", "This locates the serving logic."],
    ["Training snapshot ID", "It identifies the frozen training data."],
    ["Runtime digest", "This identifies the execution environment."],
  ]]],
  [manifest, "Reference integrity", 2, ["A build overwrites the approved fingerprint before comparing its output against it. What defect can pass?", 0, [
    ["An unapproved model replacement", "The replacement becomes its own reference."],
    ["Only a change to file names", "Even new bytes can pass this comparison."],
    ["Only changes outside the build", "The comparison loses independence for the build itself."],
  ]]],
  [manifest, "Replay scope", 3, ["A replay reads saved scores and applies a new cutoff. Its manifest lists a revised encoder. What can the replay measure directly?", 2, [
    ["Change in passage relevance", "No passages are retrieved."],
    ["Change in encoding latency", "The encoder never runs."],
    ["Change in routing on stored scores", "The cutoff operates on the recorded inputs."],
  ]]],
  [manifest, "Decision settings", 2, ["A router lowers its inclusive cutoff from 81 to 78. How many integer scores change route?", 1, [
    ["Two", "Include the new boundary itself."],
    ["Three", "Scores 78, 79 and 80 become urgent."],
    ["Four", "81 was already urgent."],
  ]]],
  [contract, "Input domain", 1, ["Which request meets a strict Python integer contract from 0 through 100?", 2, [
    ["score = 20.0", "An integral value can still have float type."],
    ["score = '20'", "This is a string."],
    ["score = 20", "Both type and bounds pass."],
  ]]],
  [contract, "Validation order", 2, ["A missing field yields None. Why check its type before evaluating 0 <= score <= 100?", 0, [
    ["To handle a type mismatch deliberately", "Ordering None against an integer can raise an unintended exception."],
    ["To convert None to zero", "A type check performs no conversion."],
    ["To skip range checks on integers", "Integers can still exceed the domain."],
  ]]],
  [contract, "Consumer compatibility", 2, ["A client accepts only lowercase urgent or routine. Which successful HTTP response should fail integration testing?", 1, [
    ["routine for 34 at cutoff 50", "The token and route both match."],
    ["Urgent for 56 at cutoff 50", "Capitalization violates the exact vocabulary."],
    ["urgent for 50 at inclusive cutoff 50", "Equality qualifies for urgent."],
  ]]],
  [contract, "Artifact promotion", 3, ["CI tested image D. Deployment rebuilt the same commit as image E after a library update. Which claim holds?", 2, [
    ["E inherits D's test results", "The library change can alter behavior."],
    ["E must fail the tests", "A different build may still pass."],
    ["E needs its own tests before promotion", "The existing results identify D alone."],
  ]]],
  [canary, "Exposure", 1, ["Which trial exposes customers to candidate decisions?", 0, [
    ["Routing one assigned cohort through the candidate", "The candidate acts on that cohort."],
    ["Comparing both outputs on archived cases", "Archived decisions have no live effect."],
    ["Recording candidate predictions while control acts", "Only the control affects customers."],
  ]]],
  [canary, "Latency denominator", 2, ["Of 400 calls, 40 hit trial. Trial has four slow calls and control has six. What trial rate goes to the gate?", 1, [
    ["2.5%", "This pools all ten slow calls."],
    ["10%", "Four of forty trial calls were slow."],
    ["1%", "This divides trial failures by all traffic."],
  ]]],
  [canary, "Paired errors", 3, ["Both versions miss two cases. Only trial misses four more and only control misses three more. Stop at two excess trial errors. What does this quality gate say?", 0, [
    ["Pass with one excess error", "Six trial errors minus five control errors gives one."],
    ["Stop with four excess errors", "Subtract the control-only misses too."],
    ["Stop with seven excess errors", "That counts disagreements in both directions."],
  ]]],
  [canary, "Comparable traffic", 3, ["Trial serves overnight escalations while control serves daytime inquiries. Which redesign most improves the live comparison?", 2, [
    ["Repeat this schedule for a month", "The time and request differences persist."],
    ["Equalize the two sample sizes", "Counts alone cannot balance request types."],
    ["Assign users stably within comparable shifts and queues", "Both versions then encounter similar work at similar times."],
  ]]],
], [
  [manifest, "Recoverable artifacts", 1,
    ["A registry purges old images after a week. What preserves recovery beyond that week?", 2, [
      ["Archive only the digest list", "A digest cannot recreate lost bytes."],
      ["Keep the original image tag", "A tag can outlive its target."],
      ["Retain the images with verified digests", "The files remain available and identifiable."],
    ]],
    ["Which archived item lets a team reproduce the exact text instructions sent to a generator given the same substitutions?", 0, [
      ["The versioned prompt template", "It supplies the fixed wording and insertion points."],
      ["The index snapshot", "This preserves searchable material."],
      ["The sampling settings", "These affect generation after instructions are assembled."],
    ]]],
  [manifest, "Manifest review", 2,
    ["A cutoff-only release also changes tokenization. The example ticket still passes. What should happen?", 1, [
      ["Approve based on the example", "Other inputs may tokenize differently."],
      ["Block until the extra change is reviewed", "The manifest exposes a change outside the plan."],
      ["Drop preprocessing from the comparison", "This hides a dependency of the scores."],
    ]],
    ["A planned runtime patch leaves the runtime digest unchanged but changes the model digest. Which conclusion follows?", 2, [
      ["The intended patch is verified", "The runtime still matches the old bytes."],
      ["The release is identical", "The model fingerprint differs."],
      ["Investigate both discrepancies before rollout", "The expected change is absent and another appeared."],
    ]]],
  [contract, "Boundary tests", 2,
    ["An inclusive router at 44 marks 43 and 44 urgent but 42 routine. Which defect fits?", 0, [
      ["Effective cutoff 43", "43 is the first urgent score observed."],
      ["Strict comparison above 44", "That would mark 44 routine."],
      ["Effective cutoff 42", "That would also include 42."],
    ]],
    ["An integer validator accepts 1 through 99 but accidentally excludes both legal endpoints. Which pair exposes both failures?", 1, [
      ["−1 and 101", "Both should be rejected anyway."],
      ["0 and 100", "Each legal extreme must succeed."],
      ["1 and 99", "Both lie inside the faulty range."],
    ]]],
  [contract, "Failure handling", 2,
    ["A negative score raises a controlled error. Which caller assertion completes the test?", 2, [
      ["The routine queue grows by one", "This turns invalid input into a prediction."],
      ["The ticket disappears from all queues", "An unresolved ticket needs follow-up."],
      ["Staff receive the ticket without an automatic route", "This checks the fallback and prevents a silent decision."],
    ]],
    ["A malformed request is routed urgent before validation returns an error. How should the test be scored?", 0, [
      ["Fail because routing already occurred", "Invalid input must leave no automatic assignment."],
      ["Pass because the response reports failure", "The response hides a side effect."],
      ["Pass if the ticket later proves urgent", "A lucky result cannot validate the input."],
    ]]],
  [canary, "Rollout gates", 3,
    ["Stop above 5% slow calls and require all labels to advance. One of 20 calls is slow and 19 labels are in. What next?", 1, [
      ["Stop on latency", "Exactly 5% is allowed."],
      ["Hold for the last label", "Service passes while quality evidence remains incomplete."],
      ["Expand exposure", "One required outcome is missing."],
    ]],
    ["Stop above 10% slow calls or at three excess errors. Trial has three slow calls in 25 and one fewer error than control. What next?", 2, [
      ["Continue on the quality gain", "Quality cannot offset a failed service gate."],
      ["Hold for more labels", "The service evidence already decides the gate."],
      ["Stop on latency", "Three of 25 is 12%."],
    ]]],
], [
  ["A release should change only the inclusive cutoff from 55 to 65. A stored score of 60 changes from urgent to routine. The schema digest also changes and no test covers old clients. What should the owner do?", 0, [
    ["Accept the route as expected but block for schema review and client tests", "60 lies between the cutoffs and the extra interface change is unverified."],
    ["Revert the cutoff because the route changed", "The new cutoff predicts this exact change."],
    ["Promote because the score replay passed", "The replay supplies no evidence about old clients."],
  ]],
  ["A trial allows up to two slow calls per 20 and stops at two excess mistakes. Two calls are slow. On the full paired set both miss one case, trial alone misses three and control alone misses one. What goes in the decision log?", 1, [
    ["Stop for both latency and errors", "Two slow calls are permitted."],
    ["Stop for quality with four errors against two", "Service is within budget and excess errors reach two."],
    ["Continue because only one case defeats both", "Shared misses cancel in the excess calculation."],
  ]],
]);

const second = assessModule("mlops-monitoring", [
  [telemetry, "Event design", 1, ["Which field supports counting retrieval failures without capturing customer wording?", 2, [
    ["First line of the exception", "Exceptions may echo request text."],
    ["The unmatched query", "This stores the customer's words."],
    ["A fixed retrieval_timeout code", "A controlled vocabulary supports counting without payloads."],
  ]]],
  [telemetry, "Trace joins", 2, ["Two requests run concurrently on one release. Which key links each queue event to its own retrieval?", 0, [
    ["A random ID shared by stages of one request", "This distinguishes concurrent work."],
    ["The release digest", "Both requests share it."],
    ["The minute of arrival", "Time buckets can contain multiple calls."],
  ]]],
  [telemetry, "Overlapping stages", 3, ["Search runs from 0 to 80 ms and ranking from 50 to 120 ms. How much wall time is covered by either stage?", 1, [
    ["150 ms", "This counts the 30 ms overlap twice."],
    ["120 ms", "Work spans the entire interval from 0 to 120."],
    ["80 ms", "Ranking continues after search ends."],
  ]]],
  [telemetry, "Service rates", 2, ["Control times out 12 times in 600 calls and trial five times in 100 calls. Which comparison is accurate?", 2, [
    ["Control is worse by seven percentage points", "Seven is a count difference."],
    ["Trial is worse by five percentage points", "Five percent is the trial rate alone."],
    ["Trial is worse by three percentage points", "Subtract control's 2% from trial's 5%."],
  ]]],
  [drift, "Input mix", 1, ["A fixed detector finds more tickets written in French this week as a share of all tickets. No outcomes have arrived. What changed observably?", 1, [
    ["French routing accuracy", "Correctness needs outcomes."],
    ["The language mix", "The measured input proportions shifted."],
    ["The fraction misrouted overall", "The detector measures language alone."],
  ]]],
  [drift, "Coverage", 2, ["Reviewers label 36 of 60 cases and confirm 30 correct routes. What is label coverage?", 0, [
    ["60%", "36 of 60 cases have known outcomes."],
    ["50%", "30 of 60 are confirmed correct."],
    ["83.3%", "30 of 36 measures accuracy among reviewed cases."],
  ]]],
  [drift, "Fixed weights", 3, ["The old mix was 75% chat and 25% email. Current error rates are 4% for chat and 20% for email. What is current error under old weights?", 2, [
    ["12%", "That assumes equal group sizes."],
    ["16%", "This reverses the weights."],
    ["8%", "Chat contributes three points and email five."],
  ]]],
  [drift, "Missing outcomes", 3, ["In 50 cases, 44 labels reveal five errors. How many pending cases must be wrong for final error to exceed 16%?", 1, [
    ["Three", "Eight errors equal 16%."],
    ["At least four", "Nine of fifty reaches 18%."],
    ["All six", "The threshold is crossed before eleven errors."],
  ]]],
  [rollback, "Incident ownership", 1, ["In a drill the release owner controls rollout and the dispatch lead handles unresolved tickets. Who freezes expansion?", 0, [
    ["Release owner", "This role controls exposure."],
    ["Dispatch lead", "This role arranges manual handling."],
    ["Label reviewer", "Reviewing outcomes supplies evidence for the decision."],
  ]]],
  [rollback, "Routing evidence", 2, ["A direct call to the restored container passes. Which path remains untested?", 2, [
    ["That container's response on the probe", "The call observed this response."],
    ["Whether the container can execute", "It ran successfully."],
    ["The dispatcher's choice of container", "The direct call bypassed routing."],
  ]]],
  [rollback, "Fleet coverage", 2, ["All 30 probes reached replica A in a three-replica pool. What improves recovery evidence most?", 1, [
    ["Triple the probes pinned to A", "This leaves two replicas unobserved."],
    ["Exercise B and C through active routing too", "Each serving worker needs observed checks."],
    ["Inspect the average latency on A", "A fast worker cannot verify its peers."],
  ]]],
  [rollback, "Baseline agreement", 3, ["Control and restored service each make two errors on the same labeled batch but on disjoint cases. Does that establish identical routing?", 0, [
    ["No, four cases differ", "Each error coincides with a correct decision by the other service."],
    ["Yes, total errors match", "Totals conceal which cases changed."],
    ["No, exactly two cases differ", "That counts only one service's errors."],
  ]]],
], [
  [telemetry, "Trace minimization", 1,
    ["A one-day drill ends. The traces have random keys and the policy requires deletion today. Which action fits?", 1, [
      ["Retain them indefinitely for debugging", "Random keys still link events."],
      ["Delete the traces at the deadline", "This closes the agreed join window."],
      ["Replace the keys with customer IDs", "Persistent identifiers increase exposure."],
    ]],
    ["Only responders on duty need stage timings. Which access rule fits the drill?", 2, [
      ["Give all engineers permanent access", "This extends access past the operational need."],
      ["Publish traces after removing names", "Linked event details can remain sensitive."],
      ["Limit access to on-call staff during the drill", "This matches the audience and duration."],
    ]]],
  [telemetry, "Serial timing", 2,
    ["Serial queue, lookup and generation take 8, 42 and 90 ms. End-to-end time is 155 ms. What remains unexplained?", 0, [
      ["15 ms", "The three measured stages total 140 ms."],
      ["23 ms", "This leaves the queue out of the sum."],
      ["65 ms", "This removes only generation."],
    ]],
    ["On a matched serial pair, queue time rises 12 ms, search falls 7 ms and generation rises 4 ms. Other time is fixed. What is the total change?", 2, [
      ["23 ms slower", "Search saved time."],
      ["5 ms slower", "Include the rise in generation too."],
      ["9 ms slower", "12 minus 7 plus 4 gives 9."],
    ]]],
  [drift, "Mix effects", 3,
    ["Simple and complex cases retain error rates of 2% and 12%. Complex share rises from 30% to 60%. How does aggregate error move?", 1, [
      ["It stays fixed", "The group weights changed."],
      ["It rises from 5% to 8%", "The ten-point rate gap applies to 30% more traffic."],
      ["It rises from 2% to 12%", "Those are group rates, and both groups remain present."],
    ]],
    ["Two queues each have 6% error in both periods. Their traffic proportions reverse. What can the reversal alone explain?", 0, [
      ["No change in combined error rate", "Any weighted average of equal rates is 6%."],
      ["A doubling to 12%", "Group rates must be weighted before adding."],
      ["A drop below 6%", "Neither group has a lower rate."],
    ]]],
  [drift, "Delayed labels", 2,
    ["All completed reviews come from the daytime queue. What would best test whether the early estimate generalizes?", 2, [
      ["Calculate another daytime average", "The missing shift stays invisible."],
      ["Count pending reviews as successes", "Pending outcomes are unknown."],
      ["Obtain night outcomes and compare errors by shift", "This checks the unrepresented cases directly."],
    ]],
    ["A report shows 18 correct routes in 20 reviews from 40 tickets. Which summary preserves uncertainty?", 1, [
      ["90% accuracy on all tickets", "Half the outcomes remain unknown."],
      ["90% accuracy on reviewed tickets at 50% coverage", "Both denominators are clear."],
      ["45% accuracy on reviewed tickets", "45% divides known successes by all tickets."],
    ]]],
  [rollback, "Recovery checks", 3,
    ["After restoration every digest matches and timings pass. Two labeled probes differ from the required reference routes. What should the owner do?", 0, [
      ["Keep manual handling and investigate the mismatches", "Behavioral recovery remains unverified."],
      ["Close because deployment identity matches", "Matching identity alone cannot confirm decisions."],
      ["Replace the reference with current outputs", "That erases the independent comparison."],
    ]],
    ["Fresh probes pass after a switch. Earlier requests are still queued against trial. What remains before declaring the backlog safe?", 2, [
      ["Repeat the fresh probes", "These cannot exercise earlier assignments."],
      ["Check the stable image size", "File size says nothing about queued work."],
      ["Inspect pending assignments and divert unresolved work", "Old requests may retain the earlier destination."],
    ]]],
], [
  ["A trial must stop above 8% slow calls. It records six slow calls in 60 while only short tickets have labels and all are correct. Long tickets doubled in share. What should the incident lead report?", 1, [
    ["Wait for long labels before stopping", "The latency breach already warrants a stop."],
    ["Stop on 10% slow calls and investigate the mix while awaiting long labels", "Service failed independently of the incomplete quality evidence."],
    ["Stop for proven quality loss on long tickets", "Their frequency changed but their correctness is unknown."],
  ]],
  ["After a rollback all workers return the stable digest. Matched probes meet the timing budget. The reference missed only case P and the restored route misses only Q. A trace includes raw ticket text. What should the lead do?", 2, [
    ["Close on equal error rates and retain the trace", "Equal rates hide changed cases and raw text violates the logging rule."],
    ["Remove the text and close on matching digests", "The two decision mismatches remain unresolved."],
    ["Keep manual review, investigate P and Q and remove the raw payload", "Both behavioral agreement and trace minimization need repair."],
  ]],
]);

export const diagnostic = [first.diagnostic, second.diagnostic];
export const assessments = {
  "mlops-release": first.assessment,
  "mlops-monitoring": second.assessment,
};

export const writing = [
  {
    id: "write-mlops-release", lesson: manifest,
    prompt: "A team plans to replace a retrieval index while keeping its generator fixed. Draft a release record and a test that could reveal a change in retrieval.",
    example: "Keep the old and new index snapshots with their digests. Record the encoder, generator, prompt and sampling settings for both bundles. Run the same synthetic queries against both indexes and compare returned passages with a reviewed relevance list. Saved routing scores never exercise search.",
    criteria: ["I identified both recoverable index versions and the settings held fixed.", "I ran equivalent queries through retrieval and named a relevance reference.", "I explained why a score replay cannot test search."],
  },
  {
    id: "write-mlops-coverage", lesson: drift,
    prompt: "A desk has 80 tickets. All 64 chat tickets are labeled with four mistakes. The 16 email outcomes are pending. Write a shift handoff with coverage, bounds and a follow-up.",
    example: "We have outcomes for 80% of tickets, all from chat. Total mistakes could range from 4 to 20, so final error could be 5% to 25%. Collect the email outcomes and compare both releases on those same tickets before assessing email quality.",
    criteria: ["I gave coverage and named the missing group.", "I used all 80 tickets for both error bounds.", "I proposed a matched check for the missing group."],
  },
  {
    id: "write-mlops-recovery", lesson: rollback,
    prompt: "A dispatcher sends new work to stable after a failed rollout. One replica has no recent observations and queued requests may still point to trial. Write a reopening checklist for the incident team.",
    example: "The release owner keeps expansion frozen while dispatch staff take unresolved work. Inspect queued assignments and divert any still targeting trial. Send labeled probes through the dispatcher to every replica. Record stable digests, agreement with baseline routes and compliance with the latency limit before reopening.",
    criteria: ["I assigned responsibility for rollout and manual handling.", "I checked pending work and exercised every replica through dispatch.", "I required release identity, route agreement and a service check."],
  },
];
