"""Summarize voluntarily shared paired scores. Use one file per learner and path."""
import argparse
from collections import defaultdict
import json
from pathlib import Path
from statistics import mean, stdev


PATHS = {"foundations", "engineer"}
POSSIBLE = 3
FOLLOWUP_WINDOWS = {"day7": (7, 13), "day30": (30, 37)}
TARGETS = {
    "activation": 60,
    "lesson_completion": 70,
    "module_mastery": 50,
    "return_7_day": 30,
    "return_30_day": 15,
    "project_submission": 20,
    "review_adherence": 40,
}


def parse_report(document):
    if not isinstance(document, dict):
        raise ValueError("Expected a paired score report from /pilot/.")
    version = document.get("version")
    keys = {"version", "path", "before", "after", "possible"}
    if version in (2, 3):
        keys.add("followups")
    if version == 3:
        keys.add("calibration")
    if (
        type(version) is not int or version not in (1, 2, 3)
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
    calibration = {}
    if version == 3:
        calibration = tally_calibration(document["calibration"])
        scores = {"early": document["before"], "later": document["after"]}
        if not calibration or any(not levels for levels in calibration.values()):
            raise ValueError("A confidence report needs at least one rated question.")
        for phase, levels in calibration.items():
            right = sum(count["correct"] for count in levels.values())
            wrong = sum(count["attempts"] - count["correct"] for count in levels.values())
            if any(count["attempts"] == 0 for count in levels.values()) or right > scores[phase] or wrong > POSSIBLE - scores[phase]:
                raise ValueError("Confidence counts must fit the paired scores.")
    return document["path"], (document["before"], document["after"], followups, calibration)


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
    result = summarize([(before, after) for before, after, _, _ in records])
    followup_results = {}
    for window in FOLLOWUP_WINDOWS:
        reported = [(after, followups[window]) for _, after, followups, _ in records if window in followups]
        followup_results[window] = {"matched_post_and_delayed": len(reported)}
        if reported:
            followup_results[window].update(
                mean_post=round(mean(after for after, _ in reported), 3),
                mean_delayed=round(mean(sample["score"] for _, sample in reported), 3),
                mean_change=round(mean(sample["score"] - after for after, sample in reported), 3),
                mean_elapsed_days=round(mean(sample["elapsedDays"] for _, sample in reported), 1),
            )
    result["followups"] = followup_results
    confidence = [calibration for _, _, _, calibration in records]
    if any(confidence):
        result["pilot_calibration"] = summarize_pilot_calibration(confidence)
    return result


def summarize_pilot_calibration(records):
    matched = [calibration for calibration in records if "early" in calibration and "later" in calibration]
    totals = {}
    for phase in ("early", "later"):
        levels = defaultdict(lambda: {"correct": 0, "attempts": 0})
        for calibration in matched:
            for level, counts in calibration[phase].items():
                levels[level]["correct"] += counts["correct"]
                levels[level]["attempts"] += counts["attempts"]
        totals[phase] = dict(sorted(levels.items()))
    observed = {phase: sum(count["attempts"] for count in levels.values()) for phase, levels in totals.items()}
    return {
        "matched_confidence_pairs": len(matched),
        "paired_score_reports": len(records),
        "possible_attempts_per_phase": len(matched) * POSSIBLE,
        "observed_attempts": observed,
        **tally_calibration(totals),
    }


def tally_metrics(tallies):
    if not isinstance(tallies, dict) or not tallies.keys() <= TARGETS.keys():
        raise ValueError("Use the published metric names in the facilitator tally.")
    output = {}
    for metric, target in TARGETS.items():
        count = tallies.get(metric)
        if count is None:
            output[metric] = {"status": "unmeasured", "target_percent": target}
            continue
        keys = {"successes", "observed", "eligible"}
        if not isinstance(count, dict) or count.keys() != keys or any(type(count[key]) is not int for key in keys):
            raise ValueError(f"{metric} needs integer successes, observed, and eligible counts.")
        successes, observed, eligible = (count[key] for key in ("successes", "observed", "eligible"))
        if not 0 <= successes <= observed <= eligible:
            raise ValueError(f"{metric} needs 0 ≤ successes ≤ observed ≤ eligible.")
        if observed == 0:
            status = "unmeasured"
        elif observed < eligible:
            status = "partial"
        else:
            status = "above_target" if 100 * successes > target * eligible else "at_or_below_target"
        output[metric] = {
            **count,
            "observed_percent": round(100 * successes / observed, 1) if observed else None,
            "target_percent": target,
            "status": status,
        }
    return output


def tally_calibration(forms):
    if not isinstance(forms, dict) or not forms.keys() <= {"early", "later"}:
        raise ValueError("Use early and later equivalent sets for calibration.")
    output = {}
    for phase, levels in forms.items():
        if not isinstance(levels, dict) or not levels.keys() <= {"1", "2", "3"}:
            raise ValueError(f"{phase} calibration needs confidence levels 1–3.")
        output[phase] = {}
        for level, counts in levels.items():
            if (
                not isinstance(counts, dict) or counts.keys() != {"correct", "attempts"}
                or any(type(counts[key]) is not int for key in ("correct", "attempts"))
                or not 0 <= counts["correct"] <= counts["attempts"]
            ):
                raise ValueError(f"{phase} confidence {level} needs valid correct and attempt counts.")
            output[phase][level] = {
                **counts,
                "accuracy_percent": round(100 * counts["correct"] / counts["attempts"], 1) if counts["attempts"] else None,
            }
    return output


def tally_counts(counts, keys, label):
    if not isinstance(counts, dict) or counts.keys() != set(keys) or any(
        type(counts[key]) is not int or counts[key] < 0 for key in keys
    ):
        raise ValueError(f"{label} needs nonnegative integer counts for {', '.join(keys)}.")
    return counts


def tally_participation(data, scores):
    sections = {"enrollment", "application", "intent", "retention"}
    if not isinstance(data, dict) or not data.keys() <= sections:
        raise ValueError("Use enrollment, application, intent, and retention counts for participation.")
    result = {}
    if "enrollment" in data:
        enrollment = tally_counts(data["enrollment"], ("invited", "started", "completed"), "Enrollment")
        invited, started, completed = (enrollment[key] for key in ("invited", "started", "completed"))
        if not scores["matched_pairs"] <= completed <= started <= invited:
            raise ValueError("Enrollment needs matched pairs ≤ completed ≤ started ≤ invited.")
        result["enrollment"] = {**enrollment, "did_not_start": invited - started, "did_not_complete": started - completed}
    if "application" in data:
        keys = ("independent_pass", "assisted", "incomplete", "unobserved")
        application = tally_counts(data["application"], keys, "Application")
        result["application"] = {**application, "total": sum(application.values())}
    if "intent" in data:
        keys = ("yes", "no", "undecided", "unobserved")
        intent = tally_counts(data["intent"], keys, "Intent to continue")
        result["intent"] = {**intent, "total": sum(intent.values())}
    if "retention" in data:
        retention = data["retention"]
        if not isinstance(retention, dict) or not retention.keys() <= FOLLOWUP_WINDOWS.keys():
            raise ValueError("Retention tallies must use the 7- and 30-day windows.")
        result["retention"] = {}
        for window, counts in retention.items():
            tally_counts(counts, ("eligible", "completed"), f"{window} retention")
            eligible, completed = (counts[key] for key in ("eligible", "completed"))
            matched = scores.get("followups", {}).get(window, {}).get("matched_post_and_delayed", 0)
            # An open window may have early submissions outside the cohort of fully observed windows.
            if completed > eligible:
                raise ValueError(f"{window} retention needs completed ≤ eligible.")
            result["retention"][window] = {**counts, "missing": eligible - completed, "matched_scores": matched}
    return result


def read_tallies(document):
    if not isinstance(document, dict) or not document.keys() <= PATHS:
        raise ValueError("Use the two pilot path IDs in the facilitator tally.")
    output = {}
    for path, data in document.items():
        if not isinstance(data, dict) or not data.keys() <= {"metrics", "calibration", "participation"}:
            raise ValueError(f"{path} tally accepts metrics, calibration, and participation.")
        output[path] = {
            "metrics": tally_metrics(data.get("metrics", {})),
            "calibration": tally_calibration(data.get("calibration", {})),
        }
        if "participation" in data:
            output[path]["participation"] = data["participation"]
    return output


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", type=Path)
    parser.add_argument("--tallies", type=Path, help="Optional aggregate facilitator tallies by path.")
    options = parser.parse_args()
    if not options.folder.is_dir():
        parser.error("Provide a directory containing the paired reports.")
    grouped = defaultdict(list)
    for filename in sorted(options.folder.glob("*.json")):
        if options.tallies and filename.resolve() == options.tallies.resolve():
            continue
        try:
            path, record = parse_report(json.loads(filename.read_text()))
        except (OSError, ValueError) as error:
            parser.error(f"Invalid report {filename.name}: {error}")
        grouped[path].append(record)
    summary = {path: summarize_path(records) for path, records in sorted(grouped.items())}
    if options.tallies:
        try:
            tallies = read_tallies(json.loads(options.tallies.read_text()))
            for path in sorted(summary.keys() | tallies.keys()):
                scores = summary.setdefault(path, {"matched_pairs": 0})
                tally = tallies.get(path, {"metrics": tally_metrics({}), "calibration": {}})
                if "participation" in tally:
                    tally["participation"] = tally_participation(tally["participation"], scores)
                scores.update(tally)
        except (OSError, ValueError) as error:
            parser.error(f"Invalid facilitator tally: {error}")
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
