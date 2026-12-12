"""Compare pooled and route-by-period late arrival estimates on reserved days."""

import argparse
import csv
from pathlib import Path

from summarize_arrivals import Counts, summarize


RESERVED_DAYS = frozenset({"future-day-1", "future-day-2"})


def read_arrivals(path):
    with path.open(encoding="utf-8", newline="") as source:
        return list(csv.DictReader(source))


def pool_periods(groups):
    pooled = {}
    for (route, period, _), counts in groups.items():
        group = pooled.setdefault((route, period), Counts())
        group.scheduled += counts.scheduled
        group.observed += counts.observed
        group.late += counts.late
    return pooled


def squared_error(counts, probability):
    return counts.late * (1 - probability) ** 2 + (counts.observed - counts.late) * probability ** 2


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("history", type=Path)
    parser.add_argument("reserved", type=Path)
    args = parser.parse_args()
    try:
        history = read_arrivals(args.history)
        reserved = read_arrivals(args.reserved)
        if {row["arrival_id"].strip() for row in history} & {row["arrival_id"].strip() for row in reserved}:
            raise ValueError("Historical and reserved arrivals must have different IDs.")
        training = pool_periods(summarize(history, 5))
        testing = pool_periods(summarize(reserved, 5, week_labels=RESERVED_DAYS))
        known = sum(counts.observed for counts in training.values())
        scored = sum(counts.observed for counts in testing.values())
        if not known or not scored:
            raise ValueError("Both historical and reserved data need at least one observed arrival.")
    except (KeyError, TypeError, ValueError, OSError) as error:
        parser.error(str(error))

    baseline = sum(counts.late for counts in training.values()) / known
    predictions = {group: counts.late / counts.observed for group, counts in training.items() if counts.observed}
    baseline_error = grouped_error = 0.0
    print(f"Pooled historical late rate: {baseline:.1%} ({known} observed)")
    print("Route | Period | Predicted late | Observed late | Scored/scheduled")
    for group, counts in sorted(testing.items()):
        predicted = predictions.get(group, baseline)
        route, period = group
        print(f"{route} | {period} | {predicted:.1%} | {counts.late} | {counts.observed}/{counts.scheduled}")
        baseline_error += squared_error(counts, baseline)
        grouped_error += squared_error(counts, predicted)
    scheduled = sum(counts.scheduled for counts in testing.values())
    print(f"Scored {scored} of {scheduled} reserved arrivals.")
    print(f"Brier score: pooled {baseline_error / scored:.3f}, route and period {grouped_error / scored:.3f}")


if __name__ == "__main__":
    main()
