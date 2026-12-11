# Project briefs

The launch previews are the [AI use-case audit](src/content/projects/ai-use-case-audit.mdx) and the [small ML service](src/content/projects/ml-service.mdx). Each includes learner deliverables, outcome-based scoring, and starter material.

## Analytics study

Use a small public or synthetic dataset of bus arrivals to choose where to investigate unreliable service. Define lateness and the unit of analysis, handle missing arrival records, stratify by route and time, and compare the pattern against a baseline. Produce a reproducible notebook, a chart with a text summary, and a one-page decision memo. Score quality of the data audit, correctness of comparisons, handling of uncertainty, and the explanation of what further data would change the recommendation.

The [analytics study starter](starter-projects/analytics-study/README.md) provides two weeks of synthetic arrivals, a runnable breakdown by route and time period, and a worked scoring example.

## Deep model evaluation

Train a small image classifier for a constrained inspection task using a licensed sample dataset. Start with a simple baseline and a fixed split. Change one training choice at a time and document whether the change improves held-out results. Deliver a runnable training entry point, metrics, a small set of inspected failures, and a model card. Score split integrity, reproducibility, evidence of improvement, and usefulness of the limitations. Provide a CPU-sized version of the exercise.

The [CPU-sized deep model starter](starter-projects/deep-model-evaluation/README.md) generates small images in separate batches and gives learners a deterministic, interpretable baseline to improve upon.

## Evaluated AI application

Prototype a reference question-answering feature over an openly licensed or fictional policy corpus. Build an evaluation set that includes answerable, missing-evidence, and escalation cases. Compare with a direct search baseline and report source support, error types, response latency, and operating cost assumptions. Deliver a runnable demo, public test cases, and a short pilot decision. Score corpus provenance, test coverage, correctness of citations, and how the tool handles unsupported answers.
