# Language and AI systems subject review

GPT-6.3 Astra medium simulated review of baseline `af8dd72`. Independent reviewer roleplay only. No human approval.

I read 27 lessons, their exercises, path descriptions, question banks, module checks, available placement items, writing prompts, briefs and starters. I compared keys with the stated assumptions and ran the three Python starters in memory. I found no incorrect numeric key. The main risk is inconsistent grading of underspecified questions.

## Lesson checks

IDs correspond to `src/content/lessons/<ID>.mdx`. Numbers refer to findings below.

| ID | Specific check | Issue |
|---|---|---|
| nlp-budget | Sun plus rainy needs five pieces and two reservations in six slots. | None found |
| nlp-merges | The winners are m+a with six votes then ma+p with four after recounting. The ridim exercise takes six slots. | None found |
| nlp-vectors | BBA ends in (2,1). Five IDs including a duplicate still produce five rows. | None found |
| nlp-recurrence | AAB and BAA end at −0.25 and 1.25 despite equal means. The first coefficient at step four is 1/8. | None found |
| nlp-causal | ABA to ABB preserves 1 and 0, then changes the last mean by −2/3. The normalization test catches lost mass. | None found |
| nlp-targets | Only the final A in BAA scores no. Its loss is −ln(0.25) ≈ 1.386. | None found |
| nlp-pretrain | Four targets give 1.2130 nats and perplexity 3.36. The short exercise excludes Y to Z. | None found |
| nlp-update | The recent mean gradient is 0.73106. Rate two moves 1 to −0.46212. | None found |
| nlp-rank | Updating b to (1,0,−1) fits the example. Equal first coordinates make the correction vanish. | 1 |
| nlp-languages | The traffic mix gives 13/15 versus 11/15. Spanish regresses under either mix. | None found |
| nlp-audit | The rehearsal mean falls by 0.075 while legacy loss rises by 0.3. Both gates fail in the variation. | None found |
| genai-contract | B answers the child loan question. D supplies no fee. The contract requires applicable scope and property. | 2 |
| genai-retrieval | A wins the three-way tie. Mapping movies to films raises first-place hits from 5/6 to 6/6. | None found |
| genai-vectors | C scores six against three and two. The zero room vector returns no positive candidates. | 4 |
| genai-support | Only the period in f is supported. In h only citation membership passes. | 3 |
| genai-adapter | A missing field fails parsing. Added renewal text fails equality. An exact room quote still needs review. | 2 |
| genai-tools | A wrong first key stops with zero reads. Repeating a valid read stops after one dispatch. | None found |
| genai-scope | North scores three within scope. A South proposal or expired authority blocks dispatch. | 4 |
| genai-budget | 920 input and 100 output tokens cost 1,320 credits. The retry raises mean to 172.5 and p95 to 570 ms. | None found |
| genai-repeats | 10/12 successful runs yield 2/4 perfect questions. Fixing b leaves one bad answer on h. | 4 |
| genai-monitoring | 7/20 triggers investigation. A confirmed error overrides the volume floor and later small windows cannot clear it. | None found |
| genai-release | Loose and strict each answer four correctly. Strict removes both errors. Normalization alone still allows the deposit error. | 2, 3 |
| architect-scope | 94 to 96 overall hits hides a one-code regression. Missing codes should produce browse with zero remote calls. | None found |
| architect-capacity | Four reserved workers leave 24/s after failure. The 560,000-attempt price tie assumes sufficient quota. | None found |
| architect-deadline | Sequential wait is 170 ms after routing. Concurrent wait is 250 ms. Both lack 15 local searches/s during outage. | 4 |
| architect-pilot | Four dispatches per rolling second across the fleet bound 30 seconds at 120. The 40-second variant needs three/s. | 4 |
| architect-release | Rank 19 of 20 moves from 330 to 280 ms when only one response remains slow. | 5 |

## Path findings and fixes

1. **NLP sourcing, minor.** The radio starter reproduces weights 1 and −0.462117. Adapted minus base mean loss is −0.147286 overall and +0.637404 on legacy calls, so the project correctly retains the base. In `nlp-rank.mdx`, [Radford et al. §3.2](https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf) motivates adaptation. The lesson identifies its rank-one example as original. Add a direct low-rank adaptation reference and call the unnormalized scalar a dot product to avoid implying a unit-direction projection.
2. **GenAI grading, material.** In `public/starters/genai.md`, c and e omit adult scope, d omits the requested duration and f omits the requested property. The replay has search terms and gold IDs but no separate full questions. Applying `genai-contract.mdx` literally can produce defensible handoffs on supposed successes. Add full user questions alongside unchanged search terms. Use them for review in `genai-adapter.mdx`, keep gold IDs private to the scorer and state which fields apply to room bookings. Confirm that normalized strict still scores five of six with both unknowns deferred.
3. **GenAI evaluation instructions, moderate.** The deposit challenge and failure appear in `genai-support.mdx` before the freeze in `genai-release.mdx` and `src/content/projects/genai-desk.mdx`. Label it a known regression test and reserve unseen questions for independent evaluation. In `PROJECT-BRIEFS.md`, label the separate direct-search comparison and corpus provenance scoring as extensions or add them to the rubric.
4. **Assessment coverage, moderate.** Both forms in `src/lib/nlp-assessments.ts` omit merge training, recurrence, pretraining, rank and language slices. Both forms in `src/lib/genai-assessments.ts` omit vectors, adapter parsing, branch scope, repeats and monitoring. `src/lib/architect-questions.ts` omits deadline and pilot from module forms despite writing exercises for both. Lesson practice covers these topics. Rotate representative checks into both forms or describe their limited scope. Project mappings in `src/lib/genai-questions.ts` and `src/lib/architect-questions.ts` also exceed explicit rubric requirements. Add vector, branch and repeated-trial evidence to `genai-desk.mdx` and the two timelines and exposure calculation to `architect-catalog.mdx`, or mark those outcomes as lesson-only.
5. **Architecture verification, minor.** In `src/lib/architect-questions.ts` the rollback recall key accepts zero outbound calls during unspecified test queries. Code-only traffic would pass even before shutdown. Require eligible descriptions on every worker and check local output alongside the counter, as taught in `architect-pilot.mdx`. The project replay gives local, hybrid and outage text hits of 5, 6 and 5 out of eight and p95 of 40, 290 and 290 ms. Removing G produces browse in all modes. At 36 attempts/s, six reserved workers cost 540 credits against 500, while metered cost is 492 but quota is 35/s. Hold either offer.

## Source checks and limits

I checked the register and sampled linked material. The [Transformer paper](https://arxiv.org/html/1706.03762v7#S3.SS2.SSS1) supports pre-softmax masking, [Lewis et al.](https://arxiv.org/abs/2005.11401) describe dense retrieval, and [NIST MANAGE 2.4](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf) supports assigned disengagement responsibility. [Made With ML](https://madewithml.com/courses/mlops/serving/) and [Full Stack Deep Learning](https://fullstackdeeplearning.com/spring2021/lecture-11/#ii-model-monitoring) support the serving and monitoring context. Rates, deadlines, policy thresholds and controller rules are fictional exercise assumptions.

Source checks were selective. I reviewed answer content statically and ran supplied Python plus the synonym and withdrawal variations. I did not implement the learner's controller or test a live service. No build or publication was performed.
