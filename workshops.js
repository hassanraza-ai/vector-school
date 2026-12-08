// Public test cases describe the contracts learners implement in each project.
(() => {
  const projects = {};
  const test = (label, args, expected) => ({ label, args, expected });
  const step = (title, signature, returns, guide, hint, cases) => ({
    title,
    signature,
    name: signature.split("(")[0],
    returns,
    guide,
    hint,
    cases,
  });
  const dataset = (id) => schoolProjects[id].data.slice(1);
  const shifts = dataset("foundations");
  projects.foundations = [
    step(
      "Compute the alert counts",
      "alerts(parts, defective, sensitivity, falseAlarmRate)",
      "Return [trueAlerts, falseAlerts, probabilityOfDefectGivenAlert]. Use null for the probability if there are no alerts.",
      [
        "Compute the expected alerts in the defective and non-defective populations separately.",
        "Divide true alerts by all alerts. Keep fractional counts and probabilities throughout.",
      ],
      "The non-defective population is parts − defective. Only that population can contribute false alarms.",
      [
        test("Day shift", shifts[0].slice(1), [80, 180, 80 / 260]),
        test("Night shift", shifts[1].slice(1), [24, 194, 24 / 218]),
        test("A silent sensor", [12, 4, 0, 0], [0, 0, null]),
      ],
    ),
    step(
      "Choose whether to inspect",
      "inspect(posterior, inspectionCost, missedDefectCost)",
      "Return a boolean. Inspect when its cost is at most the expected missed-defect cost. With no alerts, return false.",
      [
        "Calculate the expected cost of skipping one alert.",
        "Compare that cost to the cost of one inspection.",
      ],
      "Skipping has expected cost posterior × missedDefectCost.",
      [
        test("Rare defect", [24 / 218, 2, 10], false),
        test("Likely defect", [80 / 260, 2, 10], true),
        test("Exact break-even", [0.2, 2, 10], true),
        test("No alert", [null, 2, 10], false),
      ],
    ),
    step(
      "Compare policies across shifts",
      "compareShift(row, inspectionCost, missedDefectCost)",
      "Return [inspectAllCost, shiftRuleCost] considering only flagged parts.",
      [
        "The row is [name, parts, defective, sensitivity, falseAlarmRate]. Reuse alerts and inspect.",
        "Compare inspecting every flag with either inspecting all flags for this shift or skipping them.",
        "Read the changed-sensor case and explain its result in your notes.",
      ],
      "When you skip, multiply true alerts by missedDefectCost. False alerts do not incur a missed-defect cost.",
      [
        test("Day shift baseline", [shifts[0], 2, 10], [520, 520]),
        test("Night shift baseline", [shifts[1], 2, 10], [436, 240]),
        test(
          "Night with half the false-alarm rate",
          [["night", 1000, 30, 0.8, 0.1], 2, 10],
          [242, 240],
        ),
        test("Weekend", [shifts[2], 2, 10], [700, 700]),
      ],
    ),
  ];

  const split = (name) =>
    dataset("ml")
      .filter(([split]) => split === name)
      .map(([, x, y]) => [x, y]);
  const train = split("train"),
    validation = split("validation"),
    heldOut = split("test");
  projects.ml = [
    step(
      "Predict from nearby examples",
      "predictKnn(training, x, k)",
      "Return label 0 or 1. Training rows are [feature, label]. k is odd.",
      [
        "Rank a copy of the training rows by absolute distance from x.",
        "Use the smaller feature value to break distance ties, then take a majority vote among the first k rows.",
      ],
      "Pass a comparator to sort and use the feature difference whenever the distances tie.",
      [
        test("Noisy point changes a 1-neighbor vote", [train, 3.2, 1], 1),
        test("Three neighbors smooth the noise", [train, 3.2, 3], 0),
        test(
          "Exact distance tie",
          [
            [
              [2, 1],
              [0, 0],
            ],
            1,
            1,
          ],
          0,
        ),
      ],
    ),
    step(
      "Select k on validation data",
      "selectK(training, validation, candidates)",
      "Return the best k by validation accuracy. Break accuracy ties in favor of the smaller k.",
      [
        "For each candidate, call predictKnn on every validation row.",
        "Count matches against the validation labels, then choose the k with the largest count.",
      ],
      "Because every candidate uses the same validation set, comparing correct counts is equivalent to comparing accuracy.",
      [
        test("Capstone validation split", [train, validation, [1, 3, 5]], 3),
        test("Ties still pick the smaller k", [train, [[9, 1]], [5, 3, 1]], 1),
      ],
    ),
    step(
      "Benchmark on held-out data",
      "benchmark(training, validation, testRows, candidates)",
      "Return [chosenK, modelCounts, baselineCounts]. Each count array is [trueNegatives, falsePositives, falseNegatives, truePositives].",
      [
        "Lock k with selectK using validation data. For each test row, generate a label with predictKnn and a baseline label of 0.",
        "Count all four true/predicted label pairs for each model. Compare the result with the baseline and record a failure mode in your notes.",
      ],
      "A false negative has actual 1 and predicted 0. Use test labels to count errors only after k has been selected.",
      [
        test(
          "Selected model and class-zero baseline",
          [train, validation, heldOut, [1, 3, 5]],
          [3, [3, 0, 0, 2], [3, 0, 2, 0]],
        ),
        test(
          "Validation tie and noisy point",
          [
            train,
            [[9, 1]],
            [
              [3.1, 0],
              [9, 1],
            ],
            [3, 1],
          ],
          [1, [0, 1, 0, 1], [1, 0, 1, 0]],
        ),
      ],
    ),
  ];

  const xorData = dataset("neural")
    .filter(([split]) => split === "test")
    .map((row) => row.slice(1));
  projects.neural = [
    step(
      "Implement a two-unit ReLU network",
      "xorScore(x1, x2)",
      "Return the continuous network score h = ReLU(s) − 2 × ReLU(s − 1), where s = x1 + x2.",
      [
        "Write a ReLU helper using the larger of zero and its input.",
        "Add the two input values and combine the outputs of both hidden units.",
      ],
      "The units receive s and s − 1 respectively. Check the score on a point where s is above 1.",
      [
        test("Both off", [0, 0], 0),
        test("Only the first on", [1, 0], 1),
        test("Only the second on", [0, 1], 1),
        test("Both on", [1, 1], 0),
        test("Between training points", [0.5, 1], 0.5),
      ],
    ),
    step(
      "Compare the held-out predictions",
      "evaluateXor(rows, threshold)",
      "Return [linearErrors, nonlinearErrors]. Each row is [x1, x2, actualLabel].",
      [
        "The baseline is 1 when x1 + x2 reaches the threshold.",
        "For the nonlinear model, use xorScore. Count error totals separately for the two models.",
      ],
      "A score equal to the threshold is classified positive.",
      [
        test("Noisy XOR test split", [xorData, 0.5], [3, 2]),
        test("Threshold equality", [[[0.25, 0.25, 0]], 0.5], [1, 1]),
        test("No examples", [[], 0.5], [0, 0]),
      ],
    ),
    step(
      "Expose a lost distinction",
      "sameSumCounterexample(a, b)",
      "Return true when two input pairs have equal sums (within 0.000001) but different XOR labels after thresholding each coordinate at 0.5.",
      [
        "Find each sum, then binarize each coordinate individually to form the XOR labels.",
        "Compare the sums and labels. Explain why a function of the sum alone gives both inputs the same score.",
      ],
      "Boolean XOR is true when the two booleans differ. Apply the same equality convention to each coordinate.",
      [
        test(
          "Same sum, distinct labels",
          [
            [0.3, 0.6],
            [0.45, 0.45],
          ],
          true,
        ),
        test(
          "Different sums",
          [
            [0.3, 0.8],
            [0.45, 0.45],
          ],
          false,
        ),
        test(
          "Swapped coordinates",
          [
            [0.7, 0.2],
            [0.2, 0.7],
          ],
          false,
        ),
      ],
    ),
  ];

  const boxes = dataset("vision");
  projects.vision = [
    step(
      "Measure box overlap",
      "iou(a, b)",
      "Return one number between 0 and 1 for [x1, y1, x2, y2] boxes. Return 0 if union area is zero.",
      [
        "Take the intersection using the greater lower endpoint and the smaller upper endpoint on each axis.",
        "Clamp intersection widths and heights at zero. Divide shared area by the union.",
      ],
      "Subtract the shared area once when computing the union. The coordinates are continuous.",
      [
        test(
          "Identical boxes",
          [
            [0, 0, 4, 4],
            [0, 0, 4, 4],
          ],
          1,
        ),
        test(
          "Partial overlap",
          [
            [1, 1, 5, 5],
            [2, 1, 6, 5],
          ],
          0.6,
        ),
        test(
          "Disjoint boxes",
          [
            [0, 0, 1, 1],
            [2, 2, 3, 3],
          ],
          0,
        ),
        test(
          "Zero union",
          [
            [1, 1, 1, 1],
            [1, 1, 1, 1],
          ],
          0,
        ),
      ],
    ),
    step(
      "Count detections and misses",
      "countDetections(rows, confidence, minIou)",
      "Return [truePositives, falsePositives, falseNegatives]. Rows are [image, ...trueBox, ...predBox, confidence].",
      [
        "Emit predictions meeting the confidence cutoff. Use iou to decide which match their target.",
        "Count each emitted but unmatched prediction as a false positive. Every unmatched true object is a false negative.",
      ],
      "There is exactly one true box per row, so false negatives equal row count minus matches.",
      [
        test("All predictions at IoU 0.5", [boxes, 0, 0.5], [3, 2, 2]),
        test("Filter by confidence", [boxes, 0.75, 0.5], [2, 0, 3]),
        test("Stricter overlap", [boxes, 0.5, 0.75], [1, 3, 4]),
      ],
    ),
    step(
      "Sweep operating points",
      "sweep(rows, cutoffs, minIou)",
      "Return [[precision, recall], …] in cutoff order. Use precision 0 when nothing is predicted and recall 0 when there are no objects.",
      [
        "Call countDetections for each confidence cutoff.",
        "Use precision = TP / (TP + FP) and recall = TP / (TP + FN). Compare the two overlap requirements.",
      ],
      "A high confidence cutoff can raise precision and lower recall at the same time.",
      [
        test(
          "Confidence sweep at IoU 0.5",
          [boxes, [0, 0.5, 0.75], 0.5],
          [
            [0.6, 0.6],
            [0.75, 0.6],
            [1, 0.4],
          ],
        ),
        test(
          "Confidence sweep at IoU 0.75",
          [boxes, [0, 0.5, 0.75], 0.75],
          [
            [0.2, 0.2],
            [0.25, 0.2],
            [0.5, 0.2],
          ],
        ),
        test("No emitted boxes", [boxes, [0.99], 0.75], [[0, 0]]),
      ],
    ),
  ];

  const passages = dataset("language");
  const opening = "When does the museum open on weekends?";
  const bags = "What bags can I bring into the museum?";
  projects.language = [
    step(
      "Rank passages by shared words",
      "rank(passages, question)",
      "Return an array of all passage IDs, ordered by decreasing distinct keyword overlap. Break ties in source order.",
      [
        "Each row is [id, text]. Tokenize by extracting lowercase runs of a–z.",
        "Ignore these stop words: a, an, are, at, can, do, does, i, in, into, on, the, what, when.",
        "Count each shared keyword once per passage, then sort the scores.",
      ],
      "A Set of tokens helps avoid giving a passage extra credit for repeating a word.",
      [
        test(
          "Opening hours",
          [passages, opening],
          ["P1", "P3", "P4", "P2", "P5"],
        ),
        test("Bag policy", [passages, bags], ["P3", "P4", "P1", "P2", "P5"]),
        test(
          "Distinct words and stable ties",
          [
            [
              ["a", "Maps maps"],
              ["b", "map"],
              ["c", "MAPS trail"],
            ],
            "Maps, trail!",
          ],
          ["c", "a", "b"],
        ),
      ],
    ),
    step(
      "Measure retrieval quality",
      "retrievalMetrics(ranking, relevant, k)",
      "Return [recall, precision] at cutoff k. Use the number of retrieved IDs as the precision denominator. For an empty denominator use 0.",
      [
        "Take at most the first k IDs. Count how many belong to the reference relevant set.",
        "Compute recall against the entire relevant set and precision against the retrieved IDs.",
      ],
      "Compare the ranked result with source order. The source-order top two miss both pieces of the bag policy.",
      [
        test(
          "Source order for bag policy",
          [["P1", "P2", "P3", "P4", "P5"], ["P3", "P4"], 2],
          [0, 0],
        ),
        test(
          "Keyword top two",
          [["P3", "P4", "P1", "P2", "P5"], ["P3", "P4"], 2],
          [1, 1],
        ),
        test(
          "Top three adds irrelevant context",
          [["P3", "P4", "P1", "P2", "P5"], ["P3", "P4"], 3],
          [1, 2 / 3],
        ),
        test("No relevance labels", [["P1"], [], 2], [0, 0]),
      ],
    ),
    step(
      "Gate an answer on supporting evidence",
      "citeEvidence(passages, question, required, k)",
      "Return the required IDs in ranked order when every required ID is present in the first k results. Return [] when evidence is missing or no supporting IDs are known.",
      [
        "Call rank to order the passages for the question. Verify the top-k context against the annotated evidence IDs.",
        "In your notes, draft a sentence answering the bag question with citations from P3 and P4. Include an abstention for the unanswerable ownership question.",
      ],
      "Filter the top-k results against required. Compare how many you found with the number of required IDs.",
      [
        test(
          "Complete bag evidence",
          [passages, bags, ["P3", "P4"], 2],
          ["P3", "P4"],
        ),
        test("Incomplete context", [passages, bags, ["P3", "P4"], 1], []),
        test(
          "No evidence for ownership",
          [passages, "Who owns the museum?", [], 2],
          [],
        ),
      ],
    ),
  ];

  const terrain = schoolProjects.symbolic.data;
  const terrainPath = [
    [0, 0],
    [1, 0],
    [2, 0],
    [2, 1],
    [2, 2],
    [3, 2],
    [3, 3],
    [4, 3],
    [4, 4],
    [4, 5],
  ];
  projects.symbolic = [
    step(
      "Find legal moves and entry costs",
      "neighbors(grid, row, col)",
      "Return an array of [nextRow, nextCol, entryCost] ordered right, down, left, up.",
      [
        "Use zero-based coordinates and skip out-of-bounds positions and # cells.",
        "For numeric cells, use the number as entry cost. For S or G use 1.",
      ],
      "Optional chaining on grid[nextRow] makes an out-of-bounds row yield undefined.",
      [
        test(
          "Moves from the start",
          [terrain, 0, 0],
          [
            [0, 1, 1],
            [1, 0, 1],
          ],
        ),
        test(
          "Walls and expensive terrain",
          [terrain, 0, 2],
          [
            [0, 3, 4],
            [1, 2, 1],
            [0, 1, 1],
          ],
        ),
        test("Entering the goal", [[["S", "G"]], 0, 0], [[0, 1, 1]]),
      ],
    ),
    step(
      "Compute the frontier priority",
      "priority(cost, point, goal, useHeuristic)",
      "Return accumulated cost for uniform-cost search, and accumulated cost plus Manhattan distance for A*.",
      [
        "When useHeuristic is false, return only cost.",
        "When true, add absolute row distance and absolute column distance. Minimum entry cost is 1.",
      ],
      "This heuristic is a lower bound because each move changes only one coordinate and costs at least one.",
      [
        test("Uniform-cost priority", [3, [0, 0], [4, 5], false], 3),
        test("A* priority", [3, [0, 0], [4, 5], true], 12),
        test("At the goal", [9, [4, 5], [4, 5], true], 9),
      ],
    ),
    step(
      "Plan and compare complete routes",
      "plan(grid, start, goal, useHeuristic)",
      "Return [totalCost, expandedCount, path] with both endpoints in the path, or null when unreachable.",
      [
        "Keep a frontier of positions with cost and path. Pop the smallest priority, using FIFO insertion order for equal priorities.",
        "Track the cheapest known cost for each coordinate. Enqueue only strict improvements and skip stale entries before counting an expansion.",
        "Count the goal as expanded and return when it is popped. Try changing the map by blocking a cell.",
      ],
      "Use point.join(',') as a Map key. A stable array sort by priority preserves insertion order when priorities tie.",
      [
        test(
          "A* on weighted terrain",
          [terrain, [0, 0], [4, 5], true],
          [9, 12, terrainPath],
        ),
        test(
          "Uniform-cost on the same terrain",
          [terrain, [0, 0], [4, 5], false],
          [9, 18, terrainPath],
        ),
        test(
          "Avoid an expensive cell",
          [
            [
              ["S", 9, "G"],
              [1, 1, 1],
            ],
            [0, 0],
            [0, 2],
            true,
          ],
          [
            4,
            5,
            [
              [0, 0],
              [1, 0],
              [1, 1],
              [1, 2],
              [0, 2],
            ],
          ],
        ),
        test("Blocked goal", [[["S", "#", "G"]], [0, 0], [0, 2], true], null),
      ],
    ),
  ];

  projects.rl = [
    step(
      "Apply the risky action’s Bellman backup",
      "riskyBackup(value, p, gamma)",
      "Return the expected discounted return of taking the risky action once given value for a retry.",
      [
        "On success, earn 7 and transition to terminal.",
        "On failure, earn −2 and return to S. Weight each branch by its probability.",
      ],
      "Only the failure branch includes gamma × value.",
      [
        test("Initial value is zero", [0, 0.7, 0.9], 4.3),
        test("Retry value of 3", [3, 0.7, 0.9], 5.11),
        test("Guaranteed retry", [3, 0, 0.9], 0.7),
      ],
    ),
    step(
      "Iterate to estimate the best policy",
      "iterate(p, gamma, steps)",
      "Return the full value trace, including initial value 0. Compare the safe action’s return of 3 with riskyBackup at every step.",
      [
        "Initialize an array with the starting value.",
        "At each step, take the maximum of 3 and the risky backup and append it to the trace.",
      ],
      "Use the last value of the trace for the next update. Start from zero for every experiment.",
      [
        test(
          "Three updates at 70% success",
          [0.7, 0.9, 3],
          [0, 4.3, 5.461, 5.77447],
        ),
        test("Lower success makes safe optimal", [0.35, 0.9, 3], [0, 3, 3, 3]),
        test("Zero updates", [0.7, 0.9, 0], [0]),
      ],
    ),
    step(
      "Compare with the exact return",
      "evaluatePolicy(p, gamma)",
      "Return [valueOfAlwaysRisky, preferredAction] where preferredAction is 'safe' or 'risky'. Break ties in favor of safe.",
      [
        "Write V = 7p + (1 − p)(−2 + γV). Move the terms containing V to the left.",
        "Compare the exact risky value with 3. Compare it with your trace for both success probabilities.",
      ],
      "The coefficient multiplying V on the left is 1 − γ(1 − p). This exercise uses γ below 1.",
      [
        test("Risky dominates", [0.7, 0.9], [4.3 / 0.73, "risky"]),
        test("Risky no longer worth it", [0.35, 0.9], [1.15 / 0.415, "safe"]),
        test("Guaranteed success", [1, 0.9], [7, "risky"]),
      ],
    ),
  ];

  const alerts = dataset("responsible");
  projects.responsible = [
    step(
      "Count errors within each group",
      "groupCounts(rows, threshold, group)",
      "Return [trueNegatives, falsePositives, falseNegatives, truePositives] for the given group.",
      [
        "Each row is [group, score, actualLabel]. Ignore other groups.",
        "Predict positive when score ≥ threshold. Tally each true and predicted label pair.",
      ],
      "False positives start from actual label 0, while false negatives start from label 1.",
      [
        test("Group A at baseline", [alerts, 0.5, "A"], [3, 0, 0, 3]),
        test("Group B at baseline", [alerts, 0.5, "B"], [2, 1, 1, 2]),
        test(
          "Threshold includes equality",
          [[["B", 0.5, 0]], 0.5, "B"],
          [0, 1, 0, 0],
        ),
      ],
    ),
    step(
      "Report rates with denominators",
      "errorRates(counts)",
      "Return [falsePositiveRate, falseNegativeRate, actualNegativeCount, actualPositiveCount]. Use null for a rate with zero denominator.",
      [
        "Use the counts order from the previous step.",
        "Divide false positives by all actual negatives and false negatives by all actual positives.",
      ],
      "Recover actual positive count as false negatives plus true positives.",
      [
        test("Different denominators", [[9, 1, 2, 3]], [0.1, 0.4, 10, 5]),
        test("Group B at baseline", [[2, 1, 1, 2]], [1 / 3, 1 / 3, 3, 3]),
        test("No actual positives", [[3, 1, 0, 0]], [0.25, null, 4, 0]),
      ],
    ),
    step(
      "Choose a feasible threshold",
      "chooseThreshold(rows, candidates, capacity)",
      "Return [threshold, reviewCount, missedPositives] for the feasible candidate minimizing missed positives. Break ties by fewer reviews, then by higher threshold. Return null if none fit.",
      [
        "Use groupCounts for each unique group at each threshold. Sum false positives and true positives to measure reviews.",
        "Reject thresholds over capacity, then compare missed positives on the feasible ones.",
        "Report the group rates at the chosen threshold. In your notes, suggest a follow-up sample and a monitoring trigger.",
      ],
      "A false positive uses one review even though it does not find a positive case.",
      [
        test(
          "Seven-review capacity",
          [alerts, [0.35, 0.5, 0.7], 7],
          [0.5, 6, 1],
        ),
        test("Tighter capacity", [alerts, [0.35, 0.5, 0.7], 4], [0.7, 4, 3]),
        test("Understaffed", [alerts, [0.35, 0.5, 0.7], 2], null),
      ],
    ),
  ];

  for (const [id, steps] of Object.entries(projects)) {
    schoolProjects[id].steps = steps;
    schoolProjects[id].starter = [
      "// Implement the functions below. Run checks to see feedback.",
      "// DATA contains the project CSV as arrays, including its header if present.",
      "",
      ...steps.map(
        ({ signature, title }) =>
          `// ${title}\nfunction ${signature} {\n  // TODO\n  return null;\n}\n`,
      ),
    ].join("\n");
  }
})();
