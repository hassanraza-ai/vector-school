# 12 — Delivery Plan

The [closeout](REVAMP-CLOSEOUT.md) records the owner’s 13 December 2026 waiver and the verified preview build. All 145 development items are accounted for. The original exit criteria below describe the evidence a future formal release would still need.

## 1. Phase overview

| Phase | Duration | Focus | Exit criteria |
|---|---|---|---|
| 0 | 2 weeks | Validate and specify | Curriculum map + schema approved |
| 1 | 8 weeks | MVP | 20–24 lessons, 5 labs, deployed, pilot |
| 2 | 10 weeks | Expand | 4 paths, 60+ lessons, 12 labs |
| 3 | 8 weeks | Personalize + community | Accounts, dashboard, certificates |
| 4 | Ongoing | Scale + depth | 10 paths + specializations, efficacy reports |

## 2. Phase 0 — Validate and specify (weeks 1–2)

### Deliverables

- Launch paths approved: AI Foundations + Machine Learning Engineer.
- 20 learning objectives written.
- 5 capstone/project briefs.
- Content schema and lesson template.
- Design tokens and component inventory.
- Source register started.
- Reviewer commitments.

### Exit criteria

- A learner can read the path overview and understand the outcome.
- One lesson can be drafted end-to-end in the template.
- Licensing risks identified.

### Evidence for the exit review

| Area | Evidence and review status |
|---|---|
| Launch syllabus and audience | The 24-lesson preview documents entry points, prerequisites, workload, and deferred topics for AI Foundations and Machine Learning Engineer. The owner waived formal launch approval for the preview. [Launch curriculum and entry points](../academy/CURRICULUM-SCOPE.md#launch-audience-and-entry-points) · [Objective evidence and review worksheet](../academy/src/pages/content-review.astro) |
| Authoring and vertical slice | The curriculum schema and lesson template are in place. The Gradient Descent paper walkthrough includes worked calculations, the equivalent 2D exercise, and the designated application item. Formal design approval and independent sign-off were waived. [Content schema](../academy/src/content.config.ts) · [Lesson template](templates/lesson.mdx) · [Paper review packet](../academy/LAB-SPECS.md#gradient-descent-vertical-slice-paper-review) |
| Path overview testing | Browser checks cover workload and entry links in the preview. The usability protocol tests whether learners can independently explain outcomes, prerequisites, the first step, capstone, and workload. Simulated sessions covered both audiences. The owner waived external sessions. [Browser checks](../academy/tests/browser-smoke.mjs) · [Usability protocol](../academy/PILOT.md#path-overview-usability-check) |
| Project briefs | Five drafts are available, including the AI use-case audit and the small ML service for launch. [Project briefs](../academy/PROJECT-BRIEFS.md) |
| Sources and migration | The source register records provenance and reuse decisions. The migration inventory records the legacy routes, progress handling, Pages baseline, and rollback procedure. The owner waived formal assignments for this scope. [Source and license register](../academy/SOURCES.md) · [Migration and cutover plan](../academy/LEGACY-MIGRATION.md) |
| Approval tracking | See the revamp checklist for the distinction between evidence and waivers. Record approved decisions in the decision log. [Phase 0 checklist](REVAMP-CHECKLIST.md#phase-0--validate-the-scope-and-design-the-learning) · [Decision log](14-appendices.md#i-decision-log) |

## 3. Phase 1 — MVP (weeks 3–10)

### Week-by-week

| Week | Work |
|---|---|
| 3 | Astro scaffold, routing, content collections, design tokens |
| 4 | Lesson layout, MDX components, quiz engine |
| 5 | Progress store, resume, path overview |
| 6 | 3D lab framework + Gradient Descent lab |
| 7 | Neural Network Builder + Convolution labs |
| 8 | 10 lessons drafted, 2D fallbacks, accessibility pass |
| 9 | Remaining lessons, project briefs, search |
| 10 | Pilot, bug fixes, performance, deploy |

### Deliverables

- 20–24 lessons across 2 paths.
- 5 3D labs.
- Lesson quizzes and 2 module checks.
- 1 project per path.
- Guest progress with export/import.
- Static search and glossary.
- GitHub Actions deployment.
- Pilot with 10 learners.

### Exit criteria

- 10 learners complete at least 3 lessons.
- Pre/post gains measured.
- No critical accessibility violations on core pages.
- LCP < 2.5s on a mid-tier phone.
- At least 3 learners say they would continue.

## 4. Phase 2 — Path expansion (weeks 11–20)

### Deliverables

- Data Science & Analytics
- Deep Learning Engineer
- AI Application / GenAI Engineer
- MLOps / LLMOps
- 60+ lessons total
- 12 3D labs
- Path Finder
- Spaced review queue
- Project rubrics and showcase page
- Accessibility audit

### Exit criteria

- 4 paths complete through capstone.
- 50+ external learners.
- Review adherence > 30%.
- Content review backlog under 2 weeks.

## 5. Phase 3 — Personalization and community (weeks 21–28)

### Deliverables

- Optional Supabase accounts and sync
- Dashboard and Next Best Action
- Certificates with verification page
- GitHub Discussions + giscus
- Cohort pilot
- Notification preferences

### Exit criteria

- Account sync works across devices.
- Certificate verification page works.
- Cohort completes a 4-week pilot.
- 30-day return > 15%.

## 6. Phase 4 — Scale and depth (ongoing)

### Deliverables

- NLP & LLM Engineer
- Computer Vision Engineer
- AI Product Manager
- AI Researcher
- Safety, RL, Edge AI, Generative Media, Domain AI
- Translations
- Quarterly efficacy reports

### Exit criteria

- 10 core paths + 8 specializations.
- Each path has a capstone and review owner.
- Quarterly content review completed.
- Public efficacy report published.

## 7. Solo feasibility

A polished MVP is realistic in **8–12 weeks part-time** if:

- Scope stays at 2 paths.
- 3D labs are simple primitives, not imported models.
- Content is drafted before UI polish.
- One 3D lab is built as a vertical slice first.
- Reviewers are recruited early.

Expanding to 10 paths is a **6–12 month content effort**, not a coding effort.

## 8. Content velocity

| Work | Estimate |
|---|---|
| Lesson draft | 1–2 days |
| Lesson review | 1–3 days |
| 3D lab | 1–3 weeks |
| Project brief | 2–4 days |
| Module | 2–3 weeks |
| Path | 6–12 weeks |

Plan for review and revision, not just drafting.

## 9. Launch checklist

This view mirrors the [scope decisions](REVAMP-CHECKLIST.md#scope-decisions). It contributes no additional items to the 145-row count. The Academy is published alongside the original school.

### Content

- [x] 2 paths with outcomes and prerequisites
- [x] 20+ lessons with objectives and quizzes
- [x] 5 3D labs with fallbacks
- [x] 2 projects with rubrics
- [x] Glossary and sources page
- [x] Correction policy

### Platform

- [x] Static preview build passes. Formal review requirements were waived for this checklist.
- [x] [GitHub Pages serves the academy preview](https://hassanraza-ai.github.io/vector-school/academy/).
- [x] Progress persists and exports
- [x] Search works
- [x] Emulated mobile layout tested. Physical devices were waived.
- [x] [Performance budget met on the agreed emulated profile](REVAMP-CLOSEOUT.md#performance)
- [x] Accessibility audit waived by the owner on 13 December 2026.
- [x] Optional local study counts exclude personal fields. The [existing site’s analytics disclosure](https://hassanraza-ai.github.io/vector-school/analytics.html) and opt-out are preserved.

### Community

- [x] **Waived.** GitHub denied the settings change. Issues and five forms are live. [Community record](REVAMP-CLOSEOUT.md#phase-3)
- [x] [Five issue forms published on main](https://github.com/hassanraza-ai/vector-school/tree/main/.github/ISSUE_TEMPLATE)
- [x] Contribution guide
- [x] Code of conduct

### Legal

- [x] [Source and license inventory](../academy/SOURCES.md) recorded. **Waived** for separate legal sign-off.
- [x] Attribution page
- [x] Privacy policy
- [x] Disclaimers

## 10. Post-launch cadence

- Weekly: content fixes, learner feedback triage.
- Monthly: performance and accessibility check.
- Quarterly: content review for fast-moving topics; efficacy report.
- Semiannual: path-level review and roadmap update.
