---
title: Computer Vision Engineer
summary: Follow a surface defect from its first bright pixel to an inspection decision across video clips.
audience: Deep learning learners comfortable with tensors and Python
level: Advanced
prerequisites:
  - Index an image array, multiply vectors and describe a forward pass.
  - Run a Python script and distinguish validation from test data.
outcomes:
  - Trace a convolutional feature and budget attention scores for an image.
  - Compare predicted boxes and pixel masks against annotations.
  - Evaluate an inspection rule on separate recordings and audit synthetic data.
capstone: Build a local inspection app that turns pixel grids into clip alerts and defend a release decision.
evidence:
  - A feature trace, patch budget and hand-checked overlap scores.
  - A recording manifest, runnable app and held-out error report.
beyondPreview: Further work includes training detectors and segmentation networks, fine-tuning vision transformers, sampling diffusion models and tracking objects across moving cameras.
order: 7
sources:
  - id: deep-learning-convolutional-networks
    use: Explain spatial weight sharing in image features.
  - id: scikit-learn-cross-validation
    use: Keep related observations together during evaluation.
---
