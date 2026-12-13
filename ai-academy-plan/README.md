# AI Academy — Draft Plan

The [live Vector School Academy preview](https://hassanraza-ai.github.io/vector-school/academy/) is published. As of 13 December 2026, all 145 [checklist items](REVAMP-CHECKLIST.md) are closed, with 95 supported by evidence and 50 closed through owner waivers. See the [phase decisions and verification results](REVAMP-CLOSEOUT.md). The original plan follows.

**Status:** Draft v0.1  
**Date:** 2026-12-10  
**Hosting target:** GitHub Pages (static site)  
**Working name:** AI Academy

---

## What this is

A plan for a free, open, GitHub-hosted AI learning platform that takes learners from beginner to advanced through:

- Structured career paths and specializations
- Practical projects and theory
- Interactive 3D lessons
- Evidence-informed UI and instructional design
- Transparent sourcing from widely used, well-reviewed roadmaps and courses

## What this is not

- Not an accredited degree or a replacement for one
- Not a GPU training platform
- Not a video library
- Not a social network
- Not a certificate mill

## North-star metric

**Weekly learners who complete a mastery check and apply the concept in a project or exercise.**

Not page views, video watch time, or streaks.

## MVP scope

| Item | MVP |
|---|---|
| Paths | AI Foundations + Machine Learning Engineer |
| Lessons | 20–24 |
| 3D labs | 5 |
| Assessments | Lesson quizzes + module checks + 1 project per path |
| Platform | Astro static site, progress in browser, GitHub Pages |
| Pilot | 10 external learners, pre/post measurement |

## Core decisions

1. **Static-first.** GitHub Pages cannot run a backend. Use static generation, client-side progress, and optional Supabase for accounts.
2. **Content-first.** Astro + MDX + typed content collections; React only where interactivity is needed.
3. **3D with a purpose.** React Three Fiber for spatial concepts; every 3D lab has a 2D/text fallback.
4. **Evidence-informed, then measured.** Apply retrieval practice, spacing, worked examples, feedback, and cognitive-load management; publish efficacy results.
5. **Two paths to launch.** Depth beats breadth. Expand only after the pilot.
6. **Open corrections.** Content lives in Git; learners can file issues and submit fixes.

## Document index

| # | Document | Purpose |
|---|---|---|
| 01 | [Vision and learning model](01-vision-and-learning-model.md) | Audience, outcomes, pedagogy, lesson loop |
| 02 | [UI/UX system](02-ui-ux-system.md) | Layout, navigation, design system, screens |
| 03 | [Interactive 3D lessons](03-interactive-3d-lessons.md) | When and how to use 3D, lab catalog, standards |
| 04 | [Curriculum and paths](04-curriculum-and-paths.md) | Levels, career paths, specializations, module maps |
| 05 | [Sources and alignment](05-sources-and-alignment.md) | Roadmaps, courses, attribution, review cadence |
| 06 | [Assessment and credentials](06-assessment-and-credentials.md) | Diagnostics, mastery, spacing, projects, certificates |
| 07 | [Platform architecture](07-platform-architecture.md) | Stack, repo structure, data model, deployment |
| 08 | [Content operations](08-content-operations.md) | Authoring, schema, review, QA, versioning |
| 09 | [Personalization and community](09-personalization-and-community.md) | Path Finder, next best action, motivation, cohorts |
| 10 | [Accessibility, ethics, and legal](10-accessibility-ethics-legal.md) | WCAG, 3D alternatives, privacy, licensing |
| 11 | [Analytics and efficacy](11-analytics-and-efficacy.md) | Events, KPIs, experiments, public reporting |
| 12 | [Delivery plan](12-delivery-plan.md) | Phases, milestones, launch checklist |
| 13 | [Risks, team, and cost](13-risks-team-and-cost.md) | Risk register, roles, budget, maintenance |
| 14 | [Appendices](14-appendices.md) | Templates, KPI definitions, glossary, references |
| — | [Backlog](backlog.md) | Epics, user stories, acceptance criteria |
| — | [Revamp development checklist](REVAMP-CHECKLIST.md) | Build order, proposed launch syllabus, and acceptance checks |
| — | [templates/](templates/) | Lesson, 3D lab, quiz, and path templates |

## Recommended reading order

1. README (this file)
2. 01 Vision and learning model
3. 04 Curriculum and paths
4. 02 UI/UX system
5. 03 Interactive 3D lessons
6. 07 Platform architecture
7. 12 Delivery plan

## Immediate next steps

1. Approve or revise the two launch paths.
2. Write 20 learning objectives before writing UI code.
3. Build one vertical slice: lesson template + quiz + one 3D lab + progress.
4. Pilot with 10 learners and measure pre/post gains.
5. Publish the source register and correction policy.
