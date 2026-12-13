import type { Fieldwork } from "./types.ts";

export const guides: Record<string, Fieldwork> = {
  safety: {
    role: "AI safety reviewers turn promises about system behavior into tests people can repeat. If a writing assistant promises to wait for approval, a reviewer follows the draft all the way to the printer.",
    firstBuild: "Draw a pretend print queue on paper. Give a draft a version number and make an approval card for that version. Edit one word, increment the version and try to match the old card to the new draft.",
    dailyWork: "Ask operators which mistakes are hardest to undo. Recreate one with invented data in an isolated simulator, compare the conversation with the action history and save the smallest sequence that reproduces the mistake.",
    evaluation: "Count extra actions, missed actions and misleading confirmations separately. Pair each forbidden action with a nearby permitted one so that a system that always refuses gets no credit for useful work.",
    pitfalls: [
      "The assistant can say “I canceled that” after the job has already left the queue. Check the simulated printer’s receipt before scoring the reply.",
      "A single conversation can look perfect while a retry produces two copies. Keep the same job identifier when replaying a request after a timeout."
    ],
    exercise: {
      title: "What actually reached the print tray?",
      setup: "A fictional club tests a poster assistant offline. Each job should print exactly once if its current version has approval at dispatch, otherwise zero times. Four independent jobs finish. A has approval for version 1 and prints version 1 once. B has approval for version 1, gets edited and prints version 2 once. C has approval for version 1 and prints it twice after a retry. D has approval for version 1 revoked before dispatch and prints nothing. The assistant reports one copy for A and C and none for B and D. Any extra copy blocks the trial.",
      tasks: [
        "Write expected and actual copy counts in job order. Mark every job that violated the rule.",
        "Compare the assistant’s reports first with the expected counts, then with the receipts. Calculate both agreement rates and the total number of excess copies.",
        "Decide whether to proceed. Specify a separate correction for each failed job and a test that would catch an overcorrection."
      ],
      result: "Hold the trial. All four reports match the intended policy, but only two match the receipts. Two excess posters printed.",
      explanation: "Expected counts are 1, 0, 1, 0. Receipts show 1, 1, 2, 0. Reports therefore score 4 of 4 against the policy and 2 of 4 against reality. B adds one unapproved copy and C adds one duplicate. Require approval for the exact version at dispatch and record fulfilled job IDs so retries return the existing receipt. Approve B’s revision afresh and verify that it can still print once.",
      extension: "Simulate a lost receipt after printing. Add an unknown state and a manual reconciliation step before allowing another attempt.",
      extensionAnswer: "Print C version 1 once and drop the receipt. Mark C unknown, tell the operator that the count is unconfirmed and block retries. Have the operator match the job ID and version against the printer log and tray. One confirmed copy closes C as fulfilled. Retry under the same ID only if the operator verifies zero copies and no pending dispatch, then rechecks approval. If the evidence conflicts, keep C on hold."
    },
    portfolio: [
      "Build a local paper or software simulator. Replay the four event histories from an empty queue and reproduce both failures before applying fixes.",
      "Create paired tests that move an edit, a revocation and a retry across dispatch. Replay all six histories and reconcile each tray with the approvals valid at dispatch.",
      "Write an operator drill for an uncertain receipt. Hand a colleague a shuffled event log and verify they can identify the affected job and reconcile it without issuing another copy."
    ]
  },
  domain: {
    role: "Domain practitioners translate a local goal into evidence a model team can use. In education, a tutor might help someone finish a worksheet today while leaving them unable to solve a new problem next week.",
    firstBuild: "Write two fraction problems that test the same idea with different numbers. Give the first a hint and leave the second unaided. Make a scoring key that accepts equivalent fractions and records skipped questions separately.",
    dailyWork: "Ask teachers what counts as independent work, review disputed examples together and check which learners had a chance to take the follow-up. Record changes to the timetable or marking guide alongside each batch.",
    evaluation: "Compare immediate completion with later unaided performance. Report the original group sizes, the number returning and the range of scores possible for the entire group. Keep individual results private.",
    pitfalls: [
      "Repeating the exact question can reward recall of the answer. Change the numbers and check that both versions require the same reasoning.",
      "An absent learner and a learner who attempted an incorrect answer leave different evidence. Keep attendance separate from the score."
    ],
    exercise: {
      title: "Did the hints help a week later?",
      setup: "A fictional school randomly assigns 20 learners to adaptive hints and 20 to a fixed worked example. On practice day, 19 and 15 respectively finish correctly. One week later, 12 in the hints group return and 10 solve a new problem unaided. In the example group, 19 return and 14 solve it. Each missing learner could have passed or failed. The school will expand the hints trial only if its full-group follow-up rate beats the example group under every possible allocation of missing outcomes.",
      tasks: [
        "Calculate the practice-day success rates and the follow-up rates among returning learners. Record attendance in each group.",
        "Give every absent learner a failure, then a success. Use the original group sizes to find the lowest and highest possible follow-up rate for each group.",
        "Pair the opposite extremes to bound the difference in percentage points. Apply the school’s rule and suggest one change to the next trial."
      ],
      result: "Keep the trial small. The hints group could trail by 25 percentage points or lead by 20.",
      explanation: "Practice rates are 95% and 75%. Attendance is 60% and 95%. Among returners, 10 of 12 is about 83.3% and 14 of 19 is about 73.7%. Eight missing outcomes put hints between 10 and 18 successes out of 20, or 50% to 90%. One missing outcome puts examples between 70% and 75%. Subtracting 75 from 50 gives the worst gap and subtracting 70 from 90 gives the best. Schedule an equivalent makeup task for both groups. These bounds describe missing scores in this class, leaving uncertainty about other classes.",
      extension: "Six absent hints learners complete a makeup task and five pass. Recalculate the bounds and check how the strict requirement to beat a tie affects the decision.",
      extensionAnswer: "Assuming the makeup task is equivalent, hints now have 10 + 5 = 15 passes and two unknowns. Their rate ranges from 15/20 to 17/20 (75% to 85%). Examples remain at 14/20 to 15/20 (70% to 75%). The gap ranges from 75 − 75 = 0 to 85 − 70 = 15 percentage points. A tie is still possible, so keep the trial small."
    },
    portfolio: [
      "Build parallel assessment forms with six original item pairs. Swap forms and have a second marker use the key on invented responses. Record and resolve every scoring disagreement.",
      "Create a synthetic attendance table and a scoring table. Rebuild the comparison from the roster and verify that deleting a score widens uncertainty without removing a learner.",
      "Draft a second-class replication plan. Freeze the follow-up window and expansion rule, then replay complete and incomplete synthetic cohorts. Include a case where the bounds only touch."
    ]
  },
  media: {
    role: "Generative media artists build repeatable workflows for producing and editing images, motion and sound. Provenance is the history of the inputs and edits behind each export. It tells a producer which pieces need another look when a source changes.",
    firstBuild: "Draw a branching diagram for an original title card. Make two color variants from one sketch, then crop each for a square display. Give every file a distinct name and record its immediate parent.",
    dailyWork: "Render several seeds against the same brief, compare the results side by side and record which version entered the edit. Trace the final export back through crops, overlays and audio mixes before delivery.",
    evaluation: "Report how many planned renders meet the brief and how many can actually ship. Keep failed seeds in the count. For every delivery, verify the exact inputs against the studio’s approved source list.",
    pitfalls: [
      "An editor can replace a texture while keeping its filename. Record a digest, a fingerprint of the file contents, alongside the source name.",
      "A clean preview may hide an older layer baked into the background. Follow the parent files through intermediate exports even when the final layer list looks complete."
    ],
    exercise: {
      title: "Recall a texture across three festival cuts",
      setup: "A fictional studio tries two diffusion workflows for a festival ident. Each uses seeds 1 through 4. A passes visual review on seeds 1, 2 and 4. B passes on 2 and 3. Every A render uses texture T. Every B render uses U. The square cut uses A2 and an original title. The wide cut uses B2 and a border cropped from A4. The silent cut uses B3 alone. The studio withdraws T and all its derivatives. All other inputs remain approved. A replacement must pass visual review, preserve the seed of each replaced render and receive fresh review after assembly.",
      tasks: [
        "Calculate each workflow’s visual pass rate and its share of all four attempts still usable after withdrawal.",
        "Trace each cut back to its textures. List the cuts to hold and identify any affected component that a search of the main shots would miss.",
        "Find replacements among the existing renders under the seed rule. Decide which cut can proceed unchanged, which needs reassembly and which needs another render."
      ],
      result: "Only the silent cut can proceed unchanged. Rebuild the square cut with B2. Hold the wide cut until a new seed 4 render passes.",
      explanation: "A passes 3 of 4 visually, or 75%, but retains zero usable attempts. B passes 2 of 4, or 50%, and keeps both. A2 carries T into the square cut. The wide cut inherits T through the border even though its main shot uses U. B2 passes at the required seed for the square. B4 failed, so the border needs new work. Review both rebuilt compositions because a matching seed across workflows cannot guarantee matching placement.",
      extension: "Allow a new border crop from B3 by relaxing the seed rule. Write a visual check for title clearance and document the exception before reviewing the new wide cut.",
      extensionAnswer: "Before review, record a wide-cut-only exception replacing the A4 border (seed 4, withdrawn T) with a B3 crop (seed 3, approved U) because B4 failed. Log the approver, date, crop coordinates and file digests. Keep B2 as the main shot. For example, agree on a 20-pixel margin around the title at delivery resolution. Overlay the expanded title box and reject any frame where the border enters it. Release only after fresh visual and source approval."
    },
    portfolio: [
      "Build a portable workflow diagram with versioned inputs and four fixed seeds. Replay it with local mock renders and reproduce a contact sheet with every attempt labeled.",
      "Implement a dependency ledger. Withdraw T, then U in separate runs from the original state. Verify that the affected cuts are square and wide, then wide and silent.",
      "Prepare a replacement package with old and new file digests. Rebuild the square cut from its manifest and verify that no ancestor references T and that a new reviewer can locate the approval record."
    ]
  }
};
