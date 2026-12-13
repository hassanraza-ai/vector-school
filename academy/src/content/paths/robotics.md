---
title: Reinforcement Learning & Robotics
specializationOf: machine-learning-engineer
summary: Teach a simulated rover to reach a dock and test whether its route still works when wheels slip.
audience: ML engineers moving from prediction to sequential decisions
level: Practitioner
prerequisites:
  - Run Python scripts with dictionaries and seeded random draws.
  - Calculate weighted averages and separate training from evaluation.
outcomes:
  - Specify a finite Markov decision process with a deadline.
  - Trace tabular Q-learning through successful and failed moves.
  - Update a route probability and test a simulator against a fictional calibration log.
  - Compare frozen policies across two simulated surfaces.
capstone: Audit a learned docking route against a fixed detour.
evidence:
  - A tested simulator and an annotated update trace.
  - A paired scorecard with a recommendation limited to the simulated conditions.
beyondPreview: Further study covers actor-critic methods, continuous control, partial observations and physical transfer trials.
order: 12
sources:
  - id: sutton-barto
    use: Connect finite Markov decision processes to tabular control in chapters 3 and 6, then explore model errors and policy gradients in chapters 8 and 13.
---
