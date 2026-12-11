# Compare a model with a stripe detector

A fictional inspection station sorts small grayscale images by stripe orientation. Build and evaluate a compact image classifier, then explain whether it improves on a fixed baseline. The generator creates all the images from code under the [repository’s MIT license](../../../LICENSE).

```sh
python stripe_inspection.py --split train --output train.json
python stripe_inspection.py --split validation --output validation.json
```

Each record supplies a flattened 8 × 8 image, orientation label, sample ID, batch, and contrast slice. The baseline compares the sum of neighboring pixel differences along the two axes. The training and validation commands show sample counts and baseline results. Keep each batch in its assigned split.

Train a small PyTorch model on the training batches and use the validation batches to choose one learning rate or regularization change. Record the model architecture, loss, optimizer, seeds, and CPU environment. Check that the loss decreases on a small training batch before comparing configurations. [PyTorch training and optimization tutorial](https://docs.pytorch.org/tutorials/beginner/basics/optimization_tutorial.html)

Freeze your choice before generating the reserved data.

```sh
python stripe_inspection.py --split held-out --output held-out.json
```

Compare both approaches on the same held-out records. Report the correct count and denominator overall and by contrast slice. Inspect actual failures and explain when a simple baseline is good enough. Treat a tie as a valid result. These synthetic images let you study experimental controls and evaluation, with conclusions limited to the generated examples.

Deliver a runnable training command, comparison table, at least one inspected error or a documented absence of errors for each method, and a brief model card. For a stretch task, choose a second seed or add a new reserved batch with a separate noise setting.
