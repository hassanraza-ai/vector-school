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

1. Build and package the combined preview with its default repository base path. The CI browser checks visit original fragment links, execute the workshop runner, and navigate to both schools on one origin.
2. Before configuring production, record the deployed source commit and current Pages setting, and keep a known-good artifact. Evaluate the release gates in the checklist and confirm with the maintainer that they can restore the prior Pages source.
3. After the release gates pass, configure the repository's Pages source to GitHub Actions and manually run **Academy preview and release** on `main`. The release requires lesson review records and passing build, browser, link, and Python checks. It uploads the contents of `academy/.preview/vector-school/`. The host supplies the outer `/vector-school/` prefix, and the artifact keeps the original entry point alongside `/academy/`. [GitHub Pages workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
4. Verify the academy home and pilot, 404, original bookmarks, same-origin backup archive, workshop execution, and starter downloads from the candidate host. Use `/vector-school/academy/` as the preview entry until the release decision.
5. To roll back, redeploy the recorded previous artifact or restore the branch-and-root Pages source to the known-good commit using the normal deployment workflow. Check old hash URLs and storage after the rollback. Avoid clearing site data during either operation.
