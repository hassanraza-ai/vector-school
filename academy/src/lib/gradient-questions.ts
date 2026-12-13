import type { Question } from "./assessment-item";

export const retrievalQuestions: Question[] = [
  {
    id: "gradient-recall-1",
    prompt: "In a separate example, loss is 4, then 1, then 0.25. What do these observations show?",
    options: ["These steps reduced the loss.", "These steps increased the loss.", "The optimizer has reached the exact minimum."],
    correct: 0,
    feedback: [
      "Each measured loss is lower. The sequence supports progress over the observed steps.",
      "Compare each number to the one before it. Both changes are decreases.",
      "A decreasing sequence shows progress. You need more evidence to identify the exact minimum.",
    ],
  },
  {
    id: "gradient-recall-2",
    prompt: "At x = 3 the derivative is 6. Where does one step with learning rate 0.25 land?",
    options: ["4.5", "0", "1.5"],
    correct: 2,
    feedback: [
      "Gradient descent subtracts 0.25 × 6 from 3. Adding the term moves uphill here.",
      "The step size is 1.5, so the update stops halfway between 3 and 0.",
      "Subtract 0.25 × 6 from 3. The new position is 1.5.",
    ],
  },
  {
    id: "gradient-recall-3",
    concept: "Stationary points",
    prompt: "Both derivatives at a point are zero. What do you know before checking nearby losses?",
    options: ["The point must be a minimum.", "The point is stationary, and its type is still unknown.", "Every nearby point has the same loss."],
    correct: 1,
    feedback: [
      "A saddle or a maximum can also have zero derivatives.",
      "The gradient is zero. Check nearby losses to distinguish a minimum, maximum, and saddle.",
      "The derivatives describe the local slope at the point. Nearby losses can still change.",
    ],
  },
];

export const transferQuestions: Question[] = [
  {
    id: "gradient-transfer-1",
    prompt: "A two-parameter forecasting model shows loss 2, 5, 12, and 31. Each update oscillates across a narrow valley. What experiment would best test your diagnosis?",
    options: [
      "Increase the learning rate on the current trajectory.",
      "Start from the same parameters with a smaller rate and compare losses.",
      "Switch datasets and change the rate in the same run.",
    ],
    correct: 1,
    feedback: [
      "The widening oscillations suggest overshooting. Increasing the step size may make it worse.",
      "Keeping the starting point and data fixed isolates the rate. Look for smaller crossings and lower loss.",
      "Changing two things obscures the cause. Keep the data and start fixed while changing the rate.",
    ],
  },
  {
    id: "gradient-transfer-2",
    prompt: "An optimizer stops where both derivatives are zero. Nearby positions along x increase the loss. Nearby positions along y decrease it. What does the evidence establish?",
    options: [
      "The point is a local minimum.",
      "A higher rate guarantees that it escapes.",
      "The point is a saddle and a small change along y can lower loss.",
    ],
    correct: 2,
    feedback: [
      "A local minimum has no nearby points with lower loss. The y direction does.",
      "With zero gradient and no accumulated velocity, multiplying by a larger rate still produces no step.",
      "There are uphill and downhill directions near the stationary point. A small move along y lowers loss.",
    ],
  },
  {
    id: "gradient-transfer-3",
    format: "number",
    concept: "Learning rate and update size",
    prompt: "A model parameter is 3. Its loss derivative is 6 at that point. The learning rate is 0.17 with no momentum. Where does the next step land? Give the position to two decimal places.",
    expected: 1.98,
    tolerance: 0.005,
    explanation: "Multiply 0.17 by 6 to get a step of 1.02, then subtract it from 3. The new position is 1.98.",
    hint: "First multiply 0.17 by 6. Then subtract the result from the starting position. Check that your result is to the left of 3.",
  },
];

export const reviewQuestions: Question[] = [
  {
    id: "gradient-review-1",
    prompt: "Two runs use the same data and start at the same parameters. A large rate makes the loss grow, while a smaller rate makes it fall. What does that comparison support?",
    options: [
      "The large updates can overshoot useful positions.",
      "The original training data changed during the trial.",
      "The smaller rate always finds the best possible parameters.",
    ],
    correct: 0,
    feedback: [
      "The comparison isolates rate. The growing loss is consistent with updates that are too large.",
      "The data stayed fixed. The rate is the experimental variable.",
      "One successful trajectory gives no such guarantee. Compare the evidence for this run.",
    ],
  },
  {
    id: "gradient-review-2",
    prompt: "An optimizer is still moving when the slope becomes shallow. What could explain continued movement with momentum enabled?",
    options: [
      "The gradient must have turned into a constant.",
      "Earlier updates still contribute to the current velocity.",
      "The optimizer is measuring validation loss directly.",
    ],
    correct: 1,
    feedback: [
      "Momentum can keep an update moving even while the gradient changes.",
      "Momentum combines the current gradient with part of the preceding update.",
      "These steps are determined by the chosen loss and the stored velocity.",
    ],
  },
];
