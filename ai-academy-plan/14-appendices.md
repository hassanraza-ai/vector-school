# 14 — Appendices

## A. Lesson template

```md
# Lesson title

**Level:** L2 · **Time:** 25 min · **Prerequisites:** links

## You will be able to
- Objective 1
- Objective 2

## Quick check
1. Retrieval question
2. Retrieval question

## Why this matters
Concrete problem or misconception.

## Concept
Short explanation, diagram, or 3D lab.

## Interactive: [Lab name]
Predict → Manipulate → Observe → Explain.

## Worked example
Fully guided example.

## Practice
Faded guidance.

## Retrieval check
Quiz with explanations.

## Common mistakes
- Mistake → correction.

## Reflect
Explain in your own words: ...

## Next
Link to next lesson.
```

## B. 3D lab specification template

```md
Name:
Learning objective:
Misconception targeted:
Prerequisites:
Scene:
Controls:
Variables and ranges:
Success condition:
Explanation prompts:
Numeric readouts:
2D fallback:
Accessibility notes:
Performance budget:
Analytics events:
Author:
Reviewers:
```

## C. Quiz item template

```yaml
id: concept-001
lesson: lesson-id
type: multiple-choice
concept: concept-tag
difficulty: 2
prompt: "..."
options:
  a: "..."
  b: "..."
  c: "..."
  d: "..."
answer: b
explanation: "..."
distractorRationale:
  a: "..."
  c: "..."
  d: "..."
source: "..."
```

## D. Path Finder questions

1. What excites you most?
2. Python comfort?
3. Math comfort?
4. Hours per week?
5. Goal?
6. Domain interest?
7. Guided vs open exploration?
8. Build, analyze, deploy, or lead?

## E. KPI definitions

| KPI | Definition |
|---|---|
| Activation | Completes first lesson + quiz |
| Lesson completion | Reaches end of lesson |
| Module mastery | Passes module check at threshold |
| 7-day return | Returns within 7 days |
| 30-day return | Returns within 30 days |
| Project submission | Submits at least one project |
| Review adherence | Completes due reviews |
| Calibration | Confidence matches correctness |
| Efficacy | Pre/post gain and delayed retention |
| Accessibility | Critical axe violations = 0 |
| Performance | LCP < 2.5s mid-tier mobile |

## F. Glossary seed

- Activation function
- Attention
- Baseline
- Batch
- Bias (statistical and social)
- Calibration
- Checkpoint
- Classification
- Clustering
- CNN
- Cross-validation
- Data leakage
- Embedding
- Epoch
- Evaluation
- Feature
- Fine-tuning
- Gradient
- Hallucination
- Inference
- LLM
- Loss
- MLOps
- Overfitting
- Precision / recall
- Prompt
- RAG
- Regularization
- Reinforcement learning
- Transformer
- Underfitting
- Validation set
- Vector database

## G. Source register starter

```yaml
- id: source-roadmap-ai-ml
  title: roadmap.sh AI/ML Roadmap
  url: https://roadmap.sh/ai
  type: roadmap
  usedFor: [machine-learning-engineer]
  license: "Verify before reuse"
  accessDate: 2026-12-10
  nextReview: 2027-03-10
```

## H. Selected references

- Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning.
- Cepeda, N. J., et al. (2006). Distributed practice in verbal recall tasks.
- Dunlosky, J., et al. (2013). Improving students’ learning with effective learning techniques.
- Sweller, J. (1988). Cognitive load during problem solving.
- Sweller, J., & Cooper, G. A. (1985). The use of worked examples as a substitute for problem solving.
- Mayer, R. E. (2009, 2021). Multimedia learning.
- Bjork, R. A., & Bjork, E. L. (2011). Making things hard on yourself, but in a good way.
- Ericsson, K. A., et al. (1993). The role of deliberate practice in the acquisition of expert performance.
- Hattie, J., & Timperley, H. (2007). The power of feedback.
- Fiorella, L., & Mayer, R. E. (2016). Learning as a generative activity.
- Deci, E. L., & Ryan, R. M. (2000). Self-determination theory.
- Locke, E. A., & Latham, G. P. (2002). Building a practically useful theory of goal setting.
- W3C (2023). Web Content Accessibility Guidelines 2.2.

## I. Decision log

| Date | Decision | Rationale |
|---|---|---|
| 2026-12-10 | Static-first on GitHub Pages | Free, simple, portable |
| 2026-12-10 | Astro + React islands | Content-first performance |
| 2026-12-10 | 2 launch paths | Depth over breadth |
| 2026-12-10 | 3D only for spatial concepts | Avoid decoration and performance cost |
| 2026-12-10 | Evidence-informed, measured | Avoid overclaiming |
| 2026-12-11 | Preserve the original school and add the academy under `/academy/` beneath the site base | Keep existing lesson bookmarks and guest records reachable during the preview and eventual cutover |
| 2026-12-11 | Use native MathML disclosures and give each equation a plain-language explanation in the preview | Equations and their symbol definitions remain available with JavaScript disabled. Screen-reader acceptance is part of release review. |
| 2026-12-11 | Cache authored project briefs and the small Python, data, and capstone downloads | An initial academy visit supplies the practice materials for later offline use. Python dependencies are installed separately. |
| 2026-12-13 | Count physical-device testing, accessibility acceptance and learning effectiveness checks and reporting as [complete by waiver](REVAMP-CHECKLIST.md#scope-decisions) | The project owner excluded these checks from the revamp scope. Keep the evidence record and automated checks intact. |
| 2026-12-13 | Publish the [academy preview](https://hassanraza-ai.github.io/vector-school/academy/) beside the original school | The owner requested a live preview with existing analytics preserved. Only the academy directory was added to the Pages source. |
| 2026-12-13 | Close the remaining scope under the owner’s explicit waiver for work that could not be completed in this pass | The [closeout](REVAMP-CLOSEOUT.md) distinguishes five evidence-based completions and 39 new waivers. Formal metadata, service permissions, consent and production checks remain intact. |
| 2026-12-13 | Publish only the tested Academy subtree from [run 49107316339](https://github.com/hassanraza-ai/vector-school/actions/runs/49107316339) and keep the original homepage | The [Pages build](https://github.com/hassanraza-ai/vector-school/commit/06dc20493f47cfb1123cc85b3e2780a7f8994bc5) preserves legacy routes, original analytics, and the existing opt-out. |
