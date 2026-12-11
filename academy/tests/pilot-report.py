import json
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory
import unittest


REPORTER = Path(__file__).resolve().parents[1] / "scripts" / "report-pilot.py"


class PilotReportTests(unittest.TestCase):
    def run_report(self, documents, tallies=None):
        with TemporaryDirectory() as folder:
            for index, document in enumerate(documents):
                (Path(folder) / f"report-{index}.json").write_text(json.dumps(document), encoding="utf-8")
            arguments = [sys.executable, str(REPORTER), folder]
            if tallies is not None:
                tally_file = Path(folder) / "facilitator-tally.json"
                tally_file.write_text(json.dumps(tallies), encoding="utf-8")
                arguments += ["--tallies", str(tally_file)]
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


if __name__ == "__main__":
    unittest.main()
