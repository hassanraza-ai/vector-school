# 08 — Content Operations

## 1. Content types

| Type | Purpose | Format |
|---|---|---|
| Path | A role or field sequence | YAML + description |
| Module | A coherent unit | YAML + description |
| Lesson | A single concept | MDX |
| 3D lab | Interactive exploration | TSX + spec |
| Quiz item | Retrieval or assessment | YAML |
| Flashcard | Spaced review | YAML |
| Project | Applied work | MDX + rubric |
| Capstone | Integrated portfolio piece | MDX + rubric |
| Glossary | Definitions | YAML/MDX |
| Source | Attribution and review | YAML |
| Path Finder question | Recommendation input | YAML |

## 2. Lesson schema

The draft record below describes the content model. Use the [academy frontmatter template](templates/lesson.yaml) for a lesson in the static preview. The [contribution guide](../academy/CONTRIBUTING.md#add-a-lesson) explains how to register objectives, practice items, and review evidence.

```yaml
id: gradient-descent-01
title: "Gradient Descent: Rolling Downhill"
path: machine-learning-engineer
module: optimization-basics
level: L2
prerequisites:
  - calculus-derivatives
  - loss-functions
objectives:
  - Explain how gradient descent updates parameters
  - Choose a learning rate and diagnose divergence
  - Compare batch, stochastic, and mini-batch updates
estimatedMinutes: 25
concepts:
  - gradient
  - learning-rate
  - convergence
interactive3d: gradient-descent-landscape
quiz: gradient-descent-01-quiz
sources:
  - title: "Deep Learning, Ch. 4"
    url: "..."
lastReviewed: 2026-12-01
reviewers:
  - name: "..."
accessibility:
  hasTranscript: true
  has2dFallback: true
  keyboardSupport: true
```

## 3. Authoring standards

### Structure

- One concept per lesson.
- Objectives use observable verbs: explain, implement, compare, diagnose, evaluate.
- Prerequisites are explicit and linked.
- Every section has a purpose; no filler.
- End with a transfer question.

### Language

- Plain language first; define jargon on first use.
- Short sentences and paragraphs.
- Use second person (“you”) sparingly and consistently.
- Avoid hype and anthropomorphism.
- State uncertainty honestly.

### Code

- Every code sample runs.
- Include expected output.
- Pin versions where relevant.
- Show the smallest useful example first.
- Add a “what changed?” prompt after edits.

### Math

- Intuition before notation.
- Define symbols.
- Keep derivations optional unless the objective requires them.
- In the preview, use native MathML with a plain-language explanation. Confirm the result with assistive technology during release review.

### Claims

- Cite sources for factual claims.
- Distinguish consensus, active debate, and speculation.
- Date fast-moving claims.
- Avoid “always,” “never,” and “proven” unless justified.

## 4. Review workflow

1. Author drafts in MDX.
2. SME accuracy review.
3. Instructional design review.
4. Accessibility review.
5. Code and interactive test.
6. Copy edit.
7. Publish with `lastReviewed` date.
8. Community corrections via GitHub issues.

### Review roles

| Role | Checks |
|---|---|
| SME | Correctness, currency, depth |
| Instructional designer | Objectives, alignment, cognitive load |
| Accessibility reviewer | Keyboard, screen reader, fallbacks |
| Editor | Clarity, consistency, style |
| Developer | Code, performance, tests |

## 5. QA checklist

Copy this blank template into each new lesson review. The template is reusable and independent of the [closed project checklist](REVAMP-CHECKLIST.md).

- [ ] Objectives match assessments.
- [ ] Prerequisites exist and are linked.
- [ ] Quiz answers have explanations.
- [ ] 3D has 2D fallback and transcript.
- [ ] Links valid.
- [ ] Code runs.
- [ ] Mobile layout tested.
- [ ] Keyboard-only path tested.
- [ ] No copyrighted assets without license.
- [ ] Sources recorded.
- [ ] Reading level appropriate.
- [ ] No unexplained jargon.
- [ ] Transfer question included.

## 6. Versioning

- Content is versioned in Git.
- Lessons have `lastReviewed` and `version`.
- Breaking changes to a path are noted in a changelog.
- Deprecated lessons remain accessible but marked.
- Fast-moving paths have a review owner.

## 7. Contribution guide

`CONTRIBUTING.md` should cover:

- How to propose a lesson or fix
- Content style guide
- Frontmatter requirements
- Accessibility requirements
- Review process
- Licensing of contributions
- Code of conduct
- How to run the site locally
- How to validate content

## 8. Issue templates

- Content error
- Broken link
- Accessibility issue
- Outdated content
- New lesson proposal
- 3D lab bug
- Translation proposal

## 9. Localization

- Keep content in MDX with stable IDs.
- Avoid text embedded in images.
- Use i18n-ready components.
- Start with English; add languages after MVP.
- Machine translation must be reviewed by a human.
- Right-to-left layout support if needed.

## 10. Content production cadence

| Content type | Target rate |
|---|---|
| Lesson draft | 1–2 per week per author |
| Lesson review | 1–3 days turnaround |
| 3D lab | 1–3 weeks each |
| Project | 1–2 weeks |
| Path | 6–12 weeks |

Content review is the bottleneck. Plan for it.

## 11. Maintenance

- Quarterly review of LLM/agent/tooling content.
- Semiannual review of MLOps.
- Annual review of classical ML and math.
- Automated link checking monthly.
- Automated dependency updates.
- Public changelog.
