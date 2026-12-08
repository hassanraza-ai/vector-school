# AI roadmap from foundations to capstones

Follow the levels within a branch, or use the readiness checks to enter where you already have experience. The capstone criteria below can guide a larger, independent version of each in-app project. Record the inputs, an initial result, what you changed, and a result that can be reproduced. Use the explanation you write to connect the evidence to the theory.

## Choose a route

- **Predict from data.** Start with AI Foundations and Machine Learning. Move into Neural Networks, then choose Computer Vision, Language Models, or both.
- **Reason about actions.** Start with AI Foundations and Search & Planning. Use probability and state transitions to move into Reinforcement Learning.
- **Evaluate decisions.** Start with the Machine Learning concepts of classification and held-out evaluation, then study Responsible AI alongside the branch whose systems you want to assess.

### AI Foundations

| Level | Concepts and practice |
| --- | --- |
| Beginner | Interpret a feature vector as a point, then derive a probability from counts. Check that you can explain what changes when a coordinate or the denominator changes. |
| Intermediate | Read a matrix by its effect on basis vectors. Compute a posterior by dividing the count of outcomes in both events by the count satisfying the evidence. |
| Advanced | Compare choices by probability-weighted payoff. Standardize features with the training mean and standard deviation and reuse those statistics on held-out data. |

**Independent project.** Build a feature and probability worksheet for a fictional tile sorter. Include two features on different scales, a 2 × 2 transform, and a table of 100 test outcomes split by whether a tile is defective and whether a sensor flagged it. Check the transform on both basis vectors. Estimate the proportion of flagged tiles that are defective, then rerun at a different base rate with the same sensor rates. Compare the expected costs of inspecting flagged tiles and inspecting every tile. Show one held-out example standardized with training statistics. [Mathematics for Machine Learning, chapters 2, 3 and 6](https://mml-book.github.io/) · [scikit-learn preprocessing](https://scikit-learn.org/stable/modules/preprocessing.html)

### Machine Learning

| Level | Concepts and practice |
| --- | --- |
| Beginner | Fit a line and measure its residuals. Convert logits to probabilities with the sigmoid. |
| Intermediate | Explore how an optimizer updates model weights. Compare training and validation errors across neighbor counts. |
| Advanced | Alternate assignment and centroid updates in k-means. Select a supervised model with cross-validation while keeping a final test set apart from both fitting and selection. |

**Independent project.** Compare two binary classifiers on the same labeled dataset. Establish a majority-class baseline, choose a metric based on the costs of missed positives and false alarms, and hold out a test set before tuning. Select between models by cross-validation with preprocessing fitted inside each fold. Report the baseline and selected model on the untouched set with a confusion matrix. For an unsupervised extension, discard the labels, run k-means from several starts, and compare the fitted clusterings. [Google's logistic regression module](https://developers.google.com/machine-learning/crash-course/logistic-regression) · [scikit-learn on common pitfalls](https://scikit-learn.org/stable/common_pitfalls.html) · [Cross-validation](https://scikit-learn.org/stable/modules/cross_validation.html) · [Clustering](https://scikit-learn.org/stable/modules/clustering.html#k-means)

### Neural Networks

| Level | Concepts and practice |
| --- | --- |
| Beginner | Compute a weighted sum and a ReLU, then use the chain rule to track a derivative through two layers. |
| Intermediate | Use XOR to see when a linear boundary is insufficient. Compare how repeated small or large derivatives affect gradient norms. |
| Advanced | Compare a stack with and without residual connections. Test how momentum changes a loss trace on a quadratic. |

**Independent project.** Train a linear classifier and a small multilayer perceptron on a noisy XOR dataset with a reproducible split. Plot their decision regions and compare held-out accuracy. Repeat the multilayer experiment with and without momentum using the same initial weights and batch order. Report training curves, test accuracy, and first-layer gradient norms. As a diagnostic, compare gradient norms for a deeper model with and without an identity skip connection and describe the dependence on initialization. [Dive into Deep Learning on multilayer perceptrons](https://d2l.ai/chapter_multilayer-perceptrons/mlp.html) · [Initialization](https://d2l.ai/chapter_multilayer-perceptrons/numerical-stability-and-init.html) · [Residual networks](https://d2l.ai/chapter_convolutional-modern/resnet.html) · [Momentum](https://d2l.ai/chapter_optimization/momentum.html)

### Computer Vision

| Level | Concepts and practice |
| --- | --- |
| Beginner | Apply an edge kernel to a pixel grid and track what max pooling retains. |
| Intermediate | Calculate output dimensions from kernel size, stride, and padding. Work backward from an activation to identify which input pixels can affect it. |
| Advanced | Measure localization with intersection over union. Compare the frozen-backbone and fine-tuning approaches to transfer learning. |

**Independent project.** Build a detector for simple shapes on generated images. Annotate one target rectangle per image, choose a localization rule, and reserve images with shifted positions or backgrounds for testing. Record mean IoU and the share of images above a chosen IoU threshold, counting missed boxes as zero. Compare with a fixed-center baseline and show several errors. For a classification extension, compare a frozen pretrained feature extractor with a fine-tuned version using the same split. [Stanford CS231n on convolutional networks](https://cs231n.github.io/convolutional-networks/) · [Torchvision box IoU](https://docs.pytorch.org/vision/stable/generated/torchvision.ops.box_iou.html) · [PyTorch transfer learning tutorial](https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial.html)

### Language Models

| Level | Concepts and practice |
| --- | --- |
| Beginner | Estimate token probabilities from counts. Trace byte-pair encoding on a tiny corpus. |
| Intermediate | Inspect how attention scores become weights. Apply a causal mask and verify that a token cannot attend to a later position. |
| Advanced | Compare greedy decoding and sampling under fixed logits. Retrieve passages for questions and measure whether the relevant evidence appears among the results. |

**Independent project.** Build a search-grounded question-answering prototype over a small set of public documents. Label the supporting passage for each answerable question and include unanswerable ones. Compare a lexical baseline against a second retrieval method on the same queries. Report recall at a fixed result depth and separately check whether each returned answer is supported by its citation. Track false answers on unanswerable questions. Measure retrieval before changing generation settings so you can tell which stage causes failures. [Hugging Face on BPE](https://huggingface.co/learn/llm-course/chapter6/5) · [Attention Is All You Need](https://arxiv.org/abs/1706.03762) · [Transformers generation strategies](https://huggingface.co/docs/transformers/main/en/generation_strategies) · [Retrieval-Augmented Generation](https://arxiv.org/abs/2005.11401)

### Search & Planning

| Level | Concepts and practice |
| --- | --- |
| Beginner | Compare breadth-first and depth-first traversal. Track accumulated costs to choose a cheapest route. |
| Intermediate | Prioritize states by path cost plus an estimate of remaining cost in A*. Encode a constraint problem with variables, domains, and allowed assignments. |
| Advanced | Propagate alternating maximum and minimum values in a game tree. Use dynamic programming to reuse solutions for repeated states. |

**Independent project.** Build a route planner for weighted grids with blocked cells. Implement uniform-cost search as a reference, then compare A* against it with an admissible heuristic. On the same maps, report path cost and the number of expanded states. Include one unreachable goal and confirm both methods report it. For a deeper extension, add a time or battery dimension to the state and explain why two visits to the same location can have different feasible continuations. [Berkeley CS188 on informed search](https://inst.eecs.berkeley.edu/~cs188/textbook/search/informed.html) · [Constraint satisfaction](https://inst.eecs.berkeley.edu/~cs188/textbook/csp/) · [Adversarial search](https://inst.eecs.berkeley.edu/~cs188/textbook/games/) · [Value iteration](https://inst.eecs.berkeley.edu/~cs188/textbook/mdp/value-iteration.html)

### Reinforcement Learning

| Level | Concepts and practice |
| --- | --- |
| Beginner | Discount delayed rewards and compute action probabilities for an ε-greedy policy. |
| Intermediate | Read a Bellman backup as a weighted average of rewards and future values. Perform a Q-learning update from one transition. |
| Advanced | Compare returns when transitions are stochastic. Compare a behavior policy and a target policy, checking where logged actions provide support for evaluation. |

**Independent project.** Train tabular Q-learning on Gymnasium's Frozen Lake and compare with a random baseline. Freeze the learned policy before evaluation and use separate evaluation seeds. Report success rate and mean return across several runs, with the number of episodes. Repeat with slippery transitions and describe how the transition probabilities affect the policy. As an extension, estimate an alternate policy from logged data, report whether logged actions cover its actions, and compare with direct simulation if coverage permits. [Berkeley CS188 reinforcement learning](https://inst.eecs.berkeley.edu/~cs188/textbook/rl/) · [Sutton and Barto, chapters 3, 5, and 6](https://www2.imm.dtu.dk/courses/02465/pensum/sutton2018.pdf) · [Gymnasium Frozen Lake](https://gymnasium.farama.org/environments/toy_text/frozen_lake/)

### Responsible AI

| Level | Concepts and practice |
| --- | --- |
| Beginner | Compare false positives and false negatives when a threshold moves. Inspect which performance differences an overall average can hide. |
| Intermediate | Compare predicted scores with observed frequencies in a reliability diagram. Evaluate on a shifted cohort to see when validation metrics can change. |
| Advanced | Compare group error rates alongside their denominators. Report an interval or resampling result and explain why a small subgroup estimate can be unstable. |

**Independent project.** Audit a binary classifier on a synthetic two-group dataset before and after a specified shift. Report counts and false negative rates for both groups at two thresholds, plus a reliability plot with bin counts. Put an interval around each group error rate and explain any limitation from sample size. State who experiences each type of error in the scenario and document the threshold trade-off in a one-page audit. [scikit-learn calibration guide](https://scikit-learn.org/stable/modules/calibration.html) · [Fairlearn assessment](https://fairlearn.org/main/user_guide/assessment/index.html) · [Ovadia et al. on uncertainty under dataset shift](https://arxiv.org/abs/1906.02530) · [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
