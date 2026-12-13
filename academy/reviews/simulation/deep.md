# Deep learning subject review

**GPT-6.3 Astra medium simulated review** of Vector School baseline `af8dd72`. Independent reviewer roleplay only. No human approval.

I checked all 31 `src/content/lessons/<ID>.mdx` examples against their practice answers, reviewed keyed lesson and module questions, available placement questions and written examples, and compared project briefs with starter behavior. I found no incorrect numerical answer key. The main gap is which skills the cumulative checks sample.

| Lesson ID | Reviewed detail and finding |
| --- | --- |
| trace-image-axes | Row 2, column 5 maps to 21, or 42 after transposition. Tensor Explorer’s matching slice gives [7, 5]. |
| reproduce-logits | Rectification leaves [2, 0]. Natural-log loss rises from 0.127 to 0.693 on the zeroed output path. |
| check-gradients | Fresh and accumulated gradients give weights 0.68 and 0.48. The stale step actually beats the fresh one here, with losses 0.0008 and 0.0648. Add a harmful case to support the opening warning. |
| compare-loss-curves | Replayed seed 42. Both validation counts reach 32/32, with plain and penalized predictive losses 0.03693 and 0.11682. |
| fit-image-filters | Cross-correlation gives 7. Four 3×3 filters learn 40 parameters. Removing pooling changes the linear layer from 74 to 290 parameters. |
| inspect-batch-errors | At ten epochs both seeds score 26/32 against 32/32. Ask learners to compare mistake IDs when totals tie. |
| shape-attention | Scaling by √2 gives first weight 0.804 and output 3.17. Six queries and four keys still produce 24 scores when value width doubles. |
| test-causal-masks | The middle output stays 3 while the final output changes from 5 to 35. Perturb a forbidden key too, since changing values alone misses normalization leaks. |
| profile-inference | The benchmark includes conversion and excludes scoring. The 1,074 float64 parameters occupy 8,592 bytes. Batch throughput arithmetic checks out. |
| evaluate-deep-model | The illustrative 31/32 versus 29/32 comparison is distinct from the disclosed starter reserve. The 6 ms call breaches the 4 ms limit. |
| vision-kernels | Responses 0, 6, −3 retain their signs under a constant offset. Stride two skips the rise. |
| vision-patches | Patch-only scores increase from 576 to 9,216. The original grid with a class token needs 625. |
| vision-adapt | Head step gives [0.3, 0.1] and loss 0.125. Changing the encoder scalar to 0.696 requires recomputing the representation. |
| vision-localize | A filled prediction against a three-pixel diagonal scores 1 for boxes and 1/3 for masks. Empty unions receive separate treatment. |
| vision-detector | Positive-only bias update moves A by +0.5, reducing total loss from 0.70 to 0.325. Explicitly contrast training assignments with one-to-one evaluation. |
| vision-segment | Mean gradient −0.5 yields about 0.489 loss and zero IoU at cutoff 0.8. Doubling the step recovers pixel zero. |
| vision-splits | The example leaks both A and B. Grouping C with B by tile identity repairs the stronger unseen-tile test. |
| vision-synthetic | Dimming both eights to fives erases threshold detections. The answer appropriately requires independent label confirmation. |
| vision-sample | Scripted reverse draws yield 0.5 and 0.875 on opposite sides of 0.7. The final step adds no noise. |
| vision-track | Translation +4 gives B overlap 3/5 and residual +1. The alternative pair ties at 0.6 and requires abstention. |
| vision-capstone | Adding B and E gives recall 3/3 and precision 3/5. The second false alert blocks the trial. |
| edge-quantize | Score 0.48 becomes 0.50 and passes inclusively. The separate 2.5 quotient rounds to even code 2. |
| edge-prune | Three pairs plus the header cost eight bytes. Six survivors save two bytes in the 16-slot exercise. |
| edge-arena | The live ranges fit 304 bytes. External use brings the total to 496 and a second queue raises it to 528. |
| edge-parity | Reversing (129, 128) gives −1 instead of 3 but preserves the bin. The equality probe isolates routing. |
| edge-benchmark | Rank nine gives 5 ms despite an 8 ms maximum. The added queue overspends application RAM by 1 KiB. |
| robotics-mdp | A retry at slip probability 0.25 raises expected return from 3.5 to 5.125. Expiry at the boundary correctly costs −4. |
| robotics-q-learning | Revisited opening value becomes −0.0625. The terminal example updates to 0.5 without using the reset state. |
| robotics-policy-gradient | The successful shortcut gives Δz = 0.3 and probability 0.574. Rename route probability to distinguish it from slip probability p elsewhere. |
| robotics-transfer | Ten double slips exceed the independent expectation of four. Retry rates 0.5 and 0.125 remain confounded by cell. |
| robotics-dynamics | Paired mean −1.75 becomes +0.75 when the failure becomes a turn-four dock. The per-surface gate rejects pooled success. |

## Path findings and fixes

- **Deep learning.** In `src/content/lessons/check-gradients.mdx`, add a rate-0.2 counterexample. After the first step w = 0.6, the next fresh step gives 0.52 and the accumulated step gives 0.12. This demonstrates why a smaller loss cannot establish gradient correctness. In `src/lib/module-assessments.ts`, define p95 before asking learners to apply a tail-latency requirement. The two linked labs in `src/pages/tensor-explorer.astro` and `src/pages/backpropagation.astro` match their data, transfer keys and scene calculations. The latter updates both weights together and reaches loss 0.0018 at rate 0.025. The `starter-projects/deep-model-evaluation` replay matches the brief and README with 47/48 against 45/48, three fixes and one regression.
- **Vision.** The placements and both module forms in `src/lib/vision-assessments.ts` omit adaptation, detector training, segmentation updates, sampling and tracking. These have lesson questions in `src/lib/vision-questions.ts`. Rotate in one update and one replay or association problem per form, or request those traces in `src/content/projects/vision-inspection.mdx`. The starter `public/starters/vision.md` selects 6 on development. Reserve misses R2 and falsely alerts on R4, giving precision and recall 2/3. Include a warning that visible reserve rows make this a rehearsal.
- **Edge.** Neither module form in `src/lib/edge-questions.ts` directly tests parity. In `src/content/projects/edge-sorter.mdx`, require a checkpoint trace and address map for proficiency to match the path evidence. Replaying `public/starters/edge.md` leaves int8 alone eligible at 7/8, 61 KiB flash, 11 KiB application RAM and 4 ms p90. Its 5 ms maximum rules it out under the hard deadline.
- **Robotics.** `src/lib/robotics-questions.ts` covers policy gradients and conditional failures locally, but neither appears in the two module forms. Add a signed update and a retry-denominator item. The Q-learning scope of `src/content/projects/robotics-policy-audit.mdx` is coherent. In `public/starters/robotics.md`, all three learned policies docked 100/100 dry and 65/100 slick, with slick mean 0.18. The fixed route qualified on both surfaces. Repeated identical seeds provide no additional independent trials.

## Evidence limits

Source alignment was checked against the declared uses and local `src/lib/source-register.ts`, without live link or full-text verification. The attention, DDPM, ViT and Sutton–Barto references fit their stated topics. The IoU reference covers box overlap. Keep assignment, motion and acceptance rules labeled as exercise choices. Add the starter README’s regularization section reference to the L2 lesson alongside the split reference.

I ran the three Markdown starters and the NumPy training and evaluation functions in memory with Python 3.12.14 and NumPy 2.3.5. The deep starter specifies Python 3.13 and NumPy 2.2.4, so this was a cross-version check. I reviewed PyTorch examples, lab source and benchmark boundaries statically. I did not run PyTorch, browser interactions or a build.
