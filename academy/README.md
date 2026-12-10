# Vector School academy preview

The Astro preview builds separately from the current school. Its default base path is `/vector-school/academy/` so it can run alongside the existing Pages site on the same origin.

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

The build emits static files in `dist/`. Set `ACADEMY_BASE_PATH` before building to mount the preview at another path. GitHub Actions verifies this package on the revamp branch. The live deployment still uses the school at the repository root.

## Edit the curriculum

Path and module metadata live under `src/content/paths/` and `src/content/modules/`. Add a lesson as MDX in `src/content/lessons/`. Its filename is the public URL ID. Link it to a module, include observable objectives, prerequisites, and source references, then run the type check and build. Use `status: preview` until a reviewer signs off, then record the reviewer and review date.

Run `pnpm exec playwright install chromium` and `pnpm test:browser` after a build to exercise the learner flow in Chromium.

See the [legacy migration inventory](LEGACY-MIGRATION.md) for routes, backups, and cutover checks.

The [project briefs](PROJECT-BRIEFS.md) include two browsable previews and three expansion briefs. Use the [pilot protocol](PILOT.md) to evaluate the completed lesson with learners.
