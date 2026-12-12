---
title: Deep Learning Engineer
summary: Train a compact image classifier on CPU, test attention masks and weigh accuracy against runtime.
audience: ML practitioners who can fit a baseline and reserve data for evaluation
level: Practitioner
prerequisites:
  - Run Python scripts and multiply matrices.
  - Interpret gradients and distinguish training, validation and test data.
outcomes:
  - Reproduce network scores and trace a gradient update.
  - Compare regularization settings and inspect errors by batch.
  - Verify attention shapes and causal masking with controlled inputs.
  - Defend a model choice using matched workloads and reserved examples.
capstone: Evaluate a stripe classifier against a fixed detector.
evidence:
  - A runnable training entry point with validation curves and split assignments.
  - A model card with paired errors, a CPU benchmark and limits on the recommendation.
beyondPreview: Further study includes GPU profiling, mixed precision, larger transformer training and repeated trials across seeds.
order: 4
sources:
  - id: full-stack-deep-learning
    use: Connect model development to evaluation and operational constraints.
  - id: attention-is-all-you-need
    use: Ground the transformer exercises in scaled dot-product attention.
---
