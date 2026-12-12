"""Measure CPU training and validation inference for the stripe classifiers."""

import argparse
import json
import os
import platform
import tracemalloc
from statistics import median
from time import perf_counter

import numpy as np

from stripe_inspection import LABELS, direction_baseline, inspection_images
from train_stripes import forward, images_and_labels, train


def measure(work, repeats, samples_per_run):
    work()  # Warm up once before collecting timings.
    durations = []
    for _ in range(repeats):
        started = perf_counter()
        work()
        durations.append((perf_counter() - started) * 1000)

    tracemalloc.start()
    try:
        result = work()
        _, peak = tracemalloc.get_traced_memory()
    finally:
        tracemalloc.stop()
    return result, {
        "samples_per_run": samples_per_run,
        "repeats": repeats,
        "median_ms": median(durations),
        "min_ms": min(durations),
        "max_ms": max(durations),
        "peak_traced_bytes": peak,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--epochs", type=int, default=60)
    parser.add_argument("--rate", type=float, default=0.3)
    parser.add_argument("--seed", type=int, default=42)
    parser.add_argument("--l2", type=float, default=0.0)
    parser.add_argument("--repeats", type=int, default=7, help="Timed repetitions per workload (1–100).")
    args = parser.parse_args()
    if not 1 <= args.epochs <= 1000 or not 0 < args.rate <= 1 or args.seed < 0:
        parser.error("Choose 1–1000 epochs, a rate greater than zero and at most 1, and a nonnegative seed.")
    if not 0 <= args.l2 <= 1 or not 1 <= args.repeats <= 100:
        parser.error("Choose an L2 penalty from 0 to 1 and 1–100 repetitions.")

    training = images_and_labels(list(inspection_images("train")))
    records = list(inspection_images("validation"))
    pixels = [record["pixels"] for record in records]
    actual = [record["label"] for record in records]

    def train_model():
        return train(*training, args.epochs, args.rate, args.seed, l2=args.l2)

    parameters, training_metrics = measure(train_model, args.repeats, len(training[0]))

    def predict_baseline():
        return [direction_baseline(image) for image in pixels]

    def predict_model():
        images = np.asarray(pixels, dtype=np.float64) / 255
        predictions = forward(images, parameters)[1].argmax(axis=1)
        return [LABELS[index] for index in predictions]

    inference = {}
    for name, predict in (("baseline", predict_baseline), ("model", predict_model)):
        predictions, metrics = measure(predict, args.repeats, len(pixels))
        metrics["correct"] = sum(
            label == prediction for label, prediction in zip(actual, predictions, strict=True)
        )
        inference[name] = metrics

    print(json.dumps({
        "environment": {
            "python": platform.python_version(),
            "numpy": np.__version__,
            "platform": platform.platform(),
            "thread_environment": {
                name: os.environ.get(name) for name in ("OPENBLAS_NUM_THREADS", "OMP_NUM_THREADS")
            },
        },
        "settings": {"epochs": args.epochs, "rate": args.rate, "seed": args.seed, "l2": args.l2},
        "evaluation_split": "validation",
        "training": training_metrics,
        "model_parameter_bytes": sum(parameter.nbytes for parameter in parameters),
        "inference": inference,
    }, indent=2))


if __name__ == "__main__":
    main()
