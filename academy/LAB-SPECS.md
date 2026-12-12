# Launch lab specifications

Each lab targets one prediction and an independent transfer question in its lesson. The reading, controls, and assessment are available in the default 2D view. The optional scene tests a spatial or structural explanation using the same experiment data. A learner can skip directly to application. Settings and readings stay in the page when switching views or recovering from a graphics failure.

| Lab and prerequisite | Learning objective and misconception | What the scene adds | Equivalent evidence |
|---|---|---|---|
| [Gradient Descent Landscape](src/content/lessons/gradient-descent.mdx) · model fitting and loss | Predict how a rate change affects convergence. A zero gradient can be a saddle and a larger step can make loss increase. | Surface height shows loss on a logarithmic scale. Rotation reveals the steep walls of a ravine and where a trajectory crosses them. | Contours and the step table show the same positions and loss. Given widening oscillations, propose a smaller rate from the same starting point and compare the losses. |
| [Neural Network Builder](src/content/lessons/forward-pass.mdx) · training versus inference | Trace how an activation and output weight affect a score. Disconnecting a unit can increase or decrease the result. | Connected layers show which inputs reach a unit and which routes disappear when the unit is disconnected. Sphere size represents absolute activation or output. | A three-stage 2D diagram and the operation table show raw sums, activations, connections, and score. Calculate the output for fresh hidden sums after switching the activation. |
| [Convolution Explorer](src/content/lessons/convolution.mdx) · weights and sums | Calculate the signed response at one output cell. Stride moves a filter and padding supplies border values. Neither changes its weights. | The raised filter aligns each weight with its input pixel. The top and side views show that the highlighted patch moves over a fixed input. | The active input patch, output grid, and term table list the same pixel–weight products. Predict the response when only the negatively weighted side of a fresh patch is bright. |
| [Embedding Space](src/content/lessons/embedding-space.mdx) · representations | Compare neighbors across all coordinates and explain where projection hides differences. Overlap in a projection can conceal distance. | Rotating three plotted coordinates reveals some separation. A paired example still overlaps because its difference lies in the fourth coordinate. | The numbered 2D projection and distance table preserve the comparison. For fresh four-coordinate candidates, use the distances to explain which point is nearer. |
| [Attention Explorer](src/content/lessons/attention-context.mdx) · vectors and context | Predict how a query or mask changes token weights and the weighted sum. Masking removes a contribution and changes the remaining weights. | Links from one query node and bars show how influence fans out to keys. Height and thickness vary with the same numeric weights. | Bars and the table report the query, key, value, weight, and contribution. Compute the output for new weights and values. |

## Variables and reset

| Lab | Start and reset | Control and observe |
|---|---|---|
| Gradient Descent | Convex bowl, (2, 0), rate 0.25, momentum 0 on entry. Reset reruns the currently selected surface and settings from the selected start. | Compare rate choices from 0.02 to 1.25, momentum from 0 to 0.9, and four starting points across the bowl, saddle, and ravine. Step once or start and pause playback. Slow mode makes rapid crossings easier to inspect. |
| Neural Network | Inputs 1 and 2, ReLU, both hidden units connected. | Input sliders use integer steps from −3 to 3. Compare ReLU and linear, then disconnect the second hidden unit. Hold inputs fixed when comparing scores. |
| Convolution | Left–right filter, stride 1, no padding, output row 1 and column 2. | Select a filter, cell, stride 1 or 2, and optional one-cell zero border. Change one control and check each pixel × weight term before interpreting the output. |
| Embedding | Select Bus delay. Reset returns to that query. | Choose one of the fixed synthetic examples. Compare nearest full-distance neighbors with apparent neighbors in the projection. |
| Attention | Money context, later token masked. | Switch to River context with the mask held fixed, then test the later token with context held fixed. Read the total contribution from the weighted values. |

Experiment fields use labeled native controls. Tab moves between controls. Arrow keys work on sliders and selects, and Enter or Space activates buttons. The numeric alternatives use captions, labeled rows, surrounding instructions, and live readouts. No scene starts automatically. A stopped or failed scene leaves the tables and transfer check available.

## Performance and review

The scene bundle loads on request. The loading area shows the experiment goal and the current 2D representation in the reserved 3D viewport. Low, medium, and high quality cap pixel ratios at 1, 1.25, and 1.5. Scenes render on demand. The renderer registers the Three.js objects used by these labs and resizes with the viewport. The shared budgets are 150 KiB gzip for non-3D JavaScript and 500 KiB gzip for the scene bundle. Record actual loading measurements and device profile when collecting pilot evidence.

For the pilot, record whether the learner chose a scene, changed the intended variable, explained the result, completed a transfer item, or needed the fallback. Record the reason for fallback when observable. The preview runs the activity without sending experiment events to a service. Follow the [pilot guide](PILOT.md) for sharing and retention.

Keep independent accuracy, instructional, accessibility, and device-performance sign-offs as separate entries for each lab. Record the reviewer and date alongside the accepted commit. Use the same objective and transfer criteria across both views.

## Tensor Explorer candidate

Prerequisite: read an indexed row and column in a table. The observable goal is to name the three axes of a batch of grayscale images and predict whether an indexing expression selects one pixel, a single image, or a reading from every image. Use zero-based indices and the order image, row, column throughout. The practice batch contains two images with three rows and four columns each.

- Start and reset at image 0, row 0, column 0. Offer native selects for images 0–1, rows 0–2, and columns 0–3. Show the selected position, its value, and the values at the same position in both images. Keep the source tables available without script, and announce changes through one status element.
- Ask the learner to predict which coordinate stays fixed when changing the image. Then ask for a fresh pixel and a batch-wide reading at a new position. A successful explanation names the unchanged row and column and identifies which axis a colon keeps.
- In a 3D comparison, use two offset planes with the same labeled grids and numeric values as the tables. Highlight the selected cell and align the corresponding positions across planes. Keep navigation and scoring available outside the scene. Reuse on-demand rendering, the three existing pixel-ratio caps, and the equivalent table on graphics failure.
- Review whether the spatial view helps learners preserve the coordinate order on a fresh example. Apply the same answer and explanation criteria to both views. Keep study counts local and use the existing learning-event allowlist if the candidate becomes a curriculum lab. Record accuracy, pedagogy, accessibility, and performance reviews before accepting a new scene.

## Backpropagation Visualizer candidate

Use the [2D practice](src/pages/backpropagation.astro) after a forward pass and a gradient descent update. Ask the learner to trace both weight gradients, identify what blocks the hidden gradient, and compare the effect of a rate change from fixed weights.

- Input 2, target 4, and initial output weight 3 stay fixed. Start and reset at hidden weight 1 and rate 0.025. Offer hidden weights ±1 and rates 0.025 and 0.1. Apply both gradients from the same forward pass and report the loss before and after the update.
- For a scene comparison, make it possible to trace one gradient from loss through activation to a weight. Pair every highlighted edge with its numeric multiplier and keep the table and transfer task available. Use the same fresh example and check whether learners can find both gradients and explain the zero slope.
