# 07 — Platform Architecture

## 1. Constraints

GitHub Pages is static hosting:

- No server-side code, database, or secrets.
- Soft limits: ~1 GB published site, ~100 GB/month bandwidth, ~10 builds/hour.
- Large videos should not live in the repo.
- Git LFS is not a good fit for Pages-served assets.
- PR previews are not native; use Cloudflare Pages or Netlify if needed.

## 2. Recommended stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Astro + React islands | Content-first, fast static output |
| Language | TypeScript | Safer content and components |
| Styling | Tailwind CSS + design tokens | Consistent UI, small CSS |
| Components | shadcn/ui or custom primitives | Accessible defaults |
| Content | MDX + Astro Content Collections | Typed frontmatter, rich lessons |
| 3D | React Three Fiber + drei | React-friendly Three.js |
| Math | KaTeX | Fast static math |
| Charts | Observable Plot or D3 | Lightweight, flexible |
| Code editor | Monaco | Familiar IDE experience |
| Python | Pyodide in a Web Worker | Real Python in browser, lazy-loaded |
| Search | Pagefind | Static, fast, no backend |
| Progress | IndexedDB via `idb-keyval` | Offline-friendly |
| Auth (optional) | Supabase + GitHub OAuth | Static-compatible backend |
| Comments/Q&A | GitHub Discussions + giscus | No custom backend |
| Analytics | Plausible, Umami, or GoatCounter | Privacy-friendly |
| PWA | Service worker + manifest | Offline lessons |
| CI/CD | GitHub Actions → Pages | Free, simple |
| Testing | Vitest, Playwright, axe-core | Unit, E2E, accessibility |

## 3. Architecture overview

```
Browser
├─ Astro static pages
├─ React islands
│  ├─ Quiz engine
│  ├─ 3D labs (lazy)
│  ├─ Code editor (lazy)
│  └─ Progress widgets
├─ IndexedDB (guest progress)
└─ Optional Supabase (auth + sync)

Build
├─ Astro content collections
├─ MDX → HTML
├─ Pagefind index
├─ Static assets
└─ GitHub Actions → Pages

External
├─ Video hosting (YouTube/Vimeo)
├─ GitHub Discussions (Q&A)
└─ Supabase (optional)
```

## 4. Repository structure

```
/
├─ src/
│  ├─ components/
│  │  ├─ lesson/
│  │  ├─ quiz/
│  │  ├─ three/
│  │  ├─ progress/
│  │  └─ ui/
│  ├─ layouts/
│  ├─ pages/
│  ├─ content/
│  │  ├─ paths/
│  │  ├─ modules/
│  │  ├─ lessons/
│  │  ├─ projects/
│  │  └─ glossary/
│  ├─ lib/
│  │  ├─ progress.ts
│  │  ├─ srs.ts
│  │  ├─ analytics.ts
│  │  └─ search.ts
│  └─ styles/
├─ public/
│  ├─ images/
│  ├─ models/
│  └─ posters/
├─ scripts/
│  ├─ validate-content.ts
│  └─ generate-certificates.ts
├─ tests/
│  ├─ unit/
│  ├─ e2e/
│  └─ a11y/
├─ .github/workflows/
├─ SOURCES.md
├─ CONTRIBUTING.md
└─ README.md
```

## 5. Data model

### Path

```yaml
id: machine-learning-engineer
title: Machine Learning Engineer
level: L2-L3
audience: Developers with basic Python
outcomes: [...]
prerequisites: [...]
modules: [...]
hours: 150-200
capstone: ml-service-capstone
sources: [...]
lastReviewed: 2026-12-10
```

### Module

```yaml
id: model-evaluation
path: machine-learning-engineer
title: Model Evaluation
lessons: [...]
masteryThreshold: 0.8
estimatedHours: 4
```

### Lesson

```yaml
id: cross-validation
title: Cross-Validation
objectives: [...]
prerequisites: [...]
concepts: [overfitting, validation, leakage]
interactive3d: null
quiz: cross-validation-quiz
estimatedMinutes: 20
sources: [...]
```

### Quiz item

```yaml
id: cv-001
lesson: cross-validation
type: multiple-choice
concept: data-leakage
difficulty: 2
prompt: "..."
options: [...]
answer: b
explanation: "..."
misconception: "..."
```

### Progress record

```ts
type Progress = {
  lessonId: string;
  status: "not-started" | "in-progress" | "completed" | "mastered";
  sectionsCompleted: string[];
  quizAttempts: QuizAttempt[];
  lastAccessed: string;
  reviewDue?: string;
};
```

## 6. Progress and accounts

### Guest mode (default)

- All progress in IndexedDB.
- Export/import JSON.
- No account required.
- Works offline.

### Optional account

- Supabase auth with GitHub OAuth.
- Postgres tables for progress, notes, reviews.
- Row-level security.
- Sync across devices.
- Account deletion and data export.

### Privacy

- No PII in analytics.
- No third-party ad trackers.
- Clear data controls.
- Minimal cookies; prefer none.

## 7. Code execution

| Use case | Approach |
|---|---|
| Small Python exercises | Pyodide in a Web Worker |
| Data analysis lessons | Precomputed notebooks + Pyodide for small tasks |
| Heavy training | Link to Colab/Kaggle |
| JavaScript demos | Sandpack or iframe |
| Full projects | GitHub template repos |

Pyodide caveats:

- Large download; lazy-load on demand.
- Not suitable for heavy compute or GPU.
- Pin package versions.
- Provide “run in Colab” escape hatch.

## 8. Search

- Pagefind static index.
- Synonyms for concepts (e.g., “loss” ↔ “cost” ↔ “objective”).
- Search across lessons, glossary, projects.
- Keyboard shortcut.
- No backend.

## 9. Deployment

- `main` deploys to GitHub Pages via Actions.
- PR checks: lint, typecheck, unit tests, Playwright smoke, axe.
- Cache dependencies and build artifacts.
- Custom domain via `CNAME`.
- Monitor build times; stay under 10 builds/hour.
- Consider Cloudflare Pages for PR previews and better bandwidth.

## 10. Performance

- Static HTML first; hydrate only interactive islands.
- Lazy-load 3D and code editor.
- Optimize images (AVIF/WebP, responsive sizes).
- Preload critical fonts only.
- Avoid large client-side libraries in lesson pages.
- Budget: lesson JS < 150 KB gzipped excluding 3D.
- Measure with Lighthouse CI.

## 11. Security

- No secrets in client code.
- Supabase anon key only with row-level security.
- Sanitize MDX where user-generated content is involved.
- Validate external links.
- Content Security Policy where feasible.
- Dependabot for dependency updates.

The [repository configuration](../.github/dependabot.yml) schedules monthly update checks for pnpm, the Python starter requirements, and GitHub Actions. The browser Python runtime uses a pinned release archive and checksum in the [runtime preparation script](../academy/scripts/prepare-python.mjs).

## 12. Testing

| Type | Tool | Scope |
|---|---|---|
| Unit | Vitest | Progress, SRS, quiz logic |
| Component | Testing Library | Quiz, lesson components |
| E2E | Playwright | Lesson flow, progress, 3D fallback |
| Accessibility | axe-core | Core pages |
| Content | Custom script | Frontmatter, links, required fields |
| Performance | Lighthouse CI | Key pages |

## 13. Cost

| Item | Cost |
|---|---|
| GitHub Pages | Free |
| Domain | ~$10–20/year |
| Supabase (optional) | Free tier → ~$25/month |
| Video hosting | Free tiers or ~$5–20/month |
| Analytics | Free self-hosted or ~$10/month |
| CI | Free tier likely sufficient |
