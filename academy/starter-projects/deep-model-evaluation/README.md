# Compare a model with a stripe detector

A fictional inspection station sorts small grayscale images by stripe orientation. Build and evaluate a compact image classifier, then explain whether it improves on a fixed baseline. The generator creates all the images from code under the MIT license. A copy of the license comes with the download.

```sh
python stripe_inspection.py --split train --output train.json
python stripe_inspection.py --split validation --output validation.json
```

Each record supplies a flattened 8 × 8 image, orientation label, sample ID, batch, and contrast slice. The baseline compares the sum of neighboring pixel differences along the two axes. The training and validation commands show sample counts and baseline results. Keep each batch in its assigned split.

Run the two-layer NumPy model on Python 3.13. It shows the forward pass, gradient calculation, and parameter updates. Use the validation batches to compare one learning rate change with the same seed. Record the model architecture, optimizer, settings, and CPU environment.

```sh
python -m pip install -r requirements.txt
python train_stripes.py --rate 0.3
python train_stripes.py --rate 0.05
```

Recreate the forward pass and training loop in PyTorch for the next exercise. Check whether the same inputs yield matching logits before comparing training behavior. [PyTorch training and optimization tutorial](https://docs.pytorch.org/tutorials/beginner/basics/optimization_tutorial.html)

Freeze your choice before generating the reserved data.

```sh
python stripe_inspection.py --split held-out --output held-out.json
python train_stripes.py --rate 0.3 --held-out
```

## Worked scoring example

With seed 42 and 60 epochs, rate 0.3 ties the baseline at 32 of 32 on validation. Rate 0.05 gets 26 of 32. On the reserved batches, both approaches get 32 of 32 on standard images. On low-contrast images the frozen model gets 15 of 16 and the baseline gets 13 of 16, giving overall counts of 47 of 48 and 45 of 48.

Find `12-horizontal-1` and `12-vertical-6` in the reserved JSON. Lay each record's 64 values out in eight rows of eight. The baseline misses the first image and the model misses the second. The decisions disagree in both directions. All the low-contrast data come from a single reserved batch, so the model card should record that limitation and propose additional batches before recommending a change to inspection.

| Criterion | Proficient evidence |
|---|---|
| Split integrity | Lists the batch assignments and selects the training settings using validation only. Evaluates the frozen choice once on the reserved examples. |
| Reproducibility | Includes the command, seed, dependencies, and CPU environment. Reproduces the baseline and classifier on the same examples. |
| Comparison | Reports counts and denominators overall and by contrast. Inspects and identifies examples where each approach fails. |
| Limitations | States where the evidence supports use and identifies a feasible additional test that could change the recommendation. |

Compare both approaches on the same held-out records. Report the correct count and denominator overall and by contrast slice. Inspect actual failures and explain when a simple baseline is good enough. Treat a tie as a valid result. These synthetic images let you study experimental controls and evaluation, with conclusions limited to the generated examples.

Deliver a runnable training command, comparison table, at least one inspected error or a documented absence of errors for each method, and a brief model card. For a stretch task, choose a second seed or add a new reserved batch with a separate noise setting.
