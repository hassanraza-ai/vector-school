import json
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory
import unittest


REPORTER = Path(__file__).resolve().parents[1] / "scripts" / "report-pilot.py"


class PilotReportTests(unittest.TestCase):
    def run_report(self, documents):
        with TemporaryDirectory() as folder:
            for index, document in enumerate(documents):
                (Path(folder) / f"report-{index}.json").write_text(json.dumps(document), encoding="utf-8")
            return subprocess.run(
                [sys.executable, str(REPORTER), folder],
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


if __name__ == "__main__":
    unittest.main()
