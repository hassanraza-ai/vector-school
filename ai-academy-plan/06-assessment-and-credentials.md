# 06 — Assessment and Credentials

## 1. Assessment pyramid

| Layer | Purpose | Frequency | Stakes |
|---|---|---|---|
| Diagnostic | Place learner and find gaps | Once per path | Low |
| Prerequisite check | Activate prior knowledge | Start of lesson | Low |
| Formative retrieval | Strengthen memory | 2–4 per lesson | Low |
| Module check | Verify mastery | End of module | Medium |
| Project | Apply skills | Per module or path | Medium |
| Capstone | Integrate everything | End of path | High |
| Delayed check | Measure retention | 7 and 30 days | Low, for efficacy |

## 2. Diagnostic assessment

- 20–30 items per core path.
- Adaptive: start medium, adjust difficulty.
- Covers prerequisites, concepts, and misconceptions.
- Output: recommended starting module + gap list.
- Never punitive; learners can skip or re-take.

## 3. Item writing standards

Every item must:

- Map to one learning objective.
- Have one clearly correct answer (unless explicitly multi-select).
- Include a plausible misconception as a distractor.
- Provide an explanation for the correct answer and key distractors.
- Avoid trick wording and “all of the above.”
- Be answerable from the lesson or prior knowledge.
- Include a concept tag and difficulty estimate.

### Item types

- Multiple choice
- Multi-select
- Numeric answer
- Code output prediction
- Ordering / sequencing
- Matching
- Short constructed response (self-graded or rubric)
- “Explain why” (AI-assisted feedback, optional)

## 4. Quiz UX

- One question at a time or short sets.
- Confidence rating before checking (optional).
- Immediate explanatory feedback.
- “Try a similar question” instead of repeating the same item.
- No time pressure by default.
- Keyboard accessible.
- Screen-reader announcements for feedback.
- Show concept tags so learners know what is being tested.

## 5. Mastery rules

- Module mastery threshold: 80–90%.
- Retries use different items from the same concept pool.
- Mastery requires both recall and application.
- A learner can see which concepts are weak.
- Optional “strict mode” gates the next module.
- Default mode recommends but does not block.

## 6. Spaced repetition

Simple scheduling:

| Interval | When |
|---|---|
| 1 day | First review |
| 3 days | Second review |
| 7 days | Third review |
| 21 days | Fourth review |
| 60 days | Maintenance |

Rules:

- Missed items return sooner.
- Correct items move later.
- Reviews are short (5–10 minutes).
- Reviews mix concepts (interleaving).
- Learner can pause reviews without penalty.

A full SM-2 implementation is optional; start with fixed intervals and adjust.

## 7. Projects and rubrics

Each project includes:

- Real-world context
- Requirements
- Starter repo or dataset
- Evaluation criteria
- Rubric with 4 levels: emerging, developing, proficient, exemplary
- Reflection prompts
- Optional extension

### Example rubric dimensions

| Dimension | What to look for |
|---|---|
| Problem framing | Clear target, users, constraints |
| Data handling | Provenance, leakage, preprocessing |
| Modeling | Appropriate baseline and comparisons |
| Evaluation | Correct metrics, validation, error analysis |
| Engineering | Reproducibility, structure, tests |
| Communication | Clear report, limitations, next steps |
| Ethics and safety | Risks, bias, privacy, mitigation |

## 8. Capstone

A capstone should be portfolio-ready:

- Public GitHub repository
- README with problem, approach, results, limitations
- Reproducible environment
- Evaluation evidence
- Short demo or write-up
- Reflection on what the learner would do next

## 9. Certificates

- Certificate of completion with unique ID.
- Public verification page generated at build time.
- Clearly state: **not accreditation, not a job guarantee**.
- Include path, hours, assessment result, and date.
- Optional link to capstone repository.

Do not issue certificates for merely watching content.

## 10. Academic integrity

- Static site cannot proctor exams.
- Assessments are for learning, not credentialing.
- Randomize item order and pools.
- Avoid publishing full answer keys for high-stakes checks.
- Encourage collaboration but require individual capstones.
- State the limits honestly.

## 11. Assessment analytics

Track:

- Item difficulty and discrimination
- Concept-level mastery
- Common wrong answers
- Hint dependence
- Time to mastery
- Retry patterns
- Calibration (confidence vs correctness)

Use results to improve items, not to rank learners publicly.
