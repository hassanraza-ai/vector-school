import type { Fieldwork } from "./types.ts";

export const guides: Record<string, Fieldwork> = {
  agents: {
    role: "Agent engineers decide how software can delegate work between models, tools and people. A production planner might propose a print job while a separate operator checks approval and submits it. Someone has to decide what happens when the printer accepts a job but the reply disappears.",
    firstBuild: "Draw three columns for proposals, approvals and printer receipts. Give one poster a job ID and carry it across all three columns. Cover the receipt and ask which facts the operator can still prove.",
    dailyWork: "Inspect the tool definitions a client discovers through the Model Context Protocol (MCP). Compare their input schemas with yesterday’s versions, replay a saved proposal and check the result against the printer queue. Keep the approval rules in the application.",
    evaluation: "Reconcile intended jobs with actual queue entries. Count missing jobs, duplicate prints and unapproved changes separately. Check that the operator reports an uncertain outcome until it has a matching receipt.",
    pitfalls: [
      "A quantity can satisfy an integer schema and still exceed the approved order. Bind approval to the exact job and quantity.",
      "Generating a fresh job ID on every retry makes a repeated request look like new work. Keep the ID stable across restarts."
    ],
    exercise: {
      title: "Recover a missing print receipt",
      setup: "An empty mock print server advertises a submit tool requiring a text ID and a positive integer copy count. Only the operator may submit. Staff approve P for 12 copies and Q for 8. The server stores each new job before replying. An identical repeat returns the original receipt without printing again. A changed count under the same ID returns a conflict. Five requests arrive in order. The planner submits P for 12. The operator submits P for 12 and loses the reply after storage, then tries P for 14, P for 12 and Q for 8. All other replies arrive.",
      tasks: [
        "Check each request against the schema, caller role and approval. Record which requests reach the server.",
        "Track the queue and the operator’s confirmed copy count after each request. Identify the instant when they first disagree.",
        "Calculate the total copies if the server instead prints on every accepted submission. Keep the application checks unchanged."
      ],
      result: "Three calls reach the server. Two jobs produce 20 copies. Without duplicate protection the same calls produce 32.",
      explanation: "All five requests have valid fields. Block the planner and the unapproved increase locally. After the lost reply the queue contains 12 copies while the operator has confirmed zero. The increase changes neither count. Repeating P recovers its receipt, bringing both counts to 12. Q adds eight to each. A server that prints twice for P adds an extra 12 copies even though the operator followed the same plan.",
      extension: "Let the server forget old IDs overnight. Design a morning reconciliation step for an unresolved job when the operator can inspect yesterday’s queue.",
      extensionAnswer: "Before retrying P, check yesterday’s final queue for its ID and approved count. One entry for 12 copies confirms acceptance. Save the queue reference and skip submission. If P is absent, resubmit once only after confirming the log is complete, no earlier request can still arrive and approval remains valid. If the count differs, multiple entries appear or the evidence is incomplete, hold P for staff review."
    },
    portfolio: [
      "Build a local MCP tool listing fixture and a client that checks required fields. Replay a renamed quantity field and verify that the client stops before submission.",
      "Implement a durable receipt ledger. Interrupt the mock server just after saving P, restart it and replay P twice. Assert one queue entry and identical receipts.",
      "Write an operator reconciliation report. Load saved approvals and a queue containing one extra job and one missing job. A fresh run must name both discrepancies without submitting anything."
    ]
  },
  robotics: {
    role: "Robotics researchers teach machines to choose actions from observations. A camera rig might learn when to take a quick picture and when to wait for vibration to settle. The reward has to reflect the value of a usable picture as well as the time spent waiting.",
    firstBuild: "Make a paper simulator with four scene cards. Write a reward for each camera setting on the back of every card. Flip a coin to choose a setting, reveal only its reward and keep a running average.",
    dailyWork: "Compare simulated sensor traces with recorded observations. Check timestamps, vary one source of delay and inspect the first frame where the chosen action changes. Reserve some recordings for evaluating a frozen controller.",
    evaluation: "Compare usable images per minute and blur rates against a fixed setting on the same scenes. Report results by vibration level and across training seeds. Keep simulated results separate from measurements on a device.",
    pitfalls: [
      "A simulator can reveal vibration before a physical sensor would report it. Delay the observation in replay and check whether the advantage survives.",
      "Scoring only successful captures lets a policy hide difficult scenes by waiting forever. Charge for elapsed time and count unfinished attempts."
    ],
    exercise: {
      title: "When a camera should slow down",
      setup: "A simulated rig chooses once per scene. Its adjustable parameter z starts at zero. The probability p of a quick shot is 1 divided by (1 + exp(−z)), initially 0.5. Encode quick as 1 and wait as 0. For each shot multiply (reward minus a fixed baseline of 2) by (action code minus p). Add 0.4 times the mean of those products to z after the batch. Four sampled actions are quick, quick, wait, wait. The ideal simulator awards 6, 6, 3, 3. A replay with vibration changes only the second reward to −2.",
      tasks: [
        "Calculate all four products for the ideal simulator using the starting probability throughout.",
        "Start again at zero for the vibration replay. Compute both updated parameters and decide which makes quick shots more likely.",
        "Compare the average rewards for quick shots and waits in each batch. Explain whether the updates agree with those comparisons."
      ],
      result: "The ideal batch raises z to 0.30. Vibration reverses the update and lowers z to −0.10.",
      explanation: "The ideal products are 2, 2, −0.5 and −0.5. Their mean of 0.75 gives a step of 0.30. Vibration replaces the second 2 with −2, lowering the mean to −0.25. Quick shots average six points in the first batch and two in the second. Waiting earns three in both. This policy gradient shifts probability toward the better observed action, but four samples give little evidence about future scenes.",
      extension: "Find the second quick reward that makes the update zero. Then repeat the calculation with a different fixed baseline and explain why the balanced action counts matter.",
      extensionAnswer: "Call the second reward r. At p = 0.5 and baseline 2, the products sum to 2 + (r − 2)/2 − 0.5 − 0.5 = r/2. The update is 0.4 × (r/2) / 4 = 0.05r, so r = 0. With baseline 4 and r = 0 the products are 1, −2, 0.5 and 0.5, again summing to zero. Two quick shots and two waits make the action offsets sum to zero, cancelling any fixed baseline. With unequal counts at p = 0.5, the baseline can change this batch’s update."
    },
    portfolio: [
      "Build a one-step camera simulator. Replay a saved action sequence under both reward tables and assert the two updates above to six decimal places.",
      "Give the controller one parameter per observed vibration level. Train separate versions with fixed and randomized vibration. Save seeds and learning curves. A rerun should reproduce each final probability and the number of shots attempted.",
      "Prepare a transfer report using held-out scene traces with both current and one-frame-old vibration readings. Replay both frozen controllers and a fixed wait rule. Report every missed capture and label synthetic traces explicitly."
    ]
  },
  edge: {
    role: "Edge engineers run models close to the sensors that produce their inputs. In a field recorder, a local classifier can mark bird calls while the device stays offline. The recorder must keep sampling even while the model processes a difficult sound.",
    firstBuild: "Write eight sound levels on cards. Slide a four-card window forward two cards at a time and flag each window whose mean exceeds five. Compare the three answers with a program that receives one sample at a time.",
    dailyWork: "Replay a known recording through the device pipeline. Compare the samples, features and model scores against a reference implementation. Timestamp window completion and output delivery so a slow feature extractor shows up in the trace.",
    evaluation: "Measure missed calls, false alerts per recording hour, dropped windows and the delay from the last sample to each result. Check memory during simultaneous capture and inference. Report battery measurements separately from timing estimates.",
    pitfalls: [
      "A circular buffer can overwrite samples while a classifier reads them. Track window IDs and compare each captured window with its original samples.",
      "A fast average inference time can hide bursts of queued work. Check every result against its own deadline."
    ],
    exercise: {
      title: "Catch a late bird call",
      setup: "Five audio windows become ready at 0, 20, 40, 60 and 80 ms. One idle processor takes them in order without interruption. Each window stays available until processed. Feature extraction and inference together take 28, 15, 28, 15 and 15 ms respectively. A result must arrive within 30 ms of its window becoming ready, including time in the queue. Finishing exactly on the deadline counts as success.",
      tasks: [
        "Start each window at the later of its ready time and the previous finish. List all start and finish times.",
        "Calculate each result’s delay and identify missed deadlines. Compare the delays with the individual processing times.",
        "An optimization shortens only the first window. Find the smallest whole number of milliseconds it must save to meet every deadline in this trace."
      ],
      result: "Only window three misses, by one millisecond. Saving one millisecond on the first window fixes this trace.",
      explanation: "The starts are 0, 28, 43, 71 and 86 ms. Results arrive at 28, 43, 71, 86 and 101 ms. Subtracting ready times gives delays of 28, 23, 31, 26 and 21 ms. Window three waits three milliseconds before its 28 ms run. Saving one millisecond at the start moves every finish forward by one because the processor never runs out of work. The third result now lands exactly at 70 ms.",
      extension: "Repeat the five processing times continuously at the same arrival interval. Compare work per cycle with elapsed time. Would a one-time startup improvement keep the queue bounded?",
      extensionAnswer: "From the first arrival to the next cycle’s first arrival, five intervals of 20 ms provide 100 ms of processor time. Each cycle needs 28 + 15 + 28 + 15 + 15 = 101 ms. With one processor and no dropped windows, unfinished work grows by 1 ms per cycle. Saving 1 ms at startup clears the first cycle only. Saving it every cycle would keep this exact trace bounded with no spare capacity."
    },
    portfolio: [
      "Implement a streaming window reader. Feed the same numbered samples in singletons and irregular chunks. Assert that both runs match a batch reference across two buffer wraparounds.",
      "Build a queue simulator with a configurable waiting limit. Replay the five windows, then overload it. Check that completed and dropped IDs account for every arrival after the queue drains.",
      "Package a device replay procedure with a fixed sample file and expected predictions. Run it offline on a local target, record the hardware and runtime, and explain every disagreement with the reference. Identify any simulated timings."
    ]
  }
};
