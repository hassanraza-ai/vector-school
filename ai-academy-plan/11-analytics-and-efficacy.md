# 11 — Analytics and Efficacy

## 1. Questions to answer

1. Do learners start and return?
2. Do they reach mastery?
3. Do they retain knowledge after 7 and 30 days?
4. Do 3D labs improve transfer compared with 2D?
5. Where do learners get stuck?
6. Which content is outdated or confusing?
7. Is the site accessible and fast?

## 2. Event taxonomy

| Event | Properties |
|---|---|
| `path_selected` | pathId, source |
| `lesson_started` | lessonId, pathId |
| `section_completed` | lessonId, sectionId |
| `lesson_completed` | lessonId, duration |
| `quiz_attempted` | quizId, itemId, correct, confidence |
| `hint_used` | lessonId, hintId |
| `flashcard_reviewed` | itemId, correct, interval |
| `interactive_started` | labId |
| `interactive_interaction` | labId, control, value |
| `interactive_completed` | labId, success |
| `fallback_opened` | labId, reason |
| `project_started` | projectId |
| `project_submitted` | projectId |
| `certificate_issued` | pathId |
| `search_performed` | query, resultCount |

No PII. No free-text learner content in analytics.

## 3. Core metrics

| Metric | Definition | Target |
|---|---|---|
| Activation | Completes first lesson + quiz | > 60% of new learners |
| Lesson completion | Reaches end of lesson | > 70% |
| Module mastery | Passes module check | > 50% |
| 7-day return | Returns within 7 days | > 30% |
| 30-day return | Returns within 30 days | > 15% |
| Project submission | Submits at least one project | > 20% |
| Review adherence | Completes due reviews | > 40% |
| Calibration | Confidence matches correctness | Improving |
| Accessibility | Critical axe violations | 0 |
| Performance | LCP on mid-tier mobile | < 2.5 s |

Targets are starting hypotheses, not guarantees.

## 4. Learning efficacy studies

### Pre/post design

- Concept inventory before and after a path.
- Same items or equivalent forms.
- Delayed post-test at 7 and 30 days.
- Report effect sizes with caveats.

### A/B tests

- 3D vs 2D for the same objective.
- Same content, same assessment.
- Random assignment.
- Measure transfer and delayed retention.
- Pre-register the hypothesis and primary metric.
- Stop rules to avoid peeking.

### Qualitative

- Think-aloud sessions with 5–8 learners.
- Confusion hotspots.
- Interview questions about mental models.
- Accessibility testing with assistive tech users.

## 5. Reporting

Publish a quarterly learning report:

- What changed
- What improved
- What did not
- Sample sizes and limitations
- Links to data or methodology
- Next experiments

Null and negative results are valuable. Publish them.

## 6. Privacy

- Aggregate only.
- No third-party ad trackers.
- Cookie-free analytics where possible.
- IP anonymization.
- Opt-out.
- Data retention policy.
- No selling data.

## 7. Dashboards

### Content health

- Lessons with high drop-off
- Quiz items with low discrimination
- Broken links
- Outdated review dates

### Learning health

- Mastery by concept
- Calibration
- Review adherence
- Time to mastery

### Platform health

- LCP, CLS, INP
- 3D load failures
- Fallback rate
- Error rate
- Bandwidth usage

## 8. Experiment ethics

- Informed consent where needed.
- No withholding of essential learning.
- 2D fallback always available.
- No deceptive UX.
- Results shared with learners.
- External review for high-stakes claims.

## 9. Tooling

- Plausible, Umami, or GoatCounter for page analytics.
- Custom events to a privacy-friendly endpoint.
- Optional Supabase for authenticated learning records.
- Lighthouse CI for performance.
- axe-core for accessibility.
- Playwright for flow testing.
