# Backlog — Epics and User Stories

Prioritized for the MVP. Each epic includes acceptance criteria.

---

## Epic 1: Content foundation

**Goal:** A typed, validated content system for paths, modules, lessons, quizzes, and projects.

### Stories

- As an author, I can create a lesson with frontmatter and MDX so it renders consistently.
- As a maintainer, I can validate required fields and fail CI on missing data.
- As a learner, I can see objectives, prerequisites, and estimated time.

**Acceptance criteria**

- [ ] Content collections defined for path, module, lesson, quiz, project.
- [ ] Schema validation runs in CI.
- [ ] Lesson template documented.
- [ ] Sample lesson renders end-to-end.

---

## Epic 2: Lesson experience

**Goal:** The eight-step lesson loop works on desktop and mobile.

### Stories

- As a learner, I can move through sections and resume where I left off.
- As a learner, I can take a quiz and see explanations.
- As a learner, I can open a glossary term without losing my place.
- As a learner, I can use the lesson with a keyboard and screen reader.

**Acceptance criteria**

- [ ] Section navigation and progress markers.
- [ ] Quiz engine with explanations and retries.
- [ ] Glossary tooltip and glossary page.
- [x] Additional manual keyboard acceptance [waived](REVAMP-CHECKLIST.md#scope-decisions).
- [x] Screen-reader acceptance [waived](REVAMP-CHECKLIST.md#scope-decisions).
- [ ] Mobile layout tested at 320px.

---

## Epic 3: 3D lab framework

**Goal:** A reusable, accessible, performant 3D lab system.

### Stories

- As a developer, I can register a lab and lazy-load it.
- As a learner, I can predict, manipulate, observe, and explain.
- As a learner without WebGL, I can use a 2D fallback and still pass.
- As a learner with reduced motion, I can disable animation.

**Acceptance criteria**

- [ ] Lab registry with dynamic import.
- [ ] Poster image and loading state.
- [ ] Reset, keyboard controls, numeric readouts.
- [ ] 2D fallback for every lab.
- [ ] Performance budget met on mid-tier mobile.
- [ ] Analytics events fire.

---

## Epic 4: Progress and review

**Goal:** Durable, portable progress and spaced review.

### Stories

- As a learner, my progress persists across visits.
- As a learner, I can export and import my progress.
- As a learner, I see what to review today.
- As a learner, I can reset my data.

**Acceptance criteria**

- [ ] IndexedDB persistence.
- [ ] Export/import JSON.
- [ ] Review queue with fixed intervals.
- [ ] Data reset.
- [ ] No account required.

---

## Epic 5: Path discovery

**Goal:** Learners choose a path that fits them.

### Stories

- As a learner, I can compare paths by outcomes, time, and prerequisites.
- As a learner, I can take a Path Finder quiz and get 2–3 recommendations.
- As a learner, I understand why a path was recommended.

**Acceptance criteria**

- [ ] Path overview pages.
- [ ] Path Finder quiz.
- [ ] Recommendation explanation.
- [ ] 7-day starter plan.

---

## Epic 6: Projects and capstone

**Goal:** Learners build portfolio-ready work.

### Stories

- As a learner, I can read a project brief and rubric.
- As a learner, I can start from a template repo.
- As a learner, I can submit my project link.
- As a reviewer, I can use a consistent rubric.

**Acceptance criteria**

- [ ] Project brief template.
- [ ] Rubric with 4 levels.
- [ ] Starter repo links.
- [ ] Submission guidance.
- [ ] Showcase opt-in.

---

## Epic 7: Platform and deployment

**Goal:** Fast, accessible, static deployment on GitHub Pages.

### Stories

- As a maintainer, I can deploy on merge to main.
- As a contributor, I get CI checks on pull requests.
- As a learner, pages load quickly on mobile.

**Acceptance criteria**

- [ ] GitHub Actions build and deploy.
- [ ] Lint, typecheck, unit, E2E, axe.
- [ ] Lighthouse budget.
- [ ] 404 and redirect handling.
- [ ] Custom domain ready.

---

## Epic 8: Trust and transparency

**Goal:** Learners can verify sources and report errors.

### Stories

- As a learner, I can see when a lesson was last reviewed.
- As a learner, I can report an error.
- As a learner, I can read the source and license register.

**Acceptance criteria**

- [ ] `lastReviewed` and reviewers shown.
- [ ] Issue template for content errors.
- [ ] `SOURCES.md` published.
- [ ] Correction policy published.

---

## Epic 9: Measurement

**Goal:** Know whether learning is happening.

### Stories

- As a maintainer, I can see activation, mastery, and return rates.
- As a researcher, I can run a pre/post study.
- As a learner, I can opt out of analytics.

**Acceptance criteria**

- [ ] Event taxonomy implemented.
- [ ] Privacy-friendly analytics.
- [ ] Pre/post flow for pilot.
- [ ] Opt-out.
- [ ] Quarterly report template.

---

## Epic 10: Community (post-MVP)

**Goal:** Learners help each other and improve content.

### Stories

- As a learner, I can ask questions in Discussions.
- As a learner, I can join a cohort.
- As a contributor, I can propose a lesson.

**Acceptance criteria**

- [ ] Discussions categories.
- [ ] Code of conduct.
- [ ] Cohort guide.
- [ ] Contribution guide.
- [ ] Moderation policy.
