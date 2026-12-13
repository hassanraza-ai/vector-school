# Lab specifications

The launch section covers the five lesson scenes. [Seven expansion previews](#expansion-previews) have separate transfer tasks. The detailed audit follows scene implementation. Independent review assignments and sign-offs are pending.

Each launch lab targets one prediction and an independent transfer question in its lesson. The reading, controls, and assessment are available in the default 2D view. The optional scene tests a spatial or structural explanation using the same experiment data. A learner can skip directly to application. Settings and readings stay in the page when switching views or recovering from a graphics failure. Launch lab IDs match their lesson slugs. Gradient Descent is L2 and the other four labs are L1.

| Lab and prerequisite | Learning objective and misconception | What the scene adds | Equivalent evidence |
|---|---|---|---|
| [Gradient Descent Landscape](src/content/lessons/gradient-descent.mdx) · model fitting and loss | Predict how a rate change affects convergence. A zero gradient can be a saddle and a larger step can make loss increase. | Surface height shows loss on a logarithmic scale. Rotation reveals the steep walls of a ravine and where a trajectory crosses them. | The shaded loss map shows the path within its bounds. The step table reports positions and losses, including steps outside the map. Given widening oscillations, propose a smaller rate from the same starting point and compare the losses. |
| [Neural Network Builder](src/content/lessons/forward-pass.mdx) · training versus inference | Trace how an activation and output weight affect a score. Disconnecting a unit can increase or decrease the result. | Connected layers show which inputs reach a unit and which routes disappear when the unit is disconnected. Sphere size represents the magnitude of the input, activation, or score, capped for large values. | A three-stage 2D diagram and the operation table show raw sums, activations, connections, and score. Calculate the output for fresh hidden sums after switching the activation. |
| [Convolution Explorer](src/content/lessons/convolution.mdx) · weights and sums | Calculate the signed response at one output cell. Stride sets how far the filter moves between output cells and padding supplies border values. The selected filter keeps the same weights. | A raised filter moves over the fixed input. An oblique camera view shows the vertical alignment between a weight and its source position. | The input grid marks the active patch, the output grid marks the selected result, and the term table lists the pixel–weight products. Predict the response when only the negatively weighted side of a fresh patch is bright. |
| [Embedding Space](src/content/lessons/embedding-space.mdx) · representations | Compare neighbors across all coordinates and explain where projection hides differences. Overlap in a projection can conceal distance. | Rotating three plotted coordinates reveals some separation. A paired example still overlaps because its difference lies in the fourth coordinate. | The numbered 2D projection and distance table preserve the comparison. For fresh four-coordinate candidates, use the distances to explain which point is nearer. |
| [Attention Explorer](src/content/lessons/attention-context.mdx) · vectors and context | Predict how a query or mask changes token weights and the weighted sum. Masking removes a contribution and changes the remaining weights. | Links from one query node and bars show how influence fans out to keys. Height and thickness vary with the same numeric weights. | Bars and the table report the query, key, value, weight, and contribution. Compute the output for new weights and values. |

## Variables and reset

| Lab | Start and reset | Control and observe |
|---|---|---|
| Gradient Descent | Convex bowl, `(2, 0)`, rate `0.25`, momentum `0`, playback and Slow playback off. **Reset run** pauses playback and returns to step zero with zero velocity. It preserves the selected experiment settings and Slow playback. Changing the rate, landscape, start, or momentum also starts a fresh run. | Rates `0.02`, `0.05`, `0.1`, `0.25`, `0.5`, `0.75`, `1`, `1.25`. Momentum `0`, `0.3`, `0.5`, `0.6`, `0.9`. Landscapes Convex bowl, Saddle, Narrow ravine. Starts `(2, 0)`, `(1.6, −0.7)`, `(0, 0)`, `(0, 0.1)`. Step once or play at one step per 400 ms, or per second with Slow playback. The run stops at step 60, a loss above `10⁸`, or a nonfinite loss. |
| Neural Network | Inputs `1` and `2`, ReLU, both hidden units connected. **Reset network** restores these defaults. | Each input slider takes integers from `−3` through `3`. Select ReLU or Linear. Toggle **Connect hidden unit 2**. The output weight of hidden unit 2 stays at `−2` when connected. |
| Convolution | Left–right contrast, stride `1`, padding off, output row `1`, column `2`. **Reset filter** restores these defaults. | Select Left–right contrast, Top–bottom contrast, or Local brightness. Stride `1` or `2` and a one-cell zero border determine the output grid size, `3 × 3` or `2 × 2` without padding and `5 × 5` or `3 × 3` with padding. Rows and columns are numbered from `1` to the grid size. Changing stride or padding selects row `1`, column `1`. |
| Embedding | Bus delay. **Reset embedding** restores that query. | Select Bus delay, Train delay, Bus timetable, Park trail, Park map, or Rain plan. Their four-coordinate vectors are fixed. Compare full distances with distances using the first two coordinates. |
| Attention | Money context (`[0, 2]`), later token “loan” masked. **Reset attention** restores these defaults. | Select Money or River context (`[2, 0]`) while keeping the mask fixed. Then restore Money and toggle **Mask the later token “loan”**. Token keys and scalar values stay fixed in each comparison. |

Experiment fields use labeled native controls. Tab moves between controls. Arrow keys work on sliders and selects, Space toggles checkboxes, and Enter or Space activates buttons. Touch users use the same controls and can expand the lab when the browser supports full screen. The full-screen button regains focus on exit. Taking the application link from full screen exits the lab and focuses the application. The 3D camera moves in response to the angle slider, `0°–360°` in `1°` steps (default `43°` in lessons and `67°` in previews), and the distance slider, `5–12` in `0.5` steps (default `8`). Gradient playback starts paused and can be paused or advanced one step at a time. The Gradient status readout pauses announcements during playback. The numeric alternatives use captions, labeled rows, descriptions, and status readouts. The **Use the 2D map** button and **Go to the application check** link are available in the 3D view. If graphics fail while a camera or quality control has focus, focus returns to the view button. [Lab frame](src/components/LabFrame.tsx) · [View and fallback](src/components/LabViewport.tsx) · [Gradient controls](src/components/GradientLab.tsx)

## Scene labels and readings

Each scene exposes a screen-reader image name and accompanying visible guidance. The surrounding HTML carries exact coordinates, names, and values. The WebGL geometry uses position, connections, shading, and size. The attention scene also uses Drei to place visible token names above the bars as the camera moves.

| Lab | Scene cues and accompanying labels |
|---|---|
| Gradient Descent | The image name identifies the selected landscape and explains that height represents loss. A dark line traces in-bounds steps and an amber sphere marks the current in-bounds step. The 2D map labels `Parameter x` and `Parameter y`. Both views use the `Step`, `x`, `y`, and `Loss` table. |
| Neural Network | The scene description identifies input, hidden, and output layers. Green inputs connect through brown hidden nodes to the amber score. Disconnection hides hidden unit 2 and its wires. The operation table labels the units and preserves signs and numbers that sphere size alone cannot express. |
| Convolution | The image name describes the raised filter over the image cells. Amber weights are positive and dark brown weights are negative. For padding positions, the weights can extend past the base image. The table labels those positions `Padding` and gives their zero values. The active patch and selected response carry asterisks in the 2D grids. |
| Embedding | The 3D view plots dimensions 1 and 2 on the floor and dimension 3 vertically. It groups points that share all three plotted coordinates. A larger amber point marks the selected group. The 2D figure numbers groups and names them in a legend. The distance table names both the selected item and its neighbors and lists their four-coordinate vectors. |
| Attention | The image description and on-scene labels identify `river`, `money`, `bank`, and `loan`. The query is a sphere. Bar height and link thickness increase with weight. Masking grays the baseline bar and hides its link. The labeled 2D bars and the table identify tokens individually and show the mask state and contributions. |

[Scene definitions and image names](src/components/LabScenes.tsx) · [2D loss axes](src/components/GradientPlot.tsx)

## Prediction, observation, and independent application

Ask for a prediction before changing the control. Keep other settings fixed, then ask for an explanation that cites a measured result. The authored application check scores the answer choice on a fresh example. For a facilitated check, also ask the learner to show the calculation or reasoning independently, using the same criteria in both views. [Objective evidence register](src/lib/objective-evidence.ts) · [Foundations lab questions](src/lib/foundations-questions.ts)

| Lab | Prediction, observation, and explanation | Independent application and success condition |
|---|---|---|
| Gradient Descent | Predict how a larger rate changes the first two updates. Isolate the rate and cite the loss and position sequences when explaining divergence. The [worked 2D exercise](#worked-2d-exercise) gives the sequences and the momentum and saddle checks. | `gradient-transfer-1` asks for a diagnostic comparison in a forecasting case. Select a lower rate from the same start and explain how matching runs isolate step size. The worked exercise gives the fresh loss sequence and expected evidence. |
| Neural Network | Predict what a raw sum of `−1` passes through ReLU and Linear. Keep inputs at `1` and `2`. Read sums `3` and `−1`, then scores `3` for ReLU, `5` for Linear, and `3` after disconnecting unit 2 with Linear active. Explain that `−2 × (−1)` adds `2`, while ReLU passes `0`. | `network-transfer-1` gives sums `4` and `−2`. Select the score change from `4` to `8`. Show that ReLU turns the second sum into zero and Linear makes the second unit contribute `−2 × (−2) = 4`. |
| Convolution | Predict which side must be brighter for a positive left–right response. At row `1`, column `2`, the same patch `[[1, 0], [1, 0]]` gives `2` under Left–right contrast and `0` under Top–bottom contrast. Explain how the products `1 + 0 + 1 + 0` become `1 + 0 − 1 + 0` when the filter changes. | `convolution-transfer-1` gives a fresh patch with both left pixels dark and right pixels bright. Select `−2`. Show the four aligned products and attribute the negative sign to the two bright pixels on the negatively weighted side. |
| Embedding | Predict whether overlapping points are also nearest across all four coordinates. For Bus delay, the table gives Bus timetable distances `0.00` in 2D and `3.00` in full space. Train delay has distances `0.35` and `0.43`. Explain why the fourth coordinate keeps the overlap in the 3D view and why Train delay is the nearer neighbor. | `embedding-transfer-1` gives query `[1, 1, 0, 2]` and candidates `[1, 1, 0, 0]` and `[1, 2, 0, 2]`. Select the second candidate. Identify the dimensions that differ and compare full distances `2` and `1`. |
| Attention | Predict which token gains weight with the River query. With “loan” masked, the largest weight switches from “money” to “river” (both `77%` in their respective runs), and the output moves from `2.55` to `5.45`. Restore Money and unmask “loan” to see it become largest at `76%` with output `6.69`. Explain how the query changes the key matches and how masking removes one contribution and renormalizes the other weights. Values remain fixed. | `attention-transfer-1` gives weights `0.75` and `0.25` for values `4` and `0`. Select `3`. Show the weighted sum `0.75 × 4 + 0.25 × 0 = 3`. |

## Gradient Descent vertical slice paper review

Review `gradient-descent` v0.1.2 at `lessons/gradient-descent/#practice` under the academy base path. It follows `fit-a-first-model` in the Optimization module. The lab targets `diagnose-divergence`. Open its designated application item via `lessons/gradient-descent/?apply=gradient-transfer-1#application`. The original school's `#lesson/descent/experiment` uses a bowl with ridges and clips coordinates at ±2. The preview carries forward the controlled comparison of step sizes and uses a simple bowl, a saddle, and a narrow ravine. [Authored lesson](src/content/lessons/gradient-descent.mdx) · [Prerequisite lesson](src/content/lessons/fit-a-first-model.mdx) · [Optimization module](src/content/modules/optimization.md) · [Original lesson source](../curriculum.js#L143) · [Original calculation and route mapping](LEGACY-MIGRATION.md#calculation-checks-for-the-launch-lessons)

### Materials for review

| Decision | Artifacts |
|---|---|
| Lesson template | [Frontmatter template](../ai-academy-plan/templates/lesson.yaml) · [Lesson body template](../ai-academy-plan/templates/lesson.mdx) · [Authoring guidance](CONTRIBUTING.md#add-a-lesson) · [Rendered lesson structure](src/pages/lessons/%5Bid%5D.astro) |
| Content schemas | [Astro collections](src/content.config.ts) · [Lab and curriculum cross-references](src/lib/curriculum.ts) · [Assessment item types](src/lib/assessment-item.ts) · [Assessment validation](src/lib/assessment-validation.ts) |
| Design tokens and component inventory | [Design system](../ai-academy-plan/02-ui-ux-system.md#5-design-system) · [Component inventory](../ai-academy-plan/02-ui-ux-system.md#component-inventory) · [Implemented styles and tokens](src/styles/global.css) · [Practice shell](src/components/LessonPractice.tsx) · [Lab frame](src/components/LabFrame.tsx) · [Viewport and fallback](src/components/LabViewport.tsx) · [Assessment component](src/components/KnowledgeCheck.tsx) |
| Assessment rules | [Item and mastery rules](../ai-academy-plan/06-assessment-and-credentials.md#3-item-writing-standards) · [Actual recall, application, and review items](src/lib/gradient-questions.ts) · [Objective evidence and criteria](src/lib/objective-evidence.ts) · [Guest mastery and review logic](src/lib/progress-model.ts) |
| First lab spec | [Planning brief](../ai-academy-plan/03-interactive-3d-lessons.md#10-example-lab-brief-gradient-descent-landscape) · [Implemented controls and readings](src/components/GradientLab.tsx) · [2D loss map](src/components/GradientPlot.tsx) · [3D surface](src/components/LabScenes.tsx) · [Optimizer](src/lib/gradient-descent.ts) |

### Worked 2D exercise

1. **Check prerequisites and predict.** Lower loss is better under the same loss function. If moving right locally raises loss, try a small move left. On the convex bowl at `(2, 0)` with momentum zero, predict that rate `0.25` will lower loss and rate `1.25` will cause larger crossings and rising loss. With `y = 0`, the update is `x ← x − η × 2x` and loss is `x²`. [Lesson and worked example](src/content/lessons/gradient-descent.mdx) · [Prediction and reflection prompts](src/components/GradientPractice.tsx)
2. **Finish the partially worked case.** At rate `0.75`, subtract `0.75 × 4 = 3` from `2` to get `−1`. Loss falls from `4` to `1` even though the step crosses zero. A second step lands at `0.5` with loss `0.25`. Smaller crossings and falling losses support continued progress. [Partially worked exercise](src/content/lessons/gradient-descent.mdx#finish-an-update-at-a-different-rate)
3. **Run the controlled comparison.** In the default 2D view, step twice for each rate. Changing the rate starts a fresh run from `(2, 0)`. At `0.25`, the x readings are `2 → 1 → 0.5` and losses are `4 → 1 → 0.25`. At `1.25`, they are `2 → −3 → 4.5` and `4 → 9 → 20.25`. The latter crossings get larger as loss increases. The disclosure beneath the lab supplies both loss sequences without requiring the interactive run. [Controls and step table](src/components/GradientLab.tsx) · [Text alternative](src/components/GradientPractice.tsx)
4. **Check the other lesson objectives.** Reset at rate `0.25`. With momentum `0.5`, the first update still reaches `x = 1` because initial velocity is zero. The second update combines `−0.5` from the gradient and `−0.5` from the previous step, reaching `x = 0` with loss `0` on this bowl. With momentum zero, the second step reaches `0.5` with loss `0.25`. On the saddle with momentum zero, `(0, 0)` stays at loss `1`. Nearby `(0.1, 0)` is uphill with loss `1.01`, while `(0, 0.1)` is downhill at about `0.990`. From that nudge, one step at `0.25` reaches about `(0, 0.150)` with loss `0.978`. The two directions establish why the stationary start is a saddle. [Optimizer tests](tests/gradient-descent.test.mjs) · [Objective evidence](src/lib/objective-evidence.ts)
5. **Retrieve, apply, and reflect.** In `gradient-recall-1`, `4 → 1 → 0.25` shows progress over those steps. For independent application, `gradient-transfer-1` gives a forecasting model with losses `2 → 5 → 12 → 31` and repeated valley crossings. Restart with the same parameters and data, lower only the rate, and compare losses at matching steps. Smaller crossings and declining losses would support the step-size diagnosis. The authored check scores the experiment choice. The paper explanation also asks why holding variables fixed matters. During reflection, use the two runs to explain why step size and the loss sequence are the first things to inspect. In the preview, a correct recall item and a correct application item earn lesson mastery and schedule a review for the next day. [Recall, application, and feedback](src/lib/gradient-questions.ts) · [Mastery and review rules](src/lib/progress-model.ts)

### Equivalence evidence and limits

Both views consume the same computed trajectory. The rate, momentum, playback, readout, table of up to eight recent steps, and application check sit outside the view switch. The 2D map shades loss in parameter space. The optional 3D scene adds a rotatable surface with height `0.55 × ln(1 + loss)`. Both views are bounded at ±2.5 per parameter. At rate `1.25`, the first two updates leave the display bounds, so the table and text carry the evidence for those crossings. WebGL fallback restores the map while preserving the run. [2D map](src/components/GradientPlot.tsx) · [3D scene](src/components/LabScenes.tsx) · [Shared state and table](src/components/GradientLab.tsx) · [Fallback handling](src/components/LabViewport.tsx)

Existing browser checks compare readings across view switches, force WebGL context loss, and compare exported mastery and review evidence from fresh 2D and 3D sessions. The paper walkthrough and those checks cover numerical and assessment equivalence. Learner comprehension, the learning effect of rotation, and usability on physical devices require separate evidence. Maintainer approval of the authoring and design materials and independent reviews for accuracy, instruction, accessibility, and device performance remain open. Record the reviewer, date, and accepted commit when each review is complete. [Browser checks](tests/browser-smoke.mjs) · [Recorded vertical slice checks](../ai-academy-plan/REVAMP-CHECKLIST.md#2-build-a-complete-vertical-slice) · [Presentation comparison protocol](PILOT.md#gradient-descent-presentation-comparison)

## Performance and review

The scene bundle loads on request. The loading area shows the experiment goal and current 2D representation in the reserved 3D viewport. Low, Medium (default), and High quality cap device pixel ratios at `1`, `1.25`, and `1.5`, respectively. Scenes render on demand. The renderer registers the Three.js objects used by these labs and resizes with the viewport. A failed WebGL 2 probe, scene load or render failure, or lost WebGL context returns the learner to the same run in 2D. The shared budgets are 150 KiB gzip for non-3D JavaScript and 500 KiB gzip for the scene bundle. Record actual loading measurements and the device profile when collecting pilot evidence. [Loading, quality, and fallback](src/components/LabViewport.tsx) · [Renderer](src/components/LabScenes.tsx)

### Cold scene measurements

An isolated development snapshot on 2026-12-12 used the lab portion of the [mobile profile](tests/mobile-performance.mjs). One cold load per scene ran on Chromium 151.0.7922.34 with SwiftShader, a 390 × 844 viewport, device scale factor 2, 4× CPU slowdown, 150 ms latency and 1,600/750 kbps down/up. The local server delivered uncompressed scripts. The interval starts when the learner requests 3D and ends when the canvas acquires its rendering dimensions. It does not measure a completed first frame or real device responsiveness.

| Lab ID | Click to sized canvas (ms) | Lazy scripts (bytes) |
|---|---:|---:|
| `gradient-descent` | 4,492 | 721,902 |
| `forward-pass` | 4,672 | 723,055 |
| `convolution` | 4,911 | 722,390 |
| `embedding-space` | 4,914 | 722,382 |
| `attention-context` | 4,454 | 723,055 |
| `tensor-explorer` | 4,864 | 723,055 |
| `backpropagation` | 4,799 | 722,666 |
| `decision-boundary-practice` | 5,241 | 723,055 |
| `pca-playground` | 5,230 | 723,055 |
| `bias-variance` | 4,935 | 723,055 |
| `bayesian-updating` | 4,580 | 723,055 |
| `clustering` | 4,658 | 723,055 |

The isolated build measured 185.1 KiB gzip for 3D against the 500 KiB budget. Uncompressed delivery exceeded 500 KiB on every route. The current reading, table and application check stay available during that delay. Repeat the measurements on the hosted build and physical devices before performance sign-off.

### Local study events

The opt-in study log stores event counts in the browser. Participants can choose to download and share aggregated counts. Each lab event has exactly the fields below. The five launch IDs are `gradient-descent`, `forward-pass`, `convolution`, `embedding-space`, and `attention-context`. The seven other allowed IDs appear in the expansion table below. [Event schema](src/lib/study-events.ts) · [Consent, aggregation, and sharing](PILOT.md#optional-study-counts)

| Event (`name`) | Other fields | When it is counted |
|---|---|---|
| `interactive_started` | `labId` | First tracked control interaction for the lab on this page. |
| `interactive_interaction` | `labId`, `control` (`view`, `step`, `reset`, `playback`, `experiment`) | View switches, camera and quality changes count as `view`. Slow playback counts as `playback`. Experimental variables count as `experiment`. Only the category is recorded. |
| `lab_application_attempted` | `labId`, `success` (boolean) | Each scored attempt at the designated application, including direct skips. Opening a worked answer does not score an attempt. |
| `interactive_completed` | `labId`, `success` (boolean) | First scored application after changing an experimental variable or stepping or playing the optimizer on that page. Success means that answer was correct. Camera, view, quality, slow mode, reset and skip alone cannot qualify. Further attempts leave the first completion unchanged. |
| `fallback_opened` | `labId`, `reason` (`unavailable`, `load-failure`, `context-lost`) | A graphics failure returns the learner to 2D. Voluntary view switches use the `view` control category. |

Only the five lesson labs also record the lesson’s `quiz_attempted` event. Preview transfer choices, predictions and explanations stay out of the lab events. The phase used for completion lives on the page and resets on reload. Retries, worked answers and repeated visits mean these counts cannot establish unaided understanding or unique learner totals. A facilitator records the chosen view, specific change, explanation and unaided answer separately. [Control and completion events](src/components/lab-events.ts) · [Lesson applications](src/components/LessonPractice.tsx) · [Preview applications](src/components/PreviewTransfer.astro) · [Facilitator protocol](PILOT.md#record-evidence)

### Reviewer assignments and sign-offs

The project lead is accountable for lab release under the launch ownership plan. Reviewer names and time commitments remain pending for all twelve labs. Use version history to identify the author of the revision under review. Assign an independent subject-matter reviewer for accuracy, an instructional reviewer for the prediction and transfer criteria, an accessibility reviewer for the equivalent interaction and readouts, and a performance reviewer for physical devices and fallback. Use the review worksheet to record the lab ID, version, reviewer, date, evidence, and accepted preview commit for each sign-off. [Launch ownership record](../ai-academy-plan/13-risks-team-and-cost.md#launch-ownership-and-review-record) · [Review worksheet workflow](CONTRIBUTING.md#report-or-review-a-change)

| Lab | Accuracy | Instruction | Accessibility | Device performance |
|---|---|---|---|---|
| Gradient Descent Landscape | Pending | Pending | Pending | Pending |
| Neural Network Builder | Pending | Pending | Pending | Pending |
| Convolution Explorer | Pending | Pending | Pending | Pending |
| Embedding Space | Pending | Pending | Pending | Pending |
| Attention Explorer | Pending | Pending | Pending | Pending |

## Expansion previews

The [seven previews](src/pages/labs.astro) have scored practice checks and optional local counts. They confer no mastery and stay outside the randomized launch study. Each ID matches its standalone page slug. The proposed levels describe difficulty. Selection remains provisional until independent review and learner testing.

Each comparison starts in 2D with labeled native controls, a status readout and a table. Reset restores the listed experiment settings while keeping camera preferences. Change one setting using Tab and arrow keys or touch. Each scene has a text guide as its accessible name, and uses the same camera controls, quality caps, on-demand renderer, fallback and budgets described above. During loading, the viewport shows the objective and the current numerical reading. There is no automatic movement or narration. The application link, radio choices, feedback and worked solution work independently of the graphics. Without JavaScript, compare the printed cases and check your reasoning against the worked solutions.

| Lab ID and proposed level | Misconception to look for | Independent evidence before opening the worked answer |
|---|---|---|
| `tensor-explorer` · L1 | A colon always selects rows. | Find pixel 2 and read [9, 1, 2] across the three images. Name the two coordinates held fixed. |
| `backpropagation` · L2 | A positive loss always produces a nonzero weight gradient. | Compute hidden gradient 18 and output gradient 9. Identify the zero rectifier slope as the block on the hidden branch. |
| `decision-boundary-practice` · L2 | A lower signed score always means a nearer point. | Predict Differ at −6 and Agree at 2. Compare absolute values and identify zero as a tie. |
| `pca-playground` · L2 | Flipping an axis changes the variance captured. | Pick z at 50% and explain why sign reversal preserves squared scores. |
| `bias-variance` · L2 | An unbiased predictor always has the least error. | Explain why B has zero bias while A wins on mean squared error, 1 versus 4. |
| `bayesian-updating` · L3 | The flag rate among faults equals the fault rate among flags. | Obtain 16/25 from the new counts and justify the denominator. |
| `clustering` · L2 | A change of feature units cannot change an assignment. | Show the new query moves from A to B when scaling the third feature. Explain why uniform scaling keeps A. |

For every row, record a prediction, the changed variable and before/after readings, the causal explanation, and the unaided application separately. Use a fresh equivalent example if the learner has seen the solution. If the control works but the reasoning fails, ask which value or relation was hard to interpret. Compare the same task using the table, revise the cue or explanation, and retest with another example before accepting the scene. The automated score checks the selected explanation only.

[Shared calculations](src/lib/preview-models.ts) · [Four comparison activities](src/lib/preview-experiments.ts) · [Numerical checks](tests/preview-labs.test.mjs) · [Browser checks](tests/preview-labs-browser.mjs). After packaging, run `node tests/preview-labs-browser.mjs` for Chromium and add `--webkit` for the mobile WebKit fallback. The Chromium checks cover the three quality levels, failed downloads, live context loss, keyboard and touch interaction, focus recovery, automated accessibility, scoring and opt-in counts. Both browsers test the static alternative and 320 px recovery without WebGL. The [mobile test](tests/mobile-performance.mjs) records all twelve cold scene loads. Emulation cannot establish physical Android or iOS Safari performance.

| Candidate | Accuracy | Instruction | Accessibility | Device performance |
|---|---|---|---|---|
| Tensor Explorer | Pending | Pending | Pending | Pending |
| Backpropagation | Pending | Pending | Pending | Pending |
| Decision Boundary | Pending | Pending | Pending | Pending |
| PCA | Pending | Pending | Pending | Pending |
| Bias–Variance | Pending | Pending | Pending | Pending |
| Bayesian Updating | Pending | Pending | Pending | Pending |
| Clustering | Pending | Pending | Pending | Pending |

## Tensor Explorer candidate

Prerequisite: read an indexed row and column in a table. The observable goal is to name the three axes of a batch of grayscale images and predict whether an indexing expression selects one pixel, a single image, or a reading from every image. Use zero-based indices and the order image, row, column throughout. The practice batch contains two images with three rows and four columns each.

- Start and reset at image 0, row 0, column 0. Offer native selects for images 0–1, rows 0–2, and columns 0–3. Show the selected position, its value, and the values at the same position in both images. Keep the source tables available without script, and announce changes through one status element.
- Ask the learner to predict which coordinate stays fixed when changing the image. Then ask for a fresh pixel and a batch-wide reading at a new position. A successful explanation names the unchanged row and column and identifies which axis a colon keeps.
- The 3D comparison uses two stacked grids. Labels give the two aligned values from the tables. Highlight the selected cell and align the corresponding positions across planes. Keep navigation and scoring available outside the scene. Reuse on-demand rendering, the three existing pixel-ratio caps, and the equivalent table on graphics failure.
- Review whether the spatial view helps learners preserve the coordinate order on a fresh example. Apply the same answer and explanation criteria to both views. Use the same local study allowlist as the other previews. Record accuracy, pedagogy, accessibility, and performance reviews before accepting a new scene.

## Backpropagation Visualizer candidate

Use the [practice](src/pages/backpropagation.astro) after a forward pass and a gradient descent update. Ask the learner to trace both weight gradients, identify what blocks the hidden gradient, and compare the effect of a rate change from fixed weights.

- Input 2, target 4, and initial output weight 3 stay fixed. Start and reset at hidden weight 1 and rate 0.025. Offer hidden weights ±1 and rates 0.025 and 0.1. Apply both gradients from the same forward pass and report the loss before and after the update.
- Follow the branches from prediction error to activation and weight gradients. Compare the loss bars from one step. Pair every highlighted edge with its numeric multiplier and keep the table and transfer task available. Use the same fresh example and check whether learners can find both gradients and explain the zero slope.

## Decision Boundary Lab candidate

Use the [practice](src/pages/decision-boundary-practice.astro) after a learner can identify a model’s input features and predicted class. The learner explains why a line cannot separate the four original points, then calculates the class and distance from a fixed plane after adding a feature.

- Start and reset with each point’s third coordinate at zero. Change only the third feature, from zero to the product of the two original coordinates. Keep the classifier’s score equal to the third coordinate and the boundary at zero. The 2D diagram and table identify each point, and the static table shows both states without JavaScript.
- Before changing the control, ask which pair will move above the plane. Afterward, ask the learner to cite the scores and explain why the label pairs move in opposite directions. A fresh transfer case checks prediction, relative distance, and what happens when a point lies on the plane.
- The 3D view keeps the original coordinates and the boundary plane fixed and moves the points above or below them. Provide keyboard and touch camera controls and keep the numerical table and transfer task available. Compare both views on the same transfer criteria before investing in a reviewed scene.

## PCA Playground candidate

- Start after coordinates and squared distances. Predict which rotation of a line through a centered cloud captures more variance. Choose 90° (reset), 60°, 45°, 30° or 0° from x toward y.
- Spheres, projected cubes and perpendicular links show the part discarded by compression. Compare signed scores and squared distances in the table. The retained share rises from 2/10.5 to 8/10.5 while vertical variation is always lost.
- To pass, pick z for uncorrelated axes with variances 2, 3 and 5. Explain why reversing the axis reverses signs while keeping 50% of variance.

## Bias–Variance Tightrope candidate

- Start after means and squared errors. Predict whether matching the true mean suffices. Set model flexibility to low (reset), medium or high. Only the family of predictions changes, with three equally probable training sets and a fixed response mean of 5.
- Pair prediction and reference heights across training sets to distinguish spread from systematic offset. The table gives predictions and squared errors, with mean, squared bias, variance and mean squared error in the readout. Medium and high both have zero bias but their variances differ by a factor of 16.
- For a fresh response mean of 8, identify the zero-bias model and explain why predicting 7 consistently gives lower mean squared error than alternating between 6 and 10.

## Bayesian Updating candidate

- Start after percentages. Vary the prior fault rate across 1% (reset), 5%, 10%, 25% and 50%. Predict when most flags indicate faults, holding the conditional flag rates fixed.
- Compare the batch and the flagged subgroup along the depth axis, split by condition. Heights use square roots for small counts. Use the table’s exact counts for the conditional fraction. At 10% prior, 90 true and 90 false alarms make a flag equally likely to represent either condition.
- For a fresh detector, explain why 16 true flags among 25 flags give 64%, distinct from the 80% flag rate among faults.

## Nearest-centroid clustering candidate

- Start after Euclidean distances. Set the third-feature multiplier to 1 (reset), 0.5, 1.5 or 2. Predict when scaling all third coordinates changes the nearest center in a k-means assignment step.
- The linked query and centers show which gap is vertical. The thicker link marks the nearer center. The table gives transformed coordinates and distances. B remains at √8 while A changes from √5 to √17 when the scale doubles.
- For a new query (0, 1, 2), justify the switch from A to B with distances and explain why scaling every coordinate uniformly would preserve the original choice.
