# Machine Learning Engineer subject review

**GPT-6.3 Astra medium simulated review** · Vector School baseline `af8dd72` · No human review or approval.

The path connects prediction-time evidence, grouped validation and service operation through one inspection problem. The worked results reproduce. Resolve the capacity ambiguity, score precision and use of already disclosed test results before treating the project as evidence of independent evaluation.

Each ID names its file in `src/content/lessons/<ID>.mdx`. Checks include the corresponding practice questions and feedback.

| Lesson ID | Verified detail and recommended changes |
|---|---|
| prepare-reproducible-data | The script retains A01, A03 and B02 and removes three rows. Specify that duplicate comparison follows numeric normalization, so “1” and “1.0” can collapse. |
| frame-a-prediction | The eight cases give costs 8 and 1. The final three-alert policy costs 6 but exceeds two slots. Restate the 4 and 1 costs after the interactive change to 9. |
| prevent-data-leakage | The cutoff at 7 yields 72 and 24 rows. Moving it to 6 yields 60 and 36. The target stays outside the feature list. |
| audit-table-joins | Five joined rows represent three events. The unique lookup repair leaves one unmatched event. The transfer key correctly gives 7 for three double matches and a miss. |
| design-labels | The inclusive 168-hour boundary makes the first return positive. At 120 hours without a return the outcome remains unknown. Reviewer agreement is 85%. |
| fit-a-first-model | The line and median produce MAEs of 1 and 6. Changing the final target to 6 reverses the ranking to 4 and 2 without refitting. |
| gradient-descent | At rate 1.25 the bowl losses are 4, 9 and 20.25. The transfer update is 1.98. Add a small x perturbation alongside the y nudge to demonstrate both saddle directions. |
| linear-residuals | Raising the intercept changes residuals from −2 and +2 to −3 and +1, raising squared error from 8 to 10. The signs match the key. |
| logistic-scores | A raw score of 1 maps to about 0.731. The 0.70 and 0.75 rules disagree. In recall 2 say the flagged set *can* change, since no scores may cross. |
| regularization | The slope is 20/(5 + alpha). Validation sums 20, 0 and 5 select alpha 5. The linked practice gives squared test error 1. Clarify in review feedback that scaling can change the effective penalty for equivalent predictions. |
| estimate-generalization | Reproduced balanced accuracies 1.000, 0.800 and 0.574. The weakest fold holds batches 1 and 4. The lesson distinguishes grouped from chronological validation. |
| evaluate-classifier | At 0.50 the model catches 7 of 13 positives in 8 flags. Specify whether the 12 slots cover all six batches or each batch. This changes feasibility. |
| build-a-pipeline | Medians 51.3 and 2.21 and four fields reproduce. The printed 1 counts predictions. Print the transformed vector and a complete control row to verify imputation and unknown-category zeros. |
| roc-ranking | One tie yields 2.5/4 = 0.625. In practice cutoff 6 produces three alerts and cutoff 8 produces one, so only 8 meets the two-slot limit. |
| check-calibration | Practice gaps are −0.20 and +0.05, while expected and observed totals both equal 30. The task demonstrates cancellation correctly. |
| measure-score-uncertainty | The 27 ordered draws span −6 to +6 points. Dropping A gives −1.5 and dropping C gives +4.5. Add a source specifically covering paired cluster bootstrapping. |
| feature-ablation | Practice differences +0.03, 0 and −0.03 cancel. Only the reduced model meets the 0.75 minimum. |
| compare-tree-ensemble | Reproduced means 0.791 and 0.619. Fold 2 has the largest absolute gap at 0.200. The hypothetical gain of 0.017 is a separate example. |
| evaluate-clusters | Reproduced silhouettes 0.326 and 0.344. Sorted sizes cannot establish membership stability or feature drivers. Print original-unit centers and matched membership overlap across seeds. |
| tune-boosting | The correction gives 10.6 and residual 3.4. In practice 30 trees average 2 hours, while 60 trees breach the maximum with 5. |
| pca-projection | Both practice points score 5 and reconstruct to (13,24). Their squared errors are 25 and 0, exposing discarded variation. |
| anomaly-alerts | Earlier arrival picks D over C, giving A, B, D. Overlap with A, C, D is 2/4. The transfer key uses a different union of 5 correctly. |
| serve-a-model | The example score 0.21355 switches from false to true at 0.20. Provide a missing-field curl example with status output and document numeric ranges. Fix rounding and version tracing below. |
| plan-for-deployment-failures | At 7/60 missing and exactly 3 errors the team investigates. Four errors override the missingness check. Include a call to recommend() for varying these inputs. |
| container-release | Two errors in 200 and 250 ms meet both inclusive gates. Revise the module p95 wording to specify the fraction within budget. |
| build-an-ml-service | The fixed policy catches 3/8 overall, 0/3 on A and 3/5 on B. Precision is undefined with no flags, as explained. Keep disclosed evaluation separate from independent project evidence. |

## Priority findings

1. **Define capacity over a specific interval.** In `public/starters/python/inspection_models.py`, `report_thresholds` pools 72 out-of-fold predictions. At 0.25 I counted 2, 4, 3, 4, 3 and 4 alerts by batch. All fit 12 per batch, whereas 20 exceeds 12 overall. Label the practice budget explicitly and report per-batch counts for the project.
2. **Make the service decision reproducible.** In `public/starters/python/inspection_service.py`, machine B with temperature 54.5 and vibration 3.33 produces 0.8806352493964678. At threshold 0.88064 the handler returned score 0.88064 with a false flag. Return the unrounded decision score and test this boundary. The fixed version string also survives retraining on a different CSV. Identify the fitted pipeline by a version tied to training inputs and configuration, or qualify the traceability claim in `src/lib/ml-deployment-questions.ts`.
3. **Separate demonstration and final testing.** The lesson, `src/content/projects/ml-service.mdx` and `public/starters/inspection-evaluation.ipynb` reveal batches 7–8 results before learners choose a policy. The supplied policy remains a valid reproduction exercise. For independent evidence, freeze learner choices before releasing fresh batches. Extend `starter-projects/ml-service/test_service.py` beyond input parsing to assert HTTP status, response fields and the score-free manual fallback.
4. **Improve assessment coverage.** Both forms of `ml-evaluation` in `src/lib/module-assessments.ts` revisit baselines and leakage while omitting ROC, calibration, uncertainty and ablation. Rotate in a paired comparison or reliability table. In `ml-deployment-recall-2-3`, p95 marks the start of the slowest 5%. Ask whether 95% finish within budget, since p95 alone cannot bound durations inside the tail.

## Evidence and limits

Reviewed the path, five modules, 26 lessons, objective mappings, 133 practice items across the ML, gradient and extension question banks, 25 placement items in `src/lib/diagnostic-bank.ts` and 60 module items including applications. No incorrect numeric keys found. Checked source purposes against `src/lib/source-register.ts` locally. The cross-validation source supports group boundaries. A dedicated bootstrap reference would support the resampling procedure. External pages were not independently audited.

Inspected `src/components/Gradient{Lab,Practice,Plot}.tsx` and `src/lib/gradient-descent.ts`. All four gradient tests passed. The derivatives agree with the three surfaces. At rate 0.25 the saddle nudge reaches y = 0.14975, and momentum 0.5 brings the bowl to x = 0 on step two. The ±2.5 plot clips the first divergent step at x = −3, making the table important.

Ran starter calculations and all three input tests with Python 3.13.5 and the three package versions in `public/starters/python/requirements.txt`. SciPy 1.18.1 warned about the unknown solver option `iprint`. Lock a tested transitive environment for cleaner reproduction. In-memory handler checks returned 200, 400 and 503 as expected. No browser, live server, clean install or archive extraction test was performed.
