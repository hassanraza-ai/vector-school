"""Fit a linear regression and compare it with a constant baseline."""
import numpy as np


def fit_and_evaluate(train_x, train_y, test_x, test_y):
    train = np.column_stack((np.ones(len(train_x)), train_x))
    intercept, slope = np.linalg.lstsq(train, train_y, rcond=None)[0]
    baseline = float(np.median(train_y))
    baseline_mae = np.mean(np.abs(test_y - baseline))
    test_predictions = intercept + slope * test_x
    model_mae = np.mean(np.abs(test_y - test_predictions))
    return intercept, slope, baseline_mae, model_mae


if __name__ == "__main__":
    intercept, slope, baseline_mae, model_mae = fit_and_evaluate(
        np.array([1., 2., 3., 4.]),
        np.array([3., 5., 7., 9.]),
        np.array([5., 6.]),
        np.array([10., 14.]),
    )
    print(f"Model: {intercept:.1f} + {slope:.1f} × x")
    print(f"Baseline MAE: {baseline_mae:.1f}")
    print(f"Model MAE: {model_mae:.1f}")
