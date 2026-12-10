"""Hold out whole later batches and keep only prediction-time features."""
import csv
import sys


PREDICTION_FEATURES = ("machine", "temperature_c", "vibration_mm_s")


def before_cutoff(rows: list[dict[str, str]], test_starts_at: int):
    return (
        [row for row in rows if int(row["batch"]) < test_starts_at],
        [row for row in rows if int(row["batch"]) >= test_starts_at],
    )


if __name__ == "__main__":
    with open(sys.argv[1], newline="") as source:
        rows = list(csv.DictReader(source))
    train, test = before_cutoff(rows, 7)
    print(f"Training: {len(train)} rows, batches {sorted({row['batch'] for row in train}, key=int)}")
    print(f"Test: {len(test)} rows, batches {sorted({row['batch'] for row in test}, key=int)}")
    print(f"Features: {', '.join(PREDICTION_FEATURES)}")
