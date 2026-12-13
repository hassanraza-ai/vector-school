import type { Fieldwork } from "./types.ts";

export const guides: Record<string, Fieldwork> = {
  product: {
    role: "An AI product manager decides which user problem deserves an experiment and what evidence would justify changing the service. For a parcel sorter, that includes deciding how staff will discover mistakes in parcels the system sends straight through.",
    firstBuild: "Draw the routes a parcel can take after a scan. Mark every point where someone checks its destination. For each route, write down who could supply a trustworthy label and which parcels would never get one.",
    dailyWork: "Walk a shift with an operator, compare the scan log with the audit queue and investigate missing checks. Agree with the data team on sampling rates before allocating staff time between finding new failure patterns and estimating their frequency.",
    evaluation: "Track misroutes per thousand parcels, minutes spent checking destinations and the fraction of planned checks completed on each route. Use actual traffic shares when combining estimates from groups sampled at different rates.",
    pitfalls: [
      "Customer complaints miss errors that depot staff quietly repair. Check the original routing decision against an independent destination list.",
      "Training on last week’s audit makes that sample familiar to the system. Reserve fresh parcels for measuring the next version."
    ],
    exercise: {
      title: "Budget the checks that reveal silent errors",
      setup: "A depot automatically routes 900 parcels and flags 100 for staff each day. Auditors check a simple random sample of 45 automatic decisions and 50 flagged suggestions before correction. They find one wrong automatic decision and six wrong suggestions. The team pauses expansion if the estimated overall error rate exceeds 3%. Tomorrow it has 120 checks. It must sample at least 10% of automatic decisions and 25% of flagged suggestions. Give spare checks to the automatic group.",
      tasks: [
        "Calculate the error rate among audited parcels. Compare the flagged share of the audit with its share of traffic.",
        "Estimate wrong decisions in each full group. Combine those counts, apply the pause rule and explain the uncertainty.",
        "Allocate tomorrow’s checks and record each parcel’s chance of selection by group."
      ],
      result: "The estimated error rate is 3.2%, so pause expansion. Sample 95 automatic decisions and 25 flagged suggestions tomorrow.",
      explanation: "Seven errors in 95 checks give 7.37%. Flagged parcels account for 50 of 95 checks but only 10% of traffic. The automatic group contributes an estimated 900 × 1/45 = 20 errors and the flagged group adds 100 × 6/50 = 12. That gives 32 per thousand. One automatic error drives the estimate for 900 parcels, so report the raw counts too. The minimum checks total 90 + 25 = 115. Five spare checks bring selection chances to 95/900 and 25/100.",
      extension: "Suppose a second automatic error turns up in the same sample. Recalculate the estimate and explain why the extra checks matter.",
      extensionAnswer: "With two errors in the same 45 automatic checks, estimate 900 × 2/45 = 40 wrong automatic decisions. Add the unchanged 12 flagged errors for an estimated 52 in 1,000, or 5.2%. Keep expansion paused. At the same traffic mix, one automatic error moves the overall estimate by 2 percentage points with 45 checks and about 0.95 points with 95. The larger random sample makes the estimate less sensitive to a single case."
    },
    portfolio: [
      "Build a sampler for 1,000 fictional scan IDs. Save the random seed and input order. A rerun must return the same 120 distinct IDs with both quotas met.",
      "Create a spreadsheet that rebuilds the audit from group totals. Enter the original counts to recover 3.2%, then remove one group’s checks and verify that the decision becomes unavailable.",
      "Write a shift handoff with a named review owner. Replay a batch with one overdue check and show how the owner finds the missing ID and records its resolution without retaining addresses."
    ]
  },
  research: {
    role: "AI researchers test explanations for model behavior. When a paper credits a gain to a new training technique, a researcher asks what else changed and designs comparisons that can distinguish those effects.",
    firstBuild: "Make a four-cell table for two switches, such as extra training examples and a new loss function. Include both off, each alone and both on. Predict how much each switch will help before filling in scores.",
    dailyWork: "Translate a methods section into a run list. Match the data split, initialization and training budget across configurations. Review failed jobs, preserve raw predictions and record any choice the authors left unspecified.",
    evaluation: "Report differences within matched runs and how much they vary across initializations. Check whether the effect of one change depends on the other. Reproducing a headline number and establishing its cause require different evidence.",
    pitfalls: [
      "A shared seed can still produce different starting weights if one configuration consumes extra random draws. Save and compare the initial weights directly.",
      "Selecting the best checkpoint on the test set rewards chance. Freeze a validation rule and score the selected checkpoint once on held-out examples."
    ],
    exercise: {
      title: "Which change earned the gain?",
      setup: "A fictional paper credits data augmentation with a four percentage point accuracy gain. Its final model also uses a new loss. A reproduction uses three matched initializations on one fixed test set. Accuracy percentages in seed order are 70, 74, 72 for baseline, 71, 73, 72 for augmentation alone, 72, 75, 75 for loss alone and 76, 77, 75 for both. The headline reproduces if the mean combined gain is at most 0.5 points away from four. The claim that augmentation alone suffices uses the same tolerance.",
      tasks: [
        "Subtract baseline from the combined score for each seed. Average the differences and test the headline.",
        "Calculate the effect of adding augmentation with the original loss and again with the new loss. Test the standalone claim.",
        "Subtract the first effect from the second within each seed. Interpret the mean interaction and identify a limit on the conclusion."
      ],
      result: "The combined gain reproduces at four points. Augmentation alone averages zero. Its estimated benefit increases by two points with the new loss.",
      explanation: "The combined gains are 6, 3 and 3, averaging 4. Augmentation alone changes accuracy by 1, −1 and 0. With the new loss it adds 4, 2 and 0. The differences between those effects are 3, 3 and 0, averaging 2. The new loss alone adds 2, 1 and 3, averaging 2. The loss effect and the interaction together account for all four points. The same test examples appear in each run, so the comparison tells us little about new datasets.",
      extension: "Omit each seed in turn. Check whether the headline verdict survives all three omissions and explain why this sensitivity check adds no independent runs.",
      extensionAnswer: "Omit seed 1 and the remaining gains average (3 + 3)/2 = 3 points, outside the allowed 3.5 to 4.5 range. Omitting seed 2 or seed 3 leaves (6 + 3)/2 = 4.5 points, exactly at the inclusive upper limit. The headline depends on keeping seed 1. Each pair reuses the original runs and test set, so the check adds no independent observations."
    },
    portfolio: [
      "Package the twelve observations as a table keyed by seed and both switches. Run a completeness check on a copy with one row duplicated and another removed. Report both faulty keys.",
      "Write a second analysis using configuration means instead of seed differences. Rebuild both analyses from the table in one command and verify that both return the same two-point interaction.",
      "Publish a reproducibility note with the omission test, exact command and expected verdicts. A reader starting from a clean copy should recover three reduced estimates and identify which omission breaks the headline."
    ]
  }
};
