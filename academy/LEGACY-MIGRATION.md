# Legacy migration inventory

The live school uses the root of `main` on GitHub Pages. Develop the academy under `/vector-school/academy/` on the same origin. Keep the original learner entry point and all fragment routes available until the compatibility checks for a cutover pass. In a fork, set the academy's base path under that fork's Pages root.

Every lesson below remains available at `#lesson/<id>/theory`, `#lesson/<id>/experiment`, and `#lesson/<id>/checkpoint`. The original experiment or model can inform a new lesson once its objective and transfer evidence are checked. The academy’s Gradient Descent preview reuses the intent of `descent` and introduces explicit examples of convergence and divergence, momentum, and saddle points.

The academy’s Original school and lesson guide links to the original catalog, textbook, workshops, and progress. Its [lesson mapping](src/lib/legacy-links.ts) identifies related academy work and preserves the original URL for each entry. A bookmark to the original school keeps using its original fragment route.

| Original activity | Learning intent carried into the preview | Legacy material kept in the original school |
|---|---|---|
| `descent` | Compare update sizes against a common loss and trace their numerically observed effects. | Original controls and historical completion criteria. |
| `activation`, `xor` | Follow hidden activations and explain the change in output when a hidden contribution is removed. | The XOR classification objective and activation experiments beyond the academy’s ReLU and linear comparison. |
| `edges`, `stride` | Use corresponding pixel and weight products to explain a local response and compare padding and stride. | Original images, exercise ranges, and experiment checkpoints. |
| `attention`, `causal` | Compare normalized attention weights under a changed query or mask. | Original token controls and model examples. |
| `vectors`, `retrieval` | Compare distances in a representation and distinguish coordinate or similarity evidence from the usefulness of a result. | Original vector operations and document retrieval experiment. |

### Calculation checks for the launch lessons

The original inventory preceded the academy’s first vertical slice. These checks document the calculations each lesson carries forward and the learner evidence that belongs to each version. [Executable comparison](tests/legacy-lab-alignment.test.mjs)

| Original calculation | Academy objective and check |
|---|---|
| The original descent applies the gradient of a shallow bowl with two ridges, keeps the coordinates within ±2, and starts at (1.3, −0.85). One update at 0.12 lowers loss. [Original step and clipping](../app.js#L1028) · [Original loss and gradient](../surface.js#L19) | [Calculate an update](src/content/lessons/gradient-descent.mdx) on a simpler convex bowl. From (2, 0), rate 0.25 gives (1, 0) and lowers loss. With the same start and rate 1.25, loss rises. The new saddle and ravine isolate different failure modes. |
| A weighted sum of −1 becomes 0 under ReLU. The original two-unit XOR example correctly produces 0, 1, 1, 0 when the multiplier is 2. [Single unit](../labs.js#L154) · [XOR](../advanced.js#L365) | [Trace an activation](src/content/lessons/forward-pass.mdx) on a fixed network where a hidden sum of −1 becomes 0 under ReLU and stays −1 with a linear activation. The learner traces its contribution to a score. XOR remains an original-school activity with its own objective. |
| The original three-row edge filter gives a response of 3 at center column 4. A width-7 input with a width-3 kernel, stride 2, and padding 1 gives four complete windows. [Edges](../labs.js#L184) · [Stride](../advanced.js#L484) | [Calculate a filter response](src/content/lessons/convolution.mdx) using a two-by-two signed filter on the supplied sample. The highlighted boundary cell sums to 2. The width-4 input with a width-2 kernel, stride 2, and padding 1 gives three windows. |
| Lower temperature concentrates weights on the strongest fixed score. The original causal mask lets query 3 use keys 1–3 and excludes the fourth. [Attention](../labs.js#L256) · [Mask](../advanced.js#L662) | [Explain attention weights](src/content/lessons/attention-context.mdx) with a changed query or mask and fixed values. The weights sum to one, the masked key receives zero, and its return changes the weighted output. |
| The vector (3, 2) has length about 3.61. The retrieval exercise can reach full passage recall at precision 0.5, a separate task. [Vector geometry](../labs.js#L60) · [Retrieval](../advanced.js#L736) | [Compare vector neighbors](src/content/lessons/embedding-space.mdx) by applying the same Euclidean distance rule to differences across four coordinates. The projected overlap hides a full-distance difference for the bus timetable example. Document retrieval remains in the original school. |

| Original path | Lesson IDs (original order) | Capstone |
|---|---|---|
| `#path/foundations` | `agent-policy`, `vectors`, `probability`, `matrix`, `bayes`, `bayes-network`, `expectation`, `decision-utility`, `standardize` | `#project/foundations` |
| `#path/ml` | `regression`, `logistic`, `descent`, `decision-split`, `generalization`, `kmeans`, `selection` | `#project/ml` |
| `#path/neural` | `activation`, `chain`, `xor`, `flow`, `residual`, `momentum` | `#project/neural` |
| `#path/vision` | `edges`, `pool`, `stride`, `receptive`, `stereo-depth`, `iou`, `transfer`, `robot-arm` | `#project/vision` |
| `#path/language` | `tokens`, `bpe`, `attention`, `causal`, `decoding`, `retrieval` | `#project/language` |
| `#path/symbolic` | `search`, `logic-models`, `cost`, `astar`, `local-peaks`, `constraints`, `minimax`, `dynamic`, `action-plans` | `#project/symbolic` |
| `#path/rl` | `reward`, `explore`, `hidden-state`, `bellman`, `qlearning`, `stochastic`, `offpolicy` | `#project/rl` |
| `#path/responsible` | `threshold`, `groups`, `calibration`, `shift`, `fairrates`, `uncertainty` | `#project/responsible` |

- The lab catalog at `#labs` reaches the 58 exercises. The `#models` catalog includes 16 scenes: `matrix`, `descent`, `xor`, `pool`, `causal`, `cost`, `bellman`, `threshold`, `agent-policy`, `local-peaks`, `action-plans`, `bayes-network`, `hidden-state`, `decision-split`, `stereo-depth`, `robot-arm`.
- The `#textbook` companion reaches 27 chapter entries and its original activities: `agent-policy`, `local-peaks`, `logic-models`, `action-plans`, `bayes-network`, `hidden-state`, `decision-utility`, `decision-split`, `stereo-depth`, `robot-arm`. Link to the edition reference; local copies stay outside the build.
- The `#library` catalog has 27 resource prompts. The `#review` route reaches spaced retrieval items; 58 lessons have tailored retrieval content. Keep those prompts associated with their original lesson IDs.
- The `#projects` list gives access to 8 original project workspaces. Preserve their relative `workshop-runner.html` dependency when serving a copy of the school.
- Preserve overview routes `#studio`, `#paths`, and `#progress`. Pages currently deploys from the repository’s original main-branch source.

## Progress and cutover

- The original school uses `vector-school.progress.v1` in localStorage. Backups include lesson predictions, answers, parameters, tab and last lesson, review dates, project notes, edited workshop code, and check evidence. [Synthetic version 1 backup](tests/fixtures/vector-school-progress-v1.json)
- Keep original achievements as historical evidence. Award academy mastery from the academy's assessment rules. Preserve original data and verify backup import from a clean browser before changing the root experience.
- Before cutover, verify old catalog, path, lesson/tab, textbook, project, workshop, and review links against the candidate hosted build. Verify rollback on a prior artifact and confirm the Pages settings can be restored. During development use the branch solely for the preview build.


## Prepare and verify the cutover

### Recorded Pages baseline

On 12 December 2026, GitHub reported that production Pages was built from the repository root on `main` using branch publishing, with HTTPS enforced. The latest successful build used `7ad0754c36e32bf8e448aa2785aa6844caa89a26` on 8 December 2026. That commit was also the head of `main`. The production URL returned HTTP 200. Re-read the Pages settings and last successful deployment immediately before switching. [Recorded source commit](https://github.com/hassanraza-ai/vector-school/commit/7ad0754c36e32bf8e448aa2785aa6844caa89a26) · [Production school](https://hassanraza-ai.github.io/vector-school/)

The authenticated account `hassanraza-ai` reported repository admin and push access. Actions was enabled. The `github-pages` environment had one protection rule, which allowed deployments from `main` and `gh-pages`. The academy workflow grants its deploy job `pages: write` and `id-token: write` and restricts it to a manual run on `main`. At verification time, `.github/workflows/academy.yml` was absent from `main`. The workflow must reach the default branch before the operator can dispatch it. Repository access establishes who can act, and the release record must also identify who agrees to operate the release and rollback. [Academy release workflow](../.github/workflows/academy.yml)

The local rehearsal replaced the combined preview with a Git archive of that commit on the same origin. Chromium recovered a saved prediction from the version 1 fixture, opened the Gradient Descent experiment and textbook bookmarks, and ran the ML workshop check. The hosted verification remains part of cutover.

Use the read-only commands below with repository access. Keep the results and date in the release record.

```sh
gh api repos/hassanraza-ai/vector-school/pages --jq '{status, build_type, source, html_url, https_enforced}'
gh api repos/hassanraza-ai/vector-school/pages/builds/latest --jq '{status, commit, updated_at}'
gh api user --jq '.login'
gh api repos/hassanraza-ai/vector-school --jq '{default_branch, permissions: {admin: .permissions.admin, push: .permissions.push}}'
gh api repos/hassanraza-ai/vector-school/actions/permissions --jq '{enabled, allowed_actions}'
gh api repos/hassanraza-ai/vector-school/environments/github-pages --jq '{name, protection_rules: [.protection_rules[].type], deployment_branch_policy}'
gh api repos/hassanraza-ai/vector-school/environments/github-pages/deployment-branch-policies --jq '[.branch_policies[] | {name, type}]'
gh api 'repos/hassanraza-ai/vector-school/contents/.github/workflows/academy.yml?ref=main' --jq '{path, sha}'
```

### Release decision record

| Decision | Evidence to record |
|---|---|
| Cutover owner | Name and GitHub login of the owner who accepts responsibility for switching the Pages source and dispatching the workflow. Record the release window, candidate commit, artifact, and link to passing checks. Pending acceptance. |
| Rollback owner | Name and GitHub login of the owner who accepts authority to restore production during the release window. Record their access verification, known-good commit and artifact, approved restore method, and hosted rehearsal result. Pending acceptance and hosted rehearsal. |
| Pilot facilitator | Name of the facilitator who accepts responsibility for recruiting ten external learners across both launch audiences and arranging consent, sessions, and follow-up. Record the reviewed candidate URL and commit, recruitment dates, and enrollment and completion counts for each audience. Pending assignment and recruitment. [Pilot protocol](PILOT.md#release-pilot) |
| Pilot findings and release decision | Link the aggregate report with paired pre/post results and denominators, independent application, accessibility findings, attrition, and intent to continue. Link fixes and retest evidence for each release blocker. Record which 7- and 30-day follow-up windows are pending. The cutover owner records the dated go/no-go decision against the pilot and technical gates, including any open item holding the release. Pending pilot evidence and decision. [Release gates](../ai-academy-plan/REVAMP-CHECKLIST.md#10-measure-learning-pilot-the-release-and-deploy) |

### Cutover and rollback

1. Build and package the combined preview with its default repository base path. The CI browser checks visit original fragment links, execute the workshop runner, and navigate to both schools on one origin.
2. Use a hosted candidate for the pilot and migration rehearsal while production continues serving the original school. Verify the academy home and pilot, guest progress, deep links, search, an accessible lab and exercise, 404, original bookmarks, workshop execution, starter downloads, and version 1 backup import and export. During the rehearsal, keep the candidate and restored build on the same origin to check storage continuity with a synthetic fixture.
3. Before configuring production, complete the release decision record, re-read the Pages settings and deployed commit, and retain the known-good artifact. Branch publishing deploys the source branch’s current tip. If `main` has moved past the known-good legacy commit, plan a branch pinned to that commit as the legacy restore source, or confirm a deployment path for the retained artifact. Rehearse the chosen method on the candidate host.
4. After the release gates pass and the workflow is on `main`, configure the repository's Pages source to GitHub Actions and manually run **Academy preview and release** on `main`. The release requires lesson review records and passing build, browser, link, and Python checks. For the default build, the host supplies the outer `/vector-school/` prefix, and the artifact keeps the original entry point alongside `/academy/`. Repeat the hosted smoke checks at the production URL. [GitHub Pages workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
5. If a release blocker is found after switching, the rollback owner restores the approved branch and root or redeploys the approved known-good artifact. Verify the restored build at the production URL, then check original hash URLs, the workshop runner, and saved progress in the existing browser profile. Keep site data intact and record the deployed commit and verification result.

### Use a different Pages URL

For a fork, set the repository Actions variable `ACADEMY_BASE_PATH` to `/<repository>/academy`. If this repository serves both schools at the root of its own verified custom domain, set it to `/academy`. Keep the default variable unset for the current repository URL. Build and test with the matching value so academy links, search assets, and the service worker use the hosted path.

For a custom domain, configure the domain in Pages settings, add the DNS records GitHub specifies for that domain, and verify HTTPS after GitHub provisioned the certificate. Repeat the hosted smoke checks on the canonical URL. An Actions deployment gets its custom-domain configuration from Pages settings. [GitHub custom-domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
