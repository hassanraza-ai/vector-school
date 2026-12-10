from pathlib import Path
import subprocess
import sys
import unittest


ACADEMY = Path(__file__).resolve().parents[1]
STARTERS = ACADEMY / "public" / "starters"
PYTHON = STARTERS / "python"


class PublishedPythonExamples(unittest.TestCase):
    def run_example(self, example, *arguments):
        completed = subprocess.run(
            [sys.executable, str(PYTHON / example), *map(str, arguments)],
            capture_output=True,
            text=True,
            check=True,
            timeout=15,
        )
        return completed.stdout.strip()

    def assert_output(self, example, output, *arguments):
        self.assertEqual(self.run_example(example, *arguments), output)

    def test_preparing_data(self):
        self.assert_output("prepare_readings.py", "A01, A03, B02\nRemoved rows: 3")

    def test_evaluating_the_inspection_rules(self):
        self.assert_output(
            "frame_inspection.py",
            "Never flag: accuracy=0.750, recall=0.00, cost=8\n"
            "Rule: accuracy=0.875, recall=1.00, cost=1",
        )

    def test_preserving_batch_boundaries(self):
        self.assert_output(
            "split_inspection.py",
            "Training: 72 rows, batches ['1', '2', '3', '4', '5', '6']\n"
            "Test: 24 rows, batches ['7', '8']\n"
            "Features: machine, temperature_c, vibration_mm_s",
            STARTERS / "synthetic-inspection.csv",
        )

    def test_fitting_the_regression(self):
        self.assert_output("fit_baseline.py", "Model: 1.0 + 2.0 × x\nBaseline MAE: 6.0\nModel MAE: 1.0")


    def test_inspection_model_workflows(self):
        expected = {
            "folds": ["Fold 3 held-out batches:", "Logistic regression:"],
            "thresholds": ["Threshold 0.25:", "Threshold 0.50:", "Threshold 0.75:"],
            "pipeline": ["Transformed fields: 4", "Predictions for one missing reading on an unseen machine: 1"],
            "ensemble": ["Logistic regression:", "Random forest:"],
            "clusters": ["Clusters 2:", "Clusters 3:"],
        }
        for exercise, fragments in expected.items():
            with self.subTest(exercise=exercise):
                output = self.run_example("inspection_models.py", exercise, STARTERS / "synthetic-inspection.csv")
                for fragment in fragments:
                    self.assertIn(fragment, output)


if __name__ == "__main__":
    unittest.main()
