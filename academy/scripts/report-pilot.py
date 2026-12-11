"""Summarize voluntarily shared paired scores. Use one file per learner and path."""
import argparse
from collections import defaultdict
import json
from pathlib import Path
from statistics import mean, stdev


PATHS = {"foundations", "engineer"}
POSSIBLE = 3
FOLLOWUP_WINDOWS = {"day7": (7, 13), "day30": (30, 37)}


def parse_report(document):
    if not isinstance(document, dict):
        raise ValueError("Expected a paired score report from /pilot/.")
    version = document.get("version")
    keys = {"version", "path", "before", "after", "possible"}
    if version == 2:
        keys.add("followups")
    if (
        type(version) is not int or version not in (1, 2)
        or set(document) != keys
        or not isinstance(document["path"], str)
        or document["path"] not in PATHS
        or document["possible"] != POSSIBLE
        or any(type(document[key]) is not int or not 0 <= document[key] <= POSSIBLE for key in ("before", "after"))
    ):
        raise ValueError("Expected a paired score report from /pilot/.")
    followups = document.get("followups", {})
    if not isinstance(followups, dict) or not followups.keys() <= FOLLOWUP_WINDOWS.keys():
        raise ValueError("Follow-up scores must use the 7- and 30-day windows.")
    for window, result in followups.items():
        start, end = FOLLOWUP_WINDOWS[window]
        if (
            not isinstance(result, dict)
            or set(result) != {"score", "elapsedDays"}
            or type(result["score"]) is not int or not 0 <= result["score"] <= POSSIBLE
            or type(result["elapsedDays"]) is not int or not start <= result["elapsedDays"] <= end
        ):
            raise ValueError(f"Invalid {window} follow-up score or timing.")
    return document["path"], (document["before"], document["after"], followups)


def summarize(pairs):
    deltas = [after - before for before, after in pairs]
    variation = stdev(deltas) if len(deltas) > 1 else 0
    return {
        "matched_pairs": len(pairs),
        "items_per_form": POSSIBLE,
        "mean_before": round(mean(before for before, _ in pairs), 3),
        "mean_after": round(mean(after for _, after in pairs), 3),
        "mean_change": round(mean(deltas), 3),
        "paired_dz": round(mean(deltas) / variation, 3) if variation else None,
    }


def summarize_path(records):
    result = summarize([(before, after) for before, after, _ in records])
    followup_results = {}
    for window in FOLLOWUP_WINDOWS:
        reported = [(after, followups[window]) for _, after, followups in records if window in followups]
        followup_results[window] = {"matched_post_and_delayed": len(reported)}
        if reported:
            followup_results[window].update(
                mean_post=round(mean(after for after, _ in reported), 3),
                mean_delayed=round(mean(sample["score"] for _, sample in reported), 3),
                mean_change=round(mean(sample["score"] - after for after, sample in reported), 3),
                mean_elapsed_days=round(mean(sample["elapsedDays"] for _, sample in reported), 1),
            )
    return {**result, "followups": followup_results}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", type=Path)
    options = parser.parse_args()
    if not options.folder.is_dir():
        parser.error("Provide a directory containing the paired reports.")
    grouped = defaultdict(list)
    for filename in sorted(options.folder.glob("*.json")):
        try:
            path, record = parse_report(json.loads(filename.read_text()))
        except (OSError, ValueError) as error:
            parser.error(f"Invalid report {filename.name}: {error}")
        grouped[path].append(record)
    print(json.dumps({path: summarize_path(records) for path, records in sorted(grouped.items())}, indent=2))


if __name__ == "__main__":
    main()
