import json
import os
from pathlib import Path
from selectors import DefaultSelector, EVENT_READ
from urllib.error import HTTPError
from urllib.request import Request, urlopen
import subprocess
import sys
from shutil import copyfile
from tempfile import TemporaryDirectory
import unittest
from zipfile import ZipFile


ACADEMY = Path(__file__).resolve().parents[1]
STARTERS = ACADEMY / "public" / "starters"
PYTHON = STARTERS / "python"


class PublishedPythonExamples(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        clean = TemporaryDirectory()
        cls.addClassCleanup(clean.cleanup)
        cls.capstone = Path(clean.name)
        scripts = (
            "evaluate_capstone.py", "inspection_models.py", "inspection_service.py",
            "monitor_inspection.py", "requirements.txt",
        )
        archive = os.environ.get("ACADEMY_CAPSTONE_ARCHIVE")
        if archive:
            cls.capstone = cls.capstone / "ml-service-starter"
            expected = {f"ml-service-starter/{name}" for name in (
                *scripts, "synthetic-inspection.csv", "README.md", "LICENSE", ".gitignore", "test_service.py",
            )}
            with ZipFile(archive) as bundle:
                if set(bundle.namelist()) != expected or len(bundle.namelist()) != len(expected):
                    raise ValueError("The capstone archive contents do not match the published starter.")
                bundle.extractall(clean.name)
            for filename in scripts:
                if (cls.capstone / filename).read_bytes() != (PYTHON / filename).read_bytes():
                    raise ValueError(f"{filename} differs from the lesson download.")
            if (cls.capstone / "synthetic-inspection.csv").read_bytes() != (STARTERS / "synthetic-inspection.csv").read_bytes():
                raise ValueError("The archived dataset differs from the lesson download.")
            return
        for filename in scripts:
            copyfile(PYTHON / filename, cls.capstone / filename)
        copyfile(STARTERS / "synthetic-inspection.csv", cls.capstone / "synthetic-inspection.csv")

    def run_example(self, example, *arguments, directory=PYTHON):
        completed = subprocess.run(
            [sys.executable, "-B", str(directory / example), *map(str, arguments)],
            cwd=directory,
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


    def test_evaluating_the_capstone(self):
        output = self.run_example("evaluate_capstone.py", "synthetic-inspection.csv", directory=self.capstone)
        self.assertIn("Training rows: 72 · held-out rows: 24", output)
        self.assertIn("Never flag baseline:", output)
        self.assertIn("Fixed model policy:", output)
        self.assertIn("Machine A:", output)
        self.assertIn("Machine B:", output)

    def test_starter_input_contract(self):
        if not (self.capstone / "test_service.py").exists():
            self.skipTest("Set ACADEMY_CAPSTONE_ARCHIVE to test the packaged starter.")
        subprocess.run(
            [sys.executable, "-B", "-m", "unittest", "-v"],
            cwd=self.capstone,
            check=True,
            timeout=15,
        )

    def test_monitoring_response(self):
        self.assertEqual(
            self.run_example("monitor_inspection.py", directory=self.capstone),
            "Baseline window: Continue monitoring\n"
            "Missing readings: Investigate increased missing measurements\n"
            "Confirmed incident: Pause automation and return to manual inspection",
        )

    def test_running_the_local_service(self):
        with subprocess.Popen(
            [sys.executable, "-B", "inspection_service.py", "synthetic-inspection.csv", "--port", "0"],
            cwd=self.capstone,
            stdout=subprocess.PIPE,
            stderr=subprocess.DEVNULL,
            text=True,
        ) as server:
            try:
                with DefaultSelector() as selector:
                    selector.register(server.stdout, EVENT_READ)
                    self.assertTrue(selector.select(timeout=15), "The local service did not start.")
                announcement = server.stdout.readline().strip()
                self.assertTrue(announcement.startswith("Listening on http://127.0.0.1:"), announcement)
                address = announcement.removeprefix("Listening on ")

                with urlopen(address + "/health", timeout=5) as response:
                    self.assertEqual(json.load(response)["status"], "ready")

                payload = {"machine": "A", "temperature_c": 53, "vibration_mm_s": 2.4}
                request = Request(address + "/predict", data=json.dumps(payload).encode(), headers={"Content-Type": "application/json"})
                with urlopen(request, timeout=5) as response:
                    score = json.load(response)
                    self.assertEqual(response.status, 200)
                    self.assertTrue(0 <= score["score"] <= 1)
                    self.assertIsInstance(score["flag_for_review"], bool)
                    self.assertEqual(score["model_version"], "inspection-preview-1")

                del payload["vibration_mm_s"]
                invalid = Request(address + "/predict", data=json.dumps(payload).encode(), headers={"Content-Type": "application/json"})
                with self.assertRaises(HTTPError) as error:
                    urlopen(invalid, timeout=5)
                with error.exception as response:
                    self.assertEqual(response.code, 400)
                    self.assertIn("vibration_mm_s", json.load(response)["error"])
            finally:
                server.terminate()
                server.wait(timeout=10)


if __name__ == "__main__":
    unittest.main()
