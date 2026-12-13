"""Summarize recorded lateness and missing arrivals for the fictional routes."""

import argparse
import csv
from dataclasses import dataclass
from datetime import datetime
from pathlib import Path


HISTORICAL_WEEKS = frozenset({"baseline", "current"})


@dataclass
class Counts:
    scheduled: int = 0
    observed: int = 0
    late: int = 0


def minutes(clock, arrival):
    try:
        time = datetime.strptime(clock.strip(), "%H:%M")
    except ValueError as error:
        raise ValueError(f"{arrival} has an invalid clock time {clock!r}.") from error
    return time.hour * 60 + time.minute


def summarize(rows, late_minutes, *, week_labels=HISTORICAL_WEEKS):
    groups = {}
    seen = set()
    for row in rows:
        arrival = row["arrival_id"].strip()
        if not arrival or arrival in seen:
            raise ValueError("Each scheduled arrival must have a unique ID.")
        seen.add(arrival)
        week, route, period = (row[field].strip() for field in ("week", "route", "period"))
        if week not in week_labels or not route or not period:
            raise ValueError(f"{arrival} has an invalid week, route, or period.")
        scheduled = minutes(row["scheduled"], arrival)
        counts = groups.setdefault((route, period, week), Counts())
        counts.scheduled += 1
        if row["recorded"].strip():
            counts.observed += 1
            counts.late += minutes(row["recorded"], arrival) - scheduled >= late_minutes
    return groups


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("arrivals", type=Path)
    parser.add_argument("--late-minutes", type=int, default=5)
    args = parser.parse_args()
    if args.late_minutes < 1:
        parser.error("the lateness threshold must be at least one minute")
    try:
        with args.arrivals.open(encoding="utf-8", newline="") as source:
            groups = summarize(csv.DictReader(source), args.late_minutes)
    except (KeyError, TypeError, ValueError, OSError) as error:
        parser.error(str(error))
    print(f"Late threshold: {args.late_minutes} min")
    print("Route | Period | Week | Scheduled | Observed | Late | Missing | Observed late rate")
    for (route, period, week), counts in sorted(groups.items()):
        rate = f"{counts.late / counts.observed:.1%}" if counts.observed else "Unavailable"
        missing = counts.scheduled - counts.observed
        print(f"{route} | {period} | {week} | {counts.scheduled} | {counts.observed} | {counts.late} | {missing} | {rate}")


if __name__ == "__main__":
    main()
