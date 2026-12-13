from contextlib import contextmanager
import csv
import json
import os
from pathlib import Path
import re
from selectors import DefaultSelector, EVENT_READ
from urllib.error import HTTPError
from urllib.request import Request, urlopen
import subprocess
import sys
from shutil import copyfile
from sqlite3 import connect
from tempfile import TemporaryDirectory
import unittest
from zipfile import ZipFile


ACADEMY = Path(__file__).resolve().parents[1]
STARTERS = ACADEMY / "public" / "starters"
PYTHON = STARTERS / "python"
LESSONS = ACADEMY / "src" / "content" / "lessons"


class PublishedPythonExamples(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        clean = TemporaryDirectory()
        cls.addClassCleanup(clean.cleanup)
        cls.capstone = Path(clean.name)
        cls.expansion = ACADEMY / "starter-projects"
        if packaged_starters := os.environ.get("ACADEMY_EXPANSION_STARTERS"):
            for name in ("analytics-study", "deep-model-evaluation"):
                source = cls.expansion / name
                files = {entry.name: entry for entry in source.iterdir() if entry.is_file()}
                files["LICENSE"] = ACADEMY.parent / "LICENSE"
                with ZipFile(Path(packaged_starters) / f"{name}.zip") as bundle:
                    if sorted(bundle.namelist()) != sorted(f"{name}/{file}" for file in files):
                        raise ValueError(f"Unexpected files in the {name} archive.")
                    for filename, original in files.items():
                        if bundle.read(f"{name}/{filename}") != original.read_bytes():
                            raise ValueError(f"Packaged {name}/{filename} differs from the source.")
                    bundle.extractall(clean.name)
            cls.expansion = Path(clean.name)
        scripts = (
            "evaluate_capstone.py", "inspection_models.py", "inspection_service.py",
            "monitor_inspection.py", "requirements.txt",
        )
        notebook = "inspection-evaluation.ipynb"
        archive = os.environ.get("ACADEMY_CAPSTONE_ARCHIVE")
        if archive:
            cls.capstone = cls.capstone / "ml-service-starter"
            expected = {f"ml-service-starter/{name}" for name in (
                *scripts, notebook, "synthetic-inspection.csv", "README.md", "LICENSE", ".gitignore", "test_service.py",
            )}
            with ZipFile(archive) as bundle:
                if set(bundle.namelist()) != expected or len(bundle.namelist()) != len(expected):
                    raise ValueError("The capstone archive contents do not match the published starter.")
                bundle.extractall(clean.name)
            for filename in scripts:
                if (cls.capstone / filename).read_bytes() != (PYTHON / filename).read_bytes():
                    raise ValueError(f"{filename} differs from the lesson download.")
            for filename in (notebook, "synthetic-inspection.csv"):
                if (cls.capstone / filename).read_bytes() != (STARTERS / filename).read_bytes():
                    raise ValueError(f"{filename} differs from the published download.")
            return
        for filename in scripts:
            copyfile(PYTHON / filename, cls.capstone / filename)
        copyfile(STARTERS / "synthetic-inspection.csv", cls.capstone / "synthetic-inspection.csv")
        copyfile(STARTERS / notebook, cls.capstone / notebook)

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

    def assert_published_output(self, lesson, output):
        text = (LESSONS / f"{lesson}.mdx").read_text(encoding="utf-8")
        blocks = re.findall(r"^```text\n([\s\S]*?)^```$", text, flags=re.MULTILINE)
        self.assertEqual(len(blocks), 1, f"Publish one expected output block in {lesson}.")
        expected = blocks[0].strip()
        self.assertTrue(expected)
        self.assertEqual(output, expected)

    @unittest.skipUnless(os.environ.get("ACADEMY_EXPANSION_STARTERS"), "requires the packaged preview")
    def test_portfolio_downloads(self):
        directory = Path(os.environ["ACADEMY_EXPANSION_STARTERS"])
        paths = {file.stem for file in (ACADEMY / "src/content/paths").glob("*.md")}
        self.assertEqual({file.stem.removesuffix("-portfolio") for file in directory.glob("*-portfolio.zip")}, paths)
        for path in sorted(paths):
            root = f"{path}-portfolio/"
            with self.subTest(path=path), ZipFile(directory / f"{path}-portfolio.zip") as bundle:
                self.assertEqual(len(set(bundle.namelist())), len(bundle.namelist()))
                self.assertTrue(all(name.startswith(root) and ".." not in name.split("/") for name in bundle.namelist()))
                for file in ("README.md", "EVIDENCE.md", "CHALLENGE.md", "SOLUTION.md", "starter/README.md", "LICENSE"):
                    self.assertTrue(bundle.read(root + file).strip())
                self.assertIn(b"## Check the changed assumption", bundle.read(root + "SOLUTION.md"))
                self.assertNotIn(b"## Check the changed assumption", bundle.read(root + "CHALLENGE.md"))
                self.assertIn(b"- [ ] proficient", bundle.read(root + "EVIDENCE.md"))
                self.assertIn(b"EVIDENCE.md", bundle.read(root + ".gitignore"))
                self.assertIn(b"## Proficient", bundle.read(root + "SCORING.md"))
                with TemporaryDirectory() as work:
                    bundle.extractall(work)
                    run = subprocess.run([sys.executable, "-I", "verify.py"], cwd=Path(work) / root,
                                         capture_output=True, check=True, text=True, timeout=15)
                    self.assertIn("Portfolio structure verified", run.stdout)
                starter = bundle.read(root + "starter/README.md").decode()
                if path == "domain":
                    for file, batch in zip(("tuning", "indoor", "outdoor"), re.findall(r"```csv\n(.*?)\n```", starter, re.S), strict=True):
                        self.assertEqual(bundle.read(root + f"starter/{file}.csv").decode().strip(), batch)
                if path in ("data-science", "deep-learning", "machine-learning-engineer"):
                    archive = {"data-science": "analytics-study", "deep-learning": "deep-model-evaluation",
                               "machine-learning-engineer": "ml-service-starter"}[path]
                    with ZipFile(directory / (archive + ".zip")) as original:
                        for file in original.namelist():
                            name = Path(file).name
                            expected = root + ("LICENSE" if name == "LICENSE" else "starter/" + name)
                            self.assertEqual(bundle.read(expected), original.read(file))
                elif "```python" in starter:
                    code, = re.findall(r"```python\n(.*?)\n```", starter, re.S)
                    script, = [name for name in bundle.namelist() if name.startswith(root + "starter/") and name.endswith(".py")]
                    self.assertIn(Path(script).name, starter)
                    self.assertEqual(bundle.read(script).decode().strip(), code.strip())

    def test_project_packet_examples(self):
        # Run exactly the code distributed in each Markdown starter, including
        # cases where the exercise asks for an explicit evaluation split.
        cases = [
            ("agents", [], ["'calls': 13", "'calls': 15", "'correct': 10"]),
            ("architect", [], ["local 1 code local A 1 40", "outage 10 text timeout J 1 290"]),
            ("dataeng", [], ["('e1', (2, 'A', 1, 6))", "('e6', (12, 'B', 11, 3))"]),
            ("edge", [], ["p90 4 max 5", "pruned misses ['C', 'D', 'F', 'G']"]),
            ("genai", [], ["strict True hits 5 good 4 eligible 6", "p95 ms 480 mean credits 165.0"]),
            ("media", [], ["first active sample 5600", "first active sample 4000"]),
            ("mlops", [], ["'labeled': 5", "'mistakes': [1, 5]"]),
            ("nlp", ["score"], ["r2 new", "r6 legacy"]),
            ("research", [], ["4,3,0.375,-0.375,0.28125,0.28125,0.0", "102.990234375"]),
            ("robotics", [], ["learned 0.18 65 100", "fixed 3.0 100 100"]),
            ("vision", ["dev"], ["threshold 6", "threshold 8"]),
            ("vision", ["reserve", "6"], ["R2 clear [] reference [4]", "R4 alert [1] reference []"]),
        ]
        directory = Path(os.environ.get("ACADEMY_EXPANSION_STARTERS", STARTERS))
        for name, args, expected in cases:
            with self.subTest(name=name, args=args), TemporaryDirectory() as work:
                packet = (directory / f"{name}.md").read_text(encoding="utf-8")
                self.assertEqual(packet, (STARTERS / f"{name}.md").read_text(encoding="utf-8"))
                code, = re.findall(r"```python\n(.*?)\n```", packet, re.DOTALL)
                result = subprocess.run(
                    [sys.executable, "-I", "-c", code, *args], cwd=work, text=True,
                    capture_output=True, timeout=20,
                )
                self.assertEqual(result.returncode, 0, result.stderr)
                for fragment in expected:
                    self.assertIn(fragment, result.stdout)

    def run_lesson_python(self, lesson, probe="", *, setup=""):
        text = (LESSONS / f"{lesson}.mdx").read_text(encoding="utf-8")
        blocks = re.findall(r"^```python\n([\s\S]*?)^```$", text, flags=re.MULTILINE)
        self.assertEqual(len(blocks), 1, f"Expected one Python example in {lesson}.")
        with TemporaryDirectory() as work:
            result = subprocess.run(
                [sys.executable, "-I", "-S", "-c", "\n".join((setup, blocks[0], probe))],
                cwd=work, text=True, capture_output=True, timeout=15,
            )
        self.assertEqual(result.returncode, 0, result.stderr)
        return result.stdout.strip()

    def test_core_lesson_examples(self):
        # Exercise additional cases for examples that only contain assertions.
        cases = [
            ("genai-adapter",
             'print([read_reply(reply, "D", "room") for reply in '
             '[None, "HANDOFF", "ANSWER | X | room", "ANSWER | D | room"]])',
             "['format', 'deferred', 'unsupported', 'review']"),
            ("genai-monitoring",
             "print(action(19, 7, 0), action(20, 6, 0), action(20, 7, 0), action(20, 7, 1))",
             "collect observe investigate pause"),
            ("genai-repeats", "print(passes)", "{'a': 3, 'b': 2, 'g': 3, 'h': 2}"),
            ("genai-scope",
             'print(top("South", "summer"), top("North", "summer"), permitted("North", hit, hit))',
             "('South', 'B') None True"),
            ("genai-vectors", "print(search((1, 1)), search((-1, 0)))", "['A', 'B', 'C'] []"),
            ("mlops-delivery",
             'print([eligible("B", {**mixed, "contract": ("B", status)}) for status in (False, 1, True)])',
             "[False, False, True]"),
            ("nlp-pretrain", "", "1.213 3.36"),
            ("research-replication", "print(reference(1/4))", "(1.0, 2.0, 0.5)"),
            ("vision-sample", "print(replay(0) >= 0.7)", "2 0.7\n1 0.5\nFalse\n2 1.0\n1 0.875\nTrue"),
        ]
        for lesson, probe, expected in cases:
            with self.subTest(lesson=lesson):
                self.assertEqual(self.run_lesson_python(lesson, probe), expected)

    def test_vision_segment_probabilities_loss_and_mask(self):
        output = self.run_lesson_python("vision-segment")
        probabilities, loss, mask = output.rsplit(" ", 2)
        self.assertEqual([round(value, 3) for value in json.loads(probabilities)], [0.731, 0.378, 0.378, 0.5])
        self.assertAlmostEqual(float(loss), 0.4886407091)
        self.assertEqual(mask, "[]")

    def test_specialization_lesson_examples(self):
        cases = [
            ("agents-planning",
             'print([next_request("L", phase, budget) for phase in ("read", "review") for budget in (2, 1, 0)])',
             "[('read', 'L'), 'REFER', 'REFER', ('review', 'L'), ('review', 'L'), 'REFER']"),
            ("edge-parity", "",
             "(130, 129) ((2, 1), 5, 1) ((1, 2), 1, 0)\n"
             "(130, 130) ((2, 2), 4, 1) ((2, 2), 4, 1)\n"
             "(129, 128) ((1, 0), 3, 0) ((0, 1), -1, 0)\n"
             "(128, 129) ((0, 1), -1, 0) ((1, 0), 3, 0)"),
            ("media-synthesis",
             "print(audio[start-1], audio[start], audio[start+8], audio[start+399], audio[start+400])",
             "[(0, False), (4, False), (8, False), (12, False), (16, True), (12, False), "
             "(8, False), (4, False)] 3200 1600\n0 900 -900 -900 0"),
            ("robotics-policy-gradient",
             "from math import log\n"
             "print(round(update(0, 1, 5, 2, 0.2), 3), update(0, 0, 3, 2, 0.2), "
             "round(update(log(4), 1, -7, 3, 0.1) - log(4), 3))",
             "0.3 -0.1 -0.2"),
        ]
        for lesson, probe, expected in cases:
            with self.subTest(lesson=lesson):
                self.assertEqual(self.run_lesson_python(lesson, probe), expected)

    def test_dataeng_lesson_examples(self):
        # Both lessons build on the dock starter through its ingestion checks.
        packet = (STARTERS / "dataeng.md").read_text(encoding="utf-8")
        starter, = re.findall(r"```python\n(.*?)\n```", packet, re.DOTALL)
        setup, _ = starter.split("db = sqlite3.connect(", 1)
        cases = [
            ("dataeng-checkpoint",
             'print(offset, saved["B"])\nadvance(restored, stream[6:])\nprint(restored["A"], restored["B"])',
             "4 (2, 'e2', 4)\n(6, 'e3', 2) (11, 'e6', 3)"),
            ("dataeng-warehouse",
             "print(refresh(events, report, stream[6:]))\nprint(sorted(report.items()))",
             "{('B', 6)}\n[(('A', 0), (14, 2)), (('A', 6), (2, 1)), (('B', 0), (4, 2)), (('B', 6), (3, 1))]"),
        ]
        for lesson, probe, expected in cases:
            with self.subTest(lesson=lesson):
                self.assertEqual(self.run_lesson_python(lesson, probe, setup=setup), expected)

    def test_preparing_data(self):
        self.assert_published_output("prepare-reproducible-data", self.run_example("prepare_readings.py"))

    def test_readiness_script_filters_and_averages_readings(self):
        self.assertEqual(self.run_example("readiness.py"), "[18, 20, 22]\n20.0")

    def test_evaluating_the_inspection_rules(self):
        self.assert_published_output("frame-a-prediction", self.run_example("frame_inspection.py"))

    def test_preserving_batch_boundaries(self):
        output = self.run_example("split_inspection.py", STARTERS / "synthetic-inspection.csv")
        self.assert_published_output("prevent-data-leakage", output)

    def test_analytics_starter_reproduces_notebook_comparisons(self):
        directory = self.expansion / "analytics-study"
        notebook = json.loads((directory / "bus-reliability.ipynb").read_text(encoding="utf-8"))
        [cell] = [cell for cell in notebook["cells"] if cell["cell_type"] == "code"]
        output = subprocess.check_output(
            [sys.executable, "-B", "-c", "".join(cell["source"])], cwd=directory, text=True, timeout=15,
        )
        self.assertEqual(output, "".join(cell["outputs"][0]["text"]))
        changed = self.run_example("summarize_arrivals.py", "arrivals.csv", "--late-minutes", "8", directory=directory)
        self.assertIn("A | evening | current | 4 | 4 | 2 | 0 | 50.0%", changed)

    def test_analytics_normalizes_ids_and_times(self):
        directory = self.expansion / "analytics-study"
        with TemporaryDirectory() as folder:
            arrivals = Path(folder) / "padded.csv"
            header = "arrival_id,week,route,period,scheduled,recorded\n"
            row = " a01 ,baseline,A,morning, 08:20 , 08:25 \n"
            arrivals.write_text(header + row)
            padded = self.run_example("summarize_arrivals.py", arrivals, directory=directory)
            arrivals.write_text(header + row.replace(" ", ""))
            self.assertEqual(padded, self.run_example("summarize_arrivals.py", arrivals, directory=directory))
            for extra, message in [(row.replace(" ", ""), "unique ID"), ("a02,baseline,A,morning,09:00,15:99\n", "a02")]:
                arrivals.write_text(header + row + extra)
                with self.assertRaises(subprocess.CalledProcessError) as error:
                    self.run_example("summarize_arrivals.py", arrivals, directory=directory)
                self.assertIn(message, error.exception.stderr)

    def test_analytics_join_preserves_missing_arrivals(self):
        script = self.expansion / "analytics-study" / "join-arrivals.sql"
        with connect(":memory:") as connection:
            connection.executescript(script.read_text(encoding="utf-8"))
            self.assertEqual(connection.execute("SELECT COUNT(*) FROM raw_join").fetchone(), (4,))
            connection.execute("INSERT INTO observations VALUES (4, 'a03', '08:39')")
            rows = connection.execute(
                "SELECT arrival_id, recorded FROM one_row_per_arrival ORDER BY arrival_id",
            ).fetchall()
        self.assertEqual(rows, [("a01", "08:06"), ("a02", None), ("a03", "08:39")])

    def test_analytics_predictor_scores_reserved_outcomes_only(self):
        directory = self.expansion / "analytics-study"
        output = self.run_example("evaluate_arrivals.py", "arrivals.csv", "reserved-arrivals.csv", directory=directory)
        self.assertIn("Pooled historical late rate: 37.9% (29 observed)", output)
        self.assertIn("B | morning | 33.3% | 1 | 2/4", output)
        self.assertIn("Scored 14 of 16 reserved arrivals.", output)
        self.assertIn("Brier score: pooled 0.247, route and period 0.205", output)
        with self.assertRaises(subprocess.CalledProcessError) as rejected:
            self.run_example("evaluate_arrivals.py", "arrivals.csv", "arrivals.csv", directory=directory)
        self.assertIn("must have different IDs", rejected.exception.stderr)

    def test_deep_model_starter_holds_out_whole_batches(self):
        directory = self.expansion / "deep-model-evaluation"
        batches = set()
        with TemporaryDirectory() as folder:
            for split, count in (("train", 128), ("validation", 32), ("held-out", 48)):
                path = Path(folder) / f"{split}.json"
                output = self.run_example("stripe_inspection.py", "--split", split, "--output", path, directory=directory)
                rows = json.loads(path.read_text(encoding="utf-8"))
                self.assertEqual(len(rows), count)
                self.assertEqual(len({row["sample"] for row in rows}), count)
                self.assertTrue(all(len(row["pixels"]) == 64 for row in rows))
                split_batches = {row["batch"] for row in rows}
                self.assertFalse(batches & split_batches)
                batches.update(split_batches)
        self.assertIn("all: 45/48 correct", output)
        self.assertIn("low-contrast: 13/16 correct", output)

    def test_deep_model_compares_validation_and_held_out_results(self):
        directory = self.expansion / "deep-model-evaluation"
        validation = self.run_example("train_stripes.py", directory=directory)
        self.assertTrue(validation.startswith("validation,"))
        self.assertIn("all: model 32/32, baseline 32/32", validation)
        self.assertNotIn("low-contrast", validation)

        held_out = self.run_example("train_stripes.py", "--held-out", directory=directory)
        self.assertTrue(held_out.startswith("held-out,"))
        self.assertIn("all: model 47/48, baseline 45/48", held_out)
        self.assertIn("low-contrast: model 15/16, baseline 13/16", held_out)
        self.assertIn("expected horizontal, model horizontal, baseline vertical", held_out)
        self.assertIn("expected vertical, model horizontal, baseline vertical", held_out)

    def test_deep_model_learning_curves_share_the_same_start(self):
        directory = self.expansion / "deep-model-evaluation"
        with TemporaryDirectory() as folder:
            plain = Path(folder) / "unpenalized.csv"
            regularized = Path(folder) / "regularized.csv"
            self.run_example("train_stripes.py", "--curve", plain, directory=directory)
            self.run_example("train_stripes.py", "--l2", "0.05", "--curve", regularized, directory=directory)
            with plain.open(encoding="utf-8", newline="") as source:
                plain_rows = list(csv.DictReader(source))
            with regularized.open(encoding="utf-8", newline="") as source:
                regularized_rows = list(csv.DictReader(source))
            with self.assertRaises(subprocess.CalledProcessError) as rejected:
                self.run_example("train_stripes.py", "--curve", plain, "--held-out", directory=directory)
            self.assertIn("on validation runs", rejected.exception.stderr)
        self.assertEqual(len(plain_rows), 61)
        self.assertEqual(len(regularized_rows), 61)
        self.assertEqual(plain_rows[0]["epoch"], "0")
        self.assertEqual(plain_rows[0], regularized_rows[0])
        self.assertEqual(plain_rows[-1]["epoch"], "60")
        self.assertEqual(regularized_rows[-1]["epoch"], "60")
        self.assertLess(float(plain_rows[-1]["validation_loss"]), float(plain_rows[0]["validation_loss"]))
        self.assertNotEqual(plain_rows[-1]["validation_loss"], regularized_rows[-1]["validation_loss"])

    def test_deep_model_profiles_comparable_inference_workloads(self):
        directory = self.expansion / "deep-model-evaluation"
        profile = json.loads(self.run_example("benchmark_stripes.py", "--repeats", "3", directory=directory))
        self.assertEqual(profile["evaluation_split"], "validation")
        self.assertEqual(profile["model_parameter_bytes"], 8592)
        measurements = [
            (profile["training"], 128),
            (profile["inference"]["baseline"], 32),
            (profile["inference"]["model"], 32),
        ]
        for results, samples in measurements:
            self.assertEqual(results["samples_per_run"], samples)
            self.assertEqual(results["repeats"], 3)
            self.assertGreater(results["peak_traced_bytes"], 0)
            self.assertLessEqual(0, results["min_ms"])
            self.assertLessEqual(results["min_ms"], results["median_ms"])
            self.assertLessEqual(results["median_ms"], results["max_ms"])
        self.assertEqual(profile["inference"]["baseline"]["correct"], 32)
        self.assertEqual(profile["inference"]["model"]["correct"], 32)

    def test_fitting_the_regression(self):
        self.assert_published_output("fit-a-first-model", self.run_example("fit_baseline.py"))


    def test_inspection_model_workflows(self):
        lessons_by_exercise = {
            "folds": "estimate-generalization",
            "thresholds": "evaluate-classifier",
            "pipeline": "build-a-pipeline",
            "ensemble": "compare-tree-ensemble",
            "clusters": "evaluate-clusters",
        }
        for exercise, lesson in lessons_by_exercise.items():
            with self.subTest(exercise=exercise):
                output = self.run_example("inspection_models.py", exercise, STARTERS / "synthetic-inspection.csv")
                self.assert_published_output(lesson, output)


    def test_evaluating_the_capstone(self):
        output = self.run_example("evaluate_capstone.py", "synthetic-inspection.csv", "--threshold", "0.5", directory=self.capstone)
        self.assertIn("Training rows: 72 · held-out rows: 24", output)
        self.assertIn("Never flag baseline:", output)
        self.assertIn("Fixed model policy:", output)
        self.assertIn("Machine A:", output)
        self.assertIn("Machine B:", output)
        self.assert_published_output("build-an-ml-service", output)

    def test_paired_training_notebook(self):
        notebook = json.loads((STARTERS / "stripe-training.ipynb").read_text(encoding="utf-8"))
        cells = [c for c in notebook["cells"] if c["cell_type"] == "code"]
        self.assertEqual(len(cells), 4)
        program = "\n".join("".join(c["source"]) for c in cells)
        expected = "".join("".join(o["text"]) for c in cells for o in c["outputs"])
        # A clean folder and isolated Python ensure no local starter imports are required.
        with TemporaryDirectory() as work:
            run = subprocess.run([sys.executable, "-I", "-c", program], cwd=work,
                                 capture_output=True, check=True, text=True, timeout=45)
        self.assertEqual(run.stdout, expected)
        self.assertIn("Training images 128 Validation images 32", expected)
        self.assertEqual(expected.count("Loss wins for 0.30 20 of 20"), 2)
        self.assertNotIn('inspection_images("held-out")', program)

    def test_guided_evaluation_notebook(self):
        notebook = json.loads((self.capstone / "inspection-evaluation.ipynb").read_text(encoding="utf-8"))
        self.assertEqual(notebook["nbformat"], 4)
        [cell] = [cell for cell in notebook["cells"] if cell["cell_type"] == "code"]
        [saved] = cell["outputs"]
        self.assertEqual((saved["output_type"], saved["name"]), ("stream", "stdout"))
        completed = subprocess.run(
            [sys.executable, "-B", "-c", "".join(cell["source"])],
            cwd=self.capstone,
            capture_output=True,
            text=True,
            check=True,
            timeout=35,
        )
        self.assertEqual(completed.stdout, "".join(saved["text"]))
        self.assert_published_output("build-an-ml-service", completed.stdout.strip())

    def test_standard_library_notebook(self):
        archive = ACADEMY / "dist" / "starters" / "inspection-practice.zip"
        if not archive.exists():
            self.skipTest("Build the academy to test its practice notebook.")
        with TemporaryDirectory() as folder, ZipFile(archive) as bundle:
            bundle.extractall(folder)
            directory = Path(folder) / "inspection-practice"
            notebook = json.loads((directory / "inspection-practice.ipynb").read_text(encoding="utf-8"))
            cells = [cell for cell in notebook["cells"] if cell["cell_type"] == "code"]
            self.assertEqual(len(cells), 2)
            for cell, lesson in zip(cells, ("frame-a-prediction", "prevent-data-leakage"), strict=True):
                with self.subTest(lesson=lesson):
                    completed = subprocess.run(
                        [sys.executable, "-B", "-c", "".join(cell["source"])],
                        cwd=directory,
                        capture_output=True,
                        text=True,
                        check=True,
                        timeout=15,
                    )
                    self.assertEqual(completed.stdout, "".join(cell["outputs"][0]["text"]))
                    self.assert_published_output(lesson, completed.stdout.strip())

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
        output = self.run_example("monitor_inspection.py", directory=self.capstone)
        self.assert_published_output("plan-for-deployment-failures", output)

    @contextmanager
    def serve_capstone(self, *arguments, directory=None, python_flags=()):
        directory = directory or self.capstone
        with subprocess.Popen(
            [sys.executable, "-B", *python_flags, "inspection_service.py", *arguments, "--port", "0"],
            cwd=directory,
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
                yield announcement.removeprefix("Listening on ")
            finally:
                server.terminate()
                server.wait(timeout=10)

    def test_running_the_local_service(self):
        payload = {"machine": "A", "temperature_c": 53, "vibration_mm_s": 2.4}
        headers = {"Content-Type": "application/json"}
        with self.serve_capstone("synthetic-inspection.csv") as address:
            with urlopen(address + "/health", timeout=5) as response:
                self.assertEqual(json.load(response)["status"], "ready")
            request = Request(address + "/predict", data=json.dumps(payload).encode(), headers=headers)
            with urlopen(request, timeout=5) as response:
                output = response.read().decode()
                score = json.loads(output)
                self.assertEqual(response.status, 200)
                self.assertTrue(0 <= score["score"] <= 1)
                self.assertIsInstance(score["flag_for_review"], bool)
                self.assertEqual(score["model_version"], "inspection-preview-1")
                self.assert_published_output("serve-a-model", output)

            invalid = Request(address + "/predict", data=b'{"machine":"A","temperature_c":53}', headers=headers)
            with self.assertRaises(HTTPError) as error:
                urlopen(invalid, timeout=5)
            with error.exception as response:
                self.assertEqual(response.code, 400)
                self.assertIn("vibration_mm_s", json.load(response)["error"])

    def test_decision_uses_published_score_and_run_version(self):
        payload = {"machine": "B", "temperature_c": 54.5, "vibration_mm_s": 3.33}
        with self.serve_capstone("synthetic-inspection.csv", "--threshold", "0.88064",
                                 "--model-version", "run-2") as address:
            with urlopen(address + "/health", timeout=5) as response:
                self.assertEqual(json.load(response)["model_version"], "run-2")
            request = Request(address + "/predict", data=json.dumps(payload).encode(),
                              headers={"Content-Type": "application/json"})
            with urlopen(request, timeout=5) as response:
                result = json.load(response)
                self.assertEqual(result["score"], result["threshold"])
                self.assertTrue(result["flag_for_review"])
                self.assertEqual(result["model_version"], "run-2")

    def test_service_leaves_held_out_readings_and_outcomes_out_of_training(self):
        with TemporaryDirectory() as folder:
            changed = Path(folder) / "changed-holdout.csv"
            original = self.capstone / "synthetic-inspection.csv"
            with original.open(newline="") as source, changed.open("w", newline="") as destination:
                rows = csv.DictReader(source)
                writer = csv.DictWriter(destination, fieldnames=rows.fieldnames)
                writer.writeheader()
                for row in rows:
                    if int(row["batch"]) >= 7:
                        row.update(machine="C", temperature_c="100", vibration_mm_s="19", needs_inspection="")
                    writer.writerow(row)

            payload = {"machine": "A", "temperature_c": 53, "vibration_mm_s": 2.4}
            with self.serve_capstone(changed) as address:
                request = Request(
                    address + "/predict",
                    data=json.dumps(payload).encode(),
                    headers={"Content-Type": "application/json"},
                )
                with urlopen(request, timeout=5) as response:
                    self.assert_published_output("serve-a-model", response.read().decode())

    def test_manual_review_works_without_the_model_or_dataset(self):
        payload = {"machine": "A", "temperature_c": 53, "vibration_mm_s": 2.4}
        with TemporaryDirectory() as folder:
            directory = Path(folder)
            copyfile(self.capstone / "inspection_service.py", directory / "inspection_service.py")
            with self.serve_capstone(
                "--manual-review", "missing-input.csv", directory=directory, python_flags=("-I", "-S")
            ) as address:
                with urlopen(address + "/health", timeout=5) as response:
                    self.assertEqual(json.load(response), {"status": "manual_review"})
                request = Request(
                    address + "/predict",
                    data=json.dumps(payload).encode(),
                    headers={"Content-Type": "application/json"},
                )
                with self.assertRaises(HTTPError) as error:
                    urlopen(request, timeout=5)
                with error.exception as response:
                    self.assertEqual(response.code, 503)
                    self.assertEqual(json.load(response), {
                        "status": "manual_review",
                        "message": "Send this part to the manual inspection queue.",
                    })


if __name__ == "__main__":
    unittest.main()
