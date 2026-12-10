"""Practice grouped evaluation, threshold selection, preprocessing, and clustering."""
import argparse

import numpy as np
import pandas as pd
from sklearn.cluster import KMeans
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import RandomForestClassifier
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import precision_score, recall_score, silhouette_score
from sklearn.model_selection import GroupKFold, cross_val_predict, cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler


MEASUREMENTS = ["temperature_c", "vibration_mm_s"]
FEATURES = ["machine", *MEASUREMENTS]
TARGET = "needs_inspection"


def make_classifier(estimator=None):
    if estimator is None:
        estimator = LogisticRegression(max_iter=200, random_state=42)
    return make_pipeline(
        ColumnTransformer([
            ("measurements", make_pipeline(SimpleImputer(strategy="median"), StandardScaler()), MEASUREMENTS),
            ("machine", OneHotEncoder(handle_unknown="ignore"), ["machine"]),
        ]),
        estimator,
    )


def data_parts(path):
    table = pd.read_csv(path)
    development = table[table["batch"] < 7]
    held_out = table[table["batch"] >= 7]
    return development, held_out


def grouped_folds(table):
    return list(GroupKFold(n_splits=3).split(table[FEATURES], table[TARGET], groups=table["batch"]))


def report_folds(table, compare_forest):
    folds = grouped_folds(table)
    models = [("Logistic regression", make_classifier())]
    if compare_forest:
        forest = RandomForestClassifier(n_estimators=50, max_depth=4, random_state=42, n_jobs=1)
        models.append(("Random forest", make_classifier(forest)))
    for index, (_, valid) in enumerate(folds, start=1):
        batches = sorted(table.iloc[valid]["batch"].unique().tolist())
        print(f"Fold {index} held-out batches: {batches}")
    for name, model in models:
        scores = cross_val_score(model, table[FEATURES], table[TARGET], cv=folds, scoring="balanced_accuracy", n_jobs=1)
        print(f"{name}: {[round(float(score), 3) for score in scores]}")
        print(f"Mean {scores.mean():.3f}, min {scores.min():.3f}, max {scores.max():.3f}")


def report_thresholds(table):
    labels = table[TARGET]
    probabilities = cross_val_predict(
        make_classifier(), table[FEATURES], labels, cv=grouped_folds(table), method="predict_proba", n_jobs=1
    )[:, 1]
    for threshold in (0.25, 0.5, 0.75):
        flagged = probabilities >= threshold
        print(
            f"Threshold {threshold:.2f}: flags {flagged.sum()}, "
            f"precision {precision_score(labels, flagged, zero_division=0):.3f}, "
            f"recall {recall_score(labels, flagged, zero_division=0):.3f}"
        )


def report_pipeline(table, held_out):
    model = make_classifier().fit(table[FEATURES], table[TARGET])
    candidate = held_out[FEATURES].head(1).copy()
    candidate["temperature_c"] = np.nan
    candidate["machine"] = "C"
    preprocessor: ColumnTransformer = model.steps[0][1]
    medians = preprocessor.named_transformers_["measurements"].steps[0][1].statistics_
    print(f"Training medians: {[round(float(value), 3) for value in medians]}")
    print(f"Transformed fields: {preprocessor.transform(candidate).shape[1]}")
    print(f"Predictions for one missing reading on an unseen machine: {len(model.predict(candidate))}")


def report_clusters(table):
    inputs = StandardScaler().fit_transform(table[MEASUREMENTS])
    for count in (2, 3):
        model = KMeans(n_clusters=count, n_init=10, random_state=42)
        labels = model.fit_predict(inputs)
        sizes = sorted(np.bincount(labels).tolist())
        score = silhouette_score(inputs, labels)
        print(f"Clusters {count}: sorted sizes {sizes}, silhouette {score:.3f}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("exercise", choices=["folds", "thresholds", "pipeline", "ensemble", "clusters"])
    parser.add_argument("csv")
    options = parser.parse_args()
    development, held_out = data_parts(options.csv)
    if options.exercise == "folds":
        report_folds(development, compare_forest=False)
    elif options.exercise == "thresholds":
        report_thresholds(development)
    elif options.exercise == "pipeline":
        report_pipeline(development, held_out)
    elif options.exercise == "ensemble":
        report_folds(development, compare_forest=True)
    elif options.exercise == "clusters":
        report_clusters(development)


if __name__ == "__main__":
    main()
