# Inspection ML service starter

Use a limited inspection budget to flag manufactured parts for review. The 96 rows in `synthetic-inspection.csv` are fictional, including the machine labels, readings, and outcomes. The results describe this exercise. Real production decisions would require representative measurements and separate validation.

## Run the starter

Extract this folder and open a terminal in it. Use Python 3.13 and create a virtual environment with `python -m venv .venv`. Activate it with `source .venv/bin/activate` on macOS or Linux, or `.\.venv\Scripts\Activate.ps1` in PowerShell.

```sh
python -m pip install -r requirements.txt
python -m unittest -v
python evaluate_capstone.py synthetic-inspection.csv
python monitor_inspection.py
python inspection_service.py synthetic-inspection.csv
```

The evaluation fits on 72 rows from the first six batches and compares the baseline and fixed policy on the final 24 rows. Preserve the last two batches for evaluation when you develop your model. The monitoring exercise shows how missing readings and confirmed errors can lead to different responses.

Open `inspection-evaluation.ipynb` in Jupyter to work through the saved evaluation before running the service. To reproduce the results in the notebook, select a Python 3.13 kernel with the pinned packages installed and run the evaluation cell from this folder.

Open `http://127.0.0.1:8001/health` while the service runs. The `/predict` route accepts JSON with `machine`, `temperature_c`, and `vibration_mm_s`. It returns the score, review decision, threshold, and model version. Stop the service with Ctrl+C.

## Rehearse manual review

After the simulated confirmed incident, stop the model server and restart with `python inspection_service.py --manual-review`. The health route returns `manual_review`. Prediction requests return HTTP 503 and ask the caller to send the part to manual inspection. Record the trigger and confirm that pending cases have a human owner. Resume the normal server once the designated reviewer accepts an evaluation on fresh batches.

## Turn this folder into your capstone

You can start a local repository with `git init`. Record your decision and error costs, the split, results on the reserved batches, and what the analysis leaves uncertain. Extend the tests with one failure that matters to your operating conditions. Write a runbook that names a monitoring signal, who responds, and when to return to a previous verified policy or manual review. Add a brief demo or accessible write-up.

Keep personal records, real measurements, and credentials out of any repository you share. The starter code and synthetic data are available under the included MIT license.
