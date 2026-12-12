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

## Compare two learning curves

Keep the seed, learning rate, data split, and number of updates fixed. Compare a run with no penalty to one with L2 regularization. The penalty adds half the sum of the squared weights multiplied by its strength to the training objective. This exercise applies it to both weight matrices and leaves the biases unpenalized. [Deep Learning, §7.1.1](https://www.deeplearningbook.org/contents/regularization.html)

```sh
python train_stripes.py --rate 0.3 --curve unpenalized.csv
python train_stripes.py --rate 0.3 --l2 0.05 --curve regularized.csv
```

Each CSV starts at epoch 0 before the first update and ends at epoch 60. Both columns report cross-entropy without the penalty so the runs can be compared on the same scale. Plot training and validation loss against epoch. Verify that the starting losses match, then compare the validation losses at epoch 60. Explain whether the penalty helped on these batches, even if the final accuracy ties. A prediction can retain the correct class while assigning it less probability, which raises its loss.

## Profile runtime and memory

On CPU, compare the 60-epoch run with a 10-epoch run. Keep the seed, rate, L2 penalty, thread settings, and batch sizes fixed. On macOS or Linux, run these commands from the starter folder after installing its requirements.

```sh
OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 python3 benchmark_stripes.py --epochs 60 --repeats 7 > benchmark-60.json
OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 python3 benchmark_stripes.py --epochs 10 --repeats 7 > benchmark-10.json
```

Each report gives the median, minimum, and maximum elapsed time in milliseconds. Training starts from the same fresh weights on all 128 training images each time. The two inference methods read the same 32 validation images in the same order and return orientation labels. Model inference includes conversion from integer pixels to a normalized array. Timing excludes dataset generation, training input conversion, and accuracy scoring. Each operation gets one warm-up, the requested number of timed repetitions, and one separate memory measurement.

`peak_traced_bytes` gives the peak allocation recorded by `tracemalloc` during that memory measurement. It excludes allocations already present when tracing begins, such as inference parameters and inputs, and can miss memory allocated by native libraries. Use `model_parameter_bytes` to report the weight and bias storage separately. These whole-batch measurements describe the supplied implementations on your CPU. For a station that handles one image at a time, repeat the comparison with one image per inference call.

In your model card, record the command, CPU, dependency versions, thread settings, and samples and repetitions per measurement. Compare training time and validation correct counts at the two epoch budgets. Then compare the baseline and the selected model's inference time and traced peak on the same inputs. Use the timing ranges to judge how much confidence to place in small differences. Explain which cost and accuracy trade-off you would accept and what workload you would measure next to check it.

## Stretch · Audit sensitivity to initialization

At a 10-epoch training budget, does your comparison with the fixed detector change when the model starts from different weights? Use the same training and validation batches, 10 epochs, rate 0.3, and no penalty for both models. Change only `--seed`, which initializes the NumPy model weights. The image generator and the detector do not use this seed. Run this comparison on validation data before opening the reserved batches.

```sh
mkdir -p seed-audit
OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 python train_stripes.py \
  --epochs 10 --rate 0.3 --l2 0 --seed 42 --curve seed-audit/seed-42.csv > seed-audit/seed-42.txt
OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 python train_stripes.py \
  --epochs 10 --rate 0.3 --l2 0 --seed 17 --curve seed-audit/seed-17.csv > seed-audit/seed-17.txt
```

Keep both text reports and both CSVs. Each report names the split and settings, gives correct counts out of 32 for both methods, and lists up to five mistakes from either method. Each CSV has `epoch`, `training_loss`, and `validation_loss` columns and 11 data rows from epoch 0 through epoch 10.

Add a two-row table to the model card with the seed, validation loss at epochs 0 and 10, and both methods’ validation correct counts. Include the sample ID and expected, model, and detector labels for one reported mistake per run if available. If a run has no mistakes, record that from its counts. Use the two reports to check that the detector count is identical across runs.

The audit is proficient when someone can rerun both commands and trace each table entry to a saved report or curve. State whether each model trails, ties, or beats the detector, and whether changing the seed changed that conclusion. If the two models have the same correct count, compare their final validation losses and explain what the loss measures beyond the predicted class. Limit the conclusion to these two initializations and validation batches. Name one additional validation-only run that could change your recommendation.

## Evaluate the frozen choice

Freeze your choice before generating the reserved data.

```sh
python stripe_inspection.py --split held-out --output held-out.json
python train_stripes.py --rate 0.3 --held-out
```

## Worked scoring example

With seed 42 and 60 epochs, rate 0.3 ties the baseline at 32 of 32 on validation. Rate 0.05 gets 26 of 32. On the reserved batches, both approaches get 32 of 32 on standard images. On low-contrast images the frozen model gets 15 of 16 and the baseline gets 13 of 16, giving overall counts of 47 of 48 and 45 of 48.

At rate 0.3, both L2 runs reach 32 of 32 on validation. The unpenalized model finishes with validation cross-entropy of 0.037, compared with 0.117 for the run with penalty 0.05. Those values support choosing the unpenalized model for the reserved comparison in this example.

Find `12-horizontal-1` and `12-vertical-6` in the reserved JSON. Lay each record's 64 values out in eight rows of eight. The baseline misses the first image and the model misses the second. The decisions disagree in both directions. All the low-contrast data come from a single reserved batch, so the model card should record that limitation and propose additional batches before recommending a change to inspection.

| Criterion | Proficient evidence |
|---|---|
| Split integrity | Lists the batch assignments and selects the training settings using validation only. Evaluates the frozen choice once on the reserved examples. |
| Reproducibility | Includes the command, seed, dependencies, and CPU environment. Reproduces the baseline and classifier on the same examples. |
| Comparison | Reports counts and denominators overall and by contrast. Inspects and identifies examples where each approach fails. |
| Experiment cost | Reports training time at both epoch budgets and compares inference time and traced memory on the same validation workload. Explains how the costs and validation counts affect the recommendation. |
| Limitations | States where the evidence supports use and identifies a feasible additional test that could change the recommendation. |

Compare both approaches on the same held-out records. Report the correct count and denominator overall and by contrast slice. Inspect actual failures and explain when a simple baseline is good enough. Treat a tie as a valid result. These synthetic images let you study experimental controls and evaluation, with conclusions limited to the generated examples.

Deliver a runnable training command, comparison table, at least one inspected error or a documented absence of errors for each method, and a brief model card with benchmark evidence.
