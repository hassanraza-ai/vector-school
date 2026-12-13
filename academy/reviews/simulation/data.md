# Data and operations review

GPT-6.3 Astra medium simulated review · Baseline `af8dd72` · No human approval

I reviewed the 31 lessons in `src/content/lessons/`, their quick checks, practice, 155 lesson-bank questions and feedback, associated module, placement and written items where present, four path descriptions, project briefs and starters. The worked results and keyed choices checked out under the stated exercise assumptions. The largest gap is what a completed project demonstrates.

## Lesson checks

| Lesson ID | Checked result and any issue |
| --- | --- |
| audit-arrivals | The inventory gives 32 unique trips, 29 recordings and eight groups. The ID check uses raw keys while the starter strips them. Normalize before testing uniqueness. |
| clean-arrival-times | Five minutes qualifies and a blank stays unknown. A padded valid time passes here but fails in the starter. See the parser finding below. |
| join-arrivals | SQLite returned raw counts (4,3,3) then (5,3,4) after the extra correction. The ranked view retained (3,3,2) and the unmatched trip. |
| compare-late-rates | A evening rises 50 points, or 100% relative, at five minutes. At eight minutes the gain is 25 points. |
| bound-missing-arrivals | B morning can rise 0, 25 or 50 points. Only two late missing trips produce a tie with A evening. |
| chart-route-reliability | Current B pooled is 1/6 versus 25% with equal period weights. The example explains why the morning count alone obscures coverage. |
| forecast-arrivals | The four group fractions sum by counts to 11/29. The fallback correctly distinguishes no observed history from zero known delays. |
| score-reserved-days | Reproduced pooled 0.247 and grouped 0.205 on 14/16. A evening alone has mean loss 0.1875. The starter reveals the result early. |
| test-a-schedule | The adjusted change is −15 − (−10) = −5 points. The closure example identifies the parallel-trends risk. Add a methods source. |
| investigate-bus-reliability | A punctual recovery leaves B morning at most +25 points under the primary rule. The eight-minute sensitivity can put B ahead. |
| mlops-manifest | Score 67 changes route between 60 and 75. The starter produces distinct fingerprints and correctly limits retrieval evidence to metadata. |
| mlops-contract | Both cutoff assertions pass, including rejection of Python booleans. Testing equality exposes the strict-comparison fault. |
| mlops-image | The explicit copy catches absent settings at build time. An omitted labels file instead fails on startup. The project lacks the mapped image audit. |
| mlops-delivery | Ran the gate assertions. A mixed digest and an absent check block B. Add the failed-check case to the project evidence. |
| mlops-canary | Two slow calls give 20% in trial versus 2% pooled. Crossing 150 ms on the second call overrides the missing-label hold. |
| mlops-telemetry | Serial totals increase from 110 to 170 ms entirely in retrieval. The separate example leaves 30 ms unattributed. |
| mlops-spans | Elapsed time is 160 ms despite 220 ms summed. Cutting search by 40 saves 30 because policy becomes limiting. Project trace is serial only. |
| mlops-index | Three of four targets appear in the first two results after reconciliation. Event 44 cannot close the gap at 43. No project probe set is supplied. |
| mlops-drift | Reweighting returns 4% despite the new 10% aggregate. In the replay, all five early labels are short and both later errors are long. |
| mlops-grounding | Recomputed 2/3 retrieval, 1/2 conditional success and 2/4 overall. The mapped project quality criterion only scores routing. |
| mlops-rollback | Case zero scores 50 and agrees under either cutoff. Only checking the served digest exposes that injected stale event among otherwise matching outputs. |
| dataeng-replay | Seven deliveries become six events and e1 retains minute 2 on replay. Comparing payloads before updating preserves conflict detection. |
| dataeng-cutoff | Removing the arrival condition first changes A4 from e1 to e5, then B8 from e2 to e4. The available-only query retains all eight requests. |
| dataeng-warehouse | The repair changes A window 0 from (6,1) to (14,2). Replaying the late batch leaves the report unchanged. No project repair is required. |
| dataeng-checkpoint | Replaying from offset 4 restores e3 and e4. Skipping e4 leaves B at age eight at minute 10 until e6 masks the fault. The project asks only for a proposed test. |
| dataeng-watch | SQL and live rows agreed at all eight requests. B at age five with zero places passes. At minute 12 removing e6 would hold both docks. |
| domain-scope | The twig across a sharp vein still warrants review. A flower belongs outside the denominator. The independent reference includes skipped frames. |
| domain-threshold | Rehearsal loss falls from four at 76 to three at 88. The packet selects 70 and equal penalties shift the tie to 85. |
| domain-agreement | E and F disagree, so plain and reflective agreement are 4/4 and 2/4. The project can pass without an independent label ledger. |
| domain-pairs | Equal queues conceal miss fractions 0/2 and 1/3. Moving A to 70 removes the miss while adding a slot. The protocol is an extension in the brief. |
| domain-capstone | Model versus routine loss is 1 versus 5 indoors and 8 versus 4 outdoors. Pooled 9 versus 9 hides the indoor-only opportunity. |

## Path findings and fixes

- **Data Science & Analytics.** The study separates investigation, prediction and intervention well. In `src/content/lessons/clean-arrival-times.mdx`, a recorded value of `" 08:25 "` against 08:20 returns true. In `starter-projects/analytics-study/summarize_arrivals.py`, the same recorded value raises ValueError under Python 3.13. Strip clocks consistently, attach the arrival ID to errors and test padded values and IDs. The starter README prints the reserved scores before the student submits the prediction. Move worked answers behind a separate self-check and align its shorter proficiency checklist with `src/content/projects/analytics-study.mdx`, including four bounds and a trial comparison.
- **MLOps / LLMOps.** The local drill reproduces an early hold followed by two excess errors on IDs 1 and 5. The five additional artifacts in `src/lib/mlops-questions.ts` map to criteria in `src/content/projects/mlops-rehearsal.mdx` that do not require them. Add a build-context audit, digest gate, parallel trace, migration probes and answer scorecard as attachments using the lesson fixtures. In `src/lib/mlops-assessments.ts`, add equivalent checks across forms for the missing skills. The current placement and module topics focus on the other six lessons.
- **Data Engineering.** The live-versus-history comparison is strong. The replay and cutoff criteria in `src/content/projects/dataeng-feed.mdx` can pass without the repair and restart evidence mapped in `src/lib/dataeng-questions.ts`. Require pre/post/retry group values and a restart comparison at minutes 10 and 12. Include the offset mismatch in a module application item.
- **Domain AI.** The trial decision follows local costs even when the totals tie. In `src/content/projects/domain-transfer.mdx`, require the original two-rater ledger and a whole-leaf test plan if they are intended as core path evidence. The starter has one reference per photo. Reuse the two-teacher fixture for agreement and add split and agreement questions to the module forms in `src/lib/domain-questions.ts`. Clarify whether the equal-penalty stress test in `public/starters/domain.md` is optional as the brief indicates.

## Sources and limits

I compared lesson citation labels and declared uses to `src/lib/source-register.ts`. SQLite ranking, binary Brier loss, threshold tuning, Docker pinning and the RAG framing have clear topic matches. The product-design citation in `src/content/lessons/test-a-schedule.mdx` concerns decisions and metrics. Add a reference specifically covering difference-in-differences assumptions. Likewise, add a streaming checkpoint reference beside the broad versioning citation in `dataeng-checkpoint.mdx`.

I ran the analytics Python examples and scripts, SQLite joins, dock starter and lesson snippets, ticket starter and delivery assertions locally using Python 3.12 and/or 3.13. I checked the domain tables by calculation. I did not independently retrieve external source texts, run Jupyter or Docker, simulate a live deployment, or run a site build. This review covers instructional content and supplied fixtures only.
