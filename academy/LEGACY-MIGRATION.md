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

On 11 December 2026 the Pages API reported a successful legacy build from the repository root on `main` with HTTPS enforced. The deployed source commit was `7ad0754c36e32bf8e448aa2785aa6844caa89a26`, which is present in the repository. Re-read both settings immediately before switching so the rollback record reflects the actual production build at cutover. [Recorded source commit](https://github.com/hassanraza-ai/vector-school/commit/7ad0754c36e32bf8e448aa2785aa6844caa89a26) · [Production school](https://hassanraza-ai.github.io/vector-school/)

The local rehearsal replaced the combined preview with a Git archive of that commit on the same origin. Chromium recovered a saved prediction from the version 1 fixture, opened the Gradient Descent experiment and textbook bookmarks, and ran the ML workshop check. The hosted verification remains part of cutover.

Use the read-only commands below with repository access. Keep the results in the release record with the date and confirm who can restore the Pages source.

```sh
gh api repos/hassanraza-ai/vector-school/pages --jq '{build_type, source, html_url, https_enforced}'
gh api repos/hassanraza-ai/vector-school/pages/builds/latest --jq '{status, commit, updated_at}'
```

### Cutover and rollback

1. Build and package the combined preview with its default repository base path. The CI browser checks visit original fragment links, execute the workshop runner, and navigate to both schools on one origin.
2. Before configuring production, record the deployed source commit and current Pages setting, and keep a known-good artifact. Evaluate the release gates in the checklist and confirm with the maintainer that they can restore the prior Pages source.
3. After the release gates pass, configure the repository's Pages source to GitHub Actions and manually run **Academy preview and release** on `main`. The release requires lesson review records and passing build, browser, link, and Python checks. The workflow uploads the packaged school directory for the configured base. For the default build, the host supplies the outer `/vector-school/` prefix, and the artifact keeps the original entry point alongside `/academy/`. [GitHub Pages workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
4. Verify the academy home and pilot, 404, original bookmarks, same-origin backup archive, workshop execution, and starter downloads from the candidate host. Use `/vector-school/academy/` as the preview entry until the release decision.
5. To roll back, redeploy the recorded previous artifact or restore the branch-and-root Pages source to the known-good commit using the normal deployment workflow. Check old hash URLs and storage after the rollback. Avoid clearing site data during either operation.

### Use a different Pages URL

For a fork, set the repository Actions variable `ACADEMY_BASE_PATH` to `/<repository>/academy`. If this repository serves both schools at the root of its own verified custom domain, set it to `/academy`. Keep the default variable unset for the current repository URL. Build and test with the matching value so academy links, search assets, and the service worker use the hosted path.

For a custom domain, configure the domain in Pages settings, add the DNS records GitHub specifies for that domain, and verify HTTPS after GitHub provisioned the certificate. Repeat the hosted smoke checks on the canonical URL. An Actions deployment gets its custom-domain configuration from Pages settings. [GitHub custom-domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
