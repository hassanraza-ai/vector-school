# 02 — UI/UX System

## 1. UX goals

- Learners always know where they are, what to do next, and why it matters.
- Reading and interaction feel calm; the interface never competes with the concept.
- Progress reflects mastery, not clicks.
- The experience works on a low-end phone, with a keyboard, and with a screen reader.

## 2. Information architecture

```
Home
├─ Path Finder
├─ Paths
│  ├─ Path overview
│  │  ├─ Module
│  │  │  ├─ Lesson
│  │  │  ├─ 3D Lab
│  │  │  └─ Practice
│  │  └─ Project
│  └─ Capstone
├─ Dashboard
│  ├─ Continue learning
│  ├─ Review due
│  ├─ Projects
│  └─ Skill map
├─ Glossary
├─ Search
└─ About / Sources / Contribute
```

Rules:

- Maximum three clicks from home to any lesson.
- Breadcrumbs on every deep page.
- “Resume” is always one click away.
- Path pages show prerequisites honestly.

## 3. Lesson page anatomy

### Desktop

```
┌──────────────────────────────────────────────────────────────┐
│ Breadcrumb · Progress · Focus mode · Accessibility · Theme   │
├───────────────┬──────────────────────────────┬───────────────┤
│ Path outline  │ Lesson content               │ Toolbox       │
│               │ max 70ch                     │ Notes         │
│ ✓ Module 1    │                              │ Glossary      │
│ ● Lesson 1.2  │ H1                           │ References    │
│ ○ Lesson 1.3  │ Objectives                   │ Review        │
│               │ Concept                      │ AI tutor*     │
│               │ 3D lab                       │               │
│               │ Worked example               │               │
│               │ Practice                     │               │
│               │ Retrieval check              │               │
│               │ Reflect                      │               │
├───────────────┴──────────────────────────────┴───────────────┤
│ Previous · Mark complete · Next                              │
└──────────────────────────────────────────────────────────────┘
```

### Mobile

- Single column.
- Sticky bottom bar: Outline, Notes, Next.
- 3D labs open full-screen in landscape with simplified controls.
- Toolbox becomes a sheet.

## 4. Key screens

| Screen | Purpose | Must include |
|---|---|---|
| Home | Orient and start | Promise, Path Finder, featured paths, resume |
| Path Finder | Recommend paths | Interest, background, time, goal questions |
| Path overview | Decide | Outcomes, prerequisites, modules, hours, projects, sources |
| Module | Navigate | Lesson list, mastery status, estimated time |
| Lesson | Learn | Eight-step loop |
| 3D Lab | Explore | Controls, annotations, reset, explanation, fallback |
| Practice | Retrieve and apply | Mixed items, explanations, retry with new items |
| Projects | Build | Brief, rubric, starter repo, submission guidance |
| Dashboard | Decide next | Review due, next lesson, project milestone, skill map |
| Glossary | Look up | Definitions, related concepts, lesson links |

## 5. Design system

### Typography

- UI: Inter or Atkinson Hyperlegible.
- Long-form reading: optional serif.
- Body: 16–18px, line height 1.5–1.6.
- Measure: 60–75 characters.
- Dyslexia-friendly toggle.
- Avoid all-caps for long text.

### Spacing and layout

- 4/8px spacing scale.
- Generous whitespace around concepts and interactives.
- Consistent card and callout styles.
- Max content width 70ch for prose; wider for tables and labs.

### Color

- Accessible palette with AA contrast.
- Colorblind-safe.
- Never encode meaning by color alone.
- Dark mode from system preference, persisted.
- High-contrast mode.

### Motion

- Purposeful and short.
- Respect `prefers-reduced-motion`.
- No autoplay.
- No parallax or decorative loops in lessons.

### Component inventory

- Lesson header
- Objective card
- Prerequisite check
- Concept callout (definition, intuition, math, warning)
- Math block
- Code block with copy and run
- Quiz item
- Flashcard
- 3D frame with fallback
- Project brief
- Rubric table
- Progress ring
- Path card
- Skill radar
- Review queue item
- Glossary tooltip
- Source citation

## 6. Evidence-aligned UI decisions

| Principle | UI implementation |
|---|---|
| Reduce extraneous load | Consistent layout, no autoplay, no sidebar clutter |
| Clear hierarchy | One H1, scannable H2/H3, short paragraphs |
| Chunking | Sections of 5–10 minutes with progress markers |
| Progressive disclosure | “Show derivation,” “More detail,” “Advanced” |
| Signaling | Callout styles and visual anchors |
| Feedback | Inline explanations, not just scores |
| Metacognition | Confidence slider before checking |
| Accessibility | WCAG 2.2 AA, keyboard, reduced motion |
| Motivation | Personal goals and mastery badges |
| Resume | Continue card on home and path pages |
| Search | Static full-text search with synonyms |

## 7. Navigation and progress

- Path outline shows three states: not started, in progress, mastered.
- Module completion requires mastery check, not just lesson views.
- Dashboard “Next Best Action” priority:
  1. Overdue reviews
  2. Unfinished lesson
  3. Next unmastered module
  4. Project milestone
  5. Optional exploration
- Show estimated time remaining, not just percentage.

## 8. Content presentation patterns

- **Definition:** short, bold term + one-sentence definition + example.
- **Intuition first:** analogy or visual before formal notation.
- **Math:** collapsible derivation; never required to continue unless the objective demands it.
- **Code:** runnable, with expected output and a “what changed?” prompt.
- **Misconception:** explicit “Common mistake” callout with correction.
- **Transfer:** one question that applies the concept in a new context.
- **Summary:** three bullets max, phrased as “You can now…”

## 9. Mobile and low-bandwidth

- Text-first lessons load before any 3D.
- 3D lazy-loads on tap; poster image shown first.
- Simplified 3D quality tier on low-end devices.
- Offline caching of lesson text and quizzes.
- No layout shift from late-loading embeds.

## 10. Performance budgets

| Metric | Target |
|---|---|
| LCP (mid-tier mobile) | < 2.5 s |
| Lesson JS (excluding 3D) | < 150 KB gzipped |
| 3D scene initial load | < 500 KB where feasible |
| CLS | < 0.1 |
| Lighthouse accessibility | ≥ 95 |
| Lighthouse performance | ≥ 90 on lesson pages |

## 11. Accessibility baseline

- WCAG 2.2 AA.
- Keyboard-only completion of every lesson.
- Visible focus states.
- Semantic headings and landmarks.
- Captions and transcripts.
- Alt text and long descriptions.
- 2D/data-table alternative for every 3D lab.
- Screen-reader announcements for quiz feedback.
- No time limits by default.

## 12. Anti-patterns to avoid

- Autoplaying video or audio
- Decorative 3D that does not teach
- Confetti for clicks
- Streak guilt and loss aversion
- Hidden prerequisites
- “Completion” without assessment
- Infinite content feeds
- AI tutor that gives answers before the learner attempts the task
- Cookie banners before any necessary cookies (avoid trackers instead)
