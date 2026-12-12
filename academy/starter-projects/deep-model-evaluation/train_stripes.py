"""Train a small image classifier and compare it with the inspection baseline."""

import argparse
import csv
from pathlib import Path

import numpy as np

from stripe_inspection import LABELS, SIZE, direction_baseline, inspection_images


def images_and_labels(records):
    images = np.array([record["pixels"] for record in records], dtype=np.float64) / 255
    labels = np.array([LABELS.index(record["label"]) for record in records])
    return images, labels


def forward(images, parameters):
    input_weights, hidden_bias, output_weights, output_bias = parameters
    hidden = np.maximum(0, images @ input_weights + hidden_bias)
    return hidden, hidden @ output_weights + output_bias


def cross_entropy(images, labels, parameters):
    _, logits = forward(images, parameters)
    log_totals = np.logaddexp.reduce(logits, axis=1)
    correct_scores = logits[np.arange(len(labels)), labels]
    return float((log_totals - correct_scores).mean())


def train(images, labels, epochs, rate, seed, *, l2=0.0, observe_epoch=None):
    rng = np.random.default_rng(seed)
    parameters = [
        rng.normal(0, 0.1, (SIZE * SIZE, 16)), np.zeros(16),
        rng.normal(0, 0.1, (16, len(LABELS))), np.zeros(len(LABELS)),
    ]
    rows = np.arange(len(labels))
    for epoch in range(epochs):
        if observe_epoch is not None:
            observe_epoch(epoch, parameters)
        hidden, logits = forward(images, parameters)
        exp_logits = np.exp(logits - logits.max(axis=1, keepdims=True))
        probabilities = exp_logits / exp_logits.sum(axis=1, keepdims=True)
        score_gradient = probabilities.copy()
        score_gradient[rows, labels] -= 1
        score_gradient /= len(labels)
        hidden_gradient = (score_gradient @ parameters[2].T) * (hidden > 0)
        gradients = [
            images.T @ hidden_gradient + l2 * parameters[0],
            hidden_gradient.sum(axis=0),
            hidden.T @ score_gradient + l2 * parameters[2],
            score_gradient.sum(axis=0),
        ]
        for parameter, gradient in zip(parameters, gradients, strict=True):
            parameter -= rate * gradient
    if observe_epoch is not None:
        observe_epoch(epochs, parameters)
    return parameters


def evaluate(records, parameters):
    images, actual = images_and_labels(records)
    predicted = forward(images, parameters)[1].argmax(axis=1)
    slices = {}
    errors = []
    for record, correct, prediction in zip(records, predicted == actual, predicted, strict=True):
        baseline = direction_baseline(record["pixels"])
        baseline_correct = baseline == record["label"]
        for label in ("all", record["slice"]):
            counts = slices.setdefault(label, {"total": 0, "model": 0, "baseline": 0})
            counts["total"] += 1
            counts["model"] += int(correct)
            counts["baseline"] += int(baseline_correct)
        if not (correct and baseline_correct):
            errors.append((record["sample"], record["slice"], record["label"], LABELS[prediction], baseline))
    return slices, errors


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--epochs", type=int, default=60)
    parser.add_argument("--rate", type=float, default=0.3)
    parser.add_argument("--seed", type=int, default=42)
    parser.add_argument("--l2", type=float, default=0.0, help="Weight penalty from 0 to 1.")
    parser.add_argument("--curve", type=Path, help="Write training and validation cross-entropy by epoch.")
    parser.add_argument("--held-out", action="store_true")
    args = parser.parse_args()
    if not 1 <= args.epochs <= 1000 or not 0 < args.rate <= 1 or args.seed < 0:
        parser.error("Choose 1–1000 epochs, a rate greater than zero and at most 1, and a nonnegative seed.")
    if not 0 <= args.l2 <= 1:
        parser.error("Choose an L2 penalty from 0 to 1.")
    if args.curve and args.held_out:
        parser.error("Write learning curves on validation runs before the held-out comparison.")

    training = images_and_labels(list(inspection_images("train")))
    split = "held-out" if args.held_out else "validation"
    records = list(inspection_images(split))
    history = []
    record_loss = None
    if args.curve:
        validation = images_and_labels(records)

        def record_loss(epoch, parameters):
            history.append((epoch, cross_entropy(*training, parameters), cross_entropy(*validation, parameters)))

    parameters = train(*training, args.epochs, args.rate, args.seed, l2=args.l2, observe_epoch=record_loss)
    if args.curve:
        try:
            with args.curve.open("w", encoding="utf-8", newline="") as output:
                writer = csv.writer(output)
                writer.writerow(("epoch", "training_loss", "validation_loss"))
                writer.writerows(
                    (epoch, f"{train_loss:.6f}", f"{validation_loss:.6f}")
                    for epoch, train_loss, validation_loss in history
                )
        except OSError as error:
            parser.error(str(error))
    results, errors = evaluate(records, parameters)
    print(f"{split}, seed {args.seed}, {args.epochs} epochs, rate {args.rate}, L2 {args.l2}")
    for label, counts in results.items():
        print(f"{label}: model {counts['model']}/{counts['total']}, baseline {counts['baseline']}/{counts['total']}")
    for sample, label, actual, predicted, baseline in errors[:5]:
        print(f"{sample} ({label}): expected {actual}, model {predicted}, baseline {baseline}")
    if len(errors) > 5:
        print(f"{len(errors) - 5} more samples with a mistake")


if __name__ == "__main__":
    main()
