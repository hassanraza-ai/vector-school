# Learning AI through experiments

Start with an example you can predict by hand. Run it, inspect the result, then change one thing. The checkpoints below are suggested ways to demonstrate understanding. The linked courses and books provide deeper study and independent practice.

For the full three-stage syllabus and independent capstone extensions, see the [advanced roadmap](ADVANCED-ROADMAP.md).

## Choosing a route

| What you want to learn | Suggested order | What to bring |
| --- | --- | --- |
| How a model learns from examples | Foundations → machine learning → neural networks | Coordinate pairs and simple averages. Add derivatives when you study gradient descent. |
| How a system reasons through a puzzle | Foundations → search and reasoning | A willingness to draw small graphs and test logical statements. You can start this route before training a model. |
| How a model recognizes an image | Foundations → machine learning → neural networks → vision | Weighted sums and the difference between training and evaluation. |
| How a model predicts text | Foundations → machine learning → neural networks → language | Basic probability and vectors. A count-based language model makes a good first comparison. |
| How an agent chooses actions | Foundations → states and search → reinforcement learning | Weighted averages, probabilities and state transitions. Tabular methods can be studied before neural networks. |
| How to assess a model's effects | Foundations → machine learning → responsible AI | A classification threshold, false positives, false negatives and a concrete use case. Revisit this branch during each project. |

## Why these paths

Three introductory curricula solve different problems. Elements of AI gives non-programmers an entry into the subject. Harvard's CS50 AI uses Python projects to connect search, uncertainty, learning and language. Berkeley's CS188 gives search, constraints and decision-making their own foundations. The school therefore keeps an early path into symbolic AI and makes Python an extension for learners who want to implement the algorithms. [Elements of AI](https://www.elementsofai.com/) · [CS50 AI](https://cs50.harvard.edu/ai/) · [CS188 textbook](https://inst.eecs.berkeley.edu/~cs188/textbook/)

Google's Machine Learning Crash Course introduces regression and classification before neural networks and embeddings. The statistical learning text pairs models with resampling and labs. The school's predictive-modeling route follows a simple question from fitting through evaluation before increasing model complexity. Learners with programming experience can also try an end-to-end image classifier early, as fast.ai does, then revisit its components. [Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course/) · [An Introduction to Statistical Learning](https://www.statlearning.com/) · [fast.ai lesson 1](https://course.fast.ai/Lessons/lesson1.html)

Specialist courses assume different preparation. Hugging Face recommends Python knowledge and prior exposure to deep learning for its LLM Course. OpenAI's RL introduction starts from the interaction between an agent and its environment. Google places fairness assessment after learning how classifiers and datasets work. These dependencies make separate branches more useful than a single sequence in which every learner must finish every topic. [LLM Course](https://huggingface.co/learn/llm-course/en/chapter1/1) · [Key Concepts in RL](https://spinningup.openai.com/en/latest/spinningup/rl_intro.html) · [ML Fairness](https://developers.google.com/machine-learning/crash-course/fairness/)

## Branch checkpoints and further practice

| Branch | Try this checkpoint | Study next |
| --- | --- | --- |
| Foundations | Draw a vector for an example with two features. Double one coordinate and predict its new location. Estimate a biased coin's probability from repeated observations. | Use diagrams first, then work a formal example. [3Blue1Brown vectors](https://www.3blue1brown.com/lessons/vectors/) · [Seeing Theory](https://seeing-theory.brown.edu/basic-probability/index.html) · [Mathematics for Machine Learning](https://mml-book.github.io/) |
| Machine learning | Fit a line to training examples and record the error on held-out examples. Explain how a preprocessing step could accidentally reveal test information. Explore clustering when labels are unavailable. | [Google's crash course](https://developers.google.com/machine-learning/crash-course/) · [scikit-learn on data leakage](https://scikit-learn.org/stable/common_pitfalls.html) · [Clustering guide](https://scikit-learn.org/stable/modules/clustering.html) |
| Neural networks | Record the test loss of a linear classifier on XOR using raw coordinates. Add nonlinear hidden units, retrain and draw the new decision regions. | [TensorFlow Playground](https://playground.tensorflow.org/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch basics](https://docs.pytorch.org/tutorials/beginner/basics/intro.html) |
| Vision | Apply one small filter by hand to two patches. Predict which patch gives the larger response and check. Follow up by testing a classifier on images you collected. | [Stanford CS231n on convolution](https://cs231n.github.io/convolutional-networks/) · [fast.ai image classification](https://course.fast.ai/Lessons/lesson1.html) |
| Language | Count word pairs in a tiny corpus and predict a likely next word. Compare what that model can remember with the contexts a transformer can use. | [Speech and Language Processing](https://web.stanford.edu/~jurafsky/slp3/) · [Introduction to Large Language Models](https://developers.google.com/machine-learning/crash-course/llm) |
| Reinforcement learning | Compare a short path with a small reward to a longer path with a larger one. Compute the discounted returns and find a discount factor that changes the preference. Then introduce slippery transitions. | [Spinning Up](https://spinningup.openai.com/en/latest/spinningup/rl_intro.html) · [Berkeley reinforcement learning](https://inst.eecs.berkeley.edu/~cs188/textbook/rl/) · [Frozen Lake environment](https://gymnasium.farama.org/environments/toy_text/frozen_lake/) |
| Responsible AI | For two groups, write down the false negative counts and number of actual positives. Calculate the false negative rates. Describe who bears the cost of a miss and how a small sample changes your confidence. | [Fairlearn assessments](https://fairlearn.org/main/user_guide/assessment/index.html) · [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) |
| Search and reasoning | Give each edge of a graph a cost. Trace which node greedy search expands and which node A* expands. For a logic puzzle, find an assignment satisfying all clues and check whether a second assignment is possible. | [Berkeley informed search](https://inst.eecs.berkeley.edu/~cs188/textbook/search/informed.html) · [Harvard knowledge representation](https://cs50.harvard.edu/ai/weeks/1/) |

## Selecting resources

The library links directly to materials from course teams, textbook authors, standards bodies and project maintainers. Each entry has a specific activity and an instructional role, from a first visual explanation to a coding extension or reference. The selection favors publicly readable lessons, worked examples and exercises learners can revisit. Sites may require accounts for notebook execution, hosted services or grading. The catalog descriptions are original study prompts. Linked materials retain their publishers' licenses.

Resource pages reviewed on December 8, 2026. The in-app catalog and its branch assignments are maintained in [resources.js](../resources.js).
