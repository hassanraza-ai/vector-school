"""Summarize voluntarily shared paired scores. Use one file per learner and path."""
import argparse
from collections import defaultdict
import json
from pathlib import Path
from statistics import mean, stdev


PATHS = {"foundations", "engineer"}
POSSIBLE = 3


def parse_report(document):
    if (
        not isinstance(document, dict)
        or set(document) != {"version", "path", "before", "after", "possible"}
        or document["version"] != 1
        or not isinstance(document["path"], str)
        or document["path"] not in PATHS
        or document["possible"] != POSSIBLE
        or any(type(document[key]) is not int or not 0 <= document[key] <= POSSIBLE for key in ("before", "after"))
    ):
        raise ValueError("Expected a version 1 paired score report from /pilot/.")
    return document["path"], document["before"], document["after"]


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


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", type=Path)
    options = parser.parse_args()
    if not options.folder.is_dir():
        parser.error("Provide a directory containing the paired reports.")
    grouped = defaultdict(list)
    for filename in sorted(options.folder.glob("*.json")):
        try:
            path, before, after = parse_report(json.loads(filename.read_text()))
        except (OSError, ValueError) as error:
            parser.error(f"Invalid report {filename.name}: {error}")
        grouped[path].append((before, after))
    print(json.dumps({path: summarize(pairs) for path, pairs in sorted(grouped.items())}, indent=2))


if __name__ == "__main__":
    main()
