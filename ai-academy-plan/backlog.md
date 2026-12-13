# Backlog — Epics and User Stories

This MVP view mirrors the [development checklist](REVAMP-CHECKLIST.md) and [owner waiver record](REVAMP-CLOSEOUT.md). Its rows do not add to the count. The original stories below describe intended behavior.

---

## Epic 1: Content foundation

**Goal:** A typed, validated content system for paths, modules, lessons, quizzes, and projects.

### Stories

- As an author, I can create a lesson with frontmatter and MDX so it renders consistently.
- As a maintainer, I can validate required fields and fail CI on missing data.
- As a learner, I can see objectives, prerequisites, and estimated time.

**Acceptance criteria**

- [x] Content collections defined for path, module, lesson, quiz, project.
- [x] Schema validation runs in CI.
- [x] Lesson template documented.
- [x] Sample lesson renders end-to-end.

---

## Epic 2: Lesson experience

**Goal:** The eight-step lesson loop works on desktop and mobile.

### Stories

- As a learner, I can move through sections and resume where I left off.
- As a learner, I can take a quiz and see explanations.
- As a learner, I can open a glossary term without losing my place.
- As a learner, I can use the lesson with a keyboard and screen reader.

**Acceptance criteria**

- [x] Section navigation and progress markers.
- [x] Quiz engine with explanations and retries.
- [x] Inline vocabulary disclosures and a full glossary. The separate hover tooltip was waived.
- [x] Additional manual keyboard acceptance [waived](REVAMP-CHECKLIST.md#scope-decisions).
- [x] Screen-reader acceptance [waived](REVAMP-CHECKLIST.md#scope-decisions).
- [x] Mobile layout tested at 320px in Chromium. The owner waived physical checks.

---

## Epic 3: 3D lab framework

**Goal:** A reusable, accessible, performant 3D lab system.

### Stories

- As a developer, I can register a lab and lazy-load it.
- As a learner, I can predict, manipulate, observe, and explain.
- As a learner without WebGL, I can use a 2D fallback and still pass.
- As a learner with reduced motion, I can disable animation.

**Acceptance criteria**

- [x] Lab registry with dynamic import.
- [x] Poster image and loading state.
- [x] Reset, keyboard controls, numeric readouts.
- [x] 2D fallback for every lab.
- [x] Performance budget met on mid-tier mobile.
- [x] Analytics events fire.

---

## Epic 4: Progress and review

**Goal:** Durable, portable progress and spaced review.

### Stories

- As a learner, my progress persists across visits.
- As a learner, I can export and import my progress.
- As a learner, I see what to review today.
- As a learner, I can reset my data.

**Acceptance criteria**

- [x] IndexedDB persistence.
- [x] Export/import JSON.
- [x] Review queue with fixed intervals.
- [x] Data reset.
- [x] No account required.

---

## Epic 5: Path discovery

**Goal:** Learners choose a path that fits them.

### Stories

- As a learner, I can compare paths by outcomes, time, and prerequisites.
- As a learner, I can take a Path Finder quiz and get 2–3 recommendations.
- As a learner, I understand why a path was recommended.

**Acceptance criteria**

- [x] Path overview pages.
- [x] Path Finder quiz.
- [x] Recommendation explanation.
- [x] 7-day starter plan.

---

## Epic 6: Projects and capstone

**Goal:** Learners build portfolio-ready work.

### Stories

- As a learner, I can read a project brief and rubric.
- As a learner, I can start from a template repo.
- As a learner, I can submit my project link.
- As a reviewer, I can use a consistent rubric.

**Acceptance criteria**

- [x] Project brief template.
- [x] Rubric with 4 levels.
- [x] Local Git-ready starter kits published for all 18 paths. Separate hosted template repositories were waived.
- [x] Submission guidance.
- [x] Showcase opt-in.

---

## Epic 7: Platform and deployment

**Goal:** Fast, accessible, static deployment on GitHub Pages.

### Stories

- As a maintainer, I can deploy on merge to main.
- As a contributor, I get CI checks on pull requests.
- As a learner, pages load quickly on mobile.

**Acceptance criteria**

- [x] GitHub Actions built the artifact. GitHub Pages served the verified Academy subtree from main. Formal release deployment was waived.
- [x] Astro checks, unit, browser and automated accessibility checks passed. Separate lint tooling was waived.
- [x] Lighthouse budget.
- [x] 404 and redirect handling.
- [x] Root-domain build and routes tested. No domain change was requested.

---

## Epic 8: Trust and transparency

**Goal:** Learners can verify sources and report errors.

### Stories

- As a learner, I can see when a lesson was last reviewed.
- As a learner, I can report an error.
- As a learner, I can read the source and license register.

**Acceptance criteria**

- [x] **Waived.** Named review records are unavailable. The site identifies preview content and the release build still requires approval.
- [x] Issue template for content errors.
- [x] [Source record](../academy/SOURCES.md) published in the source branch and [Sources and corrections](https://hassanraza-ai.github.io/vector-school/academy/sources/) on Pages.
- [x] Correction policy published.

---

## Epic 9: Measurement

**Goal:** Know whether learning is happening.

### Stories

- As a maintainer, I can see activation, mastery, and return rates.
- As a researcher, I can run a pre/post study.
- As a learner, I can opt out of analytics.

**Acceptance criteria**

- [x] Event taxonomy implemented.
- [x] Privacy-friendly analytics.
- [x] Pre/post flow for pilot.
- [x] Opt-out.
- [x] Quarterly report template.

---

## Epic 10: Community (post-MVP)

**Goal:** Learners help each other and improve content.

### Stories

- As a learner, I can ask questions in Discussions.
- As a learner, I can join a cohort.
- As a contributor, I can propose a lesson.

**Acceptance criteria**

- [x] **Waived.** Discussions could not be enabled through the integration. [Community record](REVAMP-CLOSEOUT.md#phase-3)
- [x] [Code of conduct](../CODE_OF_CONDUCT.md) published.
- [x] [Four-week cohort guide](../academy/PILOT.md#four-week-cohort-pilot) available. The live cohort was waived.
- [x] [Contribution guide](../academy/CONTRIBUTING.md) available.
- [x] [Moderation policy](../CODE_OF_CONDUCT.md#how-reports-are-handled) published. Formal staffing was waived.
