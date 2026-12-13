# Launch curriculum and expansion inventory

The preview includes 128 lessons across ten core paths and 40 more in eight short specializations. These are practice sequences awaiting independent review. The estimates below describe only the available work. The original launch slice covers 11 Foundations lessons and 13 ML lessons. The expanded sequence preserves the original IDs and adds new checks without awarding credit for unattempted work.

Each path links to a separate [fieldwork challenge](src/lib/fieldwork/) with a three-step exercise, worked answer, extension and portfolio milestones. The [downloadable kits](src/lib/portfolio-kit.ts) include these materials and the capstone starter. The estimates below exclude the optional fieldwork.

| Path | Lessons | Lesson time | Capstone time |
|---|---:|---:|---:|
| AI Foundations | 16 | 275 min | 4–6 hours |
| Machine Learning Engineer | 26 | 525 min | 20–40 hours |
| Data Science & Analytics | 10 | 220 min | 25–35 hours |
| Deep Learning Engineer | 10 | 250 min | 35–45 hours |
| AI Application / GenAI Engineer | 11 | 260 min | 8–12 hours |
| MLOps / LLMOps Engineer | 11 | 275 min | 4–6 hours |
| Computer Vision Engineer | 11 | 275 min | 4–6 hours |
| NLP & LLM Engineer | 11 | 255 min | 3–5 hours |
| AI Product Manager | 11 | 260 min | 3–5 hours |
| AI Researcher | 11 | 275 min | 4–6 hours |

Each specialization builds on a core path or equivalent experience. It includes one module with a two-part check, a project starter and a self-assessment rubric.

| Specialization | Builds on | Lessons | Lesson time | Capstone time |
|---|---|---:|---:|---:|
| Agentic AI & Automation | GenAI | 5 | 110 min | 3–5 hours |
| Reinforcement Learning & Robotics | ML | 5 | 125 min | 5–8 hours |
| AI Safety, Ethics & Governance | Foundations | 5 | 108 min | 3–5 hours |
| Edge AI / TinyML | Deep Learning | 5 | 115 min | 3–5 hours |
| Generative Media | Deep Learning | 5 | 100 min | 3–5 hours |
| Domain AI | Data Science | 5 | 109 min | 3–5 hours |
| AI Solutions Architect | MLOps | 5 | 125 min | 6–9 hours |
| Data Engineering for AI | Data Science | 5 | 125 min | 4–6 hours |

Lesson estimates include the on-page checks and their worked examples. Budget extra time for setup, retries, and project extensions. The longer estimates in the draft describe the full paths. [Draft curriculum](../ai-academy-plan/04-curriculum-and-paths.md) · [Project evidence and briefs](PROJECT-BRIEFS.md)

## Launch audience and entry points

| Audience | Entry | When to use the bridge |
|---|---|---|
| Beginner with no coding or AI background | Start AI Foundations at What counts as AI? The use-case audit can be completed without code. | Move to Python and statistics readiness when ready to try a script and compare samples. |
| Learner who can run Python scripts and reason about averages, spread, and samples | Start Machine Learning Engineer at Prepare reproducible data. | Use the readiness exercises first to refresh list filtering, functions, averages, and range. |

Both path overviews link to the [readiness exercises](src/pages/readiness.astro). The audience decision and confirmation with representative learners are recorded separately in the launch checklist.

## Launch lesson sequence

The expanded preview retains all 24 [launch lesson rows](../ai-academy-plan/REVAMP-CHECKLIST.md#proposed-launch-lessons-and-evidence) in order. Each path ends with its capstone lesson. The [curriculum review inventory](src/pages/content-review.astro) shows the prerequisites and practice evidence in that same order.

- With a Foundations beginner, check the transition from the no-code classifier to tracing one forward pass, from similarity to attention, and from claim verification to the audit recommendation. Ask the learner to explain what they carried into each new task and find an earlier lesson if they need a refresher.
- With a Python-capable ML learner, check that they can reuse the leakage check and first fitted model when choosing grouped folds, carry evaluation evidence into pipeline and model comparisons, and use threshold, inference, and rollback evidence in the service capstone.

Record the preview commit, the lesson transition, what the learner could explain or do unaided, and any missing prerequisite or hint. The [pilot guide](PILOT.md#path-overview-usability-check) describes how to record learner observations privately. Learner sequence checks and independent lesson reviews are pending.

## AI Foundations

The original map below records the launch slice. Five additional lessons now cover choosing rules over learning, interpreting base rates, identifying overfitting, verifying generated tables, and comparing the costs of a pilot. The base-rate lesson links to the Bayesian Updating lab.

| Draft module | Where to study or apply it in the preview | Carry forward |
|---|---|---|
| What AI is and isn’t | Classify an unfamiliar system in `what-counts-as-ai`. | Narrow and general intelligence claims and cases where a rules-based solution is enough. |
| Data and uncertainty | Critique the transit survey in `sampling-gaps`, then test a new batch in `classifier-generalization`. | [Base-rate practice preview](src/pages/base-rate-practice.astro), plus confidence, label bias, ways to quantify uncertainty, and more varied data types. |
| How models learn | Train the no-code classifier. Trace `forward-pass`, `convolution`, and `embedding-space` with the shared visual and table readouts. | More lifecycle, pattern, and overfitting exercises. Reserve formal derivations for the learner with math prerequisites. |
| Using AI tools safely | Rewrite a risky prompt, compare attention weights in `attention-context`, and verify a claim from its source. | More verification contexts and tool-specific exercises as the source material is reviewed. |
| AI in the world | Identify who could be affected and propose a mitigation in `ai-risk-decisions`. | Separate coverage of labor, energy, regulation, misuse, and trade-offs across groups. |
| Capstone | Apply the verification and risk work in the library assistant audit. | Add a second audit context and peer feedback after the first rubric is tried with learners. |

## Machine Learning Engineer

The expanded sequence adds table joins, label design, linear and logistic models, regularization, ranking, calibration, uncertainty, ablation, boosting, PCA, anomaly detection, and container release. The original carry-forward column below preserves the scope decision for comparison.

| Draft module | Where to study or apply it in the preview | Carry forward |
|---|---|---|
| Python and data refresher | Readiness exercises and `prepare-reproducible-data`. | More NumPy and pandas practice and a standalone Python and math foundation. |
| Framing ML problems | Choose a baseline in `frame-a-prediction`, then repair `prevent-data-leakage`. | More labeling and metric exercises for different decisions. |
| Supervised learning I | Compare basic model predictions in `fit-a-first-model` and use the Gradient Descent lab. | Separate linear and logistic regression, [regularization practice preview](src/pages/regularization-practice.astro), and Decision Boundary Lab. |
| Model evaluation | Compare grouped folds in `estimate-generalization` and threshold decisions in `evaluate-classifier`. | ROC/AUC, calibration, uncertainty, and Bias–Variance Tightrope. |
| Feature engineering and pipelines | Fit preprocessing only on training rows in `build-a-pipeline`. | More encoders, feature selection, and ablation exercises. |
| Trees and ensembles | Compare identical folds in `compare-tree-ensemble`. | Gradient boosting, controlled hyperparameter tuning, and broader error analysis. |
| Unsupervised learning | Compare two clustering choices in `evaluate-clusters`. | PCA Playground, anomaly detection, dimensionality reduction, and more stability practice. |
| Deployment | Make a bounded local service in `serve-a-model` and rehearse rollback in `plan-for-deployment-failures`. | Containerization, operational metrics, and deployment under realistic constraints. |
| Capstone | Deliver an inspection-model evaluation, a local service, tests, and a rollback runbook. | Add clean-room review and wider deployment cases once the starter has been piloted. |

## Data Science & Analytics

This working sequence is for analysts and beginners who can read a table and reason about counts, proportions, and averages. The Python readiness exercise is the entry bridge. The first build is a report on scheduled bus arrivals with counts by route and time period. Practitioners use the same workflow to audit collected data, compare groups against a baseline, and explain a decision with its limits. Budget 120–150 hours for the full path, including repeated practice and 25–35 hours for the capstone. [Draft path scope](../ai-academy-plan/04-curriculum-and-paths.md#2-core-career-paths) · [Analytics starter](starter-projects/analytics-study/README.md)

| Module | Learner evidence | Failure to investigate |
|---|---|---|
| Python and data cleaning | Rerun a cleaning rule on another file and account for each changed row. | Treating missing arrivals as on time or collapsing distinct records. |
| SQL and joining records | [Join schedules with observations](starter-projects/analytics-study/README.md#join-schedules-and-observations) and prove that the result has one row per scheduled arrival. | Counting duplicate readings as scheduled arrivals or dropping arrivals with no reading. |
| Statistics and sampling | [Compare observed rates and possible ranges](src/pages/arrivals-missing-data.astro) before drawing a conclusion about two routes. | Extrapolating from one well-instrumented route to the full network. |
| Visualization and communication | [Compare route reliability in a chart](src/pages/route-reliability-chart.astro) and write a recommendation that keeps the counts and limitations visible. | A misleading axis, an unstated denominator, or a change hidden by pooling groups. |
| Experiments and prediction | [Compare two lateness estimates on reserved days](starter-projects/analytics-study/README.md#predict-lateness-on-reserved-days), then propose a credible evaluation of a schedule change. | Learning from future data or attributing a difference to the schedule without checking other changes. |
| Capstone | Deliver the notebook, route-by-period chart, missing-data analysis, held-out prediction comparison, and decision memo. | Recommending a service change with no reproducible evidence or investigation of recording gaps. |

Advanced work adds uncertainty estimates for small groups, sensitivity checks under changed definitions, and review of privacy and sampling constraints. The analytics starter supplies the data audit, comparison, and reserved-day prediction exercise.

## Deep Learning Engineer

This working sequence is for practitioners who can already fit a baseline, make a held-out split, and read gradients and matrix operations. Start by tracing one small network on CPU and reproducing its loss on the same input. Practitioners develop, compare, profile, and document deep models. Budget 150–200 hours for the full path, including setup, debugging, repeated experiments, and 35–45 hours for the capstone. [Draft path scope](../ai-academy-plan/04-curriculum-and-paths.md#2-core-career-paths) · [Deep model evaluation brief](PROJECT-BRIEFS.md#deep-model-evaluation)

| Module | Learner evidence | Failure to investigate |
|---|---|---|
| Tensors and forward passes | [Trace a pixel and a slice by hand](src/pages/tensor-explorer.astro), then connect a tensor operation to the forward pass. | Swapping image, row, and column axes or broadcasting along an unintended axis. |
| Autodiff and training loops | [Trace one backward pass and update](src/pages/backpropagation.astro). Explain how a larger rate can raise loss or make a rectifier stop passing gradients. | Accumulating gradients across steps or changing several controls together. |
| Validation and regularization | [Compare training and validation curves](starter-projects/deep-model-evaluation/README.md#compare-two-learning-curves) after changing one regularization setting on the same split. | Checking the held-out set to choose settings. |
| Convolution and image evaluation | Fit a CPU-sized image classifier, check errors by slice, and preserve dependent examples in the split. | Leaking near duplicates or reporting an average that hides a failure slice. |
| Attention and transformers | Inspect tensor dimensions and demonstrate the effect of a mask using shared inputs. | Letting a masked token affect an output where the mask should prevent it. |
| Efficient experimentation and capstone | [Profile runtime and memory on a stated machine](starter-projects/deep-model-evaluation/README.md#profile-runtime-and-memory). Deliver a runnable training entry point, baseline comparison, failure examples, and model card. | Claiming a gain from a single seed or comparing runs with different workloads. |

Advanced work adds device-specific profiling, repeatability across seeds, and a documented memory or latency trade-off. The CPU-sized path provides the first training and evaluation milestone.
