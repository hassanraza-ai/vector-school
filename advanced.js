/* Each lab derives its graph and success condition from the current controls. */
(() => {
  const number = (value) => Number(value.toFixed(3));
  const knob = (key, label, min, max, step, value) => ({
    key,
    label,
    min,
    max,
    step,
    value,
  });
  const select = (key, label, options, value = options[0]) => ({
    key,
    label,
    options,
    value,
  });
  const palette = ["#7951c7", "#278371", "#bd6937", "#4977a6"];
  const escape = (value) =>
    String(value).replace(
      /[&<>]/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c],
    );
  const text = (x, y, value, anchor = "middle") =>
    `<text x="${x}" y="${y}" font-size="13" fill="#4b3979" text-anchor="${anchor}" dominant-baseline="middle">${escape(value)}</text>`;
  const svg = (content) =>
    `<svg class="plot" viewBox="0 0 480 210" aria-hidden="true">${content}</svg>`;

  function bars(entries) {
    const min = Math.min(0, ...entries.map(([, v]) => v));
    const max = Math.max(0, ...entries.map(([, v]) => v));
    const x = (v) => 150 + ((v - min) / (max - min || 1)) * 247;
    const zero = x(0);
    const row = 176 / entries.length;
    return svg(
      entries
        .map(([label, value], i) => {
          const y = 17 + row * (i + 0.5);
          return (
            text(140, y, label, "end") +
            `<rect x="150" y="${y - 8}" width="247" height="16" rx="4" fill="#eae4f1"/><rect x="${Math.min(x(value), zero)}" y="${y - 8}" width="${Math.abs(x(value) - zero)}" height="16" rx="4" fill="${palette[i % 4]}"/>` +
            text(435, y, number(value))
          );
        })
        .join("") +
        `<path d="M${zero} 17v176" stroke="#807292" opacity=".55"/>`,
    );
  }

  function curves(series) {
    const max = Math.max(1e-6, ...series.flatMap(([, values]) => values));
    const n = Math.max(...series.map(([, values]) => values.length));
    const x = (i) => 40 + i * (397 / (n - 1));
    const y = (v) => 166 - v * (124 / max);
    return svg(
      `<path d="M40 37v129h398M40 104h398" fill="none" stroke="#c9bdd7"/>` +
        text(40, 184, 0) +
        text(436, 184, n - 1) +
        text(240, 187, "Step") +
        text(24, 43, number(max)) +
        series
          .map(([label, values], i) => {
            const color = palette[i];
            return (
              `<polyline points="${values.map((v, j) => x(j) + "," + y(v)).join(" ")}" fill="none" stroke="${color}" stroke-width="2.6"/><circle cx="${x(values.length - 1)}" cy="${y(values.at(-1))}" r="4" fill="${color}"/><path d="M${73 + i * 191} 21h15" stroke="${color}" stroke-width="3"/>` +
              text(94 + i * 191, 21, label, "start")
            );
          })
          .join(""),
    );
  }

  function grid(cells, active = []) {
    const size = Math.min(45, 158 / cells.length, 402 / cells[0].length);
    const left = (480 - cells[0].length * size) / 2;
    const top = (210 - cells.length * size) / 2;
    return svg(
      cells
        .flatMap((row, i) =>
          row.map((value, j) => {
            const x = left + j * size,
              y = top + i * size;
            const fill = active[i]?.[j] ? "#cbb4ef" : "#eae3f2";
            return (
              `<rect x="${x}" y="${y}" width="${size - 2}" height="${size - 2}" rx="4" fill="${fill}"/>` +
              text(x + (size - 2) / 2, y + (size - 2) / 2, value)
            );
          }),
        )
        .join(""),
    );
  }

  function result(ok, metric, entries, visual = bars) {
    return { ok, metric, html: visual(entries) };
  }

  function add(id, content, controls, run) {
    lesson(id, ...content);
    labs[id] = { controls, run };
  }

  const average = (values) =>
    values.reduce((total, value) => total + value, 0) / values.length;

  // Foundations
  add(
    "matrix",
    [
      "Transform a vector with a matrix",
      "Use a matrix to move an entire basis.",
      "A linear transformation preserves vector addition and scaling. In a matrix, column j is where basis vector j lands. Any input is a weighted sum of these basis vectors, so the output is the same weighted sum of the columns. Matrix multiplication composes transforms, and changing the order usually changes the result.",
      "A horizontal shear sends (1, 0) to (1, 0) and (0, 1) to (s, 1). For input (1, 2), the output is (1 + 2s, 2). Horizontal shear shifts x in proportion to y.",
      "Use the shear to send (1, 2) to (5, 2).",
      "Where does the same shear send (0, 3)?",
      ["(2, 3)", "(6, 3)", "(5, 5)"],
      1,
      "The shear is 2, so x becomes 0 + 2 × 3.",
    ],
    [knob("s", "Shear s", -2, 3, 1, 0)],
    ({ s }) =>
      result(s === 2, `Output (${1 + 2 * s}, 2)`, [
        ["Input x", 1],
        ["Input y", 2],
        ["Output x", 1 + 2 * s],
        ["Output y", 2],
      ]),
  );

  add(
    "bayes",
    [
      "Update a belief with Bayes’ rule",
      "Separate the base rate from the strength of a signal.",
      "Bayes’ rule divides the joint probability of an event and the evidence by the total probability of the evidence. In classification, the evidence may also be common among negatives. The base rate controls how many opportunities there are for true and false alarms.",
      "In 1,000 parts with 10% defects, a sensor detects 80 of 100 defective parts. At a 20% false-alarm rate it also flags 180 good parts. Only 80 out of 260 alerts indicate defects.",
      "Keep both sensor rates fixed. Raise the defect base rate until alerts are more likely true than false.",
      "What happens to precision when defects become rarer and both sensor rates stay fixed?",
      ["It rises", "It stays fixed", "It falls"],
      2,
      "There are fewer true alarms relative to false alarms, since more parts come from the non-defective population.",
    ],
    [knob("prior", "Defect rate (%)", 5, 50, 5, 10)],
    ({ prior }) => {
      const correct = 8 * prior,
        falseAlarm = 2 * (100 - prior);
      return result(
        correct > falseAlarm,
        `P(defect | alert) = ${number((correct / (correct + falseAlarm)) * 100)}%`,
        [
          ["True alarms", correct],
          ["False alarms", falseAlarm],
        ],
      );
    },
  );

  add(
    "expectation",
    [
      "Compute an expected value",
      "Evaluate risk using weighted outcomes.",
      "Expected value is the probability-weighted average of all possible outcomes. It predicts the average over many comparable independent trials. Variance measures spread around that mean. Two decisions with equal expected value can have quite different downside risk.",
      "A process earns 20 credits with probability p and loses 5 otherwise. The mean is 20p − 5(1 − p), so the break-even point is p = 0.20.",
      "Find the smallest available success rate for which expected profit is at least 5 credits.",
      "If a perfectly reliable process also earns 5 credits, what is its variance?",
      ["0", "5", "25"],
      0,
      "Every outcome equals its mean, so all squared deviations are zero.",
    ],
    [knob("p", "Success rate (%)", 0, 100, 5, 20)],
    ({ p }) =>
      result(p === 40, `Expected profit ${number(p / 4 - 5)} credits`, [
        ["Gain contribution", p / 5],
        ["Loss contribution", -5 * (1 - p / 100)],
        ["Expected profit", p / 4 - 5],
      ]),
  );

  add(
    "standardize",
    [
      "Standardize with training statistics",
      "Put features in comparable units without leaking information.",
      "Standardization subtracts a training mean and divides by a training standard deviation. This makes one standardized unit equal one training standard deviation. Distance- and gradient-based methods often benefit when units become comparable. Fit the transformation within each training split, then apply its fixed parameters elsewhere.",
      "For training mean 10 and standard deviation 2, the test observation 14 becomes z = (14 − 10)/2 = 2. A shifted test distribution can still have a nonzero transformed mean.",
      "Choose the training mean and spread from the example so the standardized values for 8, 10, and 14 are −1, 0, and 2.",
      "What should you do if the test set has a different mean?",
      [
        "Use the training mean for its transform",
        "Fit both means on the test set",
        "Force the test mean to zero",
      ],
      0,
      "A test example must go through the preprocessing learned from training. Refitting can hide the shift you want to measure.",
    ],
    [
      knob("mean", "Training mean", 6, 14, 1, 8),
      knob("sd", "Training deviation", 1, 5, 1, 3),
    ],
    ({ mean, sd }) =>
      result(
        mean === 10 && sd === 2,
        `z-scores: ${[8, 10, 14].map((v) => number((v - mean) / sd)).join(", ")}`,
        [8, 10, 14].map((v) => [`Value ${v}`, (v - mean) / sd]),
      ),
  );

  // Machine learning
  add(
    "logistic",
    [
      "Turn a score into a probability",
      "Move a logistic decision boundary.",
      "Logistic regression maps a linear score to (0, 1) with the sigmoid σ(z) = 1/(1 + e⁻ᶻ). Its logits add linearly, while its probabilities saturate near zero and one. The bias moves the point where the predicted probability is 0.5. A classification threshold is a separate operating decision.",
      "With score 2x + b, an x of 1 sits on the 0.5 boundary when b = −2. Positive scores yield probabilities above 0.5.",
      "Move the 0.5 boundary to x = 2.",
      "At the same bias, what happens to the probability when x rises?",
      ["It decreases", "It increases", "It stays at 0.5"],
      1,
      "The slope is positive and the sigmoid increases with its input.",
    ],
    [knob("b", "Bias b", -6, 0, 1, 0)],
    ({ b }) =>
      result(
        b === -4,
        `0.5 boundary at x = ${-b / 2}`,
        [0, 1, 2, 3].map((x) => [
          `P at x=${x}`,
          1 / (1 + Math.exp(-2 * x - b)),
        ]),
      ),
  );

  add(
    "generalization",
    [
      "Measure generalization",
      "Fit and evaluate a small nearest-neighbor classifier.",
      "A k-nearest-neighbor classifier votes among its k closest training examples. Small k makes an irregular rule that can copy noisy labels. Larger k smooths that rule and can ignore local structure. A validation set helps choose k. An untouched test split measures the selected rule afterward.",
      "When measuring training predictions here, each point can vote for itself. With k = 1 this yields zero training errors even when one label is noisy.",
      "Choose a neighbor count with zero validation errors even though training has an error.",
      "If you use the validation set many times to compare settings, what should you do for final evaluation?",
      [
        "Report training accuracy",
        "Use an untouched test set",
        "Keep tuning on the test set",
      ],
      1,
      "An untouched test set estimates performance after all the selection decisions.",
    ],
    [knob("k", "Neighbors k", 1, 7, 2, 1)],
    ({ k }) => {
      const train = [
        [0, 0],
        [1, 0],
        [2, 0],
        [3, 1],
        [4, 0],
        [6, 1],
        [7, 1],
        [8, 1],
        [9, 1],
      ];
      const valid = [
        [2.9, 0],
        [3.8, 0],
        [6.3, 1],
        [8.6, 1],
      ];
      const errors = (set) =>
        set.filter(([x, y]) => {
          const neighbors = train
            .slice()
            .sort((a, b) => Math.abs(a[0] - x) - Math.abs(b[0] - x))
            .slice(0, k);
          return (
            Number(average(neighbors.map(([, label]) => label)) > 0.5) !== y
          );
        }).length;
      const training = errors(train),
        validation = errors(valid);
      return result(
        validation === 0 && training > 0,
        `Training errors ${training}/9 · Validation errors ${validation}/4`,
        [
          ["Training", training / 9],
          ["Validation", validation / 4],
        ],
      );
    },
  );

  add(
    "kmeans",
    [
      "Update cluster centroids",
      "See why initialization changes unsupervised learning.",
      "K-means alternates between assigning points to their nearest center and replacing each center with its assigned points’ average. This reduces within-cluster squared distance until the assignments stabilize. The objective can have local minima, and different initial centers can land in different partitions.",
      "For 1D points 0, 2, 3, 9, 11, centers 0 and 11 put the first three in cluster A. The centroid update moves A to 5/3 and B to 10.",
      "With center A fixed at 0, set the initial center B to give the first assignment two points in cluster B.",
      "Why run k-means from several starting configurations?",
      [
        "It finds ground-truth labels",
        "It makes all clusters equal",
        "It can find a smaller clustering objective",
      ],
      2,
      "Different starts may converge to different locally stable solutions.",
    ],
    [knob("b", "Initial center B", 1, 11, 1, 2)],
    ({ b }) => {
      const left = [],
        right = [];
      for (const p of [0, 2, 3, 9, 11])
        (p <= Math.abs(p - b) ? left : right).push(p);
      return result(
        right.length === 2,
        `A: [${left.join(", ")}] → ${number(average(left))} · B: [${right.join(", ")}] → ${number(average(right))}`,
        [
          ["New center A", average(left)],
          ["New center B", average(right)],
        ],
      );
    },
  );

  add(
    "selection",
    [
      "Select by cross-validation",
      "Measure consistency across validation folds.",
      "In k-fold cross-validation, each fold takes a turn as validation while the remaining folds train a fresh model. The mean validation score summarizes the result. Fold scores reveal instability. After selecting a configuration, refit it on all development data and evaluate once on an independent test set.",
      "A simple model scoring 0.78, 0.80, and 0.82 averages 0.80. A flexible model with 0.99, 0.66, and 0.67 looks strong on one split but averages 0.773.",
      "Choose the model with the highest mean validation accuracy. These fixed scores represent completed fold evaluations.",
      "Where should feature scaling be fitted for a cross-validation fold?",
      [
        "The entire dataset",
        "Only that fold’s training data",
        "Only that fold’s validation data",
      ],
      1,
      "Learn preprocessing parameters inside each fold to preserve its role as a held-out evaluation.",
    ],
    [select("model", "Model", ["Flexible", "Regularized", "Baseline"])],
    ({ model }) => {
      const scores = {
        Flexible: [0.99, 0.66, 0.67],
        Regularized: [0.86, 0.83, 0.85],
        Baseline: [0.78, 0.8, 0.82],
      }[model];
      return result(
        model === "Regularized",
        `Mean validation accuracy ${number(average(scores) * 100)}%`,
        [
          ...scores.map((s, i) => [`Fold ${i + 1}`, s]),
          ["Mean", average(scores)],
        ],
      );
    },
  );

  // Neural networks
  add(
    "xor",
    [
      "Build a nonlinear XOR network",
      "Combine two ReLU units into a nonlinear classifier.",
      "XOR labels exactly one active input as positive. The two positive corners of the unit square cannot be separated from the two negative corners by one line. Nonlinear hidden units can create boundaries on both sides of the positive region.",
      "With s = x₁ + x₂, use hidden output h = ReLU(s) − w·ReLU(s − 1). When w = 2, this equals 0, 1, 0 for s = 0, 1, 2.",
      "Set w so the continuous outputs exactly match all four XOR labels.",
      "What if both hidden units use identity activations?",
      [
        "The composition reduces to a linear or affine function",
        "The two hidden units still solve XOR",
        "The biases automatically learn a third region",
      ],
      0,
      "Compositions and sums of affine functions remain affine.",
    ],
    [knob("w", "Second hidden unit multiplier", 0, 3, 0.25, 0)],
    ({ w }) =>
      result(
        w === 2,
        `Outputs for (0,0), (0,1), (1,0), (1,1): 0, 1, 1, ${2 - w}`,
        [
          ["00", 0],
          ["01", 1],
          ["10", 1],
          ["11", 2 - w],
        ],
      ),
  );

  add(
    "flow",
    [
      "Inspect vanishing gradients",
      "Track what happens when derivatives multiply across layers.",
      "Backpropagation repeatedly multiplies local derivatives. If their magnitudes are consistently below one, an early parameter can receive a much smaller gradient than a late one. If derivatives are consistently larger than one, the product can grow rapidly. Real networks multiply matrices and can amplify some directions while shrinking others.",
      "An upstream gradient of 1 passing through three scalar derivatives of 0.5 arrives at the input as 0.125.",
      "Set the depth so the input gradient is less than 0.1 while the local derivative stays at 0.5.",
      "With eight identical scalar derivatives of 1.2, what happens to a gradient of 1?",
      ["It stays 1", "It shrinks toward zero", "It grows above 1"],
      2,
      "Each factor is greater than one, giving 1.2⁸.",
    ],
    [knob("depth", "Repeated layers", 1, 12, 1, 2)],
    ({ depth }) =>
      result(
        0.5 ** depth < 0.1,
        `Input gradient ${(0.5 ** depth).toPrecision(3)}`,
        [["Gradient", [...Array(depth + 1)].map((_, i) => 0.5 ** i)]],
        curves,
      ),
  );

  add(
    "residual",
    [
      "Add a residual connection",
      "Compare gradient flow through stacked blocks with and without a skip.",
      "A residual block returns x + F(x). Differentiating introduces an identity term, so a weak residual branch can still pass a gradient through the skip. This makes an identity mapping easy to express. The residual derivative can still interact with the skip term, so strong gradient flow is not guaranteed in every case.",
      "If F′(x) = 0.1, a plain block’s derivative is 0.1 and a residual block’s derivative is 1.1. Stacking four of each produces derivatives 0.0001 and 1.4641 respectively.",
      "Choose the smallest depth where the plain gradient is at most 0.001 and the residual gradient remains above 1.",
      "What is the derivative of x + F(x) when F′(x) = −1?",
      ["0", "1", "2"],
      0,
      "The identity path contributes 1 and the residual contributes −1. They cancel in this example.",
    ],
    [knob("depth", "Blocks", 1, 8, 1, 1)],
    ({ depth }) =>
      result(
        depth === 3,
        `Plain: ${(10 ** -depth).toPrecision(2)} · Skip: ${number(1.1 ** depth)}`,
        [
          ["Plain", 10 ** -depth],
          ["Residual", 1.1 ** depth],
        ],
      ),
  );

  add(
    "momentum",
    [
      "Compare gradient descent and momentum",
      "Tune momentum on a deterministic quadratic.",
      "Momentum carries previous updates into the next one. In this lab v ← βv + ∇L and w ← w − ηv. A run can travel faster when gradients keep pointing in one direction, but stored velocity can carry an iterate past a minimum. Initialization, learning rate, and momentum all matter.",
      "For L = w²/2 at w = 4, η = 0.1 and v = 0, the first update reaches 3.6 for every β. Starting on the second step, the previous gradient affects the result.",
      "Find a momentum factor that yields a loss below 0.15 after eight updates, with the learning rate fixed at 0.1.",
      "Which setting makes this update ordinary gradient descent?",
      ["β = 0", "β = 1", "w = 1"],
      0,
      "With β = 0, velocity consists only of the current gradient.",
    ],
    [knob("beta", "Momentum β", 0, 0.95, 0.05, 0)],
    ({ beta }) => {
      function lossTrace(factor) {
        let weight = 4,
          velocity = 0;
        const trace = [8];
        for (let i = 0; i < 8; i++) {
          velocity = factor * velocity + weight;
          weight -= 0.1 * velocity;
          trace.push(weight ** 2 / 2);
        }
        return trace;
      }
      const ordinary = lossTrace(0),
        momentum = lossTrace(beta);
      return result(
        momentum.at(-1) < 0.15,
        `Final loss ${number(momentum.at(-1))} · Baseline ${number(ordinary.at(-1))}`,
        [
          ["No momentum", ordinary],
          ["Selected β", momentum],
        ],
        curves,
      );
    },
  );

  // Vision
  add(
    "stride",
    [
      "Size a convolution output",
      "Plan kernel stride and padding.",
      "A kernel of width K scans N input cells. Padding P adds P cells on each side, and stride S advances the window by S cells per output. With dilation one and only complete windows, the output width is floor((N + 2P − K)/S) + 1. Apply the formula independently to width and height.",
      "For N = 7, K = 3, P = 0, S = 2, valid start indices are 0, 2, and 4.",
      "Use a stride of 2 and choose padding that produces four windows.",
      "Why does the formula round down?",
      [
        "It drops the first valid position",
        "A final partial window is excluded",
        "Even kernels are forbidden",
      ],
      1,
      "Only complete windows are included. A remainder is unused space at the end.",
    ],
    [
      knob("s", "Stride", 1, 3, 1, 1),
      knob("p", "Padding per side", 0, 2, 1, 0),
    ],
    ({ s, p }) => {
      const count = Math.floor((7 + 2 * p - 3) / s) + 1;
      const starts = Array.from({ length: count }, (_, i) => i * s - p);
      return result(
        s === 2 && count === 4,
        `${count} windows · Starts: ${starts.join(", ")}`,
        [
          ["Input", 7],
          ["Padded input", 7 + 2 * p],
          ["Output count", count],
        ],
      );
    },
  );

  add(
    "receptive",
    [
      "Trace a receptive field",
      "Calculate how much image context an output can see.",
      "A receptive field is the input region that can affect a unit. Let r be the field width and j the input spacing between adjacent positions. Each layer updates r ← r + (K − 1)j, then j ← jS. Start with r = j = 1. Padding changes alignment, and boundary units may see artificial padded values.",
      "Two width-three, stride-one layers see a width-five field. If the first layer instead has stride two, the second layer adds four cells, reaching width seven.",
      "Use the first layer’s stride to make two width-three layers cover seven input cells.",
      "Why does changing only the final layer’s stride leave this field width unchanged?",
      [
        "Stride changes the spacing between outputs",
        "The kernel becomes one cell wide",
        "The previous layer loses its weights",
      ],
      0,
      "The final stride changes where successive outputs start. Each output uses the same kernel and input spacing.",
    ],
    [knob("s", "First layer stride", 1, 4, 1, 1)],
    ({ s }) => {
      const r = 3 + 2 * s;
      return result(
        r === 7,
        `Field widths: input 1 → layer one 3 → layer two ${r}`,
        [
          ["Input", 1],
          ["Layer one", 3],
          ["Layer two", r],
        ],
      );
    },
  );

  add(
    "iou",
    [
      "Score overlapping boxes",
      "Compute intersection over union for detection.",
      "Intersection over union divides the shared area by the area covered by either box. For boxes with areas A and B and intersection I, union is A + B − I. Detection evaluations commonly pair an overlap threshold with confidence-based ranking and matching rules.",
      "Two 4×4 boxes aligned vertically and shifted horizontally by one cell share 12 cells. Their union spans 20 cells, so IoU is 0.6.",
      "Move the prediction to the largest horizontal offset that still meets an IoU threshold of 0.5.",
      "What is the IoU for disjoint boxes?",
      ["0", "0.5", "1"],
      0,
      "Their intersection has area zero.",
    ],
    [knob("shift", "Horizontal offset", 0, 5, 1, 3)],
    ({ shift }) => {
      const overlap = 4 * Math.max(0, 4 - shift),
        iou = overlap / (32 - overlap);
      const cells = Array.from({ length: 4 }, () =>
        Array.from({ length: 9 }, (_, i) =>
          i < 4 && i >= shift && i < shift + 4
            ? "Both"
            : i < 4
              ? "True"
              : i >= shift && i < shift + 4
                ? "Pred"
                : "·",
        ),
      );
      return result(
        shift === 1,
        `Intersection ${overlap} · Union ${32 - overlap} · IoU ${number(iou)}`,
        cells,
        (rows) =>
          grid(
            rows,
            rows.map((row) => row.map((v) => v === "Both")),
          ),
      );
    },
  );

  add(
    "transfer",
    [
      "Choose a transfer-learning strategy",
      "Compare adaptation choices on held-out vision data.",
      "Transfer learning reuses features learned on a source dataset. A frozen encoder trains only a new prediction head. Fine-tuning updates some or all of the encoder and can adapt features to the new data. With few labels, more trainable parameters can overfit. Compare strategies on identical splits and inspect important subgroups.",
      "A small target dataset yields validation accuracies 78% for a frozen encoder, 86% for partial fine-tuning, and 81% for full fine-tuning. Training accuracy ranks the choices differently.",
      "Use the simulated study to pick the highest validation accuracy on the small dataset.",
      "What can you conclude about performance on a new camera?",
      [
        "It is guaranteed to match",
        "It depends on the camera and needs measurement",
        "Fine-tuning removes camera shift",
      ],
      1,
      "The validation distribution does not establish performance after a camera change.",
    ],
    [
      select("strategy", "Training strategy", [
        "Frozen encoder",
        "Partial fine-tuning",
        "Full fine-tuning",
      ]),
    ],
    ({ strategy }) => {
      const [train, valid] = {
        "Frozen encoder": [0.81, 0.78],
        "Partial fine-tuning": [0.92, 0.86],
        "Full fine-tuning": [0.99, 0.81],
      }[strategy];
      return result(
        valid === 0.86,
        `Train ${number(train * 100)}% · Validation ${number(valid * 100)}%`,
        [
          ["Training", train],
          ["Validation", valid],
        ],
      );
    },
  );

  // Language
  add(
    "bpe",
    [
      "Merge tokens with byte-pair encoding",
      "Run one weighted merge on a toy corpus.",
      "BPE learns a vocabulary by repeatedly counting adjacent symbol pairs, merging a frequent pair, then recounting in the updated segmentation. Word frequencies matter because common words contribute their pairs many times. Production tokenizers may start from bytes and impose rules about which symbols may be merged.",
      "With 3 copies of a b a and 2 of a b c, the pair a b occurs five times, b a occurs three times, and b c occurs twice.",
      "Pick the most frequent pair to merge in this corpus.",
      "After merging a b, what is the segmentation of a b c?",
      ["a + bc", "ab + c", "abc"],
      1,
      "The merge replaces exactly the two adjacent symbols a and b.",
    ],
    [select("pair", "Merge pair", ["b a", "b c", "a b"])],
    ({ pair }) => {
      const counts = [
        ["a b", 5],
        ["b a", 3],
        ["b c", 2],
      ];
      const replaced = { "a b": "ab + c", "b a": "a + b + c", "b c": "a + bc" }[
        pair
      ];
      return result(pair === "a b", `a b c → ${replaced}`, counts);
    },
  );

  add(
    "causal",
    [
      "Mask future tokens",
      "Inspect the triangular attention pattern in a decoder.",
      "An autoregressive decoder predicts the next token using positions up to the current one. A causal mask prevents positions from attending to later tokens. During batched training, the full sequence can be present in memory while masked scores are set to negative infinity before softmax, giving future positions zero weight.",
      "For query position 2 in a four-token sequence, key positions 1 and 2 can contribute. Positions 3 and 4 are masked.",
      "Select query position 3 and enable the causal mask, so the first three keys can contribute but the fourth cannot.",
      "Why exclude a future token from the context during training?",
      [
        "It would leak the answer available only later",
        "It lowers the vocabulary size",
        "It makes all attention weights equal",
      ],
      0,
      "Training should match the information available during generation.",
    ],
    [
      knob("q", "Query position", 1, 4, 1, 1),
      select("mask", "Causal mask", ["Off", "On"]),
    ],
    ({ q, mask }) => {
      const active = Array.from({ length: 4 }, (_, i) =>
        Array.from({ length: 4 }, (_, j) => mask === "Off" || j <= i),
      );
      return result(
        q === 3 && mask === "On",
        `Query ${q} can use keys ${active[q - 1].flatMap((on, i) => (on ? [i + 1] : [])).join(", ")}`,
        active,
        (rows) =>
          grid(
            rows.map((row, i) =>
              row.map((allowed) =>
                allowed ? (i === q - 1 ? "Use" : "✓") : "×",
              ),
            ),
            rows,
          ),
      );
    },
  );

  add(
    "decoding",
    [
      "Decode with top-p sampling",
      "Control which tokens are eligible to be sampled.",
      "Top-p sampling sorts tokens by probability and takes the shortest prefix whose cumulative probability reaches p. The retained probabilities are then normalized. The choice keeps more tokens when the distribution is diffuse and fewer when a few tokens dominate.",
      "For probabilities [0.5, 0.3, 0.15, 0.05], p = 0.75 keeps the first two. Their normalized probabilities become 0.625 and 0.375.",
      "Set p to keep exactly the first three tokens.",
      "After keeping the first two, what happens to the third token?",
      [
        "It is sampled with probability 0.15",
        "It is sampled with reduced probability",
        "Its sampling probability is zero",
      ],
      2,
      "Top-p truncation removes tokens outside the selected prefix before renormalization.",
    ],
    [knob("p", "Cumulative probability p", 0.5, 1, 0.05, 0.65)],
    ({ p }) => {
      const probs = [0.5, 0.3, 0.15, 0.05],
        prefix = [0.5, 0.8, 0.95, 1];
      const retained = prefix.findIndex((total) => total >= p) + 1;
      const normalized = probs.map((prob, i) =>
        i < retained ? prob / prefix[retained - 1] : 0,
      );
      return result(
        retained === 3,
        `${retained} tokens eligible · Top token probability ${number(normalized[0])}`,
        normalized.map((v, i) => [`Token ${i + 1}`, v]),
      );
    },
  );

  add(
    "retrieval",
    [
      "Evaluate retrieval before generation",
      "Measure whether evidence reaches the model.",
      "Retrieval-augmented generation selects documents and passes excerpts to a generator. Recall@k measures the fraction of known relevant items among the first k results. Precision@k measures how much of the retrieved context is relevant. A correct retrieval score still leaves a separate question of whether the answer uses the evidence faithfully.",
      "If only ranks 1 and 4 are relevant, k = 2 gives recall 1/2 and precision 1/2. At k = 4 recall becomes 1 while precision stays 1/2.",
      "Find the smallest context size with full evidence recall for relevant ranks 1 and 4.",
      "If both relevant passages are retrieved but the answer contradicts them, which component needs investigation?",
      [
        "Generation or grounding",
        "Only the tokenizer",
        "Only the retrieval cutoff",
      ],
      0,
      "The evidence reached the generator. Check how the answer used and cited it.",
    ],
    [knob("k", "Retrieved passages k", 1, 6, 1, 2)],
    ({ k }) => {
      const found = k >= 4 ? 2 : 1;
      return result(
        k === 4,
        `Recall ${number(found / 2)} · Precision ${number(found / k)}`,
        [
          ["Recall@k", found / 2],
          ["Precision@k", found / k],
        ],
      );
    },
  );

  // Search and planning
  add(
    "astar",
    [
      "Rank the A* frontier",
      "Trade off cost already paid and estimated cost remaining.",
      "A* ranks a frontier by f(n) = g(n) + h(n). The accumulated cost g comes from the path, while h estimates the remaining cost. An admissible heuristic never overestimates the cheapest remaining cost. With a consistent heuristic, the estimate changes by at most the edge cost in the relevant direction, and graph search can settle nodes without reopening them.",
      "A has g = 2 and h = 5, while B has g = 4 and h = 1. With f values 7 and 5, B is expanded first.",
      "Keep A’s estimate at 5. Increase B’s estimated remaining cost to the smallest integer that gives A strictly higher priority.",
      "What behavior does A* have with h = 0 everywhere?",
      ["Depth-first", "Uniform-cost search", "Greedy best-first"],
      1,
      "With zero heuristic, the priority equals the accumulated path cost.",
    ],
    [knob("h", "Estimated cost from B", 0, 7, 1, 1)],
    ({ h }) =>
      result(h === 4, `f(A) = 7 · f(B) = ${4 + h}`, [
        ["A priority", 7],
        ["B priority", 4 + h],
      ]),
  );

  add(
    "constraints",
    [
      "Propagate a constraint",
      "Use domains to prune a small schedule.",
      "A constraint satisfaction problem has variables, allowed values for each, and rules for which assignments can coexist. Propagation eliminates values that have no supporting assignment across a constraint. Following a choice, repeat propagation until no more values can be removed or some domain becomes empty.",
      "For A < B and B < C with time slots 1–5, fixing A = 3 forces B = 4 and C = 5. Fixing A = 4 makes the schedule impossible.",
      "Fix A so that exactly one complete schedule remains.",
      "Does a nonempty domain for each variable always prove a general CSP has a solution?",
      [
        "Yes",
        "Only when each variable has six values",
        "No, compatible local choices can still conflict globally",
      ],
      2,
      "For example, a triangle cannot be colored with two colors, even though each individual edge admits support for either color.",
    ],
    [knob("a", "Slot for A", 1, 5, 1, 1)],
    ({ a }) => {
      const schedules = [];
      for (let b = a + 1; b <= 5; b++)
        for (let c = b + 1; c <= 5; c++) schedules.push([a, b, c]);
      const domain = (index) => [
        ...new Set(schedules.map((row) => row[index])),
      ];
      return result(
        schedules.length === 1,
        `${schedules.length} feasible schedules · B: ${domain(1).join(", ") || "empty"} · C: ${domain(2).join(", ") || "empty"}`,
        [
          ["A domain size", domain(0).length],
          ["B domain size", domain(1).length],
          ["C domain size", domain(2).length],
        ],
      );
    },
  );

  add(
    "minimax",
    [
      "Plan against an opponent",
      "Back up guaranteed outcomes in a game tree.",
      "Minimax assumes the opponent selects the least favorable continuation for you. At your nodes take the maximum child value. At an opponent node take the minimum. Alpha-beta pruning can skip branches that cannot change the resulting backed-up choice without changing the minimax value.",
      "Route A’s opponent replies give payoffs 2 or 8. Route B’s give 4 or 4. The guarantees are 2 and 4, so B wins even though A allows a higher payoff.",
      "Set A’s lower payoff to the smallest value that makes A strictly preferable.",
      "If the opponent plays randomly, which backup fits expected utility?",
      ["Maximum", "Probability-weighted mean", "Minimum in every case"],
      1,
      "An expectation uses the probabilities of the opponent's possible replies.",
    ],
    [knob("a", "Lower payoff after A", 0, 8, 1, 2)],
    ({ a }) =>
      result(a === 5, `Guaranteed payoff A: ${a} · B: 4`, [
        ["A worst case", a],
        ["A best case", 8],
        ["B guarantee", 4],
      ]),
  );

  add(
    "dynamic",
    [
      "Reuse subproblems",
      "Reduce repeated search with dynamic programming.",
      "Dynamic programming stores results for subproblems that recur. For paths on a directed acyclic graph, compute costs in reverse topological order and reuse child costs. For a recurrence evaluated with memoization, the speedup comes from visiting each reachable distinct state once.",
      "Fibonacci with F(0) = 0 and F(1) = 1 makes 9 calls in naive recursion for F(4), including repeated base cases. Memoization computes each of the 5 distinct states once.",
      "Choose the smallest n where naive recursion makes at least 20 calls, then compare with memoization.",
      "Why does memoization need a state key that captures all relevant inputs?",
      [
        "Otherwise different subproblems can reuse the wrong answer",
        "It runs each path independently",
        "It forces the choices into alphabetical order",
      ],
      0,
      "Only identical subproblems are guaranteed to have the same answer.",
    ],
    [knob("n", "Fibonacci input n", 2, 15, 1, 3)],
    ({ n }) => {
      const calls = [1, 1];
      for (let i = 2; i <= n; i++) calls.push(1 + calls[i - 1] + calls[i - 2]);
      return result(
        n === 6,
        `${calls[n]} naive calls · ${n + 1} unique states`,
        [
          ["Naive calls", calls[n]],
          ["States computed", n + 1],
        ],
      );
    },
  );

  // Reinforcement learning
  add(
    "bellman",
    [
      "Back up a Bellman value",
      "Propagate the value of a nearby reward.",
      "A Bellman backup evaluates an action with its immediate reward plus discounted value of its next state. In a stochastic environment, average over possible successors. To compute an optimal value, choose the action with the largest expected backup.",
      "For a deterministic transition with immediate reward 1 and V(next) = 8, discount 0.5 gives a backup of 5.",
      "Find the discount for which moving to that successor ties the exit reward of 7.",
      "What does a backup use at γ = 0?",
      [
        "Only the immediate reward",
        "Only the next value",
        "An average of both",
      ],
      0,
      "The discounted next value is multiplied by zero.",
    ],
    [knob("g", "Discount γ", 0, 1, 0.05, 0.25)],
    ({ g }) =>
      result(g === 0.75, `Exit: 7 · Move: ${number(1 + 8 * g)}`, [
        ["Exit", 7],
        ["Move", 1 + 8 * g],
      ]),
  );

  add(
    "qlearning",
    [
      "Update an action value from experience",
      "Move a Q estimate toward a temporal-difference target.",
      "Q-learning updates an observed state/action toward r + γ max Q(next, a). The difference between target and estimate is the temporal-difference error. A learning rate α controls how much of that error is incorporated. For a terminal transition the bootstrap contribution is zero.",
      "With old Q = 2, reward 1, γ = 0.5, and best next Q = 10, the target is 6. At α = 0.5 the updated estimate is 4.",
      "Choose a step size that moves from old Q = 2 to Q = 5 in one update.",
      "If the same transition were terminal, what would be the target?",
      ["10", "1", "6"],
      1,
      "After termination there is no future return to bootstrap.",
    ],
    [knob("a", "Learning rate α", 0, 1, 0.05, 0.25)],
    ({ a }) =>
      result(a === 0.75, `Old Q 2 · Target 6 · New Q ${number(2 + 4 * a)}`, [
        ["Old Q", 2],
        ["Target", 6],
        ["Updated Q", 2 + 4 * a],
      ]),
  );

  add(
    "stochastic",
    [
      "Choose under uncertain transitions",
      "Compare two actions when either can terminate an episode.",
      "Stochastic dynamics give each action a distribution over possible outcomes. A risk-neutral optimal policy compares expected return. Rare, severe losses can dominate that average. In a safety-critical application a designer may also impose explicit failure or tail-risk constraints.",
      "An action earns 10 on success or −10 on failure. At 70% success its mean is 4. An alternative pays 3 every time.",
      "Find the smallest available success probability where the risky action strictly beats the guaranteed reward of 3.",
      "Why should you keep the failure rate even after computing mean return?",
      [
        "Means reveal every individual outcome",
        "The average can hide how often severe losses occur",
        "Failure rate is equal to mean return",
      ],
      1,
      "Actions with similar averages can have very different probabilities of serious loss.",
    ],
    [knob("p", "Success probability (%)", 0, 100, 5, 50)],
    ({ p }) =>
      result(
        p === 70,
        `Risky mean ${p / 5 - 10} · Guaranteed mean 3 · Failure ${100 - p}%`,
        [
          ["Risky", p / 5 - 10],
          ["Guaranteed", 3],
        ],
      ),
  );

  add(
    "offpolicy",
    [
      "Estimate a different policy from logs",
      "Reweight outcomes by action probability.",
      "Importance sampling can estimate a target policy using samples from a behavior policy. In a one-step task, multiply each logged reward by π(a)/b(a). Every action the target might take needs support in the behavior policy. Large ratios create high variance, even when the estimator is unbiased in expectation.",
      "The behavior policy selects action A with probability 0.25. Four logs contain one A with reward 8 and three B outcomes. A target always choosing A yields one weighted reward 8/0.25 and three zeros, so the sample average is 8.",
      "Keep the logged sample and behavior policy fixed. Set the target share for A so its weight is exactly 2.",
      "What if the logger never took an action the target uses?",
      [
        "Use a weight of zero and call the estimate unbiased",
        "Its contribution cannot be estimated from this log by importance weighting",
        "The ratio becomes one",
      ],
      1,
      "With zero behavior probability, the log contains no evidence about the target action.",
    ],
    [knob("p", "Target probability of A (%)", 0, 100, 5, 25)],
    ({ p }) => {
      const a = p / 25,
        b = (100 - p) / 75,
        estimate = (8 * a + 3 * 2 * b) / 4;
      return result(
        p === 50,
        `Weight A ${number(a)} · Weight B ${number(b)} · Estimated return ${number(estimate)}`,
        [
          ["Weight A", a],
          ["Weight B", b],
        ],
      );
    },
  );

  // Responsible AI
  add(
    "calibration",
    [
      "Measure probability calibration",
      "Compare forecast confidence with observed frequencies.",
      "A calibrated predictor assigning probability 0.8 should be right about 80% of the time on comparable examples. A reliability plot compares average scores and empirical outcome rates for bins. A bin can contain very few observations, so calibration estimates need sample counts and uncertainty.",
      "If 9 out of 15 cases in a bin are positive, its observed rate is 60%. Forecasts of 90% in that group show overconfidence for the positive class.",
      "Set this group’s reported confidence to match the observed rate.",
      "Can a model that predicts the base rate for everyone be calibrated?",
      [
        "Yes, even if it cannot rank examples",
        "No, calibration requires perfect predictions",
        "Only if every person is negative",
      ],
      0,
      "A constant forecast equal to the observed event rate can be calibrated while offering no discrimination.",
    ],
    [knob("p", "Reported probability (%)", 0, 100, 5, 90)],
    ({ p }) =>
      result(
        p === 60,
        `Observed 9/15 · Calibration gap ${p - 60} percentage points`,
        [
          ["Reported (%)", p],
          ["Observed (%)", 60],
        ],
      ),
  );

  add(
    "shift",
    [
      "Stress-test a shifted population",
      "Measure accuracy as the mix of input conditions changes.",
      "Distribution shift occurs when development and deployment data have different distributions. A camera mix changing from daylight to nighttime is an example of changed inputs. If performance differs by condition, aggregate performance can move even when condition-specific error rates are fixed.",
      "At 95% day accuracy and 65% night accuracy, a population with 20% night images yields 89% overall accuracy. A 50/50 mix yields 80%.",
      "Choose a nighttime share at which overall accuracy falls below 80% despite fixed condition-level accuracy.",
      "Which evidence helps localize the cause of an aggregate drop?",
      [
        "A single training loss number",
        "Accuracy and prevalence by deployment condition",
        "The model's parameter count",
      ],
      1,
      "Condition-level results show whether the mix changed, performance within a condition changed, or both.",
    ],
    [knob("p", "Night image share (%)", 0, 100, 5, 20)],
    ({ p }) => {
      const accuracy = 95 - 0.3 * p;
      return result(accuracy < 80, `Overall accuracy ${number(accuracy)}%`, [
        ["Day (%)", 95],
        ["Night (%)", 65],
        ["Overall (%)", accuracy],
      ]);
    },
  );

  add(
    "fairrates",
    [
      "Compare subgroup error rates",
      "Use the right denominator to audit missed positives.",
      "The false-negative rate divides missed positives by the number of actual positives. Equal opportunity requires matching true-positive rates, equivalently false-negative rates, across groups. This is one criterion among several, and which metric matters depends on the operational harm and data quality.",
      "Group A has 4 misses among 20 actual positives, giving 20%. Group B has 6 misses among 10. Counts differ by only two while the rates differ by 40 points.",
      "Lower group B’s misses until the two false-negative rates match.",
      "What is the denominator for the false-positive rate?",
      [
        "All actual negatives",
        "All actual positives",
        "All predicted positives",
      ],
      0,
      "False-positive rate asks how often truly negative cases are falsely flagged.",
    ],
    [knob("miss", "Misses out of 10 in B", 0, 10, 1, 6)],
    ({ miss }) =>
      result(miss === 2, `FNR A 20% · FNR B ${miss * 10}%`, [
        ["A miss rate", 0.2],
        ["B miss rate", miss / 10],
      ]),
  );

  add(
    "uncertainty",
    [
      "Quantify uncertainty with fewer observations",
      "Inspect how a Wilson interval changes with sample size.",
      "A sample proportion is an estimate. The Wilson interval for a binomial proportion accounts for sampling uncertainty and stays within the range zero to one. This lab fixes the observed accuracy at 80% and varies the number of independent examples. Dependence, biased sampling, and label errors require separate checks.",
      "Eight correct out of ten and 80 out of 100 both yield 80%. With the larger sample the 95% interval is narrower.",
      "Find a sample size with a 95% Wilson interval narrower than 15 percentage points.",
      "Does a 95% interval account for missing subpopulations in your sample?",
      [
        "Yes, by construction",
        "Only if the interval is wide",
        "No, the sampling assumptions matter",
      ],
      2,
      "The interval addresses random sampling uncertainty under its model. It does not remove selection bias.",
    ],
    [knob("n", "Independent examples", 10, 200, 10, 20)],
    ({ n }) => {
      const z = 1.96,
        p = 0.8,
        d = 1 + (z * z) / n;
      const center = (p + (z * z) / (2 * n)) / d;
      const half =
        (z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n))) / d;
      return result(
        2 * half < 0.15,
        `95% Wilson interval [${number(100 * (center - half))}%, ${number(100 * (center + half))}%] · Width ${number(200 * half)} points`,
        [
          ["Lower bound", center - half],
          ["Estimate", p],
          ["Upper bound", center + half],
        ],
      );
    },
  );

  const branches = {
    foundations: [
      ["vectors", "probability"],
      ["matrix", "bayes"],
      ["expectation", "standardize"],
    ],
    ml: [
      ["regression", "logistic"],
      ["descent", "generalization"],
      ["kmeans", "selection"],
    ],
    neural: [
      ["activation", "chain"],
      ["xor", "flow"],
      ["residual", "momentum"],
    ],
    vision: [
      ["edges", "pool"],
      ["stride", "receptive"],
      ["iou", "transfer"],
    ],
    language: [
      ["tokens", "bpe"],
      ["attention", "causal"],
      ["decoding", "retrieval"],
    ],
    symbolic: [
      ["search", "cost"],
      ["astar", "constraints"],
      ["minimax", "dynamic"],
    ],
    rl: [
      ["reward", "explore"],
      ["bellman", "qlearning"],
      ["stochastic", "offpolicy"],
    ],
    responsible: [
      ["threshold", "groups"],
      ["calibration", "shift"],
      ["fairrates", "uncertainty"],
    ],
  };
  const levels = ["Beginner", "Intermediate", "Advanced"];
  for (const path of paths) {
    path.stages = branches[path.id].map((ids, i) => ({
      name: levels[i],
      lessons: ids,
    }));
    path.lessons = path.stages.flatMap((stage) => stage.lessons);
    for (const stage of path.stages)
      for (const id of stage.lessons) lessons[id].level = stage.name;
  }
})();
