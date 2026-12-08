// Prompts use examples distinct from the lesson checkpoints.
window.studyRecall = {
  vectors: [
    "A fruit has feature vector (weight, sweetness) = (4, 7). Its sweetness falls by 2. What is the new vector?",
    "(4, 5). Sweetness is the second coordinate.",
  ],
  probability: [
    "A jar has 3 red, 2 green, and 5 blue tokens. What is the chance of a non-blue draw?",
    "5/10, or 50%. Count red and green outcomes together.",
  ],
  matrix: [
    "A horizontal shear coefficient is −1. Where does (2, 3) land?",
    "(−1, 3). The x coordinate becomes 2 + (−1) × 3.",
  ],
  bayes: [
    "Out of 40 flagged items, 8 are defective. What probability does this estimate, and what is it?",
    "P(defect | flag) = 8/40 = 20%. The denominator counts flagged items only.",
  ],
  expectation: [
    "One quarter of trials earn 12 credits. The rest lose 4. What is the mean payoff?",
    "0 credits. Multiply each payoff by its probability: 3 − 3.",
  ],
  standardize: [
    "Training mean is 20 and deviation is 5. A new value is 10. What z-score should the model see?",
    "−2. Subtract the training mean and divide by its deviation.",
  ],
  regression: [
    "A model predicts 7 and the true value is 10. What is the residual (target minus prediction) and squared error?",
    "The residual is 3 and its squared error is 9.",
  ],
  logistic: [
    "Two examples have logits −1 and +1. Which is above probability 0.5?",
    "+1. The sigmoid is increasing and a logit of zero maps to exactly 0.5.",
  ],
  descent: [
    "A single weight is −2. Its local derivative is −3. With a 0.1 learning rate, where does it move?",
    "−1.7. Subtract 0.1 times the derivative, so the weight increases by 0.3.",
  ],
  generalization: [
    "A smaller k gets perfect training accuracy but poor validation accuracy. Which scores guide the choice of k?",
    "Validation scores. Choose using data the fitted classifier did not train on, then keep a separate test split.",
  ],
  kmeans: [
    "Three points assigned to one cluster are at 2, 6, and 7. Where does its center move?",
    "5, the arithmetic mean of the three assigned points.",
  ],
  selection: [
    "You apply scaling inside a five-fold evaluation. Which examples determine each fold’s mean?",
    "Only that fold’s training examples. The validation fold uses the already fitted transform.",
  ],
  activation: [
    "A ReLU receives input 3, weight −1, and bias 2. What does it output?",
    "0. The weighted sum is −1 and ReLU clamps it to zero.",
  ],
  chain: [
    "Two linear layers multiply by −2 and 4. What is the derivative from input to output?",
    "−8. Multiplication through successive layers also multiplies their local derivatives.",
  ],
  xor: [
    "What are the four XOR outputs for 00, 01, 10, and 11?",
    "0, 1, 1, 0. The positive cases have exactly one active input.",
  ],
  flow: [
    "A gradient of 1 passes through four factors of 0.5. How much arrives?",
    "1/16. The four factors multiply.",
  ],
  residual: [
    "If F′(x) = 0.2 in a residual block x + F(x), what is the local derivative?",
    "1.2. The identity path contributes 1.",
  ],
  momentum: [
    "Why can an optimizer with momentum cross a minimum even when the current slope is small?",
    "Its update carries velocity from prior steps. The current gradient is only one contribution.",
  ],
  edges: [
    "A horizontal difference kernel sees equal pixels on its left and right. What response does it give?",
    "Zero. The left and right contributions cancel.",
  ],
  pool: [
    "What is max pooling over the values [2, 8, 4, 6]?",
    "8. It preserves the strongest activation and discards its location within the window.",
  ],
  stride: [
    "A width-5 input uses a width-3 kernel, stride 1, and no padding. How many outputs fit?",
    "3. The valid starts are 0, 1, and 2.",
  ],
  receptive: [
    "What is the receptive-field width after three width-3, stride-1 layers?",
    "7. Starting at width 1, each layer adds two input positions.",
  ],
  iou: [
    "Two boxes each have area 10 and overlap by 5. What is their intersection over union?",
    "5/15 = 1/3. The union counts shared area once.",
  ],
  transfer: [
    "Which parameters change if you train a prediction head on a frozen encoder?",
    "Only the head parameters. The encoder’s features stay fixed.",
  ],
  tokens: [
    "After a prefix, your data has two ‘red’, one ‘green’, and zero ‘blue’. With add-one smoothing, what is P(blue)?",
    "1/6. Blue gets one count and the total increases from three to six.",
  ],
  bpe: [
    "A merge joins symbols ab and c. How does it change [ab, c, d]?",
    "[abc, d]. The rule replaces the adjacent pair with one symbol.",
  ],
  attention: [
    "For fixed scores with a unique maximum, what happens as softmax temperature decreases toward zero?",
    "The largest score receives almost all the weight.",
  ],
  causal: [
    "In a six-token sequence, how many keys can the second query attend to with a standard causal mask?",
    "Two. It can see positions 1 and 2.",
  ],
  decoding: [
    "For token probabilities 0.6, 0.25, and 0.15, which tokens does top-p keep when p is 0.8?",
    "The first two. Their mass is 0.85, and the first alone has only 0.6.",
  ],
  retrieval: [
    "There are three relevant passages. The first four results contain two of them. What are recall@4 and precision@4?",
    "Recall is 2/3. Precision is 2/4. They use different denominators.",
  ],
  search: [
    "You want the fewest moves in a puzzle with equal-cost moves. Which frontier order is appropriate?",
    "Breadth-first. Its queue visits shallower states before deeper states.",
  ],
  cost: [
    "One edge costs 8. Two edges cost 3 each. Which route should uniform-cost search prefer?",
    "The two-edge route costs 6. It optimizes accumulated edge cost.",
  ],
  astar: [
    "A node has cost so far 6 and estimated remaining cost 3. What priority does A* assign?",
    "9, the sum of the cost so far and the estimate.",
  ],
  constraints: [
    "A < B with slots 1–3, and A is fixed at 2. What remains in B’s domain?",
    "Only 3. Remove values that violate the constraint.",
  ],
  minimax: [
    "Route A can yield 1 or 9. Route B can yield 3 or 4. Which has the greater guaranteed payoff?",
    "Route B. The opponent’s worst replies give guarantees 1 and 3.",
  ],
  dynamic: [
    "What makes caching a subproblem useful, and what must the key capture?",
    "The same subproblem occurs repeatedly. Its key must include every input that can change its answer.",
  ],
  reward: [
    "With γ = 0.8, a reward of 10 arrives one step later. What is its value now?",
    "8. Multiply by 0.8 once.",
  ],
  explore: [
    "In ε-greedy with four actions and ε = 0.4, what probability goes to each non-greedy action?",
    "10%. The exploration probability is divided equally among four actions.",
  ],
  bellman: [
    "Moving earns 2 now and reaches a state valued at 6. What is the backup with γ = 0.5?",
    "5. Add immediate reward 2 to half of the future value 6.",
  ],
  qlearning: [
    "Your Q estimate is 4, the target is 10, and the learning rate is 0.25. What is the update?",
    "5.5. Add one quarter of the temporal-difference error of 6.",
  ],
  stochastic: [
    "A gamble pays +5 with probability 0.8 and −5 otherwise. What is its expected return?",
    "3. Its weighted branches contribute +4 and −1.",
  ],
  offpolicy: [
    "The behavior policy picks A 20% of the time and the target picks it 60% of the time. What weight does an A outcome receive?",
    "3. Divide the target probability by the behavior probability.",
  ],
  threshold: [
    "An actual positive has score 0.4. With a threshold of 0.5, what kind of result is it?",
    "A false negative. The classifier rejects an actual positive.",
  ],
  groups: [
    "One group has 90 correct out of 100 and another has 2 correct out of 10. What is overall accuracy?",
    "92/110, about 83.6%. Add correct counts and divide by total examples.",
  ],
  calibration: [
    "A bin predicts 70% on average, but only 40% of its examples are positive. What does this indicate?",
    "Overconfidence for that bin. The observed rate is 30 percentage points below the forecast.",
  ],
  shift: [
    "Does overall accuracy have to stay fixed when only the subgroup mix changes?",
    "No. Changing the weights of groups with different accuracies can change the overall value.",
  ],
  fairrates: [
    "Two of eight actual positives were missed. What is the false-negative rate?",
    "25%. Divide missed positives by actual positives.",
  ],
  uncertainty: [
    "Two samples both show 80% accuracy. One has 20 observations and the other has 200 independent observations. Which estimate usually has a narrower interval?",
    "The 200-observation sample. More independent observations reduce sampling uncertainty.",
  ],
};

window.studyProjects = {
  foundations: [
    "Read the factory data as features and counts before writing the alert calculation.",
    "Use the sensor’s likelihoods to justify whether flagged parts should be inspected.",
    "Compare expected costs across shifts and stress-test the sensor assumptions.",
  ],
  ml: [
    "Define the prediction task and what counts as a useful baseline.",
    "Follow a prediction from neighborhood votes to held-out validation and choose a model.",
    "Keep the final split untouched while tuning, then compare errors against the baseline.",
  ],
  neural: [
    "Treat each unit as a computation you can inspect and check.",
    "Build XOR with two hidden units and observe where those outputs can saturate or fail.",
    "Stress-test held-out points and identify what a network that only sees a sum loses.",
  ],
  vision: [
    "Treat an image and a feature map as spatial arrays before scoring detections.",
    "Track how spatial support and stride change what a detector sees.",
    "Sweep confidence and overlap cutoffs, then compare precision and recall.",
  ],
  language: [
    "Extract and compare text tokens to build the lexical ranking baseline.",
    "Separate visible context from future or missing information when judging evidence.",
    "Check whether retrieved evidence supports the answer and handle absent evidence.",
  ],
  symbolic: [
    "Read the map as a state space with moves, obstacles, and entry costs.",
    "Replace cost-only frontier ordering with A* using a lower bound on the remaining cost.",
    "Check both planners against the same route costs and explain why states can be reused.",
  ],
  rl: [
    "Define a baseline return and choose what the agent values.",
    "Use Bellman backups and compare the value of stopping with trying again.",
    "Compare policies under different transition probabilities and explain your result.",
  ],
  responsible: [
    "Separate error counts by group and understand the threshold trade-off.",
    "Ask whether scores and prevalence match the deployment conditions.",
    "Select a feasible operating point and report both subgroup rates and uncertainty.",
  ],
};

window.studyPredictions = {
  matrix:
    "If shear doubles from 1 to 2, which coordinate of the input (1, 2) will change?",
  descent:
    "What do you predict will happen to the point’s position and loss after a small step?",
  xor: "Can the weight move the (1, 1) corner while leaving the (1, 0) corner unchanged?",
  pool: "Will moving the bright feature one cell to the right always change the pooled output?",
  causal:
    "Which keys do you expect query 3 can see after you turn on the mask?",
  cost: "At what toll would both routes have the same cost?",
  bellman:
    "Which part of the move value stays fixed when the discount changes?",
  threshold: "When you lower the threshold, which kind of error can increase?",
};
