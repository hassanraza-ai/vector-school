# Ticket routing rehearsal

Copy the block into rehearsal.py and run `python3 rehearsal.py` with Python 3.10 or later. Use a normal interpreter with assertions enabled. Everything runs in memory. Requests and times are fictional. The score represents the output of a frozen upstream retrieval system. The decision model is a one-split classifier. This exercise simulates deployment by switching the active release in a local dispatcher.

```python
from collections import Counter
from hashlib import sha256
import json

stable = dict(model="split1", cutoff=60, index="i7", encoder="e2", schema=1)
trial = dict(stable, cutoff=75)
def fingerprint(bundle):
    return sha256(json.dumps(bundle, sort_keys=True).encode()).hexdigest()

def serve(bundle, score):
    if type(score) is not int or not 0 <= score <= 100:
        raise ValueError("invalid score")
    return "urgent" if score >= bundle["cutoff"] else "routine"

for bundle in (stable, trial):
    print(bundle, fingerprint(bundle))
    k = bundle["cutoff"]
    assert serve(bundle, k) == "urgent"
    assert serve(bundle, k-1) == "routine"
    assert serve(bundle, k+1) == "urgent"
    assert serve(bundle, 0) == "routine"
    assert serve(bundle, 100) == "urgent"
    for bad in (None, -1, True, 101, "60", 60.0):
        try:
            serve(bundle, bad)
        except ValueError:
            continue
        raise AssertionError("accepted invalid score")

# Each block has one short and one long request, repeated in both lanes.
# Keep labels separate from the serving interface.
cases = [(50, "short", "routine"), (62, "long", "urgent"),
         (80, "short", "urgent"), (90, "long", "urgent"),
         (30, "short", "routine"), (70, "long", "urgent"),
         (40, "short", "routine"), (55, "long", "routine"),
         (95, "short", "urgent"), (77, "long", "urgent")]
truth = {i: y for i, (_, _, y) in enumerate(cases)}
def replay(bundle):
    events = []
    for i, (score, size, _) in enumerate(cases):
        elapsed = 130 if size == "long" else 70
        events.append((i, fingerprint(bundle), size, elapsed, serve(bundle, score)))
    return events

def report(events, labels):
    assert Counter(row[0] for row in events) == Counter(range(len(cases)))
    known = [row for row in events if row[0] in labels]
    wrong = [i for i, _, _, _, pred in known if pred != labels[i]]
    return dict(total=len(events), slow=sum(r[3] > 150 for r in events),
                labeled=len(known), mistakes=wrong, sizes=dict(Counter(r[2] for r in events)))

control = replay(stable)
active = trial
def dispatch():
    return replay(active)

candidate = dispatch()
for lane in (control, candidate):
    print("early", report(lane, {i: truth[i] for i in range(0, 10, 2)}))
    print("final", report(lane, truth))
# Add your gate, dispatcher switch and independent recovery assertions here.
```

## Acceptance tests

- Confirm the two fingerprints differ. Both lanes must see IDs 0 through 9 exactly once. Compare the long share to a previous window with 2 long cases in 10.
- Hold for incomplete labels unless a service stop fires. Stop if more than one of ten requests exceeds 150 ms or if the candidate makes at least two more errors than control on ten paired labels. Otherwise continue limited testing. These are toy limits.
- In a copy inject 160 ms for just the first long candidate request, then for two. Exercise equality, breach and missing-label branches. Leave the original control untouched.
- On stop, change active to the verified stable bundle, call dispatch() and check every release fingerprint, all decisions against control, and both gates. Deliberately leave one trial event in a recovery copy to prove your verifier fails. Keep only synthetic traces.

## Self-score

Award one point each for distinct recorded fingerprints, invalid-input tests, matching case IDs, correct early hold, slow-limit boundary tests, paired error comparison, long-slice analysis, verified switch, stale-event detection and a named fallback owner. Report the total out of ten and attach evidence for every point. A failed recovery check keeps the drill open regardless of total.
