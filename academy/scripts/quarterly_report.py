"""Quarterly Markdown draft from validated aggregate pilot evidence."""

MIN_LEARNERS = 5
PATHS = {
    "foundations": ("AI Foundations", "judge generalization on unseen data"),
    "engineer": ("Machine Learning Engineer", "repair leakage in a prediction pipeline"),
}
METRICS = {
    "activation": "Activation",
    "lesson_completion": "Lesson completion (learner–lesson pairs)",
    "module_mastery": "Module mastery (learner–module pairs)",
    "return_7_day": "7-day return",
    "return_30_day": "30-day return",
    "project_submission": "Project submission",
    "review_adherence": "Review adherence (due reviews)",
}
METHODS = "https://github.com/hassanraza-ai/vector-school/blob/main/academy/PILOT.md"
HIDDEN = "Withheld for a small group"
UNKNOWN = "Unmeasured"


def summarize_checks(data):
    fields = {
        "axe": {"pages", "critical"},
        "mobile": {"routes", "samples_per_route", "max_median_lcp_ms"},
    }
    if not isinstance(data, dict) or not data.keys() <= fields.keys():
        raise ValueError("Use axe and mobile checks only.")
    for name, counts in data.items():
        if not isinstance(counts, dict) or counts.keys() != fields[name] or any(
            type(value) is not int or value < (0 if key == "critical" else 1)
            for key, value in counts.items()
        ):
            raise ValueError(f"Invalid {name} measurements.")
    axe, mobile = data.get("axe"), data.get("mobile")
    return [
        "Critical axe violations (goal 0) — " + (
            f"{axe['critical']} across {axe['pages']} pages" if axe else UNKNOWN),
        "Slowest route’s median mobile LCP (goal below 2,500 ms) — " + (
            f"{mobile['max_median_lcp_ms']:,} ms across {mobile['routes']} routes, "
            f"{mobile['samples_per_route']} runs per route" if mobile else UNKNOWN),
    ]


def rate(successes, observed, eligible, learners):
    if not observed:
        return "No outcomes observed" if eligible else UNKNOWN
    if learners is None:
        return "Withheld pending a distinct learner count"
    if learners < MIN_LEARNERS:
        return HIDDEN
    return (f"{successes}/{observed} ({100 * successes / observed:.1f}%) among {learners} learners, "
            f"{eligible} eligible, {eligible - observed} missing")


def product_rows(metrics, targets, repeated):
    for key, target in targets.items():
        row = metrics.get(key, {})
        result = UNKNOWN
        if "observed" in row:
            learners = row.get("learners") if key in repeated else row["observed"]
            result = rate(row["successes"], row["observed"], row["eligible"], learners)
            if learners is not None and learners >= MIN_LEARNERS:
                result += " · " + row["status"].replace("_", " ")
        yield f"| {METRICS[key]} | >{target}% | {result} |"


def score_change(row, first, second):
    change = row["mean_change"]
    direction = "gain" if change > 0 else "decline" if change < 0 else "no change"
    return f"{row[first]} → {row[second]} out of 3, {direction} ({change:+g})"


def learning_rows(scores, objective):
    participation = scores.get("participation", {})
    enrollment = participation.get("enrollment")
    result = UNKNOWN
    if enrollment and enrollment["invited"]:
        result = HIDDEN if enrollment["started"] < MIN_LEARNERS else (
            f"{enrollment['invited']} invited, {enrollment['started']} started, "
            f"{enrollment['completed']} completed, {enrollment['did_not_start']} did not start, "
            f"{enrollment['did_not_complete']} stopped before completion")
    yield f"Enrollment and attrition — {result}"

    pairs = scores.get("matched_pairs", 0)
    result = HIDDEN if pairs else UNKNOWN
    if pairs >= MIN_LEARNERS:
        dz = scores["paired_dz"]
        result = (f"{pairs} pairs, {score_change(scores, 'mean_before', 'mean_after')}, "
                  f"paired d_z {dz if dz is not None else 'undefined (constant differences)'}")
        if enrollment:
            result += f", {enrollment['completed'] - pairs} completers without paired scores"
    yield f"Pre-check → post-check — {result}"

    for section, label, success in (
        ("application", f"Independent transfer ({objective})", "independent_pass"),
        ("intent", "Would continue", "yes"),
        ("accessibility", "Encountered an access barrier", "barriers"),
    ):
        row = participation.get(section)
        result = UNKNOWN
        if row:
            if section == "accessibility":
                eligible, observed = row["eligible"], row["observed"]
            else:
                eligible = row["total"]
                observed = eligible - row["unobserved"]
            result = rate(row[success], observed, eligible, observed)
            if section == "application" and observed >= MIN_LEARNERS:
                result += f", {row['assisted']} assisted, {row['incomplete']} incomplete"
        yield f"{label} — {result}"

    for window, days in (("day7", "7–13"), ("day30", "30–37")):
        tally = participation.get("retention", {}).get(window)
        result = UNKNOWN
        if tally and tally["eligible"]:
            result = HIDDEN if tally["eligible"] < MIN_LEARNERS else (
                f"{tally['completed']}/{tally['eligible']} completed, {tally['missing']} missing")
        elif tally:
            result = "No full windows yet"
        yield f"Days {days} after post-check, closed windows — {result}"
        delayed = scores.get("followups", {}).get(window, {})
        matched = delayed.get("matched_post_and_delayed", 0)
        result = HIDDEN if matched else UNKNOWN
        if matched >= MIN_LEARNERS:
            result = (f"{matched} pairs, {score_change(delayed, 'mean_post', 'mean_delayed')}, "
                      f"mean delay {delayed['mean_elapsed_days']} days")
        yield f"Days {days}, post-check → delayed score — {result}"


def calibration_rows(scores):
    for key, label in (("pilot_calibration", "Paired forms"), ("calibration", "Facilitator sets")):
        data = scores.get(key, {})
        if not data:
            yield f"{label} — {UNKNOWN}"
            continue
        if key == "pilot_calibration":
            pairs = data["matched_confidence_pairs"]
            if pairs < MIN_LEARNERS:
                yield f"{label} — {HIDDEN if pairs else UNKNOWN}"
                continue
            yield f"{label} — {pairs} learners rated both forms"
            for phase in ("early", "later"):
                if all(row["learners"] >= MIN_LEARNERS for row in data[phase].values()):
                    yield (f"{label}, {phase} — {data['observed_attempts'][phase]}/"
                           f"{data['possible_attempts_per_phase']} questions rated")
        for level, name in (("1", "Guessing"), ("2", "Somewhat sure"), ("3", "Very sure")):
            results = []
            for phase in ("early", "later"):
                counts = data.get(phase, {}).get(level, {})
                if not counts.get("attempts"):
                    results.append(UNKNOWN)
                elif "learners" not in counts:
                    results.append("Distinct learner count missing")
                elif counts["learners"] < MIN_LEARNERS:
                    results.append(HIDDEN)
                else:
                    results.append(f"{counts['correct']}/{counts['attempts']} correct "
                                   f"({counts['accuracy_percent']}%, {counts['learners']} learners)")
            yield f"{label}, {name} — {' → '.join(results)}"


def render_quarter(quarter, summary, targets, repeated, checks):
    lines = [
        f"# Vector School learning report · {quarter} · Draft", "",
        "## What changed", "",
        "Review the [curriculum changelog](https://github.com/hassanraza-ai/vector-school/blob/main/academy/CHANGELOG.md) "
        "and record the changes included in this cohort’s build before publication.", "",
        f"[Methods and denominators]({METHODS}#what-counts-as-progress) · "
        f"[Transfer tasks]({METHODS}#observe-independent-application)", "",
        "Targets are hypotheses. Partial results use observed outcomes only. "
        "Return counts a second study day. Delayed scores measure retention on fresh examples.", "",
    ]
    if not summary:
        lines += ["No pilot evidence supplied. Learning outcomes remain unmeasured.", ""]
    for path, (title, objective) in PATHS.items():
        scores = summary.get(path, {})
        lines += [f"## {title}", "", "### Participation, transfer and score changes", ""]
        lines.extend(f"- {row}" for row in learning_rows(scores, objective))
        lines += ["", "### Engagement and outcomes", "", "| Measure | Target | Result |", "|---|---|---|"]
        lines.extend(product_rows(scores.get("metrics", {}), targets, repeated))
        lines += ["", "### Calibration", "",
                  "Compare early → later accuracy within confidence levels. The goal is closer agreement "
                  "between confidence and correctness. The labels have no assigned probabilities.", ""]
        lines.extend(f"- {row}" for row in calibration_rows(scores))
        lines.append("")
    lines += [
        "## Platform checks", "", *(f"- {check}" for check in checks), "",
        "## Limitations", "",
        f"Results from fewer than {MIN_LEARNERS} contributing learners are withheld. "
        "Voluntary sharing and attrition may bias comparisons. Three-item forms give coarse estimates. "
        "Paired d_z divides mean change by the sample standard deviation of changes and can be unstable. "
        "Score changes alone cannot establish causation. Delayed pairs may include responses from windows "
        "still open. Automated checks cannot establish accessibility for all learners.", "",
        "## Proposed follow-up", "",
        "Retest observed access barriers on the affected route and input method. "
        "Compare a worked example with the current lesson using the same independent transfer rubric "
        "and fresh delayed items. Pre-register the comparison and stopping rule. Report unchanged and "
        "negative results as well as gains. Update retention after both windows close.",
    ]
    return "\n".join(lines)
