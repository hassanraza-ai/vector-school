# Tiny tile inspector

Save the block as inspector.py. Run `python3 inspector.py dev` with Python 3.10 or later. Each fictional recording shows one stationary tile in two successive grayscale frames. Values range from 0 to 9. Each nine-digit string is a 3 × 3 frame in row-major order. Pixel indices run from 0 through 8, with 0, 1 and 2 in the top row. The reference mask lists defective pixels present in **both** frames. A blank mask denotes a clean tile. All tiles are distinct. These handmade arrays simulate captures for scoring practice. They are too small to estimate performance on a factory line.

Before reading the reserve rows, record the two candidate thresholds (6 and 8), the tie rule and the gate in the project brief. Choose the threshold on dev alone. Pass it explicitly in `python3 inspector.py reserve 6` or replace 6 with 8 if selected. The reserve is visible for reproducibility, so keep a dated log of your choices.

```python
import sys

# recording ID, reference pixel set, frame A, frame B
dev = [
    ("D1", {0, 1}, "780000000", "870000000"),
    ("D2", set(), "009000000", "000000000"),
    ("D3", {4}, "000060000", "000070000"),
    ("D4", set(), "000000060", "000000060"),
]
reserve = [
    ("R1", {0, 1}, "970000000", "790000000"),
    ("R2", {4}, "000050000", "000050000"),
    ("R3", set(), "000000009", "000000000"),
    ("R4", set(), "060000000", "070000000"),
    ("R5", {3, 6}, "000800800", "000800880"),
    ("R6", set(), "000000000", "000000000"),
]

def mask(frame, cutoff):
    assert len(frame) == 9 and all(c in "0123456789" for c in frame)
    return {i for i, value in enumerate(frame) if int(value) >= cutoff}

def inspect(rows, cutoff):
    for key, truth, a, b in rows:
        prediction = mask(a, cutoff) & mask(b, cutoff)
        print(key, "alert" if prediction else "clear",
              sorted(prediction), "reference", sorted(truth))
        # Extend here with confusion counts and per-positive mask IoU.

assert not ({r[0] for r in dev} & {r[0] for r in reserve})
assert mask("600000005", 6) == {0}
if sys.argv[1:] == ["dev"]:
    for t in (6, 8):
        print("threshold", t)
        inspect(dev, t)
elif len(sys.argv) == 3 and sys.argv[1] == "reserve" and sys.argv[2] in ("6", "8"):
    inspect(reserve, int(sys.argv[2]))
else:
    raise SystemExit("Use dev or reserve CUTOFF")
```

Self-check on dev at 6. D1 yields pixels 0 and 1. D2 clears because the flash disappears. Both defects trigger and one clean clip triggers. At 8 the two bright pixels in D1 alternate positions so neither survives intersection. Include a test distinguishing this from checking for any bright pixel separately in each frame.

For a spatial control, slide the horizontal kernel [−1, 1] without flipping, padding or bias at stride one on the top row of D1 frame A. For a synthetic stress case, copy D1 into a separate development-only folder and change both leading digits to 5 in each frame. Keep the original reference, label the edit and record its parent. This hand edit tests contrast sensitivity without running a diffusion model.
