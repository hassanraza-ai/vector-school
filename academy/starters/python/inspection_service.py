"""Run a local demonstration API for the inspection capstone."""
import argparse
import json
import math
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, HTTPServer

MODEL_VERSION = "inspection-preview-1"
MAX_BODY = 2048


def prediction_input(data):
    from inspection_models import FEATURES

    if not isinstance(data, dict) or set(data) != set(FEATURES):
        raise ValueError("Send machine, temperature_c, and vibration_mm_s.")
    machine = data["machine"]
    if not isinstance(machine, str) or not machine.strip() or len(machine) > 12:
        raise ValueError("machine must be a nonempty name of 12 characters or fewer.")
    for field, maximum in (("temperature_c", 110), ("vibration_mm_s", 20)):
        value = data[field]
        if type(value) not in (int, float) or not 0 <= value <= maximum or not math.isfinite(value):
            raise ValueError(f"{field} must be a number from 0 to {maximum}.")
    return {"machine": machine.strip(), **{field: data[field] for field in FEATURES if field != "machine"}}


def make_handler(model, threshold, model_version=MODEL_VERSION):
    manual_review = model is None

    class InspectionHandler(BaseHTTPRequestHandler):
        def reply(self, code, payload):
            body = json.dumps(payload).encode("utf-8")
            self.send_response(code)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        def do_GET(self):
            if self.path == "/health":
                if manual_review:
                    self.reply(HTTPStatus.OK, {"status": "manual_review"})
                else:
                    self.reply(HTTPStatus.OK, {"status": "ready", "model_version": model_version})
            else:
                self.reply(HTTPStatus.NOT_FOUND, {"error": "Unknown route."})

        def do_POST(self):
            if self.path != "/predict":
                self.reply(HTTPStatus.NOT_FOUND, {"error": "Unknown route."})
                return
            if manual_review:
                self.reply(HTTPStatus.SERVICE_UNAVAILABLE, {
                    "status": "manual_review",
                    "message": "Send this part to the manual inspection queue.",
                })
                return
            try:
                size = int(self.headers.get("Content-Length", "0"))
                if not 1 <= size <= MAX_BODY:
                    raise ValueError(f"Expected a JSON request of 1 to {MAX_BODY} bytes.")
                raw = json.loads(self.rfile.read(size))
                features = prediction_input(raw)
            except (ValueError, UnicodeDecodeError) as error:
                self.reply(HTTPStatus.BAD_REQUEST, {"error": str(error)})
                return
            import pandas as pd

            inputs = pd.DataFrame([features])
            # Apply the cutoff to exactly the score the caller receives.
            score = round(float(model.predict_proba(inputs)[0, 1]), 5)
            self.reply(HTTPStatus.OK, {
                "score": score,
                "flag_for_review": score >= threshold,
                "threshold": threshold,
                "model_version": model_version,
            })

    return InspectionHandler


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("csv", nargs="?")
    parser.add_argument("--port", type=int, default=8001)
    parser.add_argument("--threshold", type=float, default=0.5)
    parser.add_argument("--model-version", default=MODEL_VERSION, help="Identify the training data and model recipe for this run.")
    parser.add_argument("--manual-review", action="store_true", help="Pause model predictions and direct cases to staff.")
    args = parser.parse_args()
    if not args.model_version.strip():
        parser.error("model version must be nonempty")
    if not 0 <= args.threshold <= 1:
        parser.error("threshold must be between zero and one")
    model = None
    if not args.manual_review:
        if not args.csv:
            parser.error("supply the training CSV or start with --manual-review")
        from inspection_models import FEATURES, TARGET, data_parts, make_classifier

        training, _ = data_parts(args.csv)
        model = make_classifier().fit(training[FEATURES], training[TARGET])
    with HTTPServer(("127.0.0.1", args.port), make_handler(model, args.threshold, args.model_version.strip())) as server:
        print(f"Listening on http://127.0.0.1:{server.server_port}", flush=True)
        server.serve_forever()


if __name__ == "__main__":
    main()
