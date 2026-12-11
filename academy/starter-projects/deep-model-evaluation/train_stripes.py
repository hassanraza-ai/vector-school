"""Train a small image classifier and compare it with the inspection baseline."""

import argparse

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


def train(images, labels, epochs, rate, seed):
    rng = np.random.default_rng(seed)
    parameters = [
        rng.normal(0, 0.1, (SIZE * SIZE, 16)), np.zeros(16),
        rng.normal(0, 0.1, (16, len(LABELS))), np.zeros(len(LABELS)),
    ]
    rows = np.arange(len(labels))
    for _ in range(epochs):
        hidden, logits = forward(images, parameters)
        exp_logits = np.exp(logits - logits.max(axis=1, keepdims=True))
        probabilities = exp_logits / exp_logits.sum(axis=1, keepdims=True)
        score_gradient = probabilities.copy()
        score_gradient[rows, labels] -= 1
        score_gradient /= len(labels)
        hidden_gradient = (score_gradient @ parameters[2].T) * (hidden > 0)
        gradients = [
            images.T @ hidden_gradient, hidden_gradient.sum(axis=0),
            hidden.T @ score_gradient, score_gradient.sum(axis=0),
        ]
        for parameter, gradient in zip(parameters, gradients, strict=True):
            parameter -= rate * gradient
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
    parser.add_argument("--held-out", action="store_true")
    args = parser.parse_args()
    if not 1 <= args.epochs <= 1000 or not 0 < args.rate <= 1 or args.seed < 0:
        parser.error("Choose 1–1000 epochs, a rate greater than zero and at most 1, and a nonnegative seed.")

    training = list(inspection_images("train"))
    parameters = train(*images_and_labels(training), args.epochs, args.rate, args.seed)
    split = "held-out" if args.held_out else "validation"
    results, errors = evaluate(list(inspection_images(split)), parameters)
    print(f"{split}, seed {args.seed}, {args.epochs} epochs, rate {args.rate}")
    for label, counts in results.items():
        print(f"{label}: model {counts['model']}/{counts['total']}, baseline {counts['baseline']}/{counts['total']}")
    for sample, label, actual, predicted, baseline in errors[:5]:
        print(f"{sample} ({label}): expected {actual}, model {predicted}, baseline {baseline}")
    if len(errors) > 5:
        print(f"{len(errors) - 5} more samples with a mistake")


if __name__ == "__main__":
    main()
