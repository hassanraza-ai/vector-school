# 13 — Risks, Team, and Cost

## 1. Risk register

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Content ages quickly | High | High | Date every lesson; quarterly review for LLM/agent content |
| 3D performance on low-end devices | Medium | High | Lazy load, quality tiers, 2D fallback |
| 3D becomes decoration | Medium | High | Require objective + transfer test + fallback |
| Scope creep across many paths | High | High | Launch 2 paths; expand by evidence |
| GitHub Pages limits | Medium | Medium | Optimize assets; external video; monitor bandwidth |
| “Scientifically proven” overclaim | Medium | High | Say “evidence-informed”; publish measured results |
| Accessibility gaps | Medium | High | Build fallbacks from day one; audit each phase |
| Licensing mistakes | Medium | High | Source register and license audit |
| Low completion | High | Medium | Projects, cohorts, mastery feedback, autonomy |
| Solo burnout | High | High | Modular content; contributor guide; small releases |
| Incorrect content | Medium | High | SME review, correction policy, versioning |
| Community moderation burden | Medium | Medium | Start with GitHub Discussions; clear rules |
| AI tutor hallucination | Medium | Medium | Optional, grounded, cited, clearly labeled |
| Privacy incident | Low | High | Data minimization, no PII, RLS, no secrets |
| Dependency breakage | Medium | Medium | Dependabot, pinned versions, CI |

## 2. Team roles

| Role | Responsibility | MVP commitment |
|---|---|---|
| Curriculum lead | Paths, objectives, sequencing | 0.5–1 FTE |
| Instructional designer | Lesson loop, assessment alignment | 0.5 FTE |
| SME reviewers | Accuracy and currency | 2–4 hours/week each |
| Frontend/3D developer | Site, labs, performance | 1 FTE |
| Visual/UX designer | Design system, screens | 0.5 FTE |
| Accessibility reviewer | WCAG, assistive tech | 4–8 hours/month |
| Editor | Clarity and consistency | 0.25 FTE |
| Community maintainer | Issues, discussions, corrections | 4–8 hours/week |

One person can cover several roles, but SME review should be independent.

## 3. RACI (MVP)

| Area | Responsible | Accountable | Consulted | Informed |
|---|---|---|---|---|
| Curriculum | Curriculum lead | Project lead | SMEs, ID | Contributors |
| Lessons | Authors | Curriculum lead | SME, editor | Community |
| 3D labs | 3D developer | Project lead | ID, accessibility | Learners |
| Platform | Frontend dev | Project lead | Accessibility | Contributors |
| Assessment | ID | Curriculum lead | SMEs | Learners |
| Sources/legal | Editor | Project lead | Legal advisor | Community |
| Community | Maintainer | Project lead | Contributors | Learners |

## 4. Cost model

| Item | MVP | Growth |
|---|---|---|
| Hosting (GitHub Pages) | $0 | $0 |
| Domain | $10–20/year | $10–20/year |
| Supabase | $0 | $0–25/month |
| Video hosting | $0–20/month | $20–100/month |
| Analytics | $0–10/month | $10–50/month |
| Design assets | $0–200 one-time | $200–1,000 |
| CI | $0 | $0–50/month |
| Total cash | ~$0–30/month | ~$30–250/month |
| Time | Dominant cost | Dominant cost |

## 5. Sustainability

Options:

- Volunteer contributors and reviewers.
- Sponsorships or grants.
- Optional paid cohort facilitation (later).
- Consulting or workshops (later).
- Keep core content free.

Avoid:

- Paywalling the core path.
- Ads that track learners.
- Selling learner data.
- Fake urgency or scarcity.

## 6. Maintenance plan

- Assign an owner per path.
- Review calendar in the repo.
- Automated link checks.
- Dependency updates.
- Quarterly efficacy report.
- Public changelog.
- Contributor recognition.

## 7. Kill criteria

Pause or rethink a path if:

- No SME will review it.
- It cannot be kept current.
- Learners do not complete it.
- It duplicates another path without clear value.
- It cannot be assessed honestly.

Better to ship fewer, stronger paths.
