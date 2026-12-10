# 01 — Vision and Learning Model

## 1. Problem

AI education is fragmented:

- Beginners face a maze of courses, papers, and tool docs.
- Career switchers cannot tell which path matches their background.
- Most content is passive video or copy-pasted notebooks.
- Theory and practice are often separated.
- Fast-moving topics age quickly.
- Learners cannot easily verify what they actually know.

## 2. Vision

A learner can arrive with no AI background, choose a path that fits their interests, and progress through a coherent sequence of:

- Short, focused lessons
- Interactive 3D explanations of hard concepts
- Guided practice and retrieval
- Real projects with rubrics
- A capstone they can show on GitHub

The platform should feel like a well-designed textbook, lab, and coach — not a content dump.

## 3. Target learners

| Segment | Primary need | Entry point |
|---|---|---|
| Complete beginner | Understand AI and use tools safely | AI Foundations |
| Career switcher | A structured route to employable skills | Path Finder + role paths |
| Software developer | Add LLM/applied AI skills | AI Application / GenAI Engineer |
| Data analyst | Move into data science or ML | Data Science → ML Engineer |
| University student | Supplement theory with practice | Any core path |
| Researcher | Depth, papers, reproducibility | AI Researcher |
| Product manager / founder | Evaluate, scope, and ship AI | AI Product Manager |
| Domain expert | Apply AI in health, finance, law, education | Domain AI |

## 4. Learner outcomes

By the end of a core path, a learner should be able to:

1. Explain core concepts in plain language.
2. Implement standard workflows with current tools.
3. Evaluate models and systems honestly.
4. Diagnose common failure modes.
5. Build a project that demonstrates competence.
6. Read documentation and papers without hand-holding.
7. Recognize ethical, safety, and business constraints.
8. Know what they do not know and how to learn it.

## 5. Design principles

1. **Active before passive.** Learners predict, manipulate, explain, and retrieve.
2. **One concept per lesson.** Depth over coverage.
3. **Practice like the job.** Projects resemble real tasks, not trivia.
4. **Theory serves practice.** Math and intuition are introduced just in time.
5. **Feedback explains.** Every answer includes why.
6. **Respect attention.** No autoplay, no decorative animation, no dark patterns.
7. **Show the map.** Learners always know where they are and what comes next.
8. **Make progress visible.** Mastery, not just completion.
9. **Design for access.** Keyboard, screen reader, low bandwidth, low-end device.
10. **Measure learning.** Pre/post tests and delayed checks, not just engagement.

## 6. The lesson loop

Every lesson follows the same eight-step structure:

1. **Orientation** — “By the end, you can ___.”
2. **Prerequisite check** — 2–4 retrieval questions.
3. **Hook** — a concrete problem or common misconception.
4. **Concept** — short explanation, diagram, or 3D model.
5. **Worked example** — fully guided, then faded.
6. **Active practice** — code, manipulate, or predict.
7. **Retrieval check** — low-stakes quiz with explanations.
8. **Reflection and next step** — self-explanation + spaced review scheduling.

Target lesson length: **10–25 minutes**. Modules: **3–6 hours**. Paths: **40–200 hours** depending on depth.

## 7. Evidence-informed techniques

| Technique | Implementation | Notes |
|---|---|---|
| Retrieval practice | Quizzes, flashcards, recall before reveal | One of the most robust findings in learning science |
| Spaced practice | Review queue at 1, 3, 7, 21 days | Improves durable retention |
| Interleaving | Mixed problem sets after initial blocked practice | Helps discrimination; can feel harder |
| Worked examples | Step-by-step solutions, then faded scaffolds | Strong for novices; less useful for experts |
| Cognitive load management | Chunking, progressive disclosure, clean layout | Reduces extraneous load |
| Dual coding | Diagram + concise text | Avoid redundant on-screen text + narration |
| Segmenting | Short sections, learner-controlled pacing | Better for complex material |
| Signaling | Highlights, arrows, callouts | Directs attention |
| Explanatory feedback | Correct/incorrect + reasoning | Strong influence on learning |
| Self-explanation | “Explain in your own words” | Promotes generative processing |
| Metacognition | Confidence ratings | Improves calibration |
| Mastery learning | Optional gating at 80–90% | Ensures prerequisites |
| Autonomy support | Path choice, pace, optional depth | Supports intrinsic motivation |
| Goal setting | Weekly goals, project milestones | Focuses effort |

### What “scientifically proven” means here

No interface is universally proven to improve learning. The plan uses techniques with substantial empirical support, applies them deliberately, and measures outcomes. Claims should be phrased as **evidence-informed** until the platform’s own studies show otherwise.

## 8. Cognitive-load rules for authors

- One major concept per lesson.
- Introduce notation only when needed; provide a glossary hover.
- Prefer concrete examples before abstraction.
- Keep paragraphs short; use headings and whitespace.
- Use 3D only when the concept is spatial or structural.
- Explain “why this matters” before “how it works.”
- Every interactive needs a learning objective and a success check.
- Avoid seductive details: stories and visuals that entertain but do not support the objective.

## 9. Motivation model

Based on self-determination theory:

- **Autonomy:** choose path, pace, and depth.
- **Competence:** mastery feedback and visible skill growth.
- **Relatedness:** optional cohorts, peer review, and GitHub showcase.

Avoid:

- Public leaderboards that punish beginners
- Punitive streak loss
- Artificial urgency
- Endless badges unrelated to mastery

## 10. Efficacy commitments

- Pre/post concept inventories per path.
- Delayed tests at 7 and 30 days.
- A/B tests of 3D vs 2D for the same objective.
- Public reporting of results, including null results.
- No claims of job guarantees or accreditation.
