---
title: Domain AI
summary: Test whether a photo quality model from a museum can help a school garden club review its image archive.
audience: Analysts and educators adapting models to local collections
specializationOf: data-science
level: Specialist
prerequisites:
  - Read a labeled table and count false positives and missed positives.
outcomes:
  - Map a source label to a new task and define exclusions.
  - Choose a review threshold under a workload limit.
  - Measure classroom reviewer agreement and design a paired lighting test for a seasonal archive.
  - Compare the frozen rule with local practice on a later batch.
capstone: Decide which garden photos, if any, a club should queue with model assistance.
evidence:
  - A label guide and threshold worksheet.
  - A disagreement ledger and a lighting comparison with whole leaves held out.
  - A paired evaluation with a recommendation for each capture setting.
beyondPreview: Further study covers field interviews, chance-adjusted agreement, model retraining and evaluation across seasons.
order: 16
sources:
  - id: made-with-ml-evaluation
    use: Compare reviewer agreement across subsets of classroom examples.
  - id: google-ml-generalization
    use: Reason about performance on previously unseen examples.
  - id: scikit-learn-classification-threshold
    use: Separate scores from decisions and reserve data for evaluation.
---
