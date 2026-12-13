# Academy expansion verification

## Public preview on 13 December 2026

The [academy](https://hassanraza-ai.github.io/vector-school/academy/) runs alongside the original school. [Pages commit c6382c2](https://github.com/hassanraza-ai/vector-school/commit/c6382c2de64bba77cbb4fc5926b6f214aef6accd) added all 655 files under the academy directory of the [tested combined artifact](https://github.com/hassanraza-ai/vector-school/actions/runs/49092677565/artifacts/16667266809). The archive matched the SHA-256 digest from GitHub. The existing Pages source remains the root of main.

The hosted Chromium check opened both launch module checks, verified their recall forms, opened both capstones and fetched their starters. It used search to reach the gradient lesson, stepped the optimizer, answered a quiz, exported the saved attempt and followed the original experiment bookmark. The original index and both analytics files matched the prior deployment byte for byte. The test intercepted the Google tag request and confirmed that opting out survived a reload and the trip through the academy. No analytics event was sent to Google by the test.

For preview updates, keep source edits on the expansion branch and publish only the built academy directory to main. The original school uses its own analytics consent script and measurement frame. The combined packaging step includes both files. Reverting the additive Pages commit would remove the preview while retaining the earlier homepage. No hosted rollback was performed.

## Expanded curriculum checks

On 13 December 2026 the preview grew from 122 to 168 lessons. Six core paths gained five lessons apiece and eight specializations gained two each. The 46 additions account for 1,129 estimated minutes of study before project work and retries. These estimates await learner testing. See the [inventory](CURRICULUM-SCOPE.md) for the breakdown.

| Check | Local result |
|---|---|
| Lesson structure | The [reading audit](tests/reading-audit.mjs) found the prerequisite questions, opening, guided example, faded practice, application, reflection, next steps and citations on all 168 pages. The 24 launch lessons also ask learners to correct a specific mistaken inference. |
| Offline mastery | [Chromium](tests/field-lessons-browser.mjs) worked through all 46 additions offline across 14 paths. It submitted incorrect recall and transfer answers, checked explanations, passed the retry questions and verified the path badges. Each addition also has one spaced review item. The eight specializations gained 16 written response exercises. |
| Automated checks | Astro reported zero errors, warnings or hints across 270 files. All 169 Node tests, 27 Python example and packaging tests and 13 pilot reporter tests passed. The Python checks exercised 16 new lesson programs. |
| Navigation and layout | Both site layouts passed 306 pages and 5,045 fragment links. The [35-route keyboard check](tests/reading-controls.mjs) covers focus and skip destinations, landmarks, control sizes and reflow at 320 px with 200% text. After the progress labels on the path and module pages overflowed, we limited their width and repeated the test. |
| Public files and references | The credential and learner export scans passed on the packages and starter archives. The default browser dependency manifest contained the rendering and UI libraries. The configured build keeps account dependencies separate. The static audit checked resource origins without executing the pages. All 55 registered destinations and ten supporting URLs were reachable on the check date. The package audit reported no known findings. |
| Release refusal | A separate release build stopped with 168 lessons and 55 sources awaiting review. No reviewer, pilot record, certificate or ownership commitment was added. |

The [mobile check](tests/mobile-performance.mjs) uses fresh contexts with service workers and caching disabled, one run with uncompressed scripts and one with gzip per lab. It verifies the encoding on the browser responses and counts script bytes before and after the learner opens the view. The profile uses software rendering, 4× CPU slowdown and a throttled 1.6 Mbps connection. The CI performance artifact records each run. The default build measured 137.8 KiB gzip for general scripts across the academy and 185.1 KiB gzip for the optional 3D bundle. The configured general scripts measured 139.3 KiB. Those numbers describe emulation. No physical phone, screen-reader or learning outcome claims follow from them.

## December 13 verification

The [fieldwork revision](https://github.com/hassanraza-ai/vector-school/commit/d31df982cd664e34f368c60219a0e3e56526803d) adds a challenge, a worked solution and a downloadable portfolio kit to every path. The catalog remains at 122 lessons, 18 paths, 37 module checks, ten placement diagnostics, 12 lab previews and 18 capstones. Fieldwork is optional. The shorter sequences still need more depth and independent acceptance.

| Local check | Result |
|---|---|
| Astro and Node 24 | 267 files checked with zero errors, warnings or hints. All 169 Node tests passed, including the account migration and policy suites in isolated PostgreSQL. |
| Python 3.13 | 23 example and package tests passed, including all 18 portfolio ZIPs. All 13 pilot reporting tests passed on fixtures. |
| Combined preview | Both `/vector-school/academy/` and `/academy/` passed checks on 260 HTML pages and 3,865 fragment links. The browser checked all 18 fieldwork pages offline, opened the solutions by keyboard and downloaded a kit. |
| Lesson content | [All 24 launch examples](src/lib/claim-limits.ts) explain the limits of the evidence. Chromium checked [17 MathML disclosures](LESSON-MATH.md) in 15 lessons at 320 px with 200% text and scripts disabled. |
| Learning and access | Chromium checked guest backups, search, the original school, offline study, progression, reminders, Python, both lab views, context loss and fallback. The [seven additional labs](tests/preview-labs-browser.mjs) also passed 320 px WebKit fallback checks. Pixel 7a and iPhone 13 profiles were emulated. |
| Consent and account boundaries | The [consent tests](tests/study-reset.test.mjs) cover storage changes and older opt-ins. The [two-tab browser check](tests/browser-smoke.mjs) verified that changing consent in one tab updates the controls in another. The [provider fixture](tests/account-auth-browser.mjs) checked two devices, retries after a lost response, offline changes, conflicts, duplicate imports, exports, deletion and continued guest use. The provider was mocked. |
| Localization | A temporary Arabic catalog passed navigation and right-to-left layout checks at 320 px. English fallback worked without scripts. No translations have been approved for publication. |
| Dependency checks | The frozen install pins the build dependency `css-what` to 8.1.0 for SVGO and css-select. Both `pnpm audit` and `pnpm audit --prod` returned no known findings. The generated default site was byte-for-byte identical before and after the override. Recheck this pin when updating SVGO. |
| Registered references | All 54 URLs were reachable through the environment's network proxy. This checks availability only. |
| Publication checks | A release build stopped on all 122 pending lesson reviews and 54 pending source reviews. The [maintenance report](MAINTENANCE.md) found no confirmed owners or certificates. The [Q4 report](EFFICACY-2026-Q4.md) describes methods only. |

### Performance on December 13

The [mobile script](tests/mobile-performance.mjs) took three cold Chromium samples per route at 390 × 844, 4× CPU slowdown, 150 ms latency and 1,600/750 kbps. The [Lighthouse script](tests/lighthouse-preview.mjs) used its own scoring profile. The two jobs overlapped on a shared host.

| Page | Median LCP | Median CLS | Lighthouse accessibility | Lighthouse performance |
|---|---:|---:|---:|---:|
| Home | 688 ms | 0 | 100 | — |
| AI Foundations | 776 ms | 0 | — | — |
| Gradient descent | 792 ms | 0 | 100 | 99 |
| Classifier generalization | 760 ms | 0 | 100 | 100 |

The lesson scores are medians of three Lighthouse runs. The individual performance scores were 86, 99, 99 for gradient descent and 100, 100, 100 for classifier generalization. The first gradient descent result was below the 90 target. Home had one automated accessibility check. These runs did not test screen readers or physical devices.

The additional 3D view reached a canvas in 4.56–5.24 seconds across twelve labs, one cold run each with software rendering and uncompressed local delivery. Scripts transferred per scene ranged from 721,902 to 723,055 bytes. The 2D view remains available during loading. The separate [lab measurements](LAB-SPECS.md) give a second observation for each route. The final package budgets measured 137.8 KiB of general JavaScript gzip by default, 139.3 KiB for the configured build, 57.9 KiB for its optional account scripts and 185.1 KiB for the lazy 3D bundle in both configurations.

## December 12 baseline

Local run on 12 December 2026 against the expansion at [dbcca30](https://github.com/hassanraza-ai/vector-school/commit/dbcca3001d6aea98ed46cc95152fc998cb71b094), based on the revamp at 6ea8f6a. The original school remains the production entry point.

## Catalog and checks

The [inventory](CURRICULUM-SCOPE.md) covers ten core previews with 98 lessons and eight short specializations with 24 lessons. Each of the 18 sequences ends in a project with a starter and rubric. All 122 lessons are awaiting independent review. Each core path has a 20-question diagnostic, and each of the 37 modules has two recall forms and an application check with a retry. Learners can opt into sequential study per path in the current tab.

| Check | Local result |
|---|---|
| Astro check | 239 files, zero errors, warnings or hints |
| Node test suite | 140 passed |
| Packaged examples and pilot reporting | 22 Python example tests and eight reporting tests passed on Python 3.13 |
| Combined packages | 242 HTML pages and 3,829 fragment links checked at each of `/vector-school/academy/` and `/academy/` |
| Registered external links | 54 of 54 reachable on the check date. This measures availability only. |
| Study flows | Chromium passed guest backups, original bookmarks, offline study, search, assessment, opt-in progression, reminders and on-demand Python. |
| Lab flows | Five launch labs passed reset and transfer checks. Seven additional previews passed geometry, reset, transfer and 320 px fallback checks. |
| Optional accounts | Mocked GitHub sign-in, two-device sync, conflict handling and clearing passed. Both SQL fixtures ran in temporary PGlite with simulated authentication functions. |
| Mobile | Chromium with Pixel 7a emulation and WebKit with iPhone 13 emulation passed. |

Run the commands in the [academy workflow](../.github/workflows/academy.yml) from the academy directory. The [account instructions](ACCOUNT-SYNC.md) describe the separate provider acceptance checks. The [source workflow](../.github/workflows/academy-sources.yml) produces the external link and review reports.

## Local performance

The mobile measurement used three cold Chromium loads per route at 390 × 844, 4× CPU slowdown, 150 ms latency and 1,600/750 kbps. All four median layout shifts were zero. Lighthouse used separate runs and its own scoring profile.

| Page | Median LCP | Lighthouse accessibility | Lighthouse performance |
|---|---:|---:|---:|
| Home | 784 ms | 100 | — |
| AI Foundations | 676 ms | — | — |
| Gradient descent | 720 ms | 100 | 98 |
| Classifier generalization | 744 ms | 100 | 99 |

Lesson Lighthouse scores are medians of three samples. One gradient descent performance sample scored 88. The other two scored 98 and 99. The home accessibility check used one sample.

The default package used 136.3 KiB of compressed general scripts. The configured build used 137.9 KiB plus 57.9 KiB of optional account code. Both had 185.1 KiB of optional 3D scripts. With local uncompressed delivery and software rendering, first canvas display took 4.30–4.83 seconds after opening 3D on the five launch labs. A numerical alternative remains available.

## Release evidence still needed

The [checklist](../ai-academy-plan/REVAMP-CHECKLIST.md) separates implementation from publication. Named owners, independent source and lesson review, live pilot and cohort operations, live account acceptance and the final release decision remain open. The [scope decisions](../ai-academy-plan/REVAMP-CHECKLIST.md#scope-decisions) close physical testing, manual accessibility acceptance and learning effectiveness work by waiver. The short sequences need additional depth for the full career curricula. No learner results or approval records were generated by these tests.
