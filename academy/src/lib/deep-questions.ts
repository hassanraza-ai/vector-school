import type { ObjectiveEvidence } from "./objective-evidence";
import { checks } from "./question-bank.ts";

export const deepBank = {
  "trace-image-axes": checks("trace-image-axes",
    [[
      "Which zero-based offset stores row 1, column 3 in a row-major image of width 8?",
      ["11", "25", "3"], 0,
      ["Skip eight pixels and move three more.", "That swaps the row and column.", "That stays in the first row."],
    ], [
      "What does the leading dimension count in an N × H × W grayscale tensor?",
      ["Pixels per image", "Images", "Columns"], 1,
      ["Multiply H by W for that.", "Each image occupies one H × W grid.", "Width is last."],
    ]],
    [[
      "A 5 × 4 × 5 batch needs one brightness correction per image. Which offset shape works directly?",
      ["1 × 4 × 1", "5 × 1 × 1", "5"], 1,
      ["That varies the offset by row.", "Only the image axis varies.", "Trailing alignment changes columns."],
    ], [
      "A 2 × 3 × 4 tensor contains consecutive integers starting at zero. Which value is at [1, 1, 2] in row-major order?",
      ["18", "6", "17"], 0,
      ["Skip 12 values for the first image, four for one row and two columns.", "That ignores the image index.", "The column index advances two positions."],
    ]],
    [
      "Which diagnostic best exposes a row-column swap in square images?",
      ["Check total intensity", "Use a constant image", "Mark just one off-diagonal pixel"], 2,
      ["Reordering preserves the sum.", "Every coordinate has the same value.", "Its coordinates reverse under a transpose."],
    ],
  ),
  "reproduce-logits": checks("reproduce-logits",
    [[
      "Which values enter softmax in the starter?",
      ["Predicted class indices", "Raw output scores", "Hidden activations"], 1,
      ["Taking the winning index loses relative scores.", "The last linear layer supplies one score per class.", "These still need the output projection."],
    ], [
      "What happens to a negative hidden sum under ReLU?",
      ["Its magnitude is retained", "It passes unchanged", "It becomes zero"], 2,
      ["That describes absolute value.", "Only positive sums pass through unchanged.", "The negative branch is flat."],
    ]],
    [[
      "Two ports agree through the hidden layer. One gives (4, 1), the other (5, 2). What would explain the discrepancy?",
      ["The class labels were swapped during scoring", "The logits were doubled", "Both output biases increased by one"], 2,
      ["That could change loss but cannot shift both raw outputs.", "Doubling would give (8, 2).", "The common shift preserves probabilities despite different logits."],
    ], [
      "A hidden vector (3, 0) feeds a single output with weights (2, −1) and bias −2. What is its logit?",
      ["3", "4", "6"], 1,
      ["The second weight multiplies a zero activation.", "Multiply to obtain six, then subtract two.", "Include the output bias."],
    ]],
    [
      "What is the natural-log loss for two equal logits and one correct class?",
      ["About 0.693", "Zero", "0.5"], 0,
      ["Both probabilities are one half, so loss is log two.", "A tie does not give certainty.", "That is the probability before taking negative log."],
    ],
  ),
  "check-gradients": checks("check-gradients",
    [[
      "What should happen before a fresh independent backward pass in the PyTorch loop?",
      ["Reset the weights", "Apply a second optimizer step", "Clear previous gradients"], 2,
      ["That discards previous learning.", "This reuses stale derivatives.", "Backward accumulates into existing gradients."],
    ], [
      "What does backpropagation multiply along one computational path?",
      ["Local derivatives", "Layer activations alone", "Learning rates"], 0,
      ["The chain rule joins sensitivities along the path.", "A layer value may differ from its slope.", "The optimizer uses the rate after differentiation."],
    ]],
    [[
      "A weight of 3 has a stored gradient of 4. A fresh derivative of −2 is added without clearing it. At rate 0.1 what does plain SGD produce?",
      ["2.8", "3.2", "2.6"], 0,
      ["The accumulated gradient is 2, so subtract 0.2.", "That assumes the old gradient was cleared.", "That ignores the new derivative."],
    ], [
      "For prediction 3w and half squared error with target 4, what is the gradient at w = 2?",
      ["2", "18", "6"], 2,
      ["The residual still needs the chain rule.", "The prediction itself is six, but the residual is two.", "The residual is two and the prediction slope is three."],
    ]],
    [
      "Why can a negative input to the only ReLU stall a weight update through it?",
      ["Its slope becomes negative", "Its local slope is zero", "The loss must be zero"], 1,
      ["The negative branch is flat.", "The backward product vanishes along that path.", "An inactive unit can still make an error."],
    ],
  ),
  "compare-loss-curves": checks("compare-loss-curves",
    [[
      "Which data chooses L2 strength before final evaluation?",
      ["Validation batches", "Reserved test batches", "The easiest training cases"], 0,
      ["They support model selection.", "Selection would consume independent evidence.", "These are already used for fitting."],
    ], [
      "What does the stripe starter penalize with L2?",
      ["All parameters including biases", "Both weight matrices", "Only incorrect predictions"], 1,
      ["The bias updates omit the penalty.", "The penalty excludes biases.", "The penalty depends on weights regardless of class decisions."],
    ]],
    [[
      "Run A reports validation objective 0.30 including penalty 0.12. Run B reports plain validation loss 0.22. Which has lower predictive loss?",
      ["A at 0.42", "A at 0.18", "B at 0.22"], 1,
      ["Adding the penalty counts it twice.", "Subtract the penalty for a common scale.", "The 0.30 includes an extra cost."],
    ], [
      "A coefficient is −4 and L2 strength is 0.1. What does half the strength times its square add to the objective?",
      ["0.8", "−0.4", "1.6"], 0,
      ["Half of 0.1 times 16 is 0.8.", "That is the derivative contribution.", "Remember the factor of one half."],
    ]],
    [
      "Why might identical accuracy coexist with different cross-entropy?",
      ["Loss uses only the winning index", "Accuracy always includes L2", "True-class probabilities differ"], 2,
      ["It uses the assigned probability.", "Classification accuracy counts correct labels.", "Winning labels can stay fixed as confidence changes."],
    ],
  ),
  "fit-image-filters": checks("fit-image-filters",
    [[
      "What does spatial weight sharing mean?",
      ["All filters must match", "One filter is reused at multiple locations", "Each pixel gets its own filter"], 1,
      ["Different filters can specialize.", "This lets a pattern move within the image.", "That removes sharing across positions."],
    ], [
      "What does 2 × 2 max pooling keep per window and channel?",
      ["The average", "A learned sum", "The largest response"], 2,
      ["That is average pooling.", "Max pooling has no learned weights.", "One local maximum survives."],
    ]],
    [[
      "Three 3 × 3 filters scan a 10 × 10 image with no padding at stride one. After 2 × 2 pooling at stride two, how many features remain?",
      ["192", "75", "48"], 2,
      ["That counts before pooling.", "That assumes convolution preserved the image width.", "Three maps shrink from 8 × 8 to 4 × 4."],
    ], [
      "A filter with rows (−1, 1) and (−1, 1) slides over rows (5, 2) and (7, 3). What is its response before clipping, without flipping the filter?",
      ["0", "−7", "7"], 1,
      ["Clipping comes later.", "Add two signed differences of −3 and −4.", "This reverses the left and right weights."],
    ]],
    [
      "What changes when a fixed convolution scans a larger image at the same stride and channel count?",
      ["More spatial responses", "More learned kernel weights", "More output channels"], 0,
      ["The kernel visits more positions.", "The same parameters are reused.", "Filter count determines channel count."],
    ],
  ),
  "inspect-batch-errors": checks("inspect-batch-errors",
    [[
      "Where should a rotated training crop be assigned if used for fitting?",
      ["Validation", "Randomly across all splits", "Training only"], 2,
      ["The source would appear in both splits.", "Random placement can leak near duplicates.", "It inherits the original image group."],
    ], [
      "Which quantity should stay fixed across starter runs differing only in model initialization?",
      ["Detector count", "Initial model logits", "Model error IDs"], 0,
      ["The detector uses pixels and fixed rules.", "These depend on sampled weights.", "Changed weights can change predictions."],
    ]],
    [[
      "Of 30 images both solve 20, only the model solves four and only the rule solves five. What follows?",
      ["The rule wins by one and both miss one", "The model wins by four", "Both miss nine"], 0,
      ["Counts are 25 versus 24 with 29 solved by either.", "This ignores the five rule-only successes.", "Those nine are disagreements."],
    ], [
      "One batch has 2 correct out of 4 and another 15 out of 16. What is accuracy across all images?",
      ["About 72%", "About 94%", "85%"], 2,
      ["Averaging rates weights batches equally despite different sizes.", "That uses only the larger batch.", "Pool 17 correct across 20 cases."],
    ]],
    [
      "One dim batch yields 16 successes out of 16. What remains uncertain?",
      ["Whether any sampled image failed", "Variation across dim batches", "The denominator for this batch"], 1,
      ["The observed count rules out a miss.", "More independent batches are needed.", "All 16 are counted."],
    ],
  ),
  "shape-attention": checks("shape-attention",
    [[
      "Which axis receives softmax for one query?",
      ["Source key positions", "Query positions", "Value coordinates"], 0,
      ["The query distributes unit mass over keys.", "That normalizes across different requests.", "These supply the output features."],
    ], [
      "What divisor scales dot products in a standard attention head?",
      ["Value width", "Square root of key width", "Number of source positions"], 1,
      ["That determines the result width.", "Scaling uses the shared query and key feature count.", "That counts scores per query."],
    ]],
    [[
      "Two queries attend to seven keys with five features per value. What is the output shape for one head?",
      ["7 × 5", "2 × 5", "2 × 7"], 1,
      ["That is the value matrix.", "Each query receives a mixture of five-dimensional values.", "That is the score matrix."],
    ], [
      "A query and key have dot product 10 and width 25. What is the scaled score before softmax?",
      ["2", "0.4", "10"], 0,
      ["Divide ten by five.", "Use the square root of 25.", "This is the unscaled product."],
    ]],
    [
      "Weights of 0.25 and 0.75 mix values 8 and 4. What is the output?",
      ["6", "7", "5"], 2,
      ["This gives equal weights.", "This reverses the weights.", "The contributions are 2 and 3."],
    ],
  ),
  "test-causal-masks": checks("test-causal-masks",
    [[
      "When should a causal mask exclude future keys?",
      ["After computing the loss", "Before softmax", "After summing values"], 1,
      ["Training predictions have already leaked.", "Only allowed positions enter the denominator.", "The forbidden contribution is already mixed in."],
    ], [
      "Which keys are permitted at zero-based position two in causal self-attention with the diagonal included?",
      ["Zero and one only", "Two and later positions", "Zero through two"], 2,
      ["That excludes the current position.", "That allows future information.", "Current and earlier positions remain visible."],
    ]],
    [[
      "Three equal logits correspond to values 6, 12 and a forbidden 30. A query returns 6 instead of 9. Which bug fits?",
      ["Leaving all keys visible", "Allowing only the second key", "Zeroing the last weight without renormalizing"], 2,
      ["The mean would be 16.", "That would return 12.", "The first two weights stay at one third."],
    ], [
      "A mask blocks all positions in a padded row. Why does the usual softmax over negative infinities fail?",
      ["It always selects the first token", "There is no positive normalization mass", "It assigns a valid uniform distribution"], 1,
      ["Softmax has no such fallback.", "Every exponential is zero, so define separate padding behavior.", "No key is allowed to receive mass."],
    ]],
    [
      "A changed future value leaves every output unchanged. What check would strengthen the test?",
      ["Confirm a later allowed row responds", "Reduce numerical precision", "Repeat with the original value"], 0,
      ["This checks the perturbation reached the calculation.", "Rounding could hide additional changes.", "An identical input cannot test sensitivity."],
    ],
  ),
  "profile-inference": checks("profile-inference",
    [[
      "What does peak traced allocation omit in the supplied inference benchmark?",
      ["All newly traced temporary arrays", "Only the warm-up time", "Weights already allocated before tracing"], 2,
      ["New tracked allocations contribute to the peak.", "Time and allocated bytes are distinct measures.", "Persistent parameters are counted separately."],
    ], [
      "Why warm up an inference method before timing repetitions?",
      ["Separate first-use costs from repeated work", "Eliminate timing variation", "Count model parameters"], 0,
      ["This estimates performance after setup.", "External load still varies.", "Storage is measured independently."],
    ]],
    [[
      "A service handles 100 images in 20 ms together. Which claim fits?",
      ["Batch throughput is 5,000 images per second", "Each isolated request takes 0.2 ms", "Throughput is 500 per second"], 0,
      ["Divide 100 by 0.020 seconds.", "Batch amortization hides per-call overhead.", "Twenty milliseconds is one fiftieth of a second."],
    ], [
      "Two layers store 200 weights and 12 biases in float32. What storage is needed for those values?",
      ["800 bytes", "1,696 bytes", "848 bytes"], 2,
      ["This excludes the biases.", "That assumes eight bytes per value.", "All 212 values require four bytes each."],
    ]],
    [
      "One method is timed on normalized arrays and the other on raw pixels. What repairs the comparison?",
      ["Use the lowest time only", "Use the same input boundary for both", "Time more repetitions only"], 1,
      ["A minimum cannot correct missing conversion work.", "This charges equivalent work to both methods.", "Repetition preserves the mismatch."],
    ],
  ),
  "evaluate-deep-model": checks("evaluate-deep-model",
    [[
      "What belongs in a frozen evaluation plan?",
      ["Split IDs, settings and decision metric", "The best seed found on reserved images", "Only the architecture name"], 0,
      ["These define the comparison before test results arrive.", "That uses test evidence to tune.", "The training and assessment choices remain unknown."],
    ], [
      "Why include the fixed detector in a model card?",
      ["It guarantees a minimum model score", "It represents the alternative the model must justify replacing", "It chooses the training labels"], 1,
      ["The trained classifier can perform worse.", "A model score alone cannot establish a gain.", "The generator defines the correct orientation."],
    ]],
    [[
      "A candidate fixes three errors in one batch but exceeds a required latency ceiling. What should the team do?",
      ["Remove slow calls from the report", "Keep the current compliant method and retest offline", "Switch immediately because three errors disappeared"], 1,
      ["This hides violations of the operational requirement.", "The gain is narrow and the latency requirement still applies.", "This ignores both workload and coverage limits."],
    ], [
      "The classifier scores 48/50 and a rule scores 47/50 on the same reserved cases. What does that establish?",
      ["A net gain of one on these 50 cases", "Exactly one disagreement", "A guaranteed two-point gain on future batches"], 0,
      ["The counts determine the difference but leave overlap unknown.", "Wins and regressions could cancel each other.", "The observed rate difference may vary on new data."],
    ]],
    [
      "A team revises settings after inspecting final errors. What evidence can independently evaluate the revision?",
      ["The same records in a new order", "The original training data", "New untouched batches"], 2,
      ["Reordering leaves the evidence unchanged.", "The weights were fitted there.", "They played no role in choosing the revision."],
    ],
  ),
};

export const deepEvidence: Record<string, ObjectiveEvidence[]> = {
  "trace-image-axes": [{
    objective: "trace-image-axes", recallItem: "trace-image-axes-recall-1", transferItem: "trace-image-axes-transfer-1",
    artifact: "An indexed pixel trace and normalization sketch.",
    criterion: "Compute the row-major offset and align one mean to each image.",
    project: { project: "deep-model-evaluation", criterion: "reproduce" },
  }],
  "reproduce-logits": [{
    objective: "reproduce-logits", recallItem: "reproduce-logits-recall-1", transferItem: "reproduce-logits-transfer-1",
    artifact: "A layer-by-layer score and loss comparison.",
    criterion: "Match weights and inputs before comparing hidden values, logits and loss.",
    project: { project: "deep-model-evaluation", criterion: "reproduce" },
  }],
  "check-gradients": [{
    objective: "check-gradients", recallItem: "check-gradients-recall-1", transferItem: "check-gradients-transfer-1",
    artifact: "A two-step gradient trace.",
    criterion: "Show the derivative and new weight at each step and diagnose unwanted accumulation.",
    project: { project: "deep-model-evaluation", criterion: "reproduce" },
  }],
  "compare-loss-curves": [{
    objective: "compare-loss-curves", recallItem: "compare-loss-curves-recall-1", transferItem: "compare-loss-curves-transfer-1",
    artifact: "Two labeled loss curves and a selection note.",
    criterion: "Hold initialization and budget fixed and compare unpenalized predictive losses on validation.",
    project: { project: "deep-model-evaluation", criterion: "split" },
  }],
  "fit-image-filters": [{
    objective: "fit-image-filters", recallItem: "fit-image-filters-recall-1", transferItem: "fit-image-filters-transfer-1",
    artifact: "A spatial trace and validation count for a fitted classifier.",
    criterion: "Derive the feature width after pooling and report scores on untouched validation IDs.",
    project: { project: "deep-model-evaluation", criterion: "reproduce" },
  }],
  "inspect-batch-errors": [{
    objective: "inspect-batch-errors", recallItem: "inspect-batch-errors-recall-1", transferItem: "inspect-batch-errors-transfer-1",
    artifact: "A grouped manifest and paired error table.",
    criterion: "Keep related cases together and reconcile both correct counts with the disagreement rows.",
    project: { project: "deep-model-evaluation", criterion: "comparison" },
  }],
  "shape-attention": [{
    objective: "shape-attention", recallItem: "shape-attention-recall-1", transferItem: "shape-attention-transfer-1",
    artifact: "A dimension trace and weighted output.",
    criterion: "Match query and key widths, normalize across keys and preserve value width.",
  }],
  "test-causal-masks": [{
    objective: "test-causal-masks", recallItem: "test-causal-masks-recall-1", transferItem: "test-causal-masks-transfer-1",
    artifact: "A changed-token test with a positive control.",
    criterion: "Verify a stable prefix, a responsive allowed row and normalized allowed weights.",
  }],
  "profile-inference": [{
    objective: "profile-inference", recallItem: "profile-inference-recall-1", transferItem: "profile-inference-transfer-1",
    artifact: "A matched benchmark report.",
    criterion: "State timing boundaries, ranges, workloads and separate parameter bytes from traced allocations.",
    project: { project: "deep-model-evaluation", criterion: "cost" },
  }],
  "evaluate-deep-model": [{
    objective: "evaluate-deep-model", recallItem: "evaluate-deep-model-recall-1", transferItem: "evaluate-deep-model-transfer-1",
    artifact: "A model card with a recommendation and next test.",
    criterion: "Tie the choice to paired results, cost constraints and coverage limits.",
    project: { project: "deep-model-evaluation", criterion: "limits" },
  }],
};
