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

| Role | Responsibility | Estimated MVP time |
|---|---|---|
| Curriculum lead | Paths, objectives, sequencing | 0.5–1 FTE |
| Instructional designer | Lesson loop, assessment alignment | 0.5 FTE |
| SME reviewers | Accuracy and currency | 2–4 hours/week each |
| Frontend/3D developer | Site, labs, performance | 1 FTE |
| Visual/UX designer | Design system, screens | 0.5 FTE |
| Accessibility reviewer | WCAG, assistive tech | 4–8 hours/month |
| Editor | Clarity and consistency | 0.25 FTE |
| Community maintainer | Issues, discussions, corrections | 4–8 hours/week |

One person can cover several roles. Assign subject-matter review to someone with relevant expertise who did not author the work under review. The time estimates are for planning. Confirm availability and protected time before counting anyone toward launch coverage.

## 3. RACI (MVP)

| Area | Responsible | Accountable | Consulted | Informed |
|---|---|---|---|---|
| Curriculum | Curriculum lead | Project lead | SMEs, ID | Contributors |
| Lessons | Authors | Curriculum lead | SME, editor | Community |
| 3D labs | 3D developer | Project lead | ID, accessibility | Learners |
| Platform | Frontend dev | Project lead | Accessibility | Contributors |
| Assessment | ID | Curriculum lead | SMEs | Learners |
| Accessibility | Accessibility reviewer | Project lead | ID, frontend and 3D developers | Contributors |
| Sources/legal | Editor | Project lead | Legal advisor | Community |
| Community | Maintainer | Project lead | Contributors | Learners |

### Launch ownership and review record

The [owner waiver](REVAMP-CLOSEOUT.md#phase-0) closed the staffing requirement for the preview. The following record remains blank wherever a person has not accepted an assignment. Use it when arranging a future formal release.

Record assignments in a linked launch issue or pull request. For each area, enter the accountable person's name or GitHub handle, the person doing the work if different, and the date and link to the accountable person's acceptance. The role assignments below follow the RACI.

| Area | Accountable role | Name and acceptance | Required release evidence |
|---|---|---|---|
| Curriculum | Project lead | Pending | Both launch paths, their objective and prerequisite maps, and independent accuracy and instructional review for each lesson. [Curriculum review workflow](../academy/CONTRIBUTING.md#report-or-review-a-change) |
| Platform | Project lead | Pending | Combined preview checks for the guest study flow, legacy routes, offline access, and the agreed device and performance checks. [Preview checks](../academy/README.md#preview-the-combined-site) |
| Assessments | Curriculum lead | Pending | Both module checks and capstone rubrics, with reviewed recall, transfer, feedback, and scoring against the learning objectives. [Assessment rules](06-assessment-and-credentials.md#3-item-writing-standards) |
| Labs | Project lead | Pending | Each launch lab's 2D equivalence and separate accuracy, instructional, accessibility, and device-performance sign-offs. [Lab review](../academy/LAB-SPECS.md#performance-and-review) |
| Accessibility | Project lead | Pending | Keyboard, screen-reader, and physical-device findings for the core study flow, including equivalent lab alternatives, and verification of fixes. [Device and assistive technology tasks](../academy/README.md#physical-devices-and-assistive-technology) |
| Licensing | Project lead | Pending | Source audit, recorded reuse permissions, and shipped attribution and notices for both paths and inherited assets. [Source and attribution register](../academy/SOURCES.md) |
| Community | Project lead | Pending | Named correction and moderation coverage, with confirmed routes to file a correction or report a conduct concern. [Correction workflow](../academy/CONTRIBUTING.md#handle-a-correction) · [Community standards](../CODE_OF_CONDUCT.md) |

In the same launch record, capture these commitments for both paths and the five launch labs.

| Commitment | Record fields | Status |
|---|---|---|
| Independent subject-matter review | Reviewer name or handle, relevant expertise, assigned lessons, assessments, or labs, confirmation they did not author those items, review window, and dated acceptance link | Pending |
| Copy editing | Editor, scope, protected hours and dates, and dated acceptance link | Pending |
| Accessibility checks | Reviewer, scope and device or assistive technology coverage, protected hours and dates, and dated acceptance link | Pending |
| Fixes and rechecks | Fix owner and rechecker, scope, protected hours and dates before release, and dated acceptance links | Pending |

For a formal release, record acceptance once there is a named owner with recorded acceptance for each of the seven areas, independent reviewers have confirmed coverage, and the people handling editing, accessibility checks, and fixes have confirmed their time blocks. During review, use the existing worksheet and pull request to record the lesson or lab ID, version, preview commit, reviewer, date, evidence, and pass or issue for each check. Link the fix and recheck for blocking findings. Update lesson review metadata after the lesson passes review and record the accountable owner's release decision against the accepted revision. [Content operations](08-content-operations.md#4-review-workflow) · [Review worksheet workflow](../academy/CONTRIBUTING.md#report-or-review-a-change)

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
