// Small, synthetic datasets let learners reproduce the capstones in a sheet or code.
window.schoolProjects = {
  foundations: {
    title: "Design a quality-control rule",
    brief:
      "A sensor flags defective parts. Use Bayes’ rule and expected cost to choose when a flagged part should go to manual inspection.",
    concepts: ["bayes", "expectation"],
    filename: "factory-shifts.csv",
    data: [
      ["shift", "parts", "defective", "sensitivity", "false_alarm_rate"],
      ["day", 1000, 100, 0.8, 0.2],
      ["night", 1000, 30, 0.8, 0.2],
      ["weekend", 1000, 250, 0.8, 0.2],
    ],
    baseline:
      "Inspect every flagged part. Inspection catches any defect and costs 2 credits. A defective flagged part that skips inspection costs 10 credits. Compare cost only among flagged parts; unflagged actions are fixed.",
    criteria: [
      "Calculate the expected number of true and false alerts and the probability of a defect given an alert for each shift.",
      "Derive the break-even posterior for inspection and implement a shift-aware rule using it.",
      "Report expected cost by shift versus the baseline. Recompute one shift after halving the false-alarm rate and explain the difference.",
    ],
  },
  ml: {
    title: "Benchmark a noisy classifier",
    brief:
      "Use a one-feature dataset to choose a k-nearest-neighbor model without tuning on the test set.",
    concepts: ["generalization", "selection"],
    filename: "noisy-labels.csv",
    data: [
      ["split", "feature", "label"],
      ["train", 0, 0],
      ["train", 1, 0],
      ["train", 2, 0],
      ["train", 3, 1],
      ["train", 4, 0],
      ["train", 5, 0],
      ["train", 6, 1],
      ["train", 7, 1],
      ["train", 8, 1],
      ["train", 9, 1],
      ["validation", 1.8, 0],
      ["validation", 3.2, 0],
      ["validation", 5.8, 1],
      ["validation", 8.6, 1],
      ["test", 2.8, 0],
      ["test", 4.1, 0],
      ["test", 5.3, 0],
      ["test", 6.3, 1],
      ["test", 8.2, 1],
    ],
    baseline:
      "Always predict class 0. Compare it with k = 1, 3, and 5. Rank neighbors by absolute distance with smaller feature value breaking exact ties.",
    criteria: [
      "Implement majority voting from training neighbors and record each validation prediction.",
      "Choose k using validation accuracy, breaking ties in favor of smaller k. Explain how the label at x = 3 affects the results.",
      "Evaluate the locked model once on test. Report the confusion matrix and accuracy for it and the baseline, along with one failure mode.",
    ],
  },
  neural: {
    title: "Build and stress-test an XOR network",
    brief:
      "Implement the two-unit ReLU model from the XOR lab, then see how its decisions behave between the training corners.",
    concepts: ["xor", "residual"],
    filename: "xor-points.csv",
    data: [
      ["split", "x1", "x2", "label"],
      ["train", 0, 0, 0],
      ["train", 0, 1, 1],
      ["train", 1, 0, 1],
      ["train", 1, 1, 0],
      ["test", 0.2, 0.2, 0],
      ["test", 0.2, 0.8, 1],
      ["test", 0.8, 0.2, 1],
      ["test", 0.8, 0.8, 0],
      ["test", 0.49, 0.49, 0],
      ["test", 0.51, 0.51, 0],
    ],
    baseline:
      "Compare with a threshold of x₁ + x₂ ≥ 0.5. For the nonlinear model, start with h = ReLU(s) − 2·ReLU(s − 1), s = x₁ + x₂, and predict positive when h ≥ 0.5.",
    criteria: [
      "Compute both model scores for all four training corners and verify the nonlinear model matches XOR there.",
      "Plot or tabulate both predictions on the test rows. Explain at least one false positive using the shape of the nonlinear score.",
      "Find two points with identical sums but different XOR labels when each coordinate is binarized at 0.5. Explain why every sum-only model gives them the same prediction.",
    ],
  },
  vision: {
    title: "Evaluate a tiny object detector",
    brief:
      "Evaluate candidate boxes against one labeled object per image. Explore how an overlap requirement changes measured detection quality.",
    concepts: ["edges", "iou"],
    filename: "detection-boxes.csv",
    data: [
      [
        "image",
        "true_x1",
        "true_y1",
        "true_x2",
        "true_y2",
        "pred_x1",
        "pred_y1",
        "pred_x2",
        "pred_y2",
        "confidence",
      ],
      ["a", 0, 0, 4, 4, 0, 0, 4, 4, 0.9],
      ["b", 1, 1, 5, 5, 2, 1, 6, 5, 0.8],
      ["c", 0, 0, 4, 4, 2, 0, 6, 4, 0.7],
      ["d", 1, 1, 6, 5, 1, 2, 6, 6, 0.55],
      ["e", 2, 2, 7, 8, 8, 2, 13, 8, 0.35],
    ],
    baseline:
      "Start by emitting every candidate. Count a candidate as a match at IoU ≥ 0.5. Use continuous coordinates with area (x₂ − x₁)(y₂ − y₁). For precision and recall, an emitted poor-overlap box is a false positive and leaves the true object unmatched.",
    criteria: [
      "Implement overlap and union and verify the identical boxes yield IoU 1 while the disjoint boxes yield IoU 0.",
      "Compute precision and recall for confidence cutoffs 0, 0.5, and 0.75 at IoU ≥ 0.5.",
      "Repeat at IoU ≥ 0.75. Identify whether confidence tracks localization quality in these rows and explain why five objects are insufficient for a production decision.",
    ],
  },
  language: {
    title: "Evaluate a retrieval-grounded answer",
    brief:
      "Rank short passages and answer two questions with citations. Measure retrieval separately from answer quality.",
    concepts: ["tokens", "retrieval"],
    filename: "retrieval-passages.csv",
    data: [
      ["id", "passage"],
      ["P1", "The museum opens at 10 on weekdays and at 11 on weekends."],
      ["P2", "A weekend train runs every 30 minutes."],
      ["P3", "Large bags must be stored in museum lockers before entry."],
      ["P4", "Small bags are permitted at the museum."],
      ["P5", "The train station has no lockers."],
    ],
    baseline:
      "Use source order and k = 2. Evaluate “When does the museum open on weekends?” against P1 and “What bags can I bring into the museum?” against P3 and P4.",
    criteria: [
      "Implement a ranking based on distinct overlapping query terms, ignoring case, punctuation, and common words such as the. Resolve ties in source order.",
      "Compare recall@2 and precision@2 with the baseline for both prompts. Repeat at k = 3 and describe the trade-off.",
      "Write an answer citing only retrieved passage IDs. Ask who owns the museum and record how your system handles a question whose answer is absent.",
    ],
  },
  symbolic: {
    title: "Plan a route through a weighted map",
    brief:
      "Compare uniform-cost search and A* on a map with blocked cells and costly terrain.",
    concepts: ["cost", "astar"],
    filename: "terrain-grid.csv",
    data: [
      ["S", 1, 4, 4, 1, 1],
      [1, "#", 1, "#", 1, 1],
      [1, 1, 1, "#", 4, 1],
      [4, "#", 1, 1, 4, 1],
      [1, 1, 1, 1, 1, "G"],
    ],
    baseline:
      "Uniform-cost search with four-directional moves. Pay the cost of the cell entered. Entering S or G costs 1, and # is blocked. Use Manhattan distance times the minimum entry cost as the A* heuristic.",
    criteria: [
      "Implement both frontier orders and report the chosen path, path cost, and number of nodes popped. Use the same tie-breaking rule for both.",
      "Verify both reach the same minimum cost. Explain why Manhattan distance is a lower bound in this map.",
      "Block at least one cell on the returned path, rerun both planners, and report the new solution or explicitly signal that the goal is unreachable.",
    ],
  },
  rl: {
    title: "Solve a slippery two-action MDP",
    brief:
      "Compute a policy and check it against a simulator or spreadsheet. The agent starts at S. T is terminal and has value zero.",
    concepts: ["bellman", "stochastic"],
    filename: "slippery-mdp.csv",
    data: [
      ["state", "action", "next_state", "probability", "reward"],
      ["S", "safe", "T", 1, 3],
      ["S", "risky", "T", 0.7, 7],
      ["S", "risky", "S", 0.3, -2],
    ],
    baseline:
      "The safe policy earns 3. Compare it with always taking the risky action. Use γ = 0.9, and count a retry reward before discounting future outcomes.",
    criteria: [
      "Write the Bellman equation for the always-risky policy and solve for V(S). Check which policy has the higher return.",
      "Starting at value zero, perform ten value-iteration updates or simulate at least 1,000 episodes per policy with a fixed seed. Compare with the analytical answer.",
      "Replace the risky success probability with 0.35 and adjust the retry probability to 0.65. Recompute the preferred action and explain the effect of retries.",
    ],
  },
  responsible: {
    title: "Audit an alert threshold",
    brief:
      "An alert team reviews flagged cases. Compare operating points, measure subgroup misses, and write an evidence-based deployment recommendation.",
    concepts: ["threshold", "fairrates", "uncertainty"],
    filename: "alert-audit.csv",
    data: [
      ["group", "score", "label"],
      ["A", 0.95, 1],
      ["A", 0.82, 1],
      ["A", 0.65, 1],
      ["A", 0.45, 0],
      ["A", 0.35, 0],
      ["A", 0.15, 0],
      ["B", 0.88, 1],
      ["B", 0.51, 1],
      ["B", 0.38, 1],
      ["B", 0.72, 0],
      ["B", 0.42, 0],
      ["B", 0.12, 0],
    ],
    baseline:
      "Flag scores ≥ 0.5. Compare with thresholds 0.35 and 0.7. Suppose each flagged example requires one review and the team can review at most 7 of these 12 cases.",
    criteria: [
      "Record review volume and the confusion matrix by group at all three thresholds. Calculate false negative and false positive rates with denominators.",
      "Among feasible thresholds, choose the one minimizing total missed positives. Describe the group-level costs that remain.",
      "Report the sample sizes behind the rates. Propose a follow-up data collection plan and specify one monitoring trigger before deployment.",
    ],
  },
};
