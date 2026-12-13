# Vector School academy preview

Open the [live academy preview](https://hassanraza-ai.github.io/vector-school/academy/). The Astro preview builds separately from the current school. Its default base path is `/vector-school/academy/` so it can run alongside the existing Pages site on the same origin.

The [simulated review](reviews/simulation/README.md) covers 168 lessons and 50 guest journeys. It records the findings, fixes, test commands and limits of the AI walkthroughs.

## Try the new exercises

Open a path and follow its fieldwork link. Work through the three questions before opening the answer. Each of the 18 downloadable portfolio kits includes a project starter, a challenge with its own worked answer, three milestones, and a rubric. After the first online visit and cache installation, you can revisit the exercise and download the kit offline. The [curriculum inventory](CURRICULUM-SCOPE.md) lists the lesson and project time estimates.

The [verification report](EXPANSION-VERIFICATION.md) records the tested configurations and release gaps. Reviewers can check the [lesson equations](LESSON-MATH.md), [lab specifications](LAB-SPECS.md), [account data rules](ACCOUNT-SYNC.md), [translation workflow](TRANSLATIONS.md) and [release checks](RELEASE-VALIDATION.md). The [interim learning report](EFFICACY-2026-Q4.md) explains the pilot methods. The [maintenance guide](MAINTENANCE.md) covers ownership, review dates, cost records and certificate totals.

## Run locally

From this directory with Node.js 24 or newer and pnpm 11:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [the local preview](http://localhost:4321/vector-school/academy/).

```sh
pnpm check
pnpm test
pnpm build
pnpm preview
```

The build emits static files in `dist/`. Set `ACADEMY_BASE_PATH` before building to mount the preview at another path. Use the same value when packaging or testing the preview. GitHub Actions verifies this package on the revamp and expansion branches. The live deployment still uses the school at the repository root.

## Edit the curriculum

Path and module metadata live under `src/content/paths/` and `src/content/modules/`. Add a lesson as MDX in `src/content/lessons/`. Its filename is the public URL ID. Link it to a module, include observable objectives, prerequisites, and source references, then run the type check and build. Use `status: preview` until a reviewer signs off, then record the reviewer and review date.

Run `pnpm package:preview`, `pnpm exec playwright install chromium`, and `pnpm test:browser` after a build to exercise the learner flow in Chromium.

See the [legacy migration inventory](LEGACY-MIGRATION.md) for routes, backups, and cutover checks.

The [project briefs](PROJECT-BRIEFS.md) introduce the initial capstones. The [project collection](src/content/projects/) contains every available rubric and starter reference. Use the [pilot protocol](PILOT.md) to evaluate the completed lesson with learners.

See the [contribution guide](CONTRIBUTING.md) for lesson metadata, review, and corrections.

## Study tools

Path Finder compares ten core path previews and builds a seven-day starter plan from eight answers. The answers stay in the open page. Optional 20-question placement checks recommend a starting module for each core path. Eight short specialization projects link back to their prerequisite paths.

On a core path page, select **Require mastery before the next module** to practise in sequence. This applies only to that path in this browser tab. Each earlier module needs a passing recall form and a correct application answer. You can turn it off from the path or from a blocked lesson or module. Normal browsing stays open by default, including without JavaScript or storage.

Open Spaced review from My progress after completing lesson recall and application. A session mixes up to five due ideas. Correct reviews advance through the 1, 3, 7, 21, and 60-day schedule. A missed idea returns the next day. Submitted answers survive a pause, a reload, or an offline session after caching. Existing version 1 backups keep their lesson evidence and seed the schedule from earlier passed reviews.

My progress also shows a suggested next step, due review count, a private weekly goal, capstone rubric milestones, and objective evidence. The suggestion prioritizes a due review, your unfinished lesson, the next module, a capstone milestone, then exploration. Skip a suggestion for the day or restore it from the dashboard. The weekly count uses first lesson mastery from Monday in the browser’s calendar. Suggestions and goals stay in this browser.

Study reminders can export a calendar file or schedule local browser notifications for a daily review and a weekly activity summary. Browser delivery requires permission, a secure context, Web Locks, and an academy tab running at the chosen time. Use the calendar option for reminders while the site is closed.

### Optional sign-in preview

GitHub sign-in is disabled by default. A test build can enable it with `ACADEMY_SUPABASE_URL` and the browser-safe `ACADEMY_SUPABASE_PUBLISHABLE_KEY`. Configure GitHub in the Supabase project and allow the exact academy `account/` URL for the build’s host and base path. Keep GitHub OAuth secrets in the provider configuration. [Supabase GitHub sign-in setup](https://supabase.com/docs/guides/auth/social-sign-in/auth-github)

Sign-in alone keeps study records local. To offer manual sync, apply both academy migrations and set `PUBLIC_ACADEMY_BACKUP_RETENTION` to a truthful description of the provider’s backup policy. Learners compare copies, resolve conflicts and approve the combined record before saving. [Sync, export, and deletion guide](ACCOUNT-SYNC.md) Run the authorization SQL tests against an isolated fixture database before connecting a test client. [Account schema](../supabase/migrations/20261212073443_academy_account_progress.sql) · [Authorization tests](../supabase/tests/academy_account_progress.sql)

### Optional community discussion

Once GitHub Discussions is enabled and giscus is installed for Vector School, set `ACADEMY_DISCUSSIONS` to a JSON object with the existing public `discussionNumber` and the category slugs in `categories.questions`, `categories.showcase`, `categories.studyGroups`, and `categories.corrections`. The Community page links to each category and opens the embedded thread only after a learner chooses to load it. Learners can sign in and post on GitHub. [giscus setup](https://github.com/giscus/giscus#readme)

## Verified preview

GitHub Actions checks the frozen build, unit tests, and a Chromium learner flow. The flow covers a 320 px viewport, static reading, keyboard search, the two lab modes, WebGL fallback, completion evidence, offline quizzes, guest backups, original-school history, and project starter files.

The Gradient Descent preview is ready for the [prototype pilot](PILOT.md). The curriculum and project previews require independent review before release.

The ML Engineer preview includes runnable Python exercises. From the academy directory, install the pinned packages in `public/starters/python/requirements.txt` in a Python 3.13 environment. The Python tests compare the actual command output with the expected output blocks in the lesson. Build the starter archive first to run the same checks as CI, including the tests shipped in the ZIP.

After an online academy visit and initial caching, the lesson exercises, synthetic data, requirements files, project briefs, and both project starters can be opened or downloaded offline. Install the Python dependencies while connected before running exercises offline.

The prediction framing and leakage lessons can also run their standard-library examples in the browser. Selecting **Run Python** loads the pinned Pyodide core into a worker and runs the lesson script with the chosen numeric inputs. Each run has a stop control and a time limit. Both lessons link to a starter archive with an editable Jupyter notebook, saved results, and the same Python scripts and data.

`pnpm dev` and `pnpm build` prepare the runtime from GitHub on first use and verify its SHA-256 checksum. To use an existing copy of the pinned core archive, set `ACADEMY_PYTHON_ARCHIVE` to its path. The optional runtime is excluded from the initial lesson and offline precache.

```sh
pnpm build
ACADEMY_CAPSTONE_ARCHIVE=dist/starters/ml-service-starter.zip ACADEMY_EXPANSION_STARTERS=dist/starters python tests/python-examples.py
```


## Preview the combined site

The CI artifact named `vector-school-preview` includes the original school at `vector-school/` and the academy at `vector-school/academy/`. Download and extract the artifact, then serve the extracted directory with a static HTTP server. For a local build, serve `.preview/` from the academy directory.

The workflow builds the combined preview once. Chromium, WebKit, Lighthouse, and mobile performance jobs download that artifact and run in parallel. Chromium also checks the custom-domain build. A release deploy waits for every required job. During development, run the relevant local test or browser script for the change and let GitHub Actions run the wider suite after pushing.

```sh
pnpm build
pnpm test:budgets
pnpm package:preview
python3 -m http.server 4321 --bind 127.0.0.1 --directory .preview
```

Open [the academy on the combined server](http://127.0.0.1:4321/vector-school/academy/) or [the pilot checks](http://127.0.0.1:4321/vector-school/academy/pilot/). For an extracted CI artifact, use its extraction directory instead of `.preview`.

For a fork hosted under `/my-school/`, use `ACADEMY_BASE_PATH=/my-school/academy`. For a site hosted at the root of a custom domain, use `ACADEMY_BASE_PATH=/academy`. The combined package serves the original school one directory above the academy. Packaging at the root rebuilds the generated `.preview/` directory.

The CI performance artifact records three cold Chromium LCP and CLS samples per route at a 390 px mobile viewport, 4× CPU slowdown, and a 1.6 Mbps connection with 150 ms latency. Each sample waits for at least three seconds after navigation and for the page and fonts to finish loading before recording the metrics. The artifact also records two cold opt-in runs per lab, one with uncompressed JavaScript and one with gzip. Each records the script response bytes before and after the click and the delay until a sized canvas appears. The gzip run checks 150,000 bytes before 3D and 500,000 additional bytes for the scene. `pnpm test:budgets` records the separate gzip bundle totals. Run `pnpm test:performance` after packaging to repeat the emulation.

Run `pnpm exec playwright install chromium` and `pnpm test:lighthouse` after packaging to reproduce the Lighthouse audits. CI uploads the raw reports and the score summary. Lighthouse audits the home page and one lesson from each launch path. The lesson scores use the median of three cold mobile runs, with minimum scores of 95 for accessibility and 90 for performance.

Run `pnpm exec playwright install --with-deps webkit` and `pnpm test:webkit` after packaging to check mobile reflow, the lesson dialog, a forced 2D fallback, backup export, and offline study on an emulated iPhone viewport.

Run `pnpm exec playwright install chromium` and `node tests/mobile-android.mjs` after packaging to check a cold Gradient Descent visit, touch quiz feedback, on-demand 3D, recovery to the same 2D run after context loss, and offline resume on an emulated Pixel 7a. The test uses SwiftShader and logs the Chromium version, Android user agent, and slow-connection profile.

### Physical devices and assistive technology

The owner [waived these manual checks](../ai-academy-plan/REVAMP-CHECKLIST.md#scope-decisions) for the revamp. The procedure below remains available for future testing.

Use the same combined artifact for each acceptance run. Record its commit, device, OS and browser versions, assistive technology and version where applicable, viewport, zoom or text size, input method, network conditions, cache state, and task outcome. Mark tasks as passed, failed, or untested and link any blocker to its route and reproduction steps.

| Task | Evidence to record |
|---|---|
| Use NVDA with Firefox or Chrome and VoiceOver with Safari to open a lesson from its path or module. | The skip link reaches main content. Headings communicate the lesson order. Opening and closing the mobile outline or notes returns focus to the control that opened it. Source citations and glossary disclosures have descriptive names. |
| From Gradient Descent, open the lab from the lesson, make a prediction, and take several steps in 2D. Use the table to explain a change in loss. | The controls announce their names and values. The current step and column headings make the readings understandable. The application check remains reachable from the lab. |
| Check the feedback after a wrong retrieval attempt, retry, and submit an application answer. | The result and explanation are announced. Focus follows a predictable path. On a numeric item, a missing or invalid response gives instructions for correcting it. |
| Open the capstone, locate a rubric criterion, download the starter, and find the sharing guidance. | Read rubric headers and a criterion together. Reach the starter and guidance by keyboard. On a disposable profile, export and restore a backup and confirm the visible status. |
| Repeat search, reading, quiz, and the fallback lab on a physical Android phone and in iOS Safari. Use portrait at default and enlarged text, with reduced motion enabled once. | Record any clipped or unreachable content, overlays covering the focused control, or controls that are hard to touch. Visit the lesson online, go offline, and confirm previously cached reading and practice work. |

For the physical performance run, use the agreed mid-tier phone with three cold runs per sampled lesson under the same documented throttling. Save each LCP and CLS result and the median. Run the optional 3D load separately and repeat in 2D if graphics fail. Keep the physical results alongside the CI artifacts in the release checklist.

## Verify the deployed preview

After a deployment, run `node tests/mobile-performance.mjs --pages` to check the public Academy home, Foundations overview and two lessons using the same emulated mobile profile as CI. The command writes `pages-performance.json` locally. The default `pnpm test:performance` uses the local package and additionally measures all twelve lab script transfers. Neither test measures physical devices.

Use the [project showcase](https://hassanraza-ai.github.io/vector-school/academy/projects/showcase/) for scoring examples and the [private completion checklist](https://hassanraza-ai.github.io/vector-school/academy/certificates/#readiness) for local progress. The latter cannot issue a certificate. See the [proposed maintenance calendar](MAINTENANCE.md#proposed-calendar) and [future tutor protocol](TUTOR-REVIEW.md) for operating decisions.
