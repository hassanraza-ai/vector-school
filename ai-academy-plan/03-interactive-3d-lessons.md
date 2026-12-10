# 03 — Interactive 3D Lessons

## 1. Purpose

3D is used to make abstract structure tangible: vector spaces, optimization landscapes, network graphs, attention, convolution, and environments. It is not used as decoration.

## 2. Decision framework

Use 3D when **all** of the following are true:

1. The concept has spatial, structural, or dynamic properties.
2. Manipulation reveals something a static diagram cannot.
3. The interaction supports a specific learning objective.
4. A 2D fallback can preserve the core learning.
5. The performance cost is acceptable on mid-tier mobile.

Do **not** use 3D for:

- Definitions
- Tool lists
- Linear workflows better shown as a diagram
- Content where interaction cost exceeds conceptual benefit

## 3. Lesson pattern: Predict → Manipulate → Observe → Explain → Check

1. **Predict:** ask what will happen before interaction.
2. **Manipulate:** learner changes one variable at a time.
3. **Observe:** visual and numeric response.
4. **Explain:** learner writes or selects a causal explanation.
5. **Check:** retrieval or transfer question.

Design rules:

- One variable at a time.
- Reset and slow-motion controls.
- Annotated axes, vectors, labels.
- “What am I looking at?” overlay.
- Numeric readouts alongside visuals.
- 2D diagram or data table fallback.
- Keyboard and text alternatives.
- Never require 3D interaction to pass a module.

## 4. 3D lab catalog

| # | Lab | Concept | Interaction | Why 3D | Level |
|---|---|---|---|---|---|
| 1 | Tensor Explorer | Shapes, broadcasting, matmul | Reshape blocks, animate dot products | Arrays have spatial structure | L1 |
| 2 | Gradient Descent Landscape | Loss surfaces, LR, momentum | Drag a ball, change LR/momentum | Optimization is a landscape | L2 |
| 3 | Neural Network Builder | Layers, activations, forward pass | Add/remove layers, watch activations | Architecture as structure | L1 |
| 4 | Backpropagation Visualizer | Chain rule, gradients | Reverse-highlight error flow | Directional flow through a graph | L2 |
| 5 | Convolution Explorer | Kernels, stride, padding | Slide a 3D kernel over an image | Local spatial operation | L2 |
| 6 | Attention Explorer | Q/K/V, attention weights | Rotate token vectors, see beams | Relationships in vector space | L3 |
| 7 | Embedding Space | Similarity, clustering | Fly through 3D PCA/UMAP | Semantic neighborhoods | L2 |
| 8 | Decision Boundary Lab | Margins, kernels | Rotate 3D scatter, lift points | Separability and kernel trick | L2 |
| 9 | PCA Playground | Variance, components | Rotate point cloud, project | Principal directions | L2 |
| 10 | Bias–Variance Tightrope | Under/overfitting | Adjust complexity, see fit and error | Trade-off as a surface | L2 |
| 11 | RL Gridworld | States, actions, rewards, policy | Move agent, view value heatmap | Spatial decision-making | L3 |
| 12 | Bayesian Updating | Priors, likelihood, posterior | Adjust distributions, watch belief shift | Distribution geometry | L3 |
| 13 | Diffusion Trajectory | Noise → data | Scrub denoising steps | Gradual transformation | L3 |
| 14 | RAG Pipeline | Retrieval, embeddings, generation | Follow a query through the pipeline | Multi-stage data flow | L3 |
| 15 | Transformer Block Exploded View | Attention, FFN, residuals | Explode/collapse block | Structural understanding | L3 |
| 16 | Quantization / Pruning | Model compression | Remove bits/weights, see size vs accuracy | Physical intuition | L4 |

### MVP selection (5 labs)

1. Gradient Descent Landscape
2. Neural Network Builder
3. Convolution Explorer
4. Embedding Space
5. Attention Explorer

These cover optimization, architecture, vision, representation, and transformers — the spine of modern AI.

## 5. Lab specification template

Every lab must define:

```
Name:
Learning objective:
Misconception targeted:
Prerequisites:
Scene description:
Controls:
Variables and ranges:
Success condition:
Explanation prompts:
Numeric readouts:
2D fallback:
Accessibility notes:
Performance budget:
Analytics events:
Author and reviewer:
```

## 6. Technical architecture

### Stack

- React Three Fiber (`@react-three/fiber`)
- `@react-three/drei` for controls, helpers, text
- Three.js
- Zustand for local lab state (optional)
- D3 or simple math utilities for scales

### Performance

- Lazy-load each lab with dynamic import.
- Show poster image and learning objective while loading.
- `frameloop="demand"` or pause when off-screen.
- Draco or meshopt compression.
- Low-poly geometry; instancing for repeated objects.
- Cap device pixel ratio at 1.5–2.
- Adaptive quality tiers: high, medium, low.
- Avoid post-processing bloom/shadows unless essential.
- Test on low-end Android and iOS Safari.

### Rendering rules

- Prefer simple primitives over imported models.
- Keep text legible: use HTML overlays for labels where possible.
- Use colorblind-safe palettes.
- Provide numeric readouts for every visual encoding.
- Do not rely on hover-only interactions; support tap and keyboard.

## 7. Accessibility

Each lab must include:

- A 2D SVG or canvas diagram with the same variables.
- A data table or text summary of outputs.
- Keyboard controls documented in the UI.
- Screen-reader description of the scene and current state.
- Reduced-motion mode.
- A “skip interactive” path that still allows mastery.
- Captions/transcripts for any narration.

## 8. Evaluation

- A/B test 3D vs 2D for the same objective.
- Measure transfer, not just enjoyment.
- Delayed test at 7 days.
- Track interaction patterns: time to first action, resets, hint use.
- Record performance and fallback rates.
- Publish results, including null or negative findings.

## 9. Production workflow

1. Write the learning objective and misconception.
2. Sketch the 2D fallback first.
3. Define variables, ranges, and success condition.
4. Build a low-fidelity prototype.
5. Test with 3–5 learners.
6. Build the 3D scene.
7. Add accessibility and performance tiers.
8. SME review for correctness.
9. Instructional review for alignment.
10. Publish with analytics and a feedback link.

## 10. Example lab brief: Gradient Descent Landscape

**Objective:** Explain how learning rate and momentum affect convergence, and diagnose divergence.

**Misconception:** “A larger learning rate always learns faster.”

**Scene:** A 3D loss surface with a ball representing parameters. Trajectories leave a trail.

**Controls:**

- Learning rate slider (log scale)
- Momentum slider
- Start position picker
- Step / play / reset
- Surface selector: convex, saddle, ravine

**Success condition:** Learner finds a stable learning rate, explains divergence at high LR, and identifies a saddle point.

**Explanation prompts:**

- “Why did the ball overshoot?”
- “What does momentum change?”
- “Where would a smaller learning rate help?”

**2D fallback:** Contour plot with the same trajectory and numeric loss values.

**Analytics:** `lab_started`, `variable_changed`, `run_finished`, `explanation_submitted`, `fallback_opened`.
