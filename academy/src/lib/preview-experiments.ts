import { assign, decompose, project, updateBelief } from "./preview-models.ts";

const round = (x: number) => Number(x.toFixed(3));
const percent = (x: number) => `${(x * 100).toFixed(1)}%`;

export const experiments = {
  "pca-playground": {
    title: "PCA Playground",
    goal: "Rotate a line through a centered cloud and measure how much variation survives projection.",
    setup: "Start with coordinates and squared distances. The mean on each axis is zero. To compress each point to one number, take its signed distance along a line through the origin. For angle θ from x toward y, the score is x cos θ + y sin θ. The line stays in the horizontal plane. Each point’s height z is lost.",
    prediction: "Start at 90°. Predict whether turning toward the x axis will raise or lower the sum of squared scores. What will happen to points above and below the origin?",
    control: "Line angle",
    guide: "The gold rod is the projection line. Thin rods join original spheres to their projected cubes. At camera angle 90°, x runs right, y runs back and z runs up.",
    headers: ["Point (x, y, z)", "Score", "Squared distance to line"],
    runs: [90, 60, 45, 30, 0].map(value => {
      const { points, retained } = project(value);
      return { value, label: value + "°", summary: "Variance retained: " + percent(retained),
        rows: points.map(p => [p.point.join(", "), round(p.score), round(p.squaredError)]) };
    }),
    explain: "Compare the losses at 90° and 0°. Why does the widest direction help here?",
    answer: "Divide the sum of squared scores by the total squared distance from the origin, 10.5. The y axis keeps 2/10.5 and the x axis keeps 8/10.5. The two vertical points project to zero in every run. Here the axes are uncorrelated, and x has the greatest variance. It is the first principal component direction, even if we allow the line to tilt vertically.",
    transfer: "A fresh centered cloud has uncorrelated axes with variances 2, 3 and 5. Which single axis would PCA keep? How much variance survives, and what if the line points the other way?",
    solution: "Choose z. It captures 5 of 10 variance units, or 50%. Reversing the axis flips the scores but preserves their squares and the reconstructed points.",
  },
  "bias-variance": {
    title: "Bias–Variance Tightrope",
    goal: "Compare predictions across training samples and separate systematic error from instability.",
    setup: "Start with means and squared errors. At one fixed input the true mean response is 5. For each model, three equally likely training sets give three simulated predictions. Compare them with the true mean so we can leave observation noise out of this calculation.",
    prediction: "Which setting will give the smallest average squared error? Predict whether getting the average prediction exactly right guarantees the best result.",
    control: "Model flexibility",
    guide: "Across the three training sets, front bars are predictions and back bars are the reference value 5. Height gives the response. Rotate to compare each pair.",
    headers: ["Training set", "Prediction", "Squared error"],
    runs: ["Low", "Medium", "High"].map((label, value) => {
      const d = decompose(value);
      return { value, label, summary: `Mean prediction ${round(d.mean)}. Squared bias ${round(d.biasSquared)} + variance ${round(d.variance)} = mean squared error ${round(d.mse)}.`,
        rows: d.predictions.map((p, i) => [i + 1, p, (p - d.truth) ** 2]) };
    }),
    explain: "Compare medium and high flexibility. Why does one lose despite matching the mean?",
    answer: "Squared bias measures the squared gap between the average prediction and 5. Variance averages the squared gaps from the average prediction. Medium and high both have zero bias, but variance rises from 2/3 to 32/3. A new noisy observation would add irreducible noise variance to expected error under independent, zero-mean noise.",
    transfer: "At another input the true mean is 8. Model A always predicts 7. Model B predicts 6 and 10 equally often. Which has smaller squared bias? Which minimizes expected squared error?",
    solution: "B has zero bias but variance 4. A has squared bias 1 and variance 0. A wins on expected squared error, 1 versus 4.",
  },
  "bayesian-updating": {
    title: "Bayesian Updating",
    goal: "Use counts to explain why the same alert can mean different things in different batches.",
    setup: "Start with percentages. In a simulated batch of 1,000 parts, a detector flags 90% of faulty parts and 10% of working parts. Before seeing an alert, the probability of a fault is the batch’s fault rate. This is the prior. After an alert, restrict the denominator to flagged parts.",
    prediction: "If only 1% of parts are faulty, will most flagged parts actually be faulty? Predict what happens if only the prior increases.",
    control: "Prior fault rate",
    guide: "The front pair shows the whole batch and the back pair shows flagged parts only. Each pair splits into faulty and working parts. Bar height is the square root of the count to keep small groups visible. Use the table for ratios.",
    headers: ["Condition", "All parts", "Flagged", "Unflagged"],
    runs: [1, 5, 10, 25, 50].map(value => {
      const d = updateBelief(value);
      return { value, label: value + "%", summary: `Fault probability after a flag: ${d.hits} / ${d.hits + d.falseAlarms} = ${percent(d.posterior)}.`,
        rows: [["Faulty", d.faulty, d.hits, d.faulty - d.hits], ["Working", d.working, d.falseAlarms, d.working - d.falseAlarms]] };
    }),
    explain: "Find the prior where true alerts equal false alarms. Explain how the group sizes affect the result.",
    answer: "At 1%, only 9 of 108 flagged parts are faulty. At 10%, 90 faulty and 90 working parts are flagged. The detector behaves identically in each group across batches. Changing the group sizes changes how many alerts each group contributes.",
    transfer: "A different batch has 20 faulty and 180 working parts. A new detector flags 80% of faulty and 5% of working parts. Given a flag, what is the updated probability of a fault?",
    solution: "There are 16 true alerts and 9 false alarms. The posterior probability is 16/25, or 64%. The 80% rate conditions on having a fault, while 64% conditions on a flag.",
  },
  clustering: {
    title: "Nearest-centroid clustering",
    goal: "Rescale one feature and test whether the nearest cluster changes.",
    setup: "Start with Euclidean distance, the square root of the sum of squared coordinate gaps. In the assignment step of k-means, choose the nearest center. Hold centers A (0, 0, 0) and B (3, 2, 2) fixed in raw units. Assign Q (1, 0, 2). Multiply the third feature of all three points by the same scale before measuring.",
    prediction: "When the scale doubles from 1 to 2, which center gets farther from Q? Will that change the assignment?",
    control: "Third-feature scale",
    guide: "Cubes mark centers. The sphere marks Q. The thicker link indicates the nearer center. At camera angle 90°, x runs right, y runs back and the scaled third feature runs up.",
    headers: ["Point", "Scaled coordinates", "Distance to Q"],
    runs: [1, 0.5, 1.5, 2].map(value => {
      const d = assign(value);
      return { value, label: value + "×", summary: "Nearest center: " + d.nearest + ".",
        rows: [["Q", d.query.join(", "), 0], ...d.centers.map((c, i) => [i ? "B" : "A", c.join(", "), round(d.distances[i])])] };
    }),
    explain: "Compare the two links to Q. Which distance is constant and why?",
    answer: "Q and B share their third coordinate, so their distance stays √8. The distance to A rises from √5 at scale 1 to √17 at scale 2. Scaling changes how much a feature contributes to distance. An assignment can change even though no raw observation changed.",
    transfer: "Assign a fresh point R (0, 1, 2) to the same centers at scale 1 and at scale 2. What if you doubled all features together instead?",
    solution: "A is nearer at scale 1 (√5 versus √10). B is nearer at scale 2 (√17 versus √10). Doubling every feature together doubles both original distances, so A would remain nearer.",
  },
};
