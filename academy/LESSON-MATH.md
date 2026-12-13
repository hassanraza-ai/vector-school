# Check the launch lesson equations

The [preview authoring guidance](../ai-academy-plan/08-content-operations.md#math) specifies native MathML. The 15 lessons below use [EquationDetails](src/components/EquationDetails.astro) for optional notation. Start with the example in the main text. Opening a disclosure reveals symbol definitions, an equation and the calculation in words. The other nine launch lessons use ordinary counts, examples or decisions without an additional formula.

## Repeat the browser check

After [building and packaging the preview](CONTRIBUTING.md#contribute-to-the-academy-preview), run `node tests/lesson-math-browser.mjs` with Playwright Chromium installed. Set `ACADEMY_CHROMIUM_PATH` to use a local Chromium executable. The [test](tests/lesson-math-browser.mjs) opens the 17 disclosures using the keyboard with page scripts disabled, compares MathML structures, checks that the prose fits at 320 pixels and 200% reading size, and tries horizontal keyboard scrolling on wide formulas.

## Check the explanations with assistive technology

Use the [device and assistive technology checks](README.md#physical-devices-and-assistive-technology) on the packaged preview. Record the preview commit, lesson version, browser, screen reader, device and observed result in the [lesson review worksheet](src/pages/content-review-worksheet.md.ts). This acceptance check is pending.

1. Find each named disclosure by its summary and open it. Confirm the expanded state is announced. Read the definitions, navigate the expression, and check the worked example. Record any symbol, operator, limit or grouping that changes the meaning when spoken.
2. Use the questions below to check whether the prose alone also supports the calculation. Record confusing phrasing separately from problems navigating the equation.
3. Enlarge the text and check that both ends of a wide expression remain reachable. Return to the summary, close the disclosure and continue to the next exercise.

| Launch lesson | What should the learner be able to recover? |
|---|---|
| [F03 · Classifier](src/content/lessons/classifier-generalization.mdx) | Four correct out of five gives 80% accuracy. Which batch supplied the five? |
| [F04 · Forward pass](src/content/lessons/forward-pass.mdx) | With both units connected, why does a one-unit increase in the second activation lower the score by two? |
| [F05 · Convolution](src/content/lessons/convolution.mdx) | Which four pixel and weight pairs enter the sum? Why is the result 2? |
| [F06 · Embeddings](src/content/lessons/embedding-space.mdx) | Does the square root cover the whole sum? Why do differences of −3 and 4 give a distance of 5? |
| [F08 · Attention](src/content/lessons/attention-context.mdx) | Which value goes with each weight? Why does the output change from 7 to 4 after masking? |
| [M02 · Framing](src/content/lessons/frame-a-prediction.mdx) | Why do two misses cost 8 units and one false alarm cost 1? |
| [M04 · Regression](src/content/lessons/fit-a-first-model.mdx) | Can the learner distinguish the prediction from the observed target, then recover the two mean absolute errors of 1 and 6? |
| [M05 · Gradient descent](src/content/lessons/gradient-descent.mdx) | Which position supplies the slope? At rate 1.25, why does position 2 become −3? |
| [M06 · Grouped validation](src/content/lessons/estimate-generalization.mdx) | Why is the mean 0.7 and the width of the range 0.2? |
| [M07 · Classification](src/content/lessons/evaluate-classifier.mdx) | Which denominator gives 75% precision and which gives 60% recall? When is each undefined? |
| [M08 · Pipeline](src/content/lessons/build-a-pipeline.mdx) | With a training mean of 2 and standard deviation of 0.5, why does a reading of 3 become 2? |
| [M09 · Ensembles](src/content/lessons/compare-tree-ensemble.mdx) | Which model is subtracted from which? Why does the second fold show a loss of 0.03? |
| [M10 · Clustering](src/content/lessons/evaluate-clusters.mdx) | Why is the point’s silhouette 0.6 when the within-cluster mean distance is 2 and the nearest other cluster averages 5? |
| [M12 · Monitoring](src/content/lessons/plan-for-deployment-failures.mdx) | Why does 9 out of 60 trigger an investigation while 6 out of 60 does not? |
| [M13 · Service capstone](src/content/lessons/build-an-ml-service.mdx) | Why does pooled recall equal 37.5%? What does the displayed zero for precision mean when the model flags no cases? |
