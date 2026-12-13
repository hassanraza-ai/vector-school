# Vector School revamp closeout

**13 December 2026 · 145 of 145 items closed.** The [development checklist](REVAMP-CHECKLIST.md) counts each acceptance row once. Of those rows, 95 (65.5%) have supporting evidence and 50 (34.5%) rely on an owner waiver for one or more requirements. These percentages describe checklist closure. Human acceptance and learning outcomes are separate.

The previous count was 90 evidenced, 11 waived and 44 open. Five of the final 44 were closed with evidence. The owner authorized closing the remaining 39 by waiver for requirements that could not be fulfilled within 30 minutes. Work delivered on partially waived rows is described below. A waiver never changes a source review date, learner record or credential.

| Phase | Evidence | Waiver | Closed | Open |
| --- | ---: | ---: | ---: | ---: |
| [0 · Design](#phase-0) | 14 | 7 | 21 | 0 |
| [1 · Launch](#phase-1) | 66 | 24 | 90 | 0 |
| [2 · Expansion](#phase-2) | 5 | 6 | 11 | 0 |
| [3 · Personalization](#phase-3) | 9 | 4 | 13 | 0 |
| [4 · Long-term curriculum](#phase-4) | 1 | 9 | 10 | 0 |
| **Total** | **95** | **50** | **145** | **0** |

## Phase 0

| ID | Decision | Closed by | Evidence and limits |
| --- | --- | --- | --- |
| 0.01 | Entry points | Waiver | The [audience map](../academy/CURRICULUM-SCOPE.md#launch-audience-and-entry-points) and [readiness bridge](../academy/src/pages/readiness.astro) cover both starting points. No separate audience approval was supplied. |
| 0.02 | Objectives | Waiver | The built inventory contains 170 distinct objective IDs for 168 lessons, each with practice, retrieval, application and acceptance evidence. All lessons link to sources. A retrospective audit cannot supply approval before implementation. |
| 0.03 | Path comprehension | Waiver | Ten [simulated guest groups](../academy/reviews/simulation/README.md) compared the two starting paths. The five starts on each side are walkthroughs, with no independent human observation. |
| 0.04 | Authoring and first lab | Waiver | The [lesson template](templates/lesson.mdx), schemas and [Gradient Descent review packet](../academy/LAB-SPECS.md#gradient-descent-vertical-slice-paper-review) cover the instructional sequence and numerical alternative. No design authority signed them. |
| 0.05 | Named commitments | Waiver | The [ownership record](13-risks-team-and-cost.md#launch-ownership-and-review-record) defines seven roles. No one has accepted the assignments or committed hours. |
| 0.06 | Pages and pilot responsibilities | Waiver | GitHub reported HTTPS, a successful build and legacy publishing from the root of main. Push access was proven. The [migration plan](../academy/LEGACY-MIGRATION.md) and pilot guide describe responsibilities. No individual accepted the operating roles. |
| 0.07 | Phase 0 exit | Waiver | The [five project briefs](../academy/PROJECT-BRIEFS.md), syllabus, source inventory, template and migration procedure are available. Independent approvals and human sessions were waived. |

## Phase 1

| ID | Decision | Closed by | Evidence and limits |
| --- | --- | --- | --- |
| 1.01 | Gradient prototype | Waiver | Automated practice and the simulated optimizer walkthroughs exercised the slice. There was no independent specialist assessment or session with three to five learners. |
| 1.02 | Launch sequence | Waiver | All 24 launch rows are represented. The [reading audit](../academy/tests/reading-audit.mjs) checks their teaching structure and the simulations cover both audiences. No new human reading sessions took place. |
| 1.03 | Editorial and technical checks | Waiver | The packaged reading audit covered all 168 lessons. The strict build flagged the absence of human reviews for all 168. Versions and review fields remain accurate. |
| 1.04 | Lab specifications | Waiver | The [lab specifications](../academy/LAB-SPECS.md) document the five launch scenes. The detailed audit followed implementation. Earlier authorship and reviewer assignments cannot be reconstructed. |
| 1.05 | Lab acceptance | Waiver | The launch and expansion tests exercise controls, numerical alternatives and application prompts. No individual reviewer attested accuracy, teaching quality or performance for each scene. |
| 1.06 | Question bank | Waiver | Automated validation checked answer choices, feedback, retries, coverage and transfer. An independent reviewer did not rate every distractor or measure learner difficulty. |
| 1.07 | Private assessment and optional sharing | Evidence | The [project form](../.github/ISSUE_TEMPLATE/academy-project.yml) is on main. All 18 submission links carry only form, title and project. Guest draft, reload and export passed for every capstone. The form defaults showcase contact to No. |
| 1.08 | Runnable work | Waiver | The [training notebook](../academy/public/starters/stripe-training.ipynb) reproduces 80 fits in an isolated Python process. Colab is linked. All 18 Git-ready ZIPs include starter files and an offline check. No separate GitHub template repositories were created. |
| 1.09 | Mobile performance | Evidence | The hosted mobile profile, CI Lighthouse checks and script budgets are recorded [below](#verification). Physical testing is covered by the earlier waiver. |
| 1.10 | Source lineage | Waiver | The [source register](../academy/src/lib/source-register.ts) and inline citations are public. All 55 curriculum destinations and 11 supporting links responded. The release validator still requires reviewer evidence for the 55 sources. |
| 1.11 | Lesson corrections | Evidence | All 168 built correction links select the [content form](../.github/ISSUE_TEMPLATE/academy-content.yml) with a matching lesson ID and version. The [triage guide](../academy/CONTRIBUTING.md#handle-a-correction) and public changelog explain the process. |
| 1.12 | Audience and licensing policy | Waiver | Privacy, data use and licensing information is published. No responsible owner has provided a current jurisdiction-specific review for accounts or minors. |
| 1.13 | Community readiness | Waiver | Issues, five forms and the [code of conduct](../CODE_OF_CONDUCT.md) are live. GitHub denied the integration permission to enable Discussions. No moderator accepted responsibility. |
| 1.14 | Pilot enrollment | Waiver | The [pilot guide](../academy/PILOT.md) covers matched forms and follow-ups. No external learners were recruited or counted. |
| 1.15 | Observed journeys | Waiver | The 50 earlier simulated journeys and a hosted guest walkthrough check navigation and behavior. They do not establish participation, comprehension or return visits by real learners. |
| 1.16 | Release checks | Waiver | Preview QA passed. The strict publication build refused unreviewed content as designed. There is no external pilot defect log to clear. [Release validation](../academy/RELEASE-VALIDATION.md) remains active. |
| 1.17 | Deployment recovery | Waiver | A same-origin Chromium rehearsal switched between the exact new Pages files and the preceding main archive, then forward again. The saved attempt, legacy link and analytics opt-out survived. No live outage or homepage cutover was induced. |
| 1.18 | Phase 1 exit | Waiver | The deployed preview covers both paths, launch labs, backups, checks and capstones. The external completion and continuation targets are unmeasured. |

## Phase 2

| ID | Decision | Closed by | Evidence and limits |
| --- | --- | --- | --- |
| 2.01 | Expansion order | Waiver | Data Science and Deep Learning follow the launch paths in the published order. There is no external demand study or accepted reviewer roster to substantiate the choice. |
| 2.02 | Four-path expansion | Waiver | The first four paths contain 16, 26, 10 and 10 lessons, respectively. All 62 reach a capstone. The existing simulated review is recorded separately from human acceptance. |
| 2.03 | Expanded labs | Waiver | The [lab suite](../academy/tests/preview-labs-browser.mjs) and the launch walkthrough cover twelve experiences. Numerical checks and browser automation cannot establish learner acceptance. |
| 2.04 | Portfolio ladder | Waiver | All 18 kits include a local Git guide, an offline file check, a rubric, worked answers and extra problems. Each path has a [fictional scored example](../academy/src/lib/rubric-examples.ts). The public learner registry stays empty without consent. |
| 2.05 | Phase 2 exit | Waiver | The four-path scope and lab count are present. No verified sample of 50 external learners, adherence rate or two-week review history was available. |

## Phase 3

| ID | Decision | Closed by | Evidence and limits |
| --- | --- | --- | --- |
| 3.01 | Accounts and isolation | Waiver | Opt-in sign-in and the [database isolation tests](../supabase/tests/academy_account_progress.sql) exist. The integration could not list Actions variables. No verified live Supabase configuration or independent test accounts were available. The public build remains guest-first. |
| 3.02 | Certificate workflow | Evidence | The [live criteria and verifier](https://hassanraza-ai.github.io/vector-school/academy/certificates/) include a private readiness checklist. An isolated build verified issued, revoked and unknown IDs. Public issuance requires evidence and consent. The public registry contains zero entries. |
| 3.03 | Embedded discussions | Waiver | The [configuration tests](../academy/tests/community-discussions.test.mjs) cover validated routes and the opt-in widget. GitHub Discussions is disabled. With no verified category set, app installation or thread, the public build makes no widget connection. |
| 3.04 | Cohort operations | Waiver | The [week-by-week guide](../academy/PILOT.md#four-week-cohort-pilot) includes private feedback and completion criteria. A four-week observation window and facilitator commitments were unavailable. |
| 3.05 | Future tutor boundary | Evidence | The [experiment protocol](../academy/TUTOR-REVIEW.md) specifies the learning task, first attempt, labeling, citations, factual checks, untrusted input handling, service limits and privacy review. This is a conditional design requirement. No model service was enabled. |
| 3.06 | Phase 3 exit | Waiver | Guest access and the certificate flow were exercised. Live cross-device accounts, cohort completion and the 30-day return threshold are unverified. |

## Phase 4

| ID | Decision | Closed by | Evidence and limits |
| --- | --- | --- | --- |
| 4.01 | Ten core paths | Waiver | The ten core paths contain 128 lessons and ten capstones. New [decision exercises](../academy/src/lib/fieldwork/decision-checks.ts) cover topics including adapter size, model memory and error budgets. The published path descriptions retain the limits of the preview. |
| 4.02 | Eight specializations | Waiver | All eight prerequisites, five-lesson sequences and capstones are present. Additional exercises include replay, failover, battery use and agreement. Independent review and all advanced practice outside the preview remain unverified. |
| 4.03 | Localization | Waiver | Two Spanish reading drafts, eight glossary entries and navigation labels pass the [candidate checks](../academy/tests/translations.test.mjs). No fluent reviewer has approved the digest, so no Spanish route was published. |
| 4.04 | Review cadence | Waiver | This pass checked feedback, links, performance and maintenance risks. The [proposed calendar](../academy/src/lib/review-calendar.ts) covers weekly to biennial intervals. A calendar cannot supply the history of recurring reviews. |
| 4.05 | Path stewardship | Waiver | The changelog and calendar are public. The source branch has link checks, a monthly maintenance workflow and Dependabot configuration. The rendered main branch does not run those source workflows. No path owner has accepted an assignment. |
| 4.06 | Operating costs | Waiver | The [private maintenance ledger](../academy/MAINTENANCE.md) compares actual entries with the plan. There were no verified monthly entries. Zero entries do not imply zero cost. |
| 4.07 | Risk follow-up | Waiver | The dated maintenance run flagged missing ownership and review coverage. There are no accepted assignments, sustained completion data or independent lab transfer findings. |
| 4.08 | Phase 4 exit | Waiver | All 18 paths have a capstone and a tested portfolio kit. Human ownership, ongoing review and long-term outcome evidence remain outside the verified results. |

## Verification

The [source revision](https://github.com/hassanraza-ai/vector-school/commit/fae97c4cd32aedbaa3dc18a7256c4689bc107e3e) descends from the revamp branch. The [preview workflow](https://github.com/hassanraza-ai/vector-school/actions/runs/49107316339) passed the build, Chromium and custom-domain checks, mobile WebKit, Lighthouse and mobile performance. The manual release job did not run. Running the strict build separately stopped on the missing human review records for 168 lessons and 55 sources. The validation rules were preserved.

The [Pages revision](https://github.com/hassanraza-ai/vector-school/commit/06dc20493f47cfb1123cc85b3e2780a7f8994bc5) published only the 658 rendered Academy files from the [CI archive](https://github.com/hassanraza-ai/vector-school/actions/runs/49107316339/artifacts/16673063962). The archive matched the GitHub SHA-256 digest `833e615bb0cebe98373f4399164fc651c05fcc0a8cc5842efd38da5302cb70ad`. The [preceding revision](https://github.com/hassanraza-ai/vector-school/commit/1596678c40685b0f9b918a57981fce42d67dc971) added the code of conduct and five forms to the default branch.

| Area | Observed result |
| --- | --- |
| Automated tests | 175 Node tests, 30 Python example tests and 13 pilot reporting tests passed. Astro reported zero type errors and warnings. The package link check covered 306 pages, 403 local targets and 5,112 fragments. Six changed pages also fit at 320, 390 and 1,280 pixels in Chromium. |
| Course materials | The [inventory](https://hassanraza-ai.github.io/vector-school/academy/content-review.json) has 168 lessons and 170 unique objectives. The reading audit checked all lessons. The [link report](evidence/source-links-2026-12-13.json) records successful HTTP responses for 66 destinations. Reachability alone cannot establish accuracy or rights. |
| Projects | Local Chromium exercised draft saving, reload, export, the path checklist, incorrect and correct numerical attempts, and the decision reveal for all 18 paths. The Python tests opened all kits and executed their file checks. In 18 fresh local Git repositories, the documented setup staged the required files and ignored EVIDENCE.md, private notes and environment files. The notebook reproduced its saved outputs locally. No remote Colab runtime was started. |
| Live site | A new browser session exercised both launch module checks and both capstone downloads, a calculation retry, 18 scoring examples, the private checklist download, an unknown certificate lookup, search, gradient practice, quiz saving and backup export. Twelve representative HTTP responses matched the published files byte for byte. |
| GitHub forms | All five published YAML files matched the tested versions. Checked lesson and project query parameters across the archive. GitHub preserved the requested URLs through the sign-in redirect. No signed-in form submission or issue creation was performed. |
| Certificates | An isolated copy of the application with synthetic records returned the correct issued, revoked and unknown states. Neither the source registry nor the public artifact contains those fixtures. |
| Analytics and recovery | The original `index.html`, `analytics-consent.js` and `analytics.html` remained byte-identical. The original site requested the existing GA4 tag `G-SHWY9FXZK6`. The test intercepted it before any Google measurement, turned analytics off and saw the opt-out persist across reload and the original lesson deep link. No analytics dashboard or historical data was modified. |
| Operations | The maintenance report covered 18 paths and 12 labs. All path owners lacked recorded acceptance. No actual operating costs were available. GitHub returned HTTP 403 for enabling Discussions and listing repository Actions variables. Discussions remained disabled. No provider credentials were retrieved. |

### Performance

[Hosted samples](evidence/pages-performance-2026-12-13.json) used three cold Chromium loads per route on the final deployment with a 390 × 844 viewport, fourfold CPU slowdown, 150 ms latency and 1,600/750 kbps. Largest Contentful Paint (LCP) and Cumulative Layout Shift (CLS) are medians. The [CI performance job](https://github.com/hassanraza-ai/vector-school/actions/runs/49107316339/job/151059229111) measured the packaged site separately.

| Page | Hosted LCP | Hosted CLS | CI LCP | CI CLS |
| --- | ---: | ---: | ---: | ---: |
| Academy home | 744 ms | 0 | 568 ms | 0 |
| Foundations overview | 668 ms | 0 | 632 ms | 0 |
| Gradient descent | 624 ms | 0 | 716 ms | 0 |
| Classifier generalization | 644 ms | 0 | 604 ms | 0.033 |

Across twelve CI lab routes, the largest compressed script transfer was 95,260 bytes before opening a scene and 191,217 bytes for the optional scene. Compressed click-to-canvas samples ranged from 1,506 to 1,594 ms under software rendering. [Lighthouse](https://github.com/hassanraza-ai/vector-school/actions/runs/49107316339/job/151059229096) reported median performance of 100 and 99 for the two lessons. Automated accessibility scores were 100 on the home page and both lessons. Physical-device testing and manual conformance review remain waived.

### Reproduce the evidence

From `academy/`, follow the [setup instructions](../academy/README.md) and [workflow](../.github/workflows/academy.yml) for pinned dependencies and the Python and browser suites. The following commands rebuild the preview and reproduce the main checks. The last two commands contact the public site and reference providers.

```sh
pnpm check
pnpm test
pnpm build
pnpm package:preview
pnpm test:links
pnpm test:budgets
pnpm test:browser
node tests/reading-audit.mjs
node scripts/report-maintenance.mjs 2026-12-13
node tests/mobile-performance.mjs --pages
node --use-env-proxy --use-system-ca scripts/report-source-links.mjs
```

Run `node ai-academy-plan/check-closeout.mjs` from the repository root to reconcile the checklist, the 44 decisions and the dated evidence files. The [release procedure](../academy/RELEASE-VALIDATION.md) describes the separate review requirements for changing the publication status.
