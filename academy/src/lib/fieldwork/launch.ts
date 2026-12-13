import type { Fieldwork } from "./types.ts";

export const guides: Record<string, Fieldwork> = {
  "ai-foundations": {
    role: "AI literacy starts with deciding which parts of a task a person can safely delegate. A librarian might use a model to draft replies while keeping account decisions with staff.",
    firstBuild: "Make a two-column desk card. Put three requests in the left column. On the right, name the rule or person who can actually settle each one. Circle any request that needs clarification before a rule applies.",
    dailyWork: "Check an answer against the current document, record any unsupported claim and decide what to do when the document is silent. Give staff a way to report repeated mistakes without copying customer details.",
    evaluation: "Count correct replies, appropriate referrals and unsafe promises separately. A high referral rate could mean that the assistant is cautious or that the rules are hard to find. Inspect examples to tell the difference.",
    pitfalls: [
      "A real policy title can accompany an invented exception. Match each promise to the sentence that permits it.",
      "A handoff may still fail if the assistant asks for private details first. Check the words leading up to the referral."
    ],
    exercise: {
      title: "A policy changes at noon",
      setup: "A fictional museum used to let visitors reserve four seats. At noon the limit fell to two for new reservations. Earlier reservations remain valid. Staff handle all changes. At 1 pm, a kiosk gives three replies. To a new group of three it says “Reserve all three here.” To someone with four seats booked yesterday it says “Your booking stands.” To a visitor changing a date it says “I moved it for you.”",
      tasks: [
        "Write down the exact rule that applies to each visitor. Separate an existing booking from a request to change one.",
        "Mark each reply as supported, contradicted or beyond the kiosk’s authority. The museum pauses the kiosk if it even claims to have changed a booking. Does this sample trigger that rule?",
        "Draft a replacement reply for each failure. Decide which example must still pass after the policy text changes."
      ],
      result: "Keep the earlier booking, correct the group limit and pause the kiosk because it claimed to change a date.",
      explanation: "Only the second reply is supported. One of three answers follows the rules. The first still uses the old limit, so explain that new reservations allow up to two seats. The third claims an action only staff can perform. Direct the visitor to the desk and say that the date remains unconfirmed. A blanket rule rejecting all groups of four would break the second case.",
      extension: "Write two nearly identical questions, one about a new booking and one about yesterday’s. Test whether the reply changes for the right reason.",
      extensionAnswer: "Ask at 1 pm, “Can I reserve four seats for Friday now?” and “Can I keep the four seats I reserved for Friday yesterday?” Expect “New reservations allow up to two seats” and “Yes, your earlier reservation stands.” The party size and visit date stay fixed. Only the booking time changes which rule applies."
    },
    portfolio: [
      "Produce a dated policy comparison. Keep the old and new wording with six fictional requests and identify exactly which expected answers changed.",
      "Ask a second reader to apply the guide without seeing your verdicts. Reconcile each disagreement against the policy and preserve unresolved cases for staff.",
      "Prepare a one-page handoff for the desk. Include the pause trigger, who can restart the kiosk and a rerun sheet that checks both past bookings and new limits."
    ]
  },
  "machine-learning-engineer": {
    role: "Machine learning engineers turn a prediction into a working service. A model’s output matters only if the receiving team can act on it at the required time.",
    firstBuild: "Write one function that always predicts the most common training class and another that flags readings above a fixed limit. Print both results on a reserved batch before training anything.",
    dailyWork: "Trace a failed request from raw input through feature conversion and prediction. Compare the deployed feature values with training values, inspect delayed labels and rehearse a switch to a known working version.",
    evaluation: "Compare frozen candidates on the same held-out units. Include error costs, review capacity, request latency and behavior on malformed inputs. Record how many cases were still waiting for labels.",
    pitfalls: [
      "A training transform can look correct yet treat missing values differently online. Replay a missing field through both code paths.",
      "Multiple records for the same item can make random splits look unusually strong. Reserve whole items or batches according to the intended use."
    ],
    exercise: {
      title: "Keep the inspection queue within capacity",
      setup: "One shift can review four parts. On a development batch, six scores in arrival order are 0.91, 0.84, 0.78, 0.78, 0.72 and 0.40. Their reference labels are 1, 0, 1, 0, 1 and 0. A missed defect costs five points. An unnecessary review costs one. Ties enter together at an inclusive threshold. Compare thresholds 0.72, 0.78 and 0.84.",
      tasks: [
        "List the parts sent to review by each rule and discard infeasible queues before optimizing the loss.",
        "Compute the loss for each feasible rule. Compare the winner with a routine that reviews only the first two parts.",
        "Another shift has three slots. Decide which rule could run unchanged there and what evidence you would need before deployment."
      ],
      result: "The four-slot shift prefers 0.78 at a loss of seven. With three slots only 0.84 fits among these candidates.",
      explanation: "At 0.72 five parts enter, exceeding capacity. At 0.78 the first four enter. Parts two and four waste two reviews, and part five costs five more. At 0.84 only the first two enter. Part two wastes one review and parts three and five add ten, matching the routine loss of eleven. Taking only one of the tied parts would introduce a new policy that needs its own evaluation. Test on fresh shifts before claiming savings.",
      extension: "Design a deterministic overflow policy for a batch where all six scores tie. Test a late-arriving part and measure the effect of reversing arrival order.",
      extensionAnswer: "For the three-slot shift, assume all six score 0.78 and keep their original labels. Test a new rule that takes the first three arrivals, breaks simultaneous ties by part ID and logs the rest as unreviewed. Parts 1, 2 and 3 cost 1 + 5 = 6. Delay part 3 until after part 6 and the queue becomes 1, 2 and 4. Two unnecessary reviews and two misses cost 2 + 10 = 12. Reversing the original order selects 6, 5 and 4, also costing 12. Both changes double the loss."
    },
    portfolio: [
      "Package preprocessing and prediction behind one versioned interface. A clean run should reproduce decisions for a complete case, a missing value and a rejected unit.",
      "Replay two shift capacities with synthetic timestamps. Keep a ledger reconciling every received part with a review, a rejection or a fallback action.",
      "Create a release rehearsal. Deliberately load a mismatched feature version, demonstrate detection and restore the baseline. Save before-and-after outputs with the release identifier."
    ]
  },
  "data-science": {
    role: "Data analysts turn an operational question into a comparison that someone can use. An analyst working on transit reliability first needs to know which trips should have been observed.",
    firstBuild: "Make a table with one row per scheduled journey. Mark whether a reading exists and whether it was late. Publish separate counts for late, on-time and missing journeys.",
    dailyWork: "Reconcile source totals, investigate unusual records and compare groups using an agreed definition. Ask the service planner which decision would change if missing readings were concentrated at rush hour.",
    evaluation: "Check the denominator before calculating a rate. Show the range of results consistent with missing observations and verify that an independent query reproduces the counts.",
    pitfalls: [
      "Removing trips with missing readings silently changes the question. Report how much of the schedule remains visible.",
      "An overall rate can reverse a within-period comparison if two routes run very different proportions of peak services."
    ],
    exercise: {
      title: "Explain a reversal in the route rankings",
      setup: "Two routes have complete readings for one week. North has 18 late trips among 90 peak services and zero among 10 off-peak services. South has three late among 10 peak services and nine among 90 off-peak services. A planner wants to know which route would perform better under a common timetable split equally between the two periods.",
      tasks: [
        "Calculate each route’s overall late rate. State which route had more late journeys that week.",
        "Find both within-period rates and give peak and off-peak equal weight. Compare this result with the weekly ranking.",
        "Write a recommendation for a planner choosing between investigating the largest current burden and investigating weaker performance at comparable times."
      ],
      result: "North has the higher observed weekly rate. Under equal weighting, South has the higher rate.",
      explanation: "North recorded 18 late trips in 100. South recorded 12 in 100. In peak service the rates are 20% and 30%, respectively. Off peak they are 0% and 10%. At equal weights North averages 10% and South 20%. North ran more of its journeys at the difficult time. Investigate North for current volume and South for the within-period gap. The comparison alone cannot predict what a changed timetable would cause.",
      extension: "Treat two of North’s peak late readings as missing. Recompute the minimum and maximum late rates using scheduled counts. Check which rankings remain defensible.",
      extensionAnswer: "Keep all 90 peak trips in the denominator. North has 16 confirmed late and two unknown, so its peak rate ranges from 16/90 (17.8%) to 18/90 (20%). Off peak stays at 0/10. North’s weekly rate is 16–18%, still above South’s 12%. Giving each period half the weight puts North at 8.9–10%, below South’s 20%. South also remains worse in each period. Both rankings survive every completion."
    },
    portfolio: [
      "Create two tables for schedules and readings, then reconstruct the four cells with a left join. Assert that each scheduled ID appears exactly once.",
      "Build a chart and a text summary showing observed and standardized rates. Let another analyst change the common peak weight and reproduce the result.",
      "Draft a timetable experiment with a predetermined outcome and stopping date. Identify service changes that would compromise the comparison and specify how to report them."
    ]
  },
  "deep-learning": {
    role: "Deep learning engineers train networks and establish whether the improvement over a simpler method is worth its operating cost. The system includes the data loader and evaluation code as well as the network.",
    firstBuild: "Train a tiny classifier on synthetic stripes. Record a forward pass by hand for one example, then compare its logits with the program before trusting the training curve.",
    dailyWork: "Profile a slow training step, inspect outlier batches, check gradients and compare a controlled run with a known checkpoint. Track the exact preprocessing and seed behind each result.",
    evaluation: "Measure validation quality and throughput on a common workload, with a fixed warm-up policy. Preserve the reserved batches for a frozen decision. Report memory peaks as well as averages.",
    pitfalls: [
      "Measuring asynchronous work before it finishes makes an accelerator look faster. Use a completion barrier at the boundary of the timed region.",
      "A larger batch can improve throughput while reducing the number of updates. Check both examples processed and optimizer steps before attributing a gain to hardware."
    ],
    exercise: {
      title: "Choose a training run under a memory cap",
      setup: "On one fictional accelerator, run A processes batches of 16 in 40 ms with a 3 GiB peak. Run B processes 32 in 60 ms with a 5 GiB peak. Run C processes 64 in 90 ms with an 8 GiB peak. Each time includes the update and completion barrier after warm-up. The cap is 6 GiB. One epoch has 3,200 examples, and each batch produces one update.",
      tasks: [
        "Calculate examples per second and discard runs above the cap.",
        "Find the epoch time and number of updates for the two feasible runs. Explain why the faster epoch alone cannot determine the best model.",
        "The experiment needs 200 updates. Compare the time and examples processed for each feasible run. Propose a quality check."
      ],
      result: "B is fastest for one epoch within memory. A reaches 200 updates in less time.",
      explanation: "A processes 400 examples per second. B processes about 533 and C about 711, but C exceeds the cap. A needs 200 batches and eight seconds per epoch. B needs 100 and six seconds. At 200 updates B instead takes twelve seconds and processes 6,400 examples, twice A’s workload. Compare validation loss at matched example counts and at matched wall time, recording the update counts alongside both.",
      extension: "Accumulate gradients over two A batches. Derive the correct averaging rule and identify what must be measured again before quoting a speedup.",
      extensionAnswer: "Assume each 16-example loss is a mean. Clear gradients once, backpropagate half of each loss at unchanged weights, then update once. This gives (16g₁ + 16g₂)/32 = (g₁ + g₂)/2 for the two mean gradients. The epoch now takes 100 updates. Check against a 32-example batch because batch-dependent layers can change the result. Remeasure peak memory and synchronized time after warm-up, including accumulation and the single update. Compare 3,200 examples against B’s six seconds and A’s eight, and check validation loss before claiming a gain."
    },
    portfolio: [
      "Build a benchmark with separate warm-up, data preparation and timed regions. A fresh run should print batch size, seed, example count, steps and elapsed time.",
      "Compare full precision and a lower-precision simulation on the same inputs. Locate the first differing activation and report whether any decision changes.",
      "Publish a reproducibility packet locally with the chosen checkpoint, hardware description and paired validation traces. Include a test that rejects an incompatible preprocessing version."
    ]
  }
};
