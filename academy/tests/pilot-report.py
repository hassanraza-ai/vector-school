import json
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory
import unittest


REPORTER = Path(__file__).resolve().parents[1] / "scripts" / "report-pilot.py"


class PilotReportTests(unittest.TestCase):
    def run_report(self, documents, tallies=None, *, quarter=None, checks=None):
        with TemporaryDirectory() as folder:
            for index, document in enumerate(documents):
                (Path(folder) / f"report-{index}.json").write_text(json.dumps(document), encoding="utf-8")
            arguments = [sys.executable, str(REPORTER), folder]
            if tallies is not None:
                tally_file = Path(folder) / "facilitator-tally.json"
                tally_file.write_text(json.dumps(tallies), encoding="utf-8")
                arguments += ["--tallies", str(tally_file)]
            if quarter is not None:
                arguments += ["--quarter", quarter]
            if checks is not None:
                checks_file = Path(folder) / "checks.json"
                checks_file.write_text(json.dumps(checks), encoding="utf-8")
                arguments += ["--checks", str(checks_file)]
            return subprocess.run(
                arguments,
                capture_output=True,
                text=True,
                timeout=10,
            )

    def test_counts_delayed_pairs_separately_from_immediate_pairs(self):
        older = {"version": 1, "path": "foundations", "before": 1, "after": 2, "possible": 3}
        newer = {**older, "version": 2, "before": 2, "after": 3,
                 "followups": {"day7": {"score": 2, "elapsedDays": 8}}}
        result = self.run_report([older, newer])
        self.assertEqual(result.returncode, 0, result.stderr)
        summary = json.loads(result.stdout)["foundations"]
        self.assertEqual(summary["matched_pairs"], 2)
        self.assertEqual(summary["mean_change"], 1)
        self.assertEqual(summary["followups"]["day7"], {
            "matched_post_and_delayed": 1, "mean_post": 3, "mean_delayed": 2,
            "mean_change": -1, "mean_elapsed_days": 8,
        })
        self.assertEqual(summary["followups"]["day30"], {"matched_post_and_delayed": 0})

    def test_rejects_time_outside_the_window_and_unapproved_fields(self):
        report = {"version": 2, "path": "engineer", "before": 0, "after": 3, "possible": 3}
        for followups in (
            {"day7": {"score": 3, "elapsedDays": 30}},
            {"day30": {"score": 3, "elapsedDays": 30, "answer": "private"}},
            {"day30": {"score": False, "elapsedDays": 30}},
        ):
            with self.subTest(followups=followups):
                result = self.run_report([{**report, "followups": followups}])
                self.assertNotEqual(result.returncode, 0)
                self.assertIn("follow-up score or timing", result.stderr)

    def test_confidence_uses_the_same_learners_on_both_forms(self):
        paired = {
            "version": 3, "path": "foundations", "before": 1, "after": 3, "possible": 3, "followups": {},
            "calibration": {"early": {"3": {"correct": 1, "attempts": 2}}, "later": {"3": {"correct": 2, "attempts": 2}}},
        }
        early_only = {**paired, "calibration": {"early": {"3": {"correct": 0, "attempts": 1}}}}
        result = self.run_report([paired, early_only])
        self.assertEqual(result.returncode, 0, result.stderr)
        path = json.loads(result.stdout)["foundations"]
        self.assertEqual(path["matched_pairs"], 2)
        self.assertEqual(path["pilot_calibration"], {
            "matched_confidence_pairs": 1, "paired_score_reports": 2, "possible_attempts_per_phase": 3,
            "observed_attempts": {"early": 2, "later": 2},
            "early": {"3": {"correct": 1, "attempts": 2, "accuracy_percent": 50}},
            "later": {"3": {"correct": 2, "attempts": 2, "accuracy_percent": 100}},
        })

    def test_confidence_rejects_counts_inconsistent_with_the_score(self):
        result = self.run_report([{
            "version": 3, "path": "engineer", "before": 1, "after": 3, "possible": 3, "followups": {},
            "calibration": {"later": {"2": {"correct": 0, "attempts": 1}}},
        }])
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("Confidence counts must fit the paired scores.", result.stderr)

    def test_draft_targets_use_complete_denominators_and_show_missing_outcomes(self):
        tallies = {"engineer": {
            "metrics": {
                "activation": {"successes": 3, "observed": 5, "eligible": 5},
                "lesson_completion": {"successes": 8, "observed": 10, "eligible": 10},
                "return_7_day": {"successes": 3, "observed": 4, "eligible": 10},
            },
            "calibration": {"early": {"2": {"correct": 2, "attempts": 3}}},
        }}
        result = self.run_report([], tallies)
        self.assertEqual(result.returncode, 0, result.stderr)
        engineer = json.loads(result.stdout)["engineer"]
        self.assertEqual(engineer["matched_pairs"], 0)
        self.assertEqual(engineer["metrics"]["activation"]["status"], "at_or_below_target")
        self.assertEqual(engineer["metrics"]["lesson_completion"]["status"], "above_target")
        self.assertEqual(engineer["metrics"]["return_7_day"], {
            "successes": 3, "observed": 4, "eligible": 10, "observed_percent": 75,
            "target_percent": 30, "status": "partial",
        })
        self.assertEqual(engineer["metrics"]["project_submission"]["status"], "unmeasured")
        self.assertEqual(engineer["calibration"]["early"]["2"]["accuracy_percent"], 66.7)

    def test_inconsistent_facilitator_counts_are_rejected(self):
        result = self.run_report([], {"foundations": {"metrics": {
            "activation": {"successes": 4, "observed": 3, "eligible": 5},
        }}})
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("successes ≤ observed ≤ eligible", result.stderr)

    def test_participation_reports_attrition_and_keeps_retention_scores_distinct(self):
        report = {"version": 2, "path": "foundations", "before": 1, "after": 2, "possible": 3,
                  "followups": {"day7": {"score": 2, "elapsedDays": 7}}}
        tallies = {"foundations": {"participation": {
            "enrollment": {"invited": 6, "started": 5, "completed": 4},
            "application": {"independent_pass": 2, "assisted": 1, "incomplete": 0, "unobserved": 1},
            "intent": {"yes": 2, "no": 0, "undecided": 1, "unobserved": 1},
            "retention": {"day7": {"eligible": 3, "completed": 2}, "day30": {"eligible": 0, "completed": 0}},
        }}}
        result = self.run_report([report], tallies)
        self.assertEqual(result.returncode, 0, result.stderr)
        participation = json.loads(result.stdout)["foundations"]["participation"]
        self.assertEqual(participation["enrollment"]["did_not_complete"], 1)
        self.assertEqual(participation["application"]["total"], 4)
        self.assertEqual(participation["intent"]["total"], 4)
        self.assertEqual(participation["retention"]["day7"], {
            "eligible": 3, "completed": 2, "missing": 1, "matched_scores": 1,
        })
        self.assertEqual(participation["retention"]["day30"]["matched_scores"], 0)

    def test_participation_rejects_an_inconsistent_roster_or_personal_fields(self):
        for participation, message in (
            ({"enrollment": {"invited": 2, "started": 1, "completed": 2}}, "Enrollment needs"),
            ({"retention": {"day7": {"eligible": 2, "completed": 3}}}, "completed ≤ eligible"),
            ({"intent": {"yes": 1, "no": 0, "undecided": 0, "unobserved": 0, "name": "private"}}, "Intent to continue needs"),
        ):
            with self.subTest(participation=participation):
                result = self.run_report([], {"foundations": {"participation": participation}})
                self.assertNotEqual(result.returncode, 0)
                self.assertIn(message, result.stderr)
                self.assertNotIn("private", result.stderr)

    def test_quarter_without_evidence_has_no_estimates(self):
        result = self.run_report([], quarter="2026-Q4")
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("No pilot evidence supplied", result.stdout)
        self.assertEqual(result.stdout.count("| Activation | >60% | Unmeasured |"), 2)
        self.assertIn("Days 30–37, post-check → delayed score — Unmeasured", result.stdout)
        self.assertIn("Critical axe violations (goal 0) — Unmeasured", result.stdout)
        for text in ("0/0", "0 pairs", "0.0%", "above target", "paired d_z 0"):
            self.assertNotIn(text, result.stdout)

    def test_quarter_counts_learners_and_keeps_declines_and_null_findings(self):
        report = {
            "version": 3, "path": "engineer", "before": 2, "after": 1, "possible": 3,
            "followups": {"day7": {"score": 1, "elapsedDays": 8}, "day30": {"score": 0, "elapsedDays": 30}},
            "calibration": {"early": {"3": {"correct": 2, "attempts": 2}}, "later": {"3": {"correct": 1, "attempts": 2}}},
        }
        tallies = {"engineer": {
            "participation": {
                "enrollment": {"invited": 10, "started": 9, "completed": 7},
                "application": {"independent_pass": 3, "assisted": 1, "incomplete": 1, "unobserved": 2},
                "intent": {"yes": 4, "no": 0, "undecided": 2, "unobserved": 1},
                "accessibility": {"barriers": 1, "observed": 8, "eligible": 9},
                "retention": {"day7": {"eligible": 7, "completed": 6}, "day30": {"eligible": 5, "completed": 4}},
            },
            "metrics": {
                "activation": {"successes": 3, "observed": 5, "eligible": 5},
                "lesson_completion": {"successes": 8, "observed": 10, "eligible": 10, "learners": 5},
                "module_mastery": {"successes": 5, "observed": 10, "eligible": 10, "learners": 5},
                "return_7_day": {"successes": 3, "observed": 6, "eligible": 9},
                "return_30_day": {"successes": 1, "observed": 7, "eligible": 7},
                "project_submission": {"successes": 2, "observed": 6, "eligible": 6},
                "review_adherence": {"successes": 4, "observed": 10, "eligible": 10, "learners": 6},
            },
            "calibration": {"early": {"1": {"correct": 5, "attempts": 8, "learners": 6}}},
        }}
        checks = {"axe": {"pages": 9, "critical": 1},
                  "mobile": {"routes": 3, "samples_per_route": 5, "max_median_lcp_ms": 2700}}
        result = self.run_report([report] * 5, tallies, quarter="2026-Q4", checks=checks)
        self.assertEqual(result.returncode, 0, result.stderr)
        for text in (
            "2 stopped before completion", "2 completers without paired scores",
            "5 pairs, 2 → 1 out of 3, decline (-1)", "paired d_z undefined",
            "repair leakage in a prediction pipeline) — 3/5", "1 assisted, 1 incomplete", "Would continue — 4/6",
            "Encountered an access barrier — 1/8", "closed windows — 4/5 completed, 1 missing",
            "1 → 1 out of 3, no change (+0)", "1 → 0 out of 3, decline (-1)",
            "8/10 (80.0%) among 5 learners", "9 eligible, 3 missing · partial",
            "10/15 questions rated", "10/10 correct (100.0%, 5 learners) → 5/10 correct (50.0%, 5 learners)",
            "5/8 correct (62.5%, 6 learners)", "1 across 9 pages", "2,700 ms across 3 routes",
        ):
            self.assertIn(text, result.stdout)
        self.assertEqual(result.stdout.count("· above target"), 2)
        self.assertEqual(result.stdout.count("· at or below target"), 4)
        self.assertNotIn("report-0.json", result.stdout)

    def test_quarter_suppresses_small_groups_even_when_attempts_are_numerous(self):
        report = {"version": 2, "path": "foundations", "before": 0, "after": 3, "possible": 3,
                  "followups": {"day7": {"score": 1, "elapsedDays": 7}}}
        tallies = {"foundations": {
            "metrics": {
                "review_adherence": {"successes": 44, "observed": 60, "eligible": 70, "learners": 2},
                "lesson_completion": {"successes": 11, "observed": 20, "eligible": 25},
                "activation": {"successes": 4, "observed": 4, "eligible": 4},
            },
            "calibration": {"early": {"2": {"correct": 30, "attempts": 90, "learners": 1}}},
        }}
        result = self.run_report([report] * 4, tallies, quarter="2026-Q4")
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("Withheld for a small group", result.stdout)
        self.assertIn("Withheld pending a distinct learner count", result.stdout)
        for text in ("44/60", "11/20", "30/90", "4/4", "4 pairs", "decline (", "gain (", "above target"):
            self.assertNotIn(text, result.stdout)

    def test_confidence_suppression_counts_contributors_within_each_level(self):
        rating = {"2": {"correct": 1, "attempts": 1}}
        report = {"version": 3, "path": "foundations", "before": 2, "after": 2, "possible": 3,
                  "followups": {}, "calibration": {"early": rating, "later": rating}}
        rare = {**report, "calibration": {"early": {**rating, "3": {"correct": 1, "attempts": 2}}, "later": rating}}
        result = self.run_report([report] * 4 + [rare], quarter="2026-Q4")
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("Very sure — Withheld for a small group", result.stdout)
        self.assertIn("Somewhat sure — 5/5 correct", result.stdout)
        self.assertNotIn("7/15 questions rated", result.stdout)
        self.assertNotIn("1/2 correct", result.stdout)
        self.assertIn("5/15 questions rated", result.stdout)

    def test_quarter_rejects_invalid_inputs_and_private_fields(self):
        enrollment = {"invited": 10, "started": 8, "completed": 6}
        for path in (
            {"participation": {"enrollment": enrollment, "retention": {"day7": {"eligible": 7, "completed": 2}}}},
            {"participation": {"enrollment": enrollment, "intent": {"yes": 3, "no": 0, "undecided": 1, "unobserved": 0}}},
            {"participation": {"accessibility": {"barriers": 4, "observed": 3, "eligible": 5}}},
            {"metrics": {"lesson_completion": {"successes": 1, "observed": 1, "eligible": 6, "learners": 5}}},
            {"metrics": {"module_mastery": {"successes": 1, "observed": 5, "eligible": 6, "learners": True}}},
            {"calibration": {"early": {"3": {"correct": 4, "attempts": 5, "learners": 0}}}},
        ):
            with self.subTest(path=path):
                result = self.run_report([], {"engineer": path}, quarter="2026-Q4")
                self.assertNotEqual(result.returncode, 0)
                self.assertFalse(result.stdout)
        for options in (
            {"quarter": "2026-Q5"}, {"quarter": "2026-Q4", "checks": {"axe": {"pages": 0, "critical": 0}}},
            {"quarter": "2026-Q4", "checks": {"axe": {"critical": 0, "pages": 1, "url": "private"}}},
        ):
            with self.subTest(options=options):
                result = self.run_report([], **options)
                self.assertNotEqual(result.returncode, 0)
                self.assertNotIn("private", result.stderr)
                self.assertFalse(result.stdout)


if __name__ == "__main__":
    unittest.main()
