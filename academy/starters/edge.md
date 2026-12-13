# Tile sorter bench kit

All inputs, labels and device records are invented. Each row describes eight signed sensor readings for a painted tile. A label of 1 means route to the striped bin. Save this block as sorter.py and run `python3 sorter.py` with Python 3.10 or newer. Record the version. No packages or board required.

```python
from math import ceil

weights = (.75, -.5, .125, .0625, 0, 0, 0, 0)
scale = .125
codes = [max(-127, min(127, round(w / scale))) for w in weights]
kept = [q if abs(q) > 1 else 0 for q in codes]
rows = [
    ("A", (1,0,0,0), 1), ("B", (0,1,0,0), 0),
    ("C", (1,1,2,0), 1), ("D", (1,1,1,2), 1),
    ("E", (0,0,3,0), 0), ("F", (0,0,4,0), 1),
    ("G", (2,2,-1,0), 0), ("H", (1,2,0,1), 0),
]
# Synthetic replay logs for the corresponding full firmware variants.
# Flash includes code and all model metadata. RAM excludes reserved system space.
# flash KiB, arena KiB, other concurrent RAM KiB, warmed end-to-end ms
logs = {
    "float": (66, 9, 5, [4,5,5,5,6,5,5,5,5,5]),
    "int8": (61, 7, 4, [3,3,4,3,4,4,3,4,3,5]),
    "pruned": (62, 7, 4, [3,4,3,3,4,3,3,4,3,4]),
}
for name, vector, unit in [("float",weights,1), ("int8",codes,scale),
                           ("pruned",kept,scale)]:
    flash, arena, other, times = logs[name]
    misses = []
    for key, values, label in rows:
        x = values + (0,0,0,0)
        raw = sum(a*b for a,b in zip(vector,x,strict=True))
        score = raw * unit
        pred = int(score >= .5)
        if pred != label:
            misses.append(key)
        print(name, key, raw, score, pred, label)
    p90 = sorted(times)[ceil(.9*len(times))-1]
    print(name, "misses", misses, "flash", flash, "RAM", arena+other,
          "p90", p90, "max", max(times))
```

## Set the gates before running

The board has 64 KiB available flash and 16 KiB RAM, with 4 KiB RAM reserved for the system. Require at least 7/8 correct and warmed nearest-rank p90 at most 4 ms. All gates are inclusive. Select any passing candidate for a hardware trial, or hold if none pass. Record the worst time separately. Repeat the decision with a hard 4 ms maximum.

## Audit the output

- For D, show each product before and after conversion. Python rounds ties to even. Inputs have unit scale and zero point zero. Check the equivalent integer threshold. Assume a wide accumulator.
- Count payload bytes only. Float32 uses four bytes per weight. Dense int8 uses one. The pruned export has two header bytes plus one unsigned index and one signed byte per survivor. Ignore alignment for this toy format. Decode the pairs back to a dense vector and assert equality with kept. The script simulates scores with dense loops, so it cannot measure sparse kernel speed.
- Reconcile every error against the labels. Compute p90 independently from the sorted times. The pruned payload is smaller than dense int8, yet its firmware is larger. Explain how that can happen and what you would inspect in the linked memory map to verify the cause.
- Add one synthetic stress input near the threshold and keep its prediction separate from the eight scored rows. Specify the board replay that could disprove your recommendation.

Score each of the project's four criteria from 1 (emerging) through 4 (exemplary). Aim for at least 3 on each. Save the script, command, raw output and decision together.
