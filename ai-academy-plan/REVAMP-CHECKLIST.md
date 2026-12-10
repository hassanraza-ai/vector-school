# AI Academy revamp development checklist

**Status** — Proposed build sequence for the draft plan. Check an item when its acceptance evidence exists. Record the pull request, reviewed content IDs, test run, deployed URL, or pilot finding next to the relevant item. A downstream phase can be specified early. Promote it only after evaluating the preceding phase against its exit criteria.

The revamp should give a first-time learner a clear route into AI, help them explain and apply what they learn, and leave them with project evidence they can show. The primary measure is weekly learners who complete a mastery check **and** apply the concept in a project or exercise. Keep the core school free, open, guest-first, and deployable on GitHub Pages. [Draft plan](README.md) · [Vision](01-vision-and-learning-model.md) · [Delivery gates](12-delivery-plan.md)

[Scope and syllabus](#phase-0--validate-the-scope-and-design-the-learning) · [MVP build](#phase-1--deliver-the-two-launch-paths) · [Expansion](#phase-2--expand-paths-and-make-review-a-habit) · [Personalization](#phase-3--add-optional-personalization-and-community) · [Long-term curriculum](#phase-4--complete-the-curriculum-and-sustain-it) · [Draft coverage](#draft-coverage)

## Preview evidence

The branch has 24 authored preview lessons, five interactive labs, two module checks, and both capstone previews with starter files. Automated checks cover Path Finder, adaptive placement, offline practice and review, progress and backups, the two lab views, and original-school navigation. The combined artifact includes both schools at their intended paths. [Passing CI run](https://github.com/hassanraza-ai/vector-school/actions/runs/48603289255) · [Combined preview artifact](https://github.com/hassanraza-ai/vector-school/actions/runs/48603289255/artifacts/16431003846)

The paired pilot forms and an aggregate reporting script are ready for facilitators. CI reports throttled Chromium measurements. Independent content review, the external learner pilot, physical-device and screen-reader acceptance, and the production Pages cutover remain open. [Pilot protocol](../academy/PILOT.md) · [Combined preview instructions](../academy/README.md#preview-the-combined-site)

## Phase 0 — Validate the scope and design the learning

### Decisions to record before implementation

The suggested resolutions below make the draft buildable. Confirm them in the project decision log before treating them as final. [Curriculum map](04-curriculum-and-paths.md) · [Delivery plan](12-delivery-plan.md) · [Backlog](backlog.md) · [Lab catalog](03-interactive-3d-lessons.md)

| Draft tension | Working decision for this checklist |
|---|---|
| The detailed path maps total 42 lessons (16 Foundations + 26 ML Engineer). The MVP has 20–24. | Launch 24 short, assessed lessons with both capstones represented. Keep the detailed 42-lesson curriculum as the expansion map. Publish hours for the work actually available, including practice and projects. |
| The ML path lists Decision Boundary, Bias–Variance, and PCA labs, while the dedicated MVP list selects Convolution and Attention. | Use the five explicitly named MVP labs. Introduce convolution and attention at an intuitive level within Foundations. Retain the advanced lab ideas in the expansion backlog. |
| The MVP lists two module checks. The assessment model expects a check at every module boundary. | Ship one formal check per path at a meaningful boundary. Use formative and project evidence elsewhere. Add the remaining formal checks during expansion and distinguish module progress from verified mastery. |
| The lesson loop schedules review, while the delivery plan puts the full review queue and Path Finder in Phase 2. | MVP includes a due date and a simple local way to return to review. Build the full interleaved queue and Path Finder in Phase 2. Reserve the full dashboard and transparent Next Best Action for Phase 3. |
| Phase 0 calls for five project briefs, while the MVP publishes one project per path. | Draft five briefs and ship two, using each launch project as its path’s capstone. Keep three briefs ready for expansion. |
| Phase 2 names four additions and requires four paths complete through capstone. | Commit to four total completed paths for that gate. Sequence Data Science & Analytics and Deep Learning Engineer first unless pilot demand and reviewer capacity support another pair. Track AI Application / GenAI Engineer and MLOps / LLMOps for subsequent release. |
| Discussions appear in the launch checklist and Phase 3. Review cadence varies for math. | Prepare the repo’s basic issue and discussion channels for launch, with a named moderator. Schedule giscus and cohort operations for Phase 3. Use the source plan’s 24-month full review cycle for stable math, with an annual health check. |
| The search event lists a raw query, while analytics excludes free-text learner content. | Emit result count or a fixed category from an allowlist. Keep search terms in the browser. |
| AI Academy is a working name. The current site and Pages URLs use Vector School. | Use AI Academy as the plan label and record the public name and URL decision before changing titles, navigation, or redirects. |

- [ ] Approve the two launch audiences and their entry points. Foundations starts with no coding prerequisite. ML Engineer identifies Python and statistics prerequisites and links to a refresher. Give learners a clear route from Foundations to Python and math readiness.
- [x] Record launch inclusions, deferred topics, and the path hours for the launch slice. Show future curriculum where it helps set expectations and label its availability. [Launch curriculum and expansion inventory](../academy/CURRICULUM-SCOPE.md) · [Path page checks](https://github.com/hassanraza-ai/vector-school/actions/runs/48573740637).
- [ ] Approve at least 20 observable objectives before writing feature UI. Give each an ID, prerequisite, method of practice, retrieval item, transfer evidence, source lineage, and reviewer. Use the proposed 24 below as a starting set.
- [x] Review the prerequisite graph for missing references, cycles, and inaccessible prerequisite material. Sequence evaluation before tuning, baselines before complexity, and leakage before feature engineering. Revisit earlier concepts in later practice. [Ordering validation and preview links](https://github.com/hassanraza-ai/vector-school/actions/runs/48573740637) · The ML path carries the initial baseline and split forward into pipeline and service evaluation.
- [x] Draft five briefs. Use an AI use-case audit and a small production-style ML service for launch. Proposed briefs for later are an end-to-end analytics study, a deep model evaluation, and an evaluated AI application. [Project briefs](../academy/PROJECT-BRIEFS.md) · Commit `2b3005b`.
- [ ] Validate both path overviews with a beginner and a Python-capable learner. Each can independently state what they will be able to do, what they need to know, where to start, what they will build, and what the time estimate includes.
- [ ] Approve the lesson template, content schemas, design tokens, component inventory, assessment rules, and first lab spec. Draft the Gradient Descent lesson with its equivalent 2D exercise and review it end to end on paper.
- [x] Start the source and license register for both paths. Identify blockers for data, screenshots, textbook references, external notebooks, and inherited code or artwork before migration. [Source register and reuse decisions](../academy/SOURCES.md).
- [ ] Name accountable owners for curriculum, platform, assessments, labs, accessibility, licensing, and community. Confirm independent subject-matter review and protect time for editing, accessibility checks, and fixes.
- [ ] Identify the existing Pages configuration and delivery permissions, including rollback authority. Agree on the pilot recruitment and how feedback will reach the release decisions.

[Learning model](01-vision-and-learning-model.md) · [Curriculum](04-curriculum-and-paths.md) · [Content operations](08-content-operations.md) · [Roles and risks](13-risks-team-and-cost.md)

### Proposed launch lessons and evidence

Each row stands for a reviewed 10–25 minute lesson and its observable evidence. The exercise may take additional time. Record retrieval and application separately. The official lesson IDs can use stable slugs. [Full curriculum and project ladder](04-curriculum-and-paths.md)

| Lesson | Observable objective | Evidence the learner produces |
|---|---|---|
| F01 · What counts as AI? | Distinguish AI, ML, and deep learning in familiar systems. | Classify an unseen example and justify the classification from how it works. |
| F02 · Who is missing from the data? | Identify a sampling gap and explain the resulting uncertainty. | Critique a small dataset and identify a group for which an estimate may be unreliable. |
| F03 · Will the classifier generalize? | Explain training versus inference and judge whether a no-code classifier generalizes. | Train a small model or use a reproducible supplied run, then compare training and held-out predictions. |
| F04 · How layers change an output | Trace one forward pass and explain what an activation changes. | Predict an output after one controlled change and explain the readout in Neural Network Builder or its fallback. |
| F05 · How a filter finds a pattern | Explain how a kernel detects a local feature. | Predict and verify a cell value in Convolution Explorer or its fallback. |
| F06 · How numbers represent similarity | Use an embedding’s distance or similarity to compare examples. | Predict a nearby item, check the actual similarity, and explain the limits of a projected view. |
| F07 · Write a prompt without exposing private data | Specify a useful prompt while protecting sensitive inputs. | Rewrite an unsafe prompt with synthetic data and define how to judge the answer. |
| F08 · How attention weighs context | Explain how context can change the relative weight of tokens. | Predict a weight change and justify it using Attention Explorer or its fallback. |
| F09 · Verify a generated claim | Verify an AI-generated answer against independent evidence. | Correct an unsupported claim and cite a reliable source. |
| F10 · Decide who bears the risk | Identify stakeholders and choose a mitigation for a concrete AI use case. | Make a risk register entry covering impact, uncertainty, affected people, and ownership. |
| F11 · Audit an AI use case | Defend a recommendation using evidence, limitations, and mitigation. | Submit the written audit and short presentation or equivalent accessible write-up. |
| M01 · Prepare reproducible data | Produce a predictable result from a small raw dataset using Python, NumPy, and pandas. | Run the same transformation on a fresh input and explain one data-quality choice. |
| M02 · Frame a prediction problem | Define a target and choose a baseline plus a metric tied to the decision. | Write a problem brief and justify the metric for an imbalanced example. |
| M03 · Prevent data leakage | Design a valid split and identify information unavailable at prediction time. | Repair a leaking split or feature and explain when it would be available. |
| M04 · Fit a first supervised model | Fit a simple regression or classification baseline and interpret its predictions. | Run a small held-out comparison and explain how the target shapes the model choice. |
| M05 · Diagnose gradient descent | Explain how learning rate and momentum affect convergence. | Find a stable rate, explain an overshoot or divergence, and distinguish a saddle from a minimum. |
| M06 · Estimate generalization | Apply cross-validation with a split that fits the data. | Compare fold scores, report variation, and justify the split strategy. |
| M07 · Evaluate a classifier | Select a threshold for a stated error trade-off. | Use held-out predictions to explain precision and recall and record uncertainty and one failure slice. |
| M08 · Build a leak-resistant feature pipeline | Put preprocessing and modeling into a reproducible pipeline. | Verify that imputation, encoding, or scaling fits on training data and runs on unseen data. |
| M09 · Compare a tree ensemble to a baseline | Evaluate whether a tree ensemble earns its added complexity. | Compare with the same validation setup and explain a failure case or tuning trade-off. |
| M10 · Evaluate a clustering result | Explain what a clustering result does and how to check it. | Compare two settings, defend one interpretation, and document one stability limitation. |
| M11 · Serve a model locally | Expose a model behind a reproducible inference interface. | Run a small service from a clean setup and show a valid input and a validation failure. |
| M12 · Plan for deployment failures | Define a monitoring signal, decision threshold, and rollback action. | Diagnose a simulated failure and show the response in a short runbook. |
| M13 · Build a small ML service | Integrate data handling, evaluation, inference, testing, and operation. | Produce a reproducible repo, evaluation report, demo, and reflection. |

- [x] Confirm the carry-forward inventory against the detailed maps. Include deeper probability and bias coverage, AI limitations and societal impacts, separate regression and regularization lessons, advanced metrics and calibration, tuning, dimensionality reduction, anomaly detection, and production deployment depth. Keep exercises, readings, and lab placements traceable as they move between releases. [Draft module mapping](../academy/CURRICULUM-SCOPE.md).
- [x] Check that Foundations has a no-code route from the first lesson through the audit. Keep formal CNN and transformer derivations for learners with the relevant prerequisites. [Foundations browser walkthrough and no-script starter](https://github.com/hassanraza-ai/vector-school/actions/runs/48573740637).
- [x] Check that the engineer path verifies both model evaluation and a working service. Use small CPU-sized data and give the capstone a locally reproducible path under the learner’s control. [Packaged ML path and Python tests](https://github.com/hassanraza-ai/vector-school/actions/runs/48573740637).
- [ ] Teach safety and ethical trade-offs inside both paths. Assess privacy, provenance and consent, bias, uncertainty, misuse, and affected stakeholders where they affect the learner’s decision. Cover security, labor, environmental cost, and regulatory context at the appropriate depth.

### Baseline and migration plan

- [x] Inventory the current eight paths, 58 lessons, IDs and hash routes, browser labs and model scenes, textbook activities, source library, review prompts, and eight workshop capstones. Mark each item for migration, continued access, or an explicit retirement decision, with a reason and destination. [Legacy migration inventory](../academy/LEGACY-MIGRATION.md) · Commit `cf9a03f`.
- [x] Map old links such as lesson and experiment tabs, projects, and the textbook companion to stable new destinations. Handle fragment routes in the browser and document navigation from old bookmarks. Verify that unmapped material has a reachable legacy or archive destination before cutover. [Original school guide](../academy/src/pages/original-school.astro) · [Fragment and workshop browser checks](https://github.com/hassanraza-ai/vector-school/actions/runs/48603289255).
- [ ] Map current content to launch objectives before porting it. Inspect the descent, activation/XOR, convolution/edge, attention/masking, and vector or similarity activities for reusable calculations, explanations, data, and test cases. [Preview mapping of shared learning intent and original activities](../academy/LEGACY-MIGRATION.md).
- [x] Capture representative fixtures for the current `vector-school.progress.v1` format and JSON export. Cover completion, last lesson and tab, lab controls and predictions, review dates, project notes, edited workshop code, and verified checks. [Synthetic version 1 fixture](../academy/tests/fixtures/vector-school-progress-v1.json) · Commit `cf9a03f`.
- [x] Define exactly which legacy achievements have equivalent new outcomes. Retain legacy work and progress records when new evidence is required for a mastery claim. Give learners a way to see or export unmatched history. [Migration policy and fixture](../academy/LEGACY-MIGRATION.md) · Original completions remain historical evidence. New mastery uses the academy checks.
- [x] Decide where and how the legacy app or archive is served, including base paths and workshop runner dependencies. Document rollback to the last usable Pages artifact and recovery of a saved backup. [Combined preview and legacy browser checks](https://github.com/hassanraza-ai/vector-school/actions/runs/48566675904) · [Cutover and rollback plan](../academy/LEGACY-MIGRATION.md#prepare-and-verify-the-cutover).
- [ ] **Phase 0 exit.** Confirm the syllabus, schema, path overview outcomes, drafted vertical slice, five briefs, reviewer coverage, source audit, migration plan, and recorded decisions.

[Current school and backup format](../README.md) · [Current routes and storage](../app.js) · [Existing lesson and lab code](../labs.js) · [Existing 3D models](../models.js)

## Phase 1 — Deliver the two launch paths

Build the minimum static platform, then prove one complete lesson before scaling. Use the first quiz, guest record, and lab as the initial versions of the systems specified below. Author the remaining curriculum against that slice, then use the pilot to decide what needs revision before release.

### 1. Build the static platform and content foundation

- [x] Set up Astro static output with TypeScript, MDX, typed content collections, and React islands for interactive features. Use Tailwind with design tokens and accessible UI primitives. Check a clean install, local preview, and build with the chosen package manager and pinned versions. [Frozen install, static build, and browser pass](https://github.com/hassanraza-ai/vector-school/actions/runs/48554340007).
- [ ] Establish directories for content, layouts, routes, components, browser stores, public assets, scripts, and tests. Generate stable paths, modules, lessons, practice, projects, capstones, glossary, search, and trust pages from typed data.
- [ ] Model paths and modules with ordering, audience, hours, prerequisites, outcomes, sources, review dates, mastery threshold, and project relationships. Use structured records for lessons, labs, quizzes, flashcards, projects, rubrics, glossary entries, and sources.
- [ ] Standardize lesson metadata using the draft templates. Validate ID, title, path/module, level, prerequisites, objectives, time, concepts, quiz, lab and project references when applicable, sources, version, review metadata, and accessible alternatives.
- [ ] Validate missing and duplicate IDs, prerequisite cycles, ordered membership, broken references, quiz answer/rationale completeness, difficulty, unresolved links, and missing review and fallback metadata. Make missing publish requirements fail CI for release content. The preview build validates all 24 recall, application, and review banks and both module checks, plus the lesson graph and packaged links. Difficulty and fallback acceptance still require review. [Build and content checks](https://github.com/hassanraza-ai/vector-school/actions/runs/48577089853).
- [x] Ship static HTML for the reading experience. Hydrate quizzes, progress widgets, labs, and code only as needed. Confirm lesson text, navigation, objectives, and fallback instructions are available before any large script loads. [No-script lesson and on-demand 3D verified](https://github.com/hassanraza-ai/vector-school/actions/runs/48554340007).
- [x] Build a post-build Pagefind index for lessons, glossary, and projects. Add search synonyms such as loss, cost, and objective, keyboard access and clear focus behavior, result context, and a useful empty state. Verify links and indexing under the Pages repository base path. [Search synonyms, keyboard access, and Pages URLs pass](https://github.com/hassanraza-ai/vector-school/actions/runs/48555863396).
- [x] Seed the glossary from the appendix and prioritize terms used in release lessons. Link learner-friendly definitions, related terms, and places to practice. Keep in-lesson lookups keyboard and touch accessible with position retained. [Glossary and mobile lesson pass](https://github.com/hassanraza-ai/vector-school/actions/runs/48555863396) · Definitions, examples, concept links, and in-lesson disclosures.
- [x] Implement offline lesson text and quiz caching with a manifest and scoped service worker. Test after an initial online visit, verify cache refresh after release, and check behavior on the repository subpath. [Offline lesson reload and quiz pass](https://github.com/hassanraza-ai/vector-school/actions/runs/48555069253) · Cache revision changes when built lesson content changes.
- [x] Document the local development workflow, validation commands, content templates, contribution process, and build outputs. [Preview setup](../academy/README.md) · [Contribution guide](../academy/CONTRIBUTING.md) · Commit `042a9ce`.

[Platform architecture](07-platform-architecture.md) · [Content operations](08-content-operations.md) · [Templates](templates/) · [Appendix glossary](14-appendices.md#f-glossary-seed)

### 2. Build a complete vertical slice

- [x] Start with the M05 Gradient Descent lesson, a minimal path/module outline, and the actual lesson schema. Provide tight prerequisites or temporary fixture links locally until the release lessons exist. [M05 preview](../academy/src/content/lessons/gradient-descent.mdx) · Commit `e5e8f2d`.
- [x] Implement the eight steps in sequence. Orient with an objective and time estimate, retrieve prerequisite knowledge, present the misconception or problem, teach the concept, guide a worked example, fade guidance in active practice, check retrieval, and end with reflection plus a next step and review date. [M05 guest flow pass](https://github.com/hassanraza-ai/vector-school/actions/runs/48554340007).
- [x] Build the 2D scenario first. Use the same optimizer state, inputs, output values, and transfer question for 2D and 3D. Verify the exercise with keyboard only and with WebGL unavailable. [Shared readings, keyboard control, and WebGL fallback pass](https://github.com/hassanraza-ai/vector-school/actions/runs/48554755677).
- [x] Implement one item pool with an incorrect attempt, explanatory feedback, a comparable retry variant, and an independent application task. Show progress tracking without awarding mastery from visiting a page. [Incorrect attempt, comparable retry, and transfer verified](https://github.com/hassanraza-ai/vector-school/actions/runs/48554340007).
- [x] Verify the complete loop on the built site. Start as a guest, predict, experiment, explain, retry, apply, leave halfway through another section, resume after reload, export, and import into a clean browser profile. [Guest prediction, experiment, reflection, resume, and new-profile import pass](https://github.com/hassanraza-ai/vector-school/actions/runs/48554340007).
- [ ] Review the slice with an SME and an accessibility reviewer. Run a prototype check with 3–5 learners for lab comprehension, then fix what prevents them from explaining the concept before scaling scene or lesson production.
- [ ] **Vertical slice gate.** A learner can meet the same objective using either presentation, the two paths to mastery produce equivalent progress, and technical checks pass on the static build.

[Lesson loop](01-vision-and-learning-model.md#6-the-lesson-loop) · [Lesson template](templates/lesson.mdx) · [Gradient Descent example](03-interactive-3d-lessons.md#10-example-lab-brief-gradient-descent-landscape)

### 3. Build navigation and the learner-facing design system

- [x] Home offers a clear promise, the two featured paths, a start or resume action, and a discoverable route to compare paths. Surface Path Finder when its recommendation flow ships. [Home](../academy/src/pages/index.astro) · [Start and resume browser checks](https://github.com/hassanraza-ai/vector-school/actions/runs/48568143763).
- [x] Path overview shows audience, observable outcomes, prerequisites and how to fill gaps, ordered modules, honest workload, capstone, evidence expected, and sources. Modules show lesson order, status, and estimated time. [Readiness, workload, and ordered lessons](https://github.com/hassanraza-ai/vector-school/actions/runs/48573740637).
- [x] Keep every lesson within three clicks of Home. Provide breadcrumbs on deep pages and a one-click Resume action from the main shell. Verify browser back/forward, direct entry, deep links, and previous/next. [Path, shell, and lesson navigation checks](https://github.com/hassanraza-ai/vector-school/actions/runs/48574862442).
- [x] Desktop lesson uses path outline, focused reading column, and a toolbox for notes, glossary, references, and review affordances. Include focus mode, preferences, meaningful section progress, and a primary next step. [Reading preferences, lesson progress, and scheduled review checks](https://github.com/hassanraza-ai/vector-school/actions/runs/48576493410).
- [x] Mobile lesson uses a single column with an accessible outline/notes/next bar and dismissible toolbox sheet. Offer an optional full-screen lab layout with simplified controls, and preserve a usable portrait path. Restore focus after closing overlays. [320 px portrait, notes bookmark, and dialog focus checks](https://github.com/hassanraza-ai/vector-school/actions/runs/48574862442) · [Keyboard entry, retained readings, and exit focus in Chromium full screen](https://github.com/hassanraza-ai/vector-school/actions/runs/48575422042).
- [ ] Build reusable lesson headers, objective and prerequisite cards, definition/intuition/math/warning callouts, accessible math, code copy/run, quiz and transfer blocks, a lab frame, path cards, project briefs, rubric tables, glossary lookups, citations, and progress states.
- [ ] Use Inter or Atkinson Hyperlegible, 16–18 px text, 1.5–1.6 line height, roughly 70-character measure, and 4/8 px spacing. Let diagrams and tables use more width. Test optional reading type, dyslexia-friendly preferences, system and persisted theme, and high contrast.
- [ ] Keep hierarchy legible with one H1, meaningful sections, and visual cues that identify the concept. Use progressive disclosure for derivations and advanced detail. Use deliberate, brief motion with reduced-motion support. Keep learning and assessment available without motion.
- [x] Present not-started, in-progress, completion, and mastered states consistently. Show time remaining and the evidence needed for the next state. Tie badges and personal goals to learning evidence as those features ship. [All four lesson states, evidence hints, and remaining workload checked in Chromium](https://github.com/hassanraza-ai/vector-school/actions/runs/48603289255). Personal goals remain in Phase 3.

[UI and UX system](02-ui-ux-system.md) · [Accessibility plan](10-accessibility-ethics-legal.md)

### 4. Author and review the launch curriculum

- [ ] Author all 24 lesson rows or record an approved scope adjustment within 20–24 lessons that preserves both paths, outcomes, and projects. Check each path’s sequence with novice and target-level readers.
- [ ] For each lesson, establish one major concept, observable objective, relevant prerequisites, plain-language hook, one fully guided example, a faded example, a misconception with correction, a transfer task, self-explanation prompt, and a meaningful next link.
- [ ] Write 2–4 prerequisite questions and 2–4 formative retrieval items per lesson as appropriate to the objective. Use a diagram plus concise text where it supports understanding. Make notation and unfamiliar terms available when needed.
- [ ] Verify all code examples with pinned dependencies where relevant. Include small runnable examples, expected output, and a prompt about what changed. Provide an appropriate link or equivalent output when an exercise needs an external notebook.
- [ ] Verify formal notation, accessible KaTeX markup, symbol definitions, and intuitive explanations. Offer optional derivations unless they are part of the objective.
- [ ] For every lesson, complete independent accuracy review, instructional alignment, accessibility review, code/lab QA, and copy edit. Check links, reading level, citations and rights, review dates, and keyboard/mobile use. Record the reviewer(s), version, and `lastReviewed` before publishing.
- [ ] Show what is established, uncertain, and open to debate. Date claims that depend on changing models or tools. Link to original sources and include an appropriate correction route on every lesson.
- [ ] Pair at least one meaningful concept or method from each module with application in the path project or with a standalone exercise. Show where an earlier skill gets reused.

[Learning model](01-vision-and-learning-model.md) · [Curriculum](04-curriculum-and-paths.md) · [Content QA](08-content-operations.md#5-qa-checklist)

### 5. Ship the five MVP labs

| Lab | Launch placement | Testable learning outcome and accessible equivalent |
|---|---|---|
| Gradient Descent Landscape | M05 | Change rate and momentum, inspect steps across convex, saddle, and ravine surfaces, and diagnose stability. Contours and a step table show the same trajectory and loss. |
| Neural Network Builder | F04 | Change a layer or activation and predict one forward-pass result. A 2D network diagram and activation table expose the same nodes, weights, and output. |
| Convolution Explorer | F05 | Slide a kernel and predict a local response. A labeled input/output grid presents the same cell-level multiplication and sum, including the effect of stride or padding when enabled. |
| Embedding Space | F06 | Compare semantic neighbors using a similarity readout and explain the limits of projection. A sorted similarity table and 2D view use the same examples and underlying values. |
| Attention Explorer | F08 | Change one relationship or mask setting and predict how token weighting changes. A heatmap and labeled weight table expose the same query, key, value explanation, and results. |

- [x] For each lab, justify the use of 3D with a spatial, structural, or dynamic objective. Identify what manipulation reveals, the targeted misconception, prerequisites, a transfer question, and an acceptable 2D formulation. [Launch lab specifications](../academy/LAB-SPECS.md).
- [ ] Complete the lab spec before building the scene. Specify variables and ranges, defaults and reset, scene and labeling, prediction, observation, numerical output, explanation, success condition, accessibility controls, quality tiers, analytics events, and reviewers.
- [x] Build the lab sequence as **predict → manipulate → observe → explain → check**. Change one experimental variable at a time. Provide annotated axes and labels, causal prompts, reset and step or slower playback where relevant, and a brief guide to the scene. [Foundations and lab flow](https://github.com/hassanraza-ai/vector-school/actions/runs/48559828143).
- [ ] Use React Three Fiber, Three.js, and drei with a lazy-loaded lab registry. Prefer simple primitives and shared math/output state. Reserve layout space and show a poster and objective while loading. Start 3D on explicit intent after the text is usable.
- [ ] Frame on demand or pause off-screen. Provide low/medium/high quality settings, cap device pixel ratio at 1.5–2, and optimize geometry and images. Use instancing and compression where the scene warrants it. Verify scene performance and fallback on low-end Android and iOS Safari. [Demand rendering, three quality settings, and the 1.5 cap in Chromium](https://github.com/hassanraza-ai/vector-school/actions/runs/48588428396).
- [x] Provide 2D controls with equivalent variables and outputs, a dynamic table or text summary, keyboard instructions, touch controls, a meaningful screen-reader description, reduced motion, and a skip route to equivalent application and assessment. Include transcripts for narration. [Shared-readout and transfer tests](https://github.com/hassanraza-ai/vector-school/actions/runs/48588428396) · The launch labs use text instructions.
- [x] Test reset, alternative modes, load failure, keyboard control, focus movement, and learning output for each lab. Run a transfer task after either mode and verify scoring is independent of viewing mode. Record load size and time on the agreed test profile. [Browser checks for all five labs and live WebGL loss](https://github.com/hassanraza-ai/vector-school/actions/runs/48591329781) · [Cold Chromium measurements and separate gzip budget](https://github.com/hassanraza-ai/vector-school/actions/runs/48591329781/artifacts/16425629819).
- [ ] Record accuracy, pedagogy, accessibility, and performance sign-off separately for each scene. Investigate if learners manipulate controls successfully but cannot explain or transfer what they observed.

[3D lessons plan](03-interactive-3d-lessons.md) · [Lab spec](templates/three-lab-spec.md)

### 6. Build assessments, guest progress, and initial review

- [x] Model a diagnostic separately from prerequisite checks, lesson retrieval, module mastery, project evidence, capstones, and delayed study tests. Where an assessment is optional, label how it helps and allow learners to continue. [Independent placement route, skip, and absence of mastery records](https://github.com/hassanraza-ai/vector-school/actions/runs/48594136633).
- [ ] Implement the launch quiz formats needed by the item bank. Support explanatory feedback, keyboard operation, screen-reader announcements, visible concept tags, optional confidence before reveal, and comparable retry items.
- [ ] Review the item bank for one measurable objective per item, a clear answer or scoring rubric, plausible distractors with rationales, expected numeric tolerance where applicable, and appropriate difficulty. Include transfer contexts learners have not already seen.
- [ ] Publish two formal module checks. Use a configurable 80–90% threshold and an application task. Let learners identify weak concepts and retry with fresh items. Keep normal progression advisory and plan strict mode as opt-in. The preview verifies both checks, review links for missed concepts, and keyboard focus through retry. [Module check browser evidence](https://github.com/hassanraza-ai/vector-school/actions/runs/48576493410).
- [ ] Define which practice and project artifacts meet each objective. A self-graded exercise needs a worked rubric or reference example. Retrying or viewing a solution is formative evidence. Verify mastery only when the defined recall and application evidence is present.
- [x] Record versioned progress in IndexedDB. Store section and lesson state, quiz attempts, relevant exercise evidence, review date, notes, and project progress. Resume the last valid location on refresh or return. [Reload, resume, project persistence, and backup checks](https://github.com/hassanraza-ai/vector-school/actions/runs/48568143763).
- [x] Implement JSON export, validated import, and local reset. Test corrupt and unsupported files, repeated imports, newer and older records, edited notes or code, temporary storage failures, interrupted writes, and concurrent tabs. Explain what is saved or merged and preserve work before destructive changes. [Invalid files, older copy and newer edits, reset, concurrent writes, and storage failure checks](https://github.com/hassanraza-ai/vector-school/actions/runs/48576493410).
- [x] Implement the compatibility bridge for the v1 browser store and existing JSON backups. Verify automatic migration where same-origin access is available, then exercise backup import from a clean profile. Test legacy achievements, unmatched records, project code conflicts, and round trips. [Same-origin archive and clean-profile backup pass](https://github.com/hassanraza-ai/vector-school/actions/runs/48555863396) · Differing workshop drafts verified to round-trip separately.
- [x] Schedule the first review for the next day after the eligible lesson evidence is recorded. Provide a short return exercise and a local due state. Test reload, browser date boundaries, and an overdue review. Expand to the complete scheduler in Phase 2. [Local year-boundary unit test and overdue-review browser check](https://github.com/hassanraza-ai/vector-school/actions/runs/48568143763).
- [x] Check that guest flows work with network access off after the relevant material is cached. Show a plain-language explanation when storage is unavailable and keep export available for work held in the current session. [Offline quiz, blocked storage, interrupted writes, and temporary backup restore](https://github.com/hassanraza-ai/vector-school/actions/runs/48573285811).

[Assessment and credentials](06-assessment-and-credentials.md) · [Progress architecture](07-platform-architecture.md#6-progress-and-accounts) · [Quiz template](templates/quiz-item.yaml)

### 7. Ship the two project capstones and runnable practice

- [ ] Publish the **AI use-case audit**. Include a concrete use case, evidence checklist, starter audit template, example findings, and milestones for capability and limitation, verification, stakeholder impact, privacy, risk mitigation, and a defensible recommendation. [Preview brief and worked finding](../academy/src/content/projects/ai-use-case-audit.mdx) · [Browser walkthrough](https://github.com/hassanraza-ai/vector-school/actions/runs/48603289255).
- [ ] Publish the **ML service** project. Include a small licensed or synthetic dataset, starter repository, baseline, held-out evaluation, leakage checks, error analysis, preprocessing pipeline, reproducible environment, inference interface, tests, monitoring, and rollback.
- [x] Give both projects a real-world brief, requirements, starter materials, evaluation procedure, optional extension, reflection, and rubric with observable criteria at emerging, developing, proficient, and exemplary levels. [Project previews](../academy/PROJECT-BRIEFS.md) · [Packaged project browser and Python checks](https://github.com/hassanraza-ai/vector-school/actions/runs/48561580929).
- [x] Specify deliverables for portfolio use. Include a README with problem, approach, results, limitations and next steps, reproducible evidence, and a demo or accessible write-up. Run both starter projects from a clean environment. [Clean-folder Python tests and guest audit handoff](https://github.com/hassanraza-ai/vector-school/actions/runs/48576493410).
- [ ] Provide private self-assessment and a learner-initiated GitHub submission template with guidance on safe sharing. Make showcase participation optional. Preserve a way to complete the curriculum as a guest. The preview verifies saving, reloading, and downloading a private assessment. Its optional GitHub draft uses project metadata and defaults showcase permission to no. Verify the release form when the template reaches the default branch. [Browser checks](https://github.com/hassanraza-ai/vector-school/actions/runs/48591329781).
- [ ] Use self-contained practice and small, CPU-sized datasets. Load Monaco or the chosen editor only when invoked. Where Python runs in the page, use a lazy Pyodide worker with pinned packages, bounded execution, clear output/error/reset states, and an external notebook option.
- [ ] Provide precomputed results or a guided notebook for slow exercises. Link heavier training to an external learning environment. Keep full projects in template repositories.
- [ ] Preserve isolation for runnable JavaScript examples and retained workshop code. Run learner code client-side in a constrained worker or sandboxed iframe as appropriate. Verify cancellation or timeout, resource limits, and safe handling of code and results.

[Project ladder](04-curriculum-and-paths.md#7-project-ladder) · [Project rubric and capstone](06-assessment-and-credentials.md#7-projects-and-rubrics) · [Code execution](07-platform-architecture.md#7-code-execution)

### 8. Meet accessibility, performance, and safety acceptance checks

- [ ] Test Home, path and module overview, lesson, quiz and feedback, preferred and fallback labs, project, glossary and search, progress, and backup/reset flows against the draft’s WCAG 2.2 AA target.
- [ ] Verify visible focus, skip links, logical order, landmarks and headings, labeled forms, meaningful links, actionable errors, accessible math, non-color cues, sufficient contrast, and operable pause and stop controls. Test zoom at 200%, reflow at 320 px, and 44 × 44 px touch targets.
- [ ] Complete a representative lesson and project submission guidance by keyboard. Check NVDA and VoiceOver for quiz feedback, active lab values, dialogs and focus return. Review low-bandwidth and reduced-motion paths and use assistive-tech learners in the accessibility check where possible.
- [ ] Check purposeful alt text, long descriptions for complex diagrams, captions and transcripts for media, and mobile readability. Use semantic elements and add ARIA where native semantics need support.
- [ ] Test constrained mobile, Android and iOS Safari, and slow connections. Capture the device or emulation profile, network and cache state, routes used, and repeat measurements before comparing scores.
- [ ] Meet LCP < 2.5 s on the agreed mid-tier phone profile, CLS < 0.1, and lesson JS < 150 KB gzip before 3D. Target 3D initial load < 500 KB where feasible, Lighthouse accessibility ≥ 95, and lesson performance ≥ 90. Record any 3D budget exception and the effect on actual access.
- [ ] Resize and compress images, preload only critical fonts, reserve space for embeds, and keep large assets off the Pages artifact. Verify that search, offline caching, and lazy bundles respect the published base URL.
- [ ] Keep browser assets free of secrets, validate external links, limit executable Markdown to trusted authored content, and use an appropriate content policy where the host supports it. Review generated HTML and runtime dependencies for exposure of secrets or personal data.

[UI budgets](02-ui-ux-system.md#10-performance-budgets) · [Accessibility and privacy](10-accessibility-ethics-legal.md) · [Architecture and security](07-platform-architecture.md)

### 9. Publish sources, policies, and contributor workflows

- [x] Add the launch source lineage. For Foundations, start with Elements of AI, Google AI Essentials, and AI for Everyone. For ML Engineer, start with roadmap.sh, Made With ML, and Full Stack Deep Learning. Tie each entry to the objectives or lessons it informs. [Source and attribution register](../academy/SOURCES.md) · Both path overviews and lesson citations are present in the preview.
- [ ] Maintain a public source register and an Our Sources page. Record source ID, title, URL, type, use, license, access date, reviewer and next review. Distinguish linked references, original material, and adapted material. Cite at the point of use.
- [ ] Verify rights for code, excerpts, diagrams, artwork, media, and datasets. Record dataset provenance, license, privacy constraints, and necessary attribution. Record the decision on licensing new text and code alongside the current MIT grant.
- [ ] Publish correction guidance with an issue link on each lesson. Include relevant content or version context in the issue template. Define who triages, corrects, reviews, updates dates, and records changes in the public changelog. The preview opens a GitHub draft with the lesson and version. The reviewed release selects the repository’s issue template. [Correction preview checks](https://github.com/hassanraza-ai/vector-school/actions/runs/48591329781) · [Triage guidance](../academy/CONTRIBUTING.md#handle-a-correction).
- [ ] Add contributor guidance for local development, schemas, style, license and review expectations, accessibility, and code of conduct. Provide templates for content errors, links, accessibility, outdated lessons, new lessons, lab bugs, and translation proposals.
- [x] Publish a privacy policy that reflects actual storage, analytics, external links or embeds, consent choices, data retention, export, and deletion. Use synthetic or suitable public data, review sensitive examples, and contextualize documented harms. [Preview policy](../academy/src/pages/privacy.astro) · [Paired scores and local deletion verified](https://github.com/hassanraza-ai/vector-school/actions/runs/48566198957).
- [x] Frame the school as free, open, evidence-informed education. Tell learners what the assessments and future certificates establish, that the school confers no accreditation or job guarantee, and how to verify AI outputs before relying on them. [Public sources page and verification practice](../academy/src/pages/sources.astro).
- [ ] Confirm the pilot and launch audience policy and current data and licensing obligations before publication. The MVP targets learners aged 13 and over. Review applicable privacy and accessibility requirements with the responsible owner before enabling accounts or features for minors.
- [ ] Prepare the basic GitHub Issues and Discussions workflow with moderation, reporting, and privacy guidelines before public launch. Confirm that a maintainer can handle content corrections and community reports.

[Sources and alignment](05-sources-and-alignment.md) · [Content operations](08-content-operations.md) · [Ethics, accessibility, and legal](10-accessibility-ethics-legal.md) · [Community health](09-personalization-and-community.md#9-community-health)

### 10. Measure learning, pilot the release, and deploy

- [x] Define the weekly north-star count and denominator where relevant. Use permitted events that show the same learner met a mastery criterion and completed a linked exercise or project. Document the time window, consent, deduplication, and how repeat attempts are handled. Treat project submission as submission until application evidence is verified. [Facilitator records and qualifying evidence](../academy/PILOT.md#what-counts-as-progress).
- [ ] Implement an allowlisted event schema for path selection, lesson and section activity, quiz attempts and confidence, hints, review, lab starts/controls/completion/fallback, projects, and search result counts. Add certificate events when issued in Phase 3. Keep lesson, concept, lab, and project IDs consistent across content versions.
- [ ] Verify opt-out and retention settings. Inspect outgoing payloads for learner notes, predictions, free text, project URLs or code, private search terms, account identifiers, IP exposure, and other sensitive fields. Keep reporting aggregate and honor opt-out in both lesson and lab code.
- [x] Define measurement cohorts and denominators for activation, lesson completion, module mastery, 7-day and 30-day return, project submission, review adherence, calibration, and performance. Treat the draft’s product targets as hypotheses. Preserve an explicit definition of each release gate. [Pilot metric definitions](../academy/PILOT.md#what-counts-as-progress) · The preview CI records the fixed performance test profile and sample count.
- [ ] Track the draft’s initial product targets in the efficacy report. Activation >60%, lesson completion >70%, module mastery >50%, 7-day return >30%, 30-day return >15%, project submission >20%, review adherence >40%, and improving calibration. Report how many learners contributed to each figure.
- [ ] Measure where learners get stuck using concept-level mastery, item difficulty and discrimination, common distractors, hint dependence, retries, time to mastery, scene failures, fallback reasons, and platform load/error metrics. With sparse pilot data, report counts and limitations.
- [ ] Recruit ten external learners and cover both intended audiences. Prepare equivalent pre/post items for the concepts actually taught in the pilot. Define recruitment, consent where needed, inclusion criteria, matched comparison, and follow-up at 7 and 30 days for retention.
- [ ] Run the pilot on the deployable site. Observe first-path choice, lesson completion and return, recall, application, accessibility, and project comprehension. Plan 5–8 think-aloud sessions with realistic task prompts. Capture confusion and successful explanations.
- [ ] Compare paired pre/post scores, application evidence, accessibility feedback, and intent to continue. Report sample sizes, attrition, effect sizes with limitations, null or negative findings, and planned corrections. Treat 7/30-day outcomes as follow-up measurements and publish them when available.
- [ ] Fix pilot blockers and run the release checks against the production build. Run lint, type checks, content and link validation, Vitest, relevant component tests, Playwright smoke flows, axe, and Lighthouse CI. Include backup migration, alternatives, and keyboard acceptance in the release evidence.
- [ ] Set up GitHub Actions PR checks and deployment from main to Pages with scoped permissions, cached dependencies, and a versioned static artifact. Test direct URLs, unknown routes, hash and base-path compatibility, 404, redirects, and documented custom domain setup.
- [ ] Verify the deployment and rollback procedure before switching the main entry point. From the deployed URL, start a new guest session, resume from a deep link, complete an accessible lab, use search, run an exercise, and verify backup/export. Test legacy bookmarks and v1 learner data before publishing the cutover.
- [ ] **Phase 1 exit.** Verify two path overviews, 20–24 reviewed lessons, five labs with equivalent fallbacks, two module checks, two project capstones, working guest progress and backups, source and correction pages, and successful Pages deployment. Record ten external learners completing at least three lessons each, measured pre/post gains, at least three learners interested in continuing, zero critical accessibility violations on core pages, and LCP < 2.5 s on the agreed mid-tier phone profile. Resolve or record gaps before calling the MVP complete.

[Analytics and pilot methods](11-analytics-and-efficacy.md) · [KPI definitions](14-appendices.md#e-kpi-definitions) · [Testing and deployment](07-platform-architecture.md#12-testing) · [Phase 1 exit criteria](12-delivery-plan.md#3-phase-1--mvp-weeks-310)

## Phase 2 — Expand paths and make review a habit

- [ ] Use pilot evidence, reviewer availability, and learner demand to select the next two complete paths. Publish Data Science & Analytics and Deep Learning Engineer first under the working sequence. Maintain separate release scope for AI Application / GenAI Engineer and MLOps / LLMOps.
- [ ] For every added path, document what the field is, the first thing a beginner can build, what practitioners do, what good evaluation looks like, common failure modes, advanced work, and a capstone that demonstrates competence. Include prerequisites and a realistic range of time commitments.
- [ ] Expand both launch paths from the carry-forward inventory. Reach 60+ reviewed lessons total and complete each featured path through capstone. Treat existing Vector School content as material to map and review before counting it.
- [ ] Reach twelve reviewed 3D labs by choosing seven additions against objective fit and learner evidence. Consider Tensor Explorer, Backpropagation Visualizer, Decision Boundary Lab, PCA Playground, Bias–Variance Tightrope, RL Gridworld, Bayesian Updating, Diffusion Trajectory, RAG Pipeline, Transformer Block Exploded View, and Quantization / Pruning as their lessons and prerequisites become ready. Apply the same learning and fallback criteria.
- [x] Build the eight-question Path Finder around interests, Python, math, time, goal, domain, study style, and preferred work. Recommend 2–3 available paths with clear explanations, prerequisite gaps, time ranges, and a first seven-day plan. Verify no-code, limited time, and advanced profiles, and allow direct path selection. [Preview tests for both available paths, budget, accessibility, and direct selection](https://github.com/hassanraza-ai/vector-school/actions/runs/48589109587).
- [x] Build the complete guest review queue using fixed steps of 1, 3, 7, 21, and 60 days as a starting policy. Move correct items later and missed items sooner. Mix concepts after initial practice, target 5–10 minute sessions, and support pause and resume without penalty. [Interval, older backups, pause, and offline resume checks](https://github.com/hassanraza-ai/vector-school/actions/runs/48591329781).
- [ ] Add 20–30-item adaptive diagnostics per core path as the item banks mature. Return a starting module and prerequisite gaps. Test skip, retake, and leveling behavior. Add module checks across paths and optional strict progression only where recall and application can be assessed fairly. [Verified 20-item diagnostics for both available paths](https://github.com/hassanraza-ai/vector-school/actions/runs/48594136633).
- [x] Add the practice view with mixed sets, short responses graded by rubric, flashcards, and transfer variants. Ensure review intervals and new content versions retain learner state correctly. [Mixed, flashcard, and written modes tested offline without writing to mastery or review history](https://github.com/hassanraza-ai/vector-school/actions/runs/48594783468).
- [ ] Expand project starter repos, scoring examples, and stretch tasks across the project ladder. Publish a curated opt-in showcase by path with reviewer and removal workflows.
- [ ] Run a fresh accessibility audit and compare 3D and 2D on the same learning objective. Keep content and assessment equivalent, pre-register the primary transfer metric and stopping rule, randomize assignment, and collect a seven-day delayed check. Make accessible alternatives available throughout and publish the outcome, including null or negative results.
- [ ] **Phase 2 exit.** Record four paths complete through capstone, ≥60 reviewed lessons, twelve accepted labs, 50+ external learners, review adherence >30%, and a content review backlog under two weeks. Track the draft’s broader >40% adherence target as the program matures.

[Phase 2 delivery](12-delivery-plan.md#4-phase-2--path-expansion-weeks-1120) · [Path Finder](09-personalization-and-community.md#1-path-finder) · [Spaced repetition](06-assessment-and-credentials.md#6-spaced-repetition) · [Lab evaluation](03-interactive-3d-lessons.md#8-evaluation)

## Phase 3 — Add optional personalization and community

- [ ] Implement optional GitHub OAuth through Supabase from the static site. Define progress, notes, and review tables and row-level security policies. Verify unauthenticated access boundaries and cross-account isolation using test accounts.
- [ ] Specify guest-to-account migration and conflict resolution before enabling sync. Test offline edits, duplicate imports, retries, device conflicts, export, deletion, and returning to guest study. Define analytics and retention for the new data flows.
- [ ] Build the dashboard with last active lesson, due review count, private weekly goal, recent concept mastery, skill map, and project milestones. Provide a usable empty state and an accessible text representation for data visuals.
- [ ] Implement transparent Next Best Action in order of overdue review, unfinished section, next unmastered module, project milestone, and optional exploration. Show one primary action with a short reason and allow dismissal or reordering.
- [ ] Tie optional mastery badges to recorded evidence and support learner-chosen pace and goals. Keep participation private by default and maintain an accessible path to learning for guests.
- [ ] Publish completion criteria for certificates. Issue only after documented assessment and project evidence. Include unique ID, path, hours, assessment result, date, and optional capstone link with an appropriate data-sharing choice. Generate verification pages at build time and test valid, unknown, and revoked IDs. Explain the limits of static assessments and the certificate’s scope.
- [ ] Define academic integrity for collaborative study and individual capstone work. Use multiple item pools and randomized order, and avoid relying on the secrecy of client-side answer keys.
- [ ] Add opt-in giscus to relevant pages and link GitHub Discussions categories for Q&A, showcasing, study groups, and corrections. Test navigation and lesson access when embeds or GitHub sign-in are unavailable.
- [ ] Run a four-week cohort pilot from the proposed 4–6 week model. Appoint facilitators, set weekly goals, provide structured capstone peer feedback, and track cohort completion without requiring public projects.
- [ ] Document moderation, privacy in shared work, reporting, spam prevention, and removal. Put follow feeds, direct messages, reputation scores, and paid mentorship in a separate product decision.
- [ ] Implement opt-in review reminders and weekly summaries at learner-chosen times, with easy unsubscribe and browser or email permission handling.
- [ ] Any later tutor experiment needs a learning objective, learner attempt before answers, clear labeling and citations, evaluation of factuality, prompt-injection safeguards, API rate limits, and a review of learner-data handling.
- [ ] **Phase 3 exit.** Verify guest access, cross-device account sync, certificate verification, successful four-week cohort pilot, and 30-day return >15% using the documented cohort definition.

[Phase 3 delivery](12-delivery-plan.md#5-phase-3--personalization-and-community-weeks-2128) · [Personalization and community](09-personalization-and-community.md) · [Certificates](06-assessment-and-credentials.md#9-certificates)

## Phase 4 — Complete the curriculum and sustain it

- [ ] Complete the remaining core paths with capstones and reviewers. Include AI Application / GenAI Engineer and MLOps / LLMOps Engineer if pending, plus NLP & LLM Engineer, Computer Vision Engineer, AI Product Manager, and AI Researcher. Verify ten complete core paths in total.
- [ ] Complete the eight specializations as their prerequisites and reviewer coverage are available. Include Agentic AI & Automation, Reinforcement Learning & Robotics, AI Safety, Ethics & Governance, Edge AI / TinyML, Generative Media, Domain AI, AI Solutions Architect, and Data Engineering for AI.
- [ ] Preserve the L0–L5 progression from introductory literacy through portfolio contribution, with multiple entry points by readiness. Include credible practice, evaluation, common failures, authentic project work, and reproducibility at the appropriate level.
- [ ] Publish translations after human review. Preserve stable IDs and source traceability, support localized navigation and glossary, and test right-to-left layouts where relevant.
- [ ] Publish quarterly efficacy reports with changes, improvements, limitations, sample sizes, aggregated results or methods, and proposed follow-up experiments. Report transfer and 7/30-day retention alongside engagement and outcome metrics. Include null and negative findings.
- [ ] Run weekly feedback and correction triage, monthly link/performance/accessibility checks, quarterly reviews for LLM/agent/tooling and program reporting, and semiannual path and roadmap review. Maintain six-month MLOps and safety/regulation checks, annual classical ML and statistics review, stable math review on the agreed cadence, and 6–12 month domain review.
- [ ] Maintain a named owner, review calendar, automated link and dependency checks, and public changelog for every path. Mark deprecated lessons and preserve their discoverability and learner progress.
- [ ] Track maintainer time and live costs for Pages, domains, hosted analytics, accounts, CI, and any media. Compare against the draft’s estimates of roughly $0–30/month for MVP and $30–250/month in growth. Use actual usage and review capacity to guide new commitments and keep the core curriculum free.
- [ ] Track known risks with owners and triggers. Revisit a path if it lacks a reviewer, becomes stale, duplicates another path, has persistently low completion, or cannot substantiate its assessment. Revisit a lab if learners cannot transfer the concept, alternatives diverge, or mobile rendering prevents access.
- [ ] **Phase 4 exit.** Verify ten core paths and eight specializations, each path’s capstone and owner, the scheduled content review, and a published quarterly efficacy report.

[Curriculum catalog](04-curriculum-and-paths.md) · [Review intervals](05-sources-and-alignment.md#4-review-cadence) · [Phase 4 delivery](12-delivery-plan.md#6-phase-4--scale-and-depth-ongoing) · [Risk, roles, and cost](13-risks-team-and-cost.md)

## Draft coverage

| Draft area | Where to track acceptance |
|---|---|
| 01 · Vision and learning model | Scope decisions, vertical slice, authoring, and pilot |
| 02 · UI/UX system | Navigation and design system, accessibility and performance, Phase 3 dashboard |
| 03 · Interactive 3D lessons | Vertical slice, individual lab outcomes, fallback acceptance, Phase 2 evaluation |
| 04 · Curriculum and paths | Proposed lesson evidence, project capstones, Phases 2–4 |
| 05 · Sources and alignment | Phase 0 source register, launch attribution and corrections, maintenance |
| 06 · Assessment and credentials | Quiz and mastery checks, projects, Phase 2 diagnostics and review, Phase 3 credentials |
| 07 · Platform architecture | Static foundation, progress migration, code practice, release checks, optional accounts |
| 08 · Content operations | Schemas, release authoring and review, contributor workflows, localization and maintenance |
| 09 · Personalization and community | Phase 2 Path Finder, Phase 3 dashboard, cohort, peer review and moderation |
| 10 · Accessibility, ethics, and legal | Scope and curriculum, accessibility and safety acceptance, policy and rights checks |
| 11 · Analytics and efficacy | Launch event schema, pilot, Phase 2 experiment, Phase 4 reports |
| 12 · Delivery plan | Phase 0 and vertical slice gates, MVP release, later phase exits |
| 13 · Risks, team, and cost | Phase 0 ownership and reviewer checks, release acceptance, Phase 4 operating cadence |
| 14 · Appendices and templates | Phase 0 decision log, schemas and lab specs, glossary and KPI definitions |
| Backlog epics 1–10 | Phase 1 content, learning, labs, progress, projects, deployment, trust and measurement. Phase 2 path discovery. Phases 1 and 3 community setup and operations. |
