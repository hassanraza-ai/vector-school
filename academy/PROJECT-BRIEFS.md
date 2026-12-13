# Project briefs

The launch previews are the [AI use-case audit](src/content/projects/ai-use-case-audit.mdx) and the [small ML service](src/content/projects/ml-service.mdx). Each includes learner deliverables, outcome-based scoring, and starter material.

## Analytics study

Use a small public or synthetic dataset of bus arrivals to choose where to investigate unreliable service. Define lateness and the unit of analysis, handle missing arrival records, stratify by route and time, and compare the pattern against a baseline. Produce a reproducible notebook, a chart with a text summary, and a one-page decision memo. Score quality of the data audit, correctness of comparisons, handling of uncertainty, and the explanation of what further data would change the recommendation.

Use the [bus reliability rubric](src/content/projects/analytics-study.mdx) to score the report. The [analytics study starter](starter-projects/analytics-study/README.md) provides two weeks of synthetic arrivals, a runnable breakdown by route and time period, and a worked scoring example.

## Deep model evaluation

Train a small image classifier for a constrained inspection task using a licensed sample dataset. Start with a simple baseline and a fixed split. Change one training choice at a time on validation data. Freeze the model, then compare it with the baseline on the reserved data. Deliver a runnable training entry point, metrics, a small set of inspected failures, and a model card. Score split integrity, reproducibility, quality of the comparison, and usefulness of the limitations. Provide a CPU-sized version of the exercise.

Use the [model evaluation rubric](src/content/projects/deep-model-evaluation.mdx) to score the evidence. The [CPU-sized deep model starter](starter-projects/deep-model-evaluation/README.md) generates small images in separate batches, trains a small network, and gives learners paired baseline results, sample-level errors, and a worked scoring example.

## Evaluated AI application

Use the [handbook assistant brief and rubric](src/content/projects/genai-desk.mdx) with the [offline replay starter](public/starters/genai.md). Prototype a reference question-answering feature over an openly licensed or fictional policy corpus. Build an evaluation set that includes answerable, missing-evidence, and escalation cases. Compare the three replay policies and report source support, error types, response latency, and operating cost assumptions. Deliver a runnable demo, public test cases, and a short pilot decision. Use the linked rubric for scoring. A direct search comparison and a corpus provenance audit are optional extensions.

## Additional core previews

| Capstone | Decision to defend | Starter |
|---|---|---|
| [Ticket router](src/content/projects/mlops-rehearsal.mdx) | Roll forward or roll back using delayed outcomes, response version, and a tested fallback. | [Deployment rehearsal](public/starters/mlops.md) |
| [Tile inspection](src/content/projects/vision-inspection.mdx) | Approve or hold the inspection app using a frozen threshold and separate video recordings. | [Two-frame inspection](public/starters/vision.md) |
| [Language checkpoint trial](src/content/projects/nlp-trial.mdx) | Check the pooled result and the legacy slice before accepting a model update. | [Radio trial](public/starters/nlp.md) |
| [Product specification](src/content/projects/product-spec.mdx) | Evaluate reply suggestions against a baseline, minimum quality and break-even volume. | [Service case register](public/starters/product.md) |
| [Research reproduction](src/content/projects/research-study.mdx) | Challenge a step-size prediction with matched trials and a negative control. | [Optimizer comparison](public/starters/research.md) |
