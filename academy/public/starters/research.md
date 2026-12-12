# Step size study v1

Use Python 3.11 or later with standard arithmetic. All inputs are synthetic. No network, packages or random draws are needed. Save the block below as study.py in an empty directory.

## Write this before execution

Date the protocol and record the source version. For L(w) = a w² / 2, predict whether the candidate rate 3/8 gives strictly smaller final loss than 1/8 after three gradient updates from **every** start in (-2, 1, 3) at a = 2. A tie or loss in any pair rejects the claim. A failed implementation check makes the result unresolved until investigated. Keep a = 4 and 6 separate as stress tests. Record the predicted signed multiplier, loss ratio and outcome at each curvature.

## Run

Use python --version and python study.py > first.csv in a terminal. Repeat in a fresh directory from a clean copy with output second.csv. Compare parsed rows by curvature and start. Keep both files. Columns b and c denote baseline and candidate. The gap is candidate loss minus baseline loss. A negative gap favors the candidate.

```python
def run(a, start, rate, steps=3):
    w = start
    for t in range(1, steps + 1):
        w -= rate * (a * w)
        expected = start * (1 - rate * a) ** t
        if w != expected:
            raise ValueError((a, start, rate, t, w, expected))
    return w, a * w**2 / 2

print("a,start,b_w,c_w,b_loss,c_loss,gap")
for a in (2, 4, 6):
    for start in (-2, 1, 3):
        b, lb = run(a, start, 1/8)
        c, lc = run(a, start, 3/8)
        print(a, start, b, c, lb, lc, lc - lb, sep=",")
```

These small dyadic values are exactly representable in binary floating point. For extensions with other values set and justify absolute and relative tolerances before running. Keep signed states because opposite signs can have identical loss.

## Evidence checklist

- Verify 9 unique keys against the full grid. Trace one pair by hand including all three updates. Check the starter by changing only the update sign in a disposable copy. Record the first mismatch and restore the original.
- Per curvature, tally negative, zero and positive gaps. Check the strict claim only on the primary grid. Explain any reversal using the multiplier. Repeated runs check replay and add no independent data.
- Choose a new positive integer curvature, predict the outcome, then run a separate extension. Keep the first ledger unchanged. Include versions, commands, deviations and a bounded conclusion.
- Self-score each project criterion from 1 (emerging) through 4 (exemplary), using 0 for missing evidence. Attach an evidence location for each score and identify one improvement.
