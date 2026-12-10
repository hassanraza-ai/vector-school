"""Fit once and compare a fixed policy with a baseline on the reserved batches."""
import argparse

import numpy as np
from sklearn.metrics import confusion_matrix, precision_score, recall_score

from inspection_models import FEATURES, TARGET, data_parts, make_classifier


def report(name, actual, predictions):
    tn, fp, fn, tp = confusion_matrix(actual, predictions, labels=[0, 1]).ravel()
    print(
        f"{name}: TP {tp}, FP {fp}, TN {tn}, FN {fn}, "
        f"precision {precision_score(actual, predictions, zero_division=0):.3f}, "
        f"recall {recall_score(actual, predictions, zero_division=0):.3f}"
    )


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("csv")
    parser.add_argument("--threshold", type=float, default=0.5)
    args = parser.parse_args()
    if not 0 <= args.threshold <= 1:
        parser.error("threshold must be between zero and one")
    training, test = data_parts(args.csv)
    model = make_classifier().fit(training[FEATURES], training[TARGET])
    actual = test[TARGET]
    predictions = model.predict_proba(test[FEATURES])[:, 1] >= args.threshold
    print(f"Training rows: {len(training)} · held-out rows: {len(test)}")
    report("Never flag baseline", actual, np.zeros(len(actual), dtype=int))
    report("Fixed model policy", actual, predictions)
    for machine, rows in test.groupby("machine"):
        report(f"Machine {machine}", rows[TARGET], predictions[test["machine"].to_numpy() == machine])


if __name__ == "__main__":
    main()
