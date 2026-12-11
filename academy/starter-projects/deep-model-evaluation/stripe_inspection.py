"""Generate a small, grouped image dataset and evaluate a fixed inspection baseline."""

import argparse
import json
from pathlib import Path
from random import Random


SIZE = 8
LABELS = ("horizontal", "vertical")
SPLITS = {"train": range(0, 8), "validation": range(8, 10), "held-out": range(10, 13)}


def inspection_images(split):
    for batch in SPLITS[split]:
        rng = Random(4242 + batch)
        for label in LABELS:
            for sample in range(8):
                position = rng.randrange(1, SIZE - 2)
                background = rng.randint(35, 70)
                low_contrast = split == "held-out" and batch == 12
                contrast = 30 if low_contrast else 135
                pixels = []
                for row in range(SIZE):
                    for column in range(SIZE):
                        axis = row if label == "horizontal" else column
                        stripe = contrast if position <= axis <= position + 1 else 0
                        pixels.append(background + stripe + rng.randint(-30, 30))
                yield {
                    "sample": f"{batch}-{label}-{sample}",
                    "batch": batch,
                    "label": label,
                    "slice": "low-contrast" if low_contrast else "standard",
                    "pixels": pixels,
                }


def direction_baseline(pixels):
    rows = [pixels[offset:offset + SIZE] for offset in range(0, len(pixels), SIZE)]
    across_rows = sum(abs(first - second) for row in rows for first, second in zip(row, row[1:]))
    between_rows = sum(abs(first - second) for first, second in zip(pixels, pixels[SIZE:]))
    return "vertical" if across_rows > between_rows else "horizontal"


def summarize_baseline(records):
    counts = {}
    for record in records:
        actual = record["label"]
        predicted = direction_baseline(record["pixels"])
        for key in ("all", record["slice"]):
            sample = counts.setdefault(key, {"correct": 0, "total": 0})
            sample["total"] += 1
            sample["correct"] += actual == predicted
    return counts


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--split", choices=SPLITS, default="validation")
    parser.add_argument("--output", type=Path, help="Write this split’s labelled examples as a JSON file.")
    args = parser.parse_args()
    records = list(inspection_images(args.split))
    if args.output:
        args.output.write_text(json.dumps(records), encoding="utf-8")
    print(f"{args.split}: {len(records)} images, {len(SPLITS[args.split])} whole batches")
    for name, totals in summarize_baseline(records).items():
        print(f"{name}: {totals['correct']}/{totals['total']} correct")


if __name__ == "__main__":
    main()
