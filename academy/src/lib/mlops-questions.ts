import type { ObjectiveEvidence } from "./objective-evidence";
import { checks } from "./question-bank.ts";

export const bank = {
  "mlops-manifest": checks("mlops-manifest",
    [[
      "Which release record supports exact recovery?",
      ["Model nickname", "Pinned artifacts and settings", "Last deployment time"], 1,
      ["Names can be reused.", "Both code and decisions depend on these inputs.", "Time alone identifies no bytes."],
    ], [
      "What does a saved digest let you check?",
      ["Artifact identity", "Future accuracy", "File availability"], 0,
      ["Compare it with the retrieved bytes.", "A fingerprint measures no outcomes.", "The bytes may be lost."],
    ]],
    [[
      "A search assistant changes after a nightly rebuild. Weights and prompts match. What should you compare next?",
      ["Browser width", "Log duration", "Index and encoder revisions"], 2,
      ["Presentation does not specify retrieval.", "Retention cannot reconstruct retrieval.", "Different passages can change the answer."],
    ], [
      "A factory raises its rejection cutoff from 40 to 48 inclusive. Which score exposes the change?",
      ["38", "43", "51"], 1,
      ["Both accept this item.", "Only the old rule rejects this item.", "Both reject this item."],
    ]],
    [
      "Why resolve an alias at build time?",
      ["Its target may move", "It guarantees faster serving", "It compresses weights"], 0,
      ["Save the target revision.", "Identity does not ensure speed.", "Naming leaves weights unchanged."],
    ],
  ),
  "mlops-contract": checks("mlops-contract",
    [[
      "What test catches a strict comparison replacing an inclusive cutoff?",
      ["A score far below", "A score at equality", "A score far above"], 1,
      ["Both rules agree below.", "Only the inclusive rule accepts equality.", "Both rules agree above."],
    ], [
      "What should happen when a required score is missing?",
      ["Assume zero", "Infer a value from time", "Reject automatic routing"], 2,
      ["Zero means a measured score.", "Time is outside the contract.", "Use the manual queue."],
    ]],
    [[
      "A meter accepts only integers from 1 to 9 and flags values from 5 inclusive. Which pair tests the decision transition?",
      ["4 and 5", "1 and 9", "5 and 6"], 0,
      ["These straddle the boundary.", "The endpoints miss equality.", "Both are flagged."],
    ], [
      "A new service returns P instead of priority. Scores match. Which test fails?",
      ["Latency budget", "Response vocabulary", "Range validation on input"], 1,
      ["No timing was given.", "The consumer expects a specific label.", "The request is unchanged."],
    ]],
    [
      "Why carry a digest from tests to deployment?",
      ["To generate fresh labels", "To skip input checks", "To promote the tested artifact"], 2,
      ["Outcomes come from observation.", "Requests can still be malformed.", "A rebuild may change behavior."],
    ],
  ),
  "mlops-canary": checks("mlops-canary",
    [[
      "One candidate call out of ten is slow and only seven labels are available. What does the drill require?",
      ["Stop", "Hold", "Continue testing as passed"], 1,
      ["One slow call is allowed.", "Wait for all paired labels.", "Missing outcomes could change the result."],
    ], [
      "Which requests belong in the candidate slow-rate denominator?",
      ["Only slow requests", "Both lanes together", "All eligible candidate calls"], 2,
      ["That forces a rate of one.", "That dilutes candidate failures.", "Keep exposure and failures in one lane."],
    ]],
    [[
      "A translation trial has two timeouts in 25 calls and none in 475 controls. What trial rate belongs on the gate?",
      ["8%", "0.4%", "2%"], 0,
      ["Divide two by 25.", "This pools the two lanes.", "Two is a count here."],
    ], [
      "A new ranker stops at three excess errors. It makes six versus three on a complete matched set. Service passes. What follows?",
      ["Promote", "Wait for service failure", "Stop"], 2,
      ["The quality limit has been met.", "Either stop rule suffices.", "Six minus three reaches the limit."],
    ]],
    [
      "What distinguishes a paired replay from a live split?",
      ["It eliminates label delay", "Both versions see identical cases", "It guarantees future performance"], 1,
      ["Labels may still be pending.", "Pairing controls for case mix.", "Historical cases have limited scope."],
    ],
  ),
  "mlops-telemetry": checks("mlops-telemetry",
    [[
      "Which field joins stages of a single request with minimal content?",
      ["Full prompt", "Random scoped trace ID", "Shared model name"], 1,
      ["The text exposes content.", "The key connects events for a limited time.", "Many requests share one model."],
    ], [
      "What is missing from a single total duration?",
      ["The slow stage", "The end-to-end time", "The unit if labeled ms"], 0,
      ["Instrument each stage.", "The total gives this.", "The label gives milliseconds."],
    ]],
    [[
      "A serial invoice pipeline takes 240 ms. Parsing takes 40, lookup 70 and scoring 90. What remains unattributed?",
      ["70 ms", "0 ms", "40 ms"], 2,
      ["Lookup already accounts for 70.", "The parts total only 200.", "Subtract 200 from 240."],
    ], [
      "Two searches run simultaneously for 80 ms each. How much wall time does this fully overlapping pair add?",
      ["160 ms", "80 ms", "40 ms"], 1,
      ["That counts the interval twice.", "Both finish at the same time.", "Parallel calls still take 80 ms each."],
    ]],
    [
      "How can a retry be counted separately from the original request?",
      ["Add an attempt number to a shared request key", "Use only an hourly total", "Use the prompt as a key"], 0,
      ["Group attempts by the request.", "Totals hide retries.", "Text exposes content and can repeat."],
    ],
  ),
  "mlops-drift": checks("mlops-drift",
    [[
      "What does a shift toward long inputs directly establish?",
      ["Model degradation", "Label corruption", "Changed input mix"], 2,
      ["Quality needs outcome evidence.", "The shift alone says nothing about label integrity.", "The observed distribution changed."],
    ], [
      "The long share rises from 15% to 40%. What is the increase in points?",
      ["25", "40", "55"], 0,
      ["Subtract the old percentage.", "That is the final share.", "That adds the shares."],
    ]],
    [[
      "A scanner misses 10% of dim images and no bright ones. Dim share doubles from 20% to 40%. What overall miss rate follows at fixed slice rates?",
      ["10%", "4%", "2%"], 1,
      ["This applies only to dim cases.", "Multiply 0.4 by 0.1.", "That uses the previous mix."],
    ], [
      "Of 20 parcel predictions, 15 have labels and three are wrong. What is the highest possible final error rate?",
      ["20%", "15%", "40%"], 2,
      ["This uses labeled cases only.", "That assumes all pending cases are correct.", "Eight of twenty could be wrong."],
    ]],
    [
      "Which comparison best isolates a version change from a mix shift?",
      ["Both versions on the same labeled cases", "Separate weeks with different customers", "Only the current prediction histogram"], 0,
      ["Matched cases hold observed mix fixed.", "Customers and version both vary.", "Predictions omit outcomes."],
    ],
  ),
  "mlops-rollback": checks("mlops-rollback",
    [[
      "What verifies the recovery target actually answered?",
      ["A switch command completed", "The active endpoint returned the saved stable digest", "The old file still exists"], 1,
      ["A worker may lag.", "Compare each served identity to the independent reference.", "Storage does not show routing."],
    ], [
      "What should happen if recovery verification fails in the drill?",
      ["Resume all traffic", "Remove the failed probe", "Keep manual routing active"], 2,
      ["Users could encounter the fault.", "The failure is relevant evidence.", "Keep the incident open."],
    ]],
    [[
      "A warehouse restores a classifier. All routes agree but one worker reports the trial digest. What should the lead do?",
      ["Isolate the worker and repeat checks", "Close on route agreement", "Update the reference to trial"], 0,
      ["The wrong release still serves requests.", "Easy cases can agree across versions.", "This hides the fault."],
    ], [
      "A restored translator returns the right revision and passes timing. Two required reference labels are missing. Which claim remains open?",
      ["Observed release identity", "Complete quality recovery", "Observed timing compliance"], 1,
      ["The returned revision is known.", "Missing judgments prevent a full comparison.", "Timing was measured."],
    ]],
    [
      "Which probe tests whether the dispatcher actually switched?",
      ["Call the stable function directly", "Read the saved manifest", "Send a request through the active endpoint"], 2,
      ["This bypasses routing.", "This shows only intent.", "Inspect the serving digest and decision together."],
    ],
  ),
  "mlops-image": checks("mlops-image",
    [[
      "Which test reveals a hidden laptop dependency?",
      ["Run the local script", "Start the image without mounts", "Inspect the image tag"], 1,
      ["Local files could satisfy missing dependencies.", "A clean start exposes missing packaged files.", "The tag identifies no runtime behavior."],
    ], [
      "Which record identifies the packaged output?",
      ["Base digest", "Source directory", "Final image digest"], 2,
      ["Application files also affect the output.", "A directory can change after testing.", "The output fingerprint covers the packaged image."],
    ]],
    [[
      "A forecast worker needs zones.csv at startup. The file enters the build context but no instruction installs it. What should change?",
      ["Copy it into the expected path", "Rename the release tag", "Increase the startup timeout"], 0,
      ["Stage and install the file where the worker looks.", "A new tag points to the same missing content.", "Waiting cannot supply an absent file."],
    ], [
      "A translation build needs two dictionaries. The same directory holds private transcripts. What keeps transcripts away from a remote builder?",
      ["Delete them after the build", "Stage only required inputs before sending", "Leave them out of the entrypoint"], 1,
      ["The transfer would already have occurred.", "The builder receives only the selected inputs.", "Startup instructions do not limit the build context."],
    ]],
    [
      "An inclusive alert cutoff is 30. Which input catches a strict comparison?",
      ["29", "31", "30"], 2,
      ["Both comparisons reject 29.", "Both comparisons accept 31.", "Only the inclusive rule accepts equality."],
    ],
  ),
  "mlops-delivery": checks("mlops-delivery",
    [[
      "Which evidence qualifies a bundle for the drill?",
      ["All required checks pass on that digest", "Each job has passed sometime", "One check passes on the newest tag"], 0,
      ["The results cover the exact proposed release.", "Old results may describe another bundle.", "A partial run leaves required behavior untested."],
    ], [
      "A required job has no result. What should delivery do?",
      ["Treat silence as success", "Keep the current release active", "Rebuild and deploy immediately"], 1,
      ["An absent report gives no test outcome.", "Wait for a passing result on the target.", "The replacement also needs its own tests."],
    ]],
    [[
      "A warehouse model passes load tests on X and schema tests on Y. Both are mandatory. What additional evidence qualifies Y?",
      ["Another schema pass on Y", "A schema pass on X", "A load pass on Y"], 2,
      ["The schema result for Y already exists.", "That completes X instead of Y.", "This completes both required checks on Y."],
    ], [
      "A speech service tested bundle K. A late upload changes the nightly alias to L. Which rollout preserves the verified target?",
      ["Request K by digest and probe its identity", "Request nightly by name", "Rebuild from the same branch"], 0,
      ["The probe checks the actual serving revision.", "The alias now selects untested L.", "The branch and build inputs may have moved."],
    ]],
    [
      "Why test startup without a developer mount?",
      ["To measure future demand", "To expose missing packaged files", "To check label quality"], 1,
      ["A startup probe cannot estimate traffic.", "A mount could mask an incomplete image.", "Startup does not compare predictions with labels."],
    ],
  ),
  "mlops-spans": checks("mlops-spans",
    [[
      "What sets the earliest join when both branches are required?",
      ["First completion", "Sum of durations", "Later completion"], 2,
      ["One dependency is still outstanding.", "This counts shared time twice for overlapping work.", "Both results are available at that instant."],
    ], [
      "How do you distinguish retries in one trace?",
      ["Separate span IDs under the trace key", "A shared span ID for every attempt", "Save the original prompt"], 0,
      ["Each attempt has an identity while retaining the link.", "Repeated IDs obscure attempt boundaries.", "Content adds exposure without identifying attempts."],
    ]],
    [[
      "A map loads tiles from 5 to 65 ms and labels from 5 to 80 ms. Rendering takes 25 ms after both. When does it finish?",
      ["90 ms", "105 ms", "165 ms"], 1,
      ["This starts rendering before labels arrive.", "The later finish is 80, then add 25.", "This adds both overlapping durations to setup and rendering."],
    ], [
      "Two invoice checks end at 42 and 56 ms. The second finishes 20 ms earlier after tuning. How much sooner can their join start?",
      ["14 ms", "20 ms", "6 ms"], 0,
      ["The join moves from 56 to 42.", "The first check now limits the improvement.", "Six is the new gap between finishes."],
    ]],
    [
      "A serial trace totals 120 ms with 95 ms accounted for. What should the log show?",
      ["25 ms of retrieval", "A 95 ms request", "25 ms unattributed"], 2,
      ["No evidence identifies the missing stage.", "The measured total remains 120.", "Record the gap before investigating its source."],
    ],
  ),
  "mlops-index": checks("mlops-index",
    [[
      "Which evidence supports an index switch?",
      ["Equal row counts", "Matched encoders, reconciled changes and passing probes", "Equal vector lengths"], 1,
      ["A missing and an obsolete row can cancel out.", "This checks compatibility, freshness and behavior.", "Coordinates can change meaning at fixed width."],
    ], [
      "Why keep the fallback synchronized?",
      ["To avoid reviving removed content", "To raise vector dimensions", "To guarantee a faster query"], 0,
      ["An old snapshot can undo a deletion.", "Applying edits does not resize the encoder.", "Freshness alone predicts no latency gain."],
    ]],
    [[
      "A parts catalog expects keys J, K and M. The copy lists J, L and M. What reconciles membership?",
      ["Append K only", "Drop L only", "Remove L and add K"], 2,
      ["Obsolete L would remain searchable.", "Required K would still be absent.", "This resolves both set differences."],
    ], [
      "A museum requires five target hits and no withdrawn exhibits. Every target appears but one pair also includes a withdrawn exhibit. What follows?",
      ["Switch immediately", "Block and verify removal", "Count four hits and switch"], 1,
      ["The forbidden-result condition failed.", "Check the removal and rerun the probes.", "All targets appeared and a separate rule failed."],
    ]],
    [
      "Which stored setting helps reproduce a semantic search after a rebuild?",
      ["The encoder revision", "The dashboard color", "The total number of calls"], 0,
      ["The encoder defines how inputs become vectors.", "Display settings leave the search unchanged.", "Traffic totals do not identify the representation."],
    ],
  ),
  "mlops-grounding": checks("mlops-grounding",
    [[
      "Which denominator measures success given a retrieval hit?",
      ["All questions", "All factual responses", "Answerable rows with the required evidence retrieved"], 2,
      ["This measures end-to-end exposure instead.", "Some claims may follow retrieval misses.", "Restrict the comparison to cases where the evidence arrived."],
    ], [
      "An answerable case lacks its guide and the assistant declines. How does it score?",
      ["Retrieval miss and unresolved task", "Retrieval hit and successful task", "Unsupported factual promise"], 0,
      ["The response avoids guessing but the request remains open.", "The required evidence never arrived.", "Declining makes no factual promise."],
    ]],
    [[
      "A travel bot finds evidence on six of eight answerable questions. Five hits lead to supported answers. Which fraction scores success given a hit?",
      ["5/8", "5/6", "6/8"], 1,
      ["That uses all answerable cases.", "Five successes came from the six opportunities with evidence.", "This is retrieval coverage."],
    ], [
      "A library bot resolves seven of ten answerable requests. It correctly declines two of three unanswerable ones and invents a date on the third. What is total success?",
      ["7/10", "10/13", "9/13"], 2,
      ["This omits all unanswerable cases.", "One decline was replaced by an invented date.", "Seven resolved cases plus two correct declines pass."],
    ]],
    [
      "Why compare releases on the same fixed cases?",
      ["To hold question mix constant", "To ensure identical outputs", "To prove production reliability"], 0,
      ["Case difficulty then stays paired across versions.", "Generation may still vary on repeated runs.", "Small synthetic sets leave real traffic untested."],
    ],
  ),
};

export const evidence: Record<string, ObjectiveEvidence[]> = {
  "mlops-manifest": [{
    objective: "mlops-manifest", recallItem: "mlops-manifest-recall-1", transferItem: "mlops-manifest-transfer-1",
    artifact: "A pair of release manifests.",
    criterion: "Record immutable identifiers, isolate the changed setting and test for unexpected substitutions.",
    project: { project: "mlops-rehearsal", criterion: "release" },
  }],
  "mlops-contract": [{
    objective: "mlops-contract", recallItem: "mlops-contract-recall-1", transferItem: "mlops-contract-transfer-1",
    artifact: "A serving contract test matrix.",
    criterion: "Check a valid equality, its neighbor and explicit rejection cases for each version.",
    project: { project: "mlops-rehearsal", criterion: "contract" },
  }],
  "mlops-canary": [{
    objective: "mlops-canary", recallItem: "mlops-canary-recall-1", transferItem: "mlops-canary-transfer-1",
    artifact: "A decision table for a limited rollout.",
    criterion: "Use lane-specific counts, enforce stop precedence and hold incomplete comparisons.",
    project: { project: "mlops-rehearsal", criterion: "signals" },
  }],
  "mlops-telemetry": [{
    objective: "mlops-telemetry", recallItem: "mlops-telemetry-recall-1", transferItem: "mlops-telemetry-transfer-1",
    artifact: "An event schema and timing trace.",
    criterion: "Specify scoped correlation keys, stage times, release identity, exclusions and retention.",
    project: { project: "mlops-rehearsal", criterion: "signals" },
  }],
  "mlops-drift": [{
    objective: "mlops-drift", recallItem: "mlops-drift-recall-1", transferItem: "mlops-drift-transfer-1",
    artifact: "A mix and quality scorecard.",
    criterion: "Report percentage-point movement, label coverage and within-slice errors against a matched baseline.",
    project: { project: "mlops-rehearsal", criterion: "quality" },
  }],
  "mlops-rollback": [{
    objective: "mlops-rollback", recallItem: "mlops-rollback-recall-1", transferItem: "mlops-rollback-transfer-1",
    artifact: "A recovery log and escalation decision.",
    criterion: "Record the trigger, restore the complete release, detect stale responses and define a safe fallback.",
    project: { project: "mlops-rehearsal", criterion: "recovery" },
  }],
  "mlops-image": [{
    objective: "mlops-image", recallItem: "mlops-image-recall-1", transferItem: "mlops-image-transfer-1",
    artifact: "A container build audit.",
    criterion: "Identify staged files and pinned inputs, then record boundary probes against the final image without host mounts.",
    project: { project: "mlops-rehearsal", criterion: "release" },
  }],
  "mlops-delivery": [{
    objective: "mlops-delivery", recallItem: "mlops-delivery-recall-1", transferItem: "mlops-delivery-transfer-1",
    artifact: "A promotion gate with negative tests.",
    criterion: "Block missing, mismatched and failed checks and pass the tested digest to the limited rollout.",
    project: { project: "mlops-rehearsal", criterion: "contract" },
  }],
  "mlops-spans": [{
    objective: "mlops-spans", recallItem: "mlops-spans-recall-1", transferItem: "mlops-spans-transfer-1",
    artifact: "A parallel trace and budget prediction.",
    criterion: "Compute overlap, identify the limiting branch and recompute the join after an intervention.",
    project: { project: "mlops-rehearsal", criterion: "signals" },
  }],
  "mlops-index": [{
    objective: "mlops-index", recallItem: "mlops-index-recall-1", transferItem: "mlops-index-transfer-1",
    artifact: "A shadow index migration decision.",
    criterion: "Check compatible revisions, contiguous updates, forbidden results and target hits on a fixed query set.",
    project: { project: "mlops-rehearsal", criterion: "release" },
  }],
  "mlops-grounding": [{
    objective: "mlops-grounding", recallItem: "mlops-grounding-recall-1", transferItem: "mlops-grounding-transfer-1",
    artifact: "A paired answer evaluation.",
    criterion: "Compute answerable retrieval coverage, conditional success and full task success while flagging unsupported claims.",
    project: { project: "mlops-rehearsal", criterion: "quality" },
  }],
};
