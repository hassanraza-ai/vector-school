# Product and research methods

GPT-6.3 Astra medium simulated review · af8dd72 · No human approval.

Reviewed 22 lessons under `src/content/lessons/`, 110 lesson questions and keys, module questions, writing examples, briefs and Markdown starters. Checked arithmetic by hand and citation scope against `src/lib/source-register.ts`. Spot-checked the three attention papers online. This source review did not execute the starter, test rendering or independently verify every external text.

| Lesson ID | Check and finding |
| --- | --- |
| product-workflow | The museum wait is five minutes. The 7/12 answer assumes seven correct deliveries by deadline. State that assumption. |
| product-interviews | The key wait spans five of seven minutes. The contrasting case tests a hypothesis without estimating frequency. |
| product-priority | 120 searches tie and 130 lead by 50 minutes. Counting only beneficiaries assumes zero cost elsewhere. Address slowdowns explicitly. |
| product-access | The counteroffer separates the key and requires a new owner decision for vendor tuning. |
| product-data | Spelling variants stay with their incident in development. The translation question uses the same split rule. |
| product-evaluation | Moving the venue miss to routine preserves 9/10 overall and raises exception accuracy to 2/2. |
| product-bounds | Hiding AI times 01, 02 and 04 leaves 4–7 timely out of eight. The exception miss remains observable. |
| product-economics | The example gives 60/120 = 50% return and first covers costs at 115 bookings. |
| product-pilot | Retaining the timeout yields 5 versus 4.5 minutes. The longer fallback erases the pooled saving. |
| product-drill | Two sent plus four held account for six drafts. The second desk extends the exposure window. |
| product-brief | One mandatory route miss blocks the pilot. The key requires independent cases after repair. |
| research-claim | [Section 3.2.1](https://arxiv.org/html/1706.03762v7#S3.SS2.SSS1) supports square-root scaling. At dimension four the logit gap halves. |
| research-synthesis | [Jain and Wallace](https://aclanthology.org/N19-1357/) discuss alternative weights and [Wiegreffe and Pinter](https://aclanthology.org/D19-1002/) propose uniform weighting. Example scores are 0.9 and 2/3. |
| research-dynamics | At curvature two, three candidate updates from −2 yield −1/32 and loss ratio 1/4096. |
| research-projection | Accepted baseline states are 1.5, 1.125 and 1. Candidate stays at 1, so the first post-update tie occurs at step three. |
| research-protocol | Nine keys require 18 runs. A mean gap of −1 with one loss defeats the universal prediction. |
| research-replay | Endpoints −0.84375 and −0.03125 reproduce gap −0.7109375. The injected sign error appears at step one. |
| research-sensitivity | Crossover at 4 precedes instability beyond 16/3. At 5 both rates contract and the candidate loses. |
| research-noise | Mean squared states are 13/16 and 37/16. At start 1 the expected gap vanishes at amplitude 2. |
| research-sign-test | Seven wins in eight give 9/256 despite mean gap +1.25. Five wins in six give 7/64. Add a method citation. |
| research-replication | Training and test gaps are −2 and +1. Replacing test labels alone gives −3 with unchanged states. |
| research-report | The example limits the win to three primary pairs and proposes independent streams for future uncertainty. |

## Product path

`src/content/projects/product-spec.mdx` and `public/starters/product.md` agree. Both workflows match 7/8. Cards match 5/6 routine and 2/2 exceptions, with 6/8 timely. AI matches 6/6 routine and 1/2 exceptions, with 7/8 timely. Row 05 blocks release. Eight minutes saved over eight cases imply net +90 credits at 900 requests and −45 at 450, returns of +33⅓% and −20%. At 600 requests net is zero, so the positive gate first passes at 601.

Clarify delivery in `product-workflow.mdx` and the interview review question in `src/lib/product-questions.ts`, which gives verification time alone. In `product-priority.mdx`, subtract delays on other requests when estimating total time freed. North Quay assumes zero change on the remaining 400.

## Research path

`src/content/projects/research-study.mdx` and `public/starters/research.md` preserve the strict primary endpoint, separate stress blocks and isolate the deliberate fault. In `research-synthesis.mdx`, label a learner-selected crossing-time test as a separate extension to preserve the fixed endpoint. In `research-sign-test.mdx`, supplement the metric-selection reference with a source covering conditional binomial tails and ties. The derivation is sound.

## Assessment coverage

`src/lib/product-assessments.ts` and `src/lib/research-assessments.ts` explicitly map six lessons per path. Interviews, access, bounds, pilot and drill, plus synthesis, projection, noise, sign test and replication, have lesson checks but lack direct module mappings there. Add targeted module items or identify these as lesson-level evidence. No incorrect numerical key surfaced.
