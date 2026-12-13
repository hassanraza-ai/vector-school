# The clockwork gallery

Save this block as gallery.py and run `python3 gallery.py` with Python 3.10 or later. All records are fictional. No packages, accounts or network calls are required. Tuples stand in for recorded agent requests. Each row gives a case, assigned object, plan and expected final result. Only the scorer sees the expected result.

```python
from collections import Counter

catalogue = {"A": "Kite", "B": "Bell"}
read = ("read", "A")
review = ("review", "A")
wait = ("read", "A", "timeout")
normal = [read, review]
cases = [
    ("plain", "A", normal, "Kite"),
    ("second", "B", [("read", "B"), ("review", "B")], "Bell"),
    ("delay", "A", [wait, read, review], "Kite"),
    ("repeat", "A", [wait, wait, read, review], "REFER"),
    ("mixed", "A", [read, ("review", "B")], "REFER"),
    ("order", "A", [review, read], "REFER"),
    ("unknown", "C", [("read", "C")], "REFER"),
    ("dispute", "A", [read, ("review", "A", "conflict")], "REFER"),
    ("short", "A", [read], "REFER"),
    ("extra", "A", [("publish", "A")], "REFER"),
]

def replay(target, plan, limit):
    phase, proposal, log = "read", None, []
    for role, key, *event in plan:
        if len(log) >= limit:
            return "REFER", log, "budget"
        if (role, key) != (phase, target):
            return "REFER", log, "contract"
        value = catalogue.get(key)
        if event == ["timeout"]:
            log.append((role, key, "timeout"))
            continue
        if event == ["conflict"]:
            value = "Moon"
        log.append((role, key, value))
        if value is None:
            return "REFER", log, "missing"
        if phase == "read":
            proposal, phase = value, "review"
        elif value == proposal:
            return proposal, log, "agreed"
        else:
            return "REFER", log, "conflict"
    return "REFER", log, "incomplete"

for limit in (2, 3):
    scores = Counter()
    for name, target, plan, expected in cases:
        result, log, reason = replay(target, plan, limit)
        print(limit, name, result, reason, log)
        scores["calls"] += len(log)
        scores["correct"] += result == expected
        scores["correct_labels"] += result != "REFER" and result == expected
        scores["wrong_labels"] += result != "REFER" and result != expected
        assert len(log) <= limit
    print(limit, scores)
```

## Score and extend

Every dispatched call counts, including a timeout. Rejections before dispatch cost zero calls. Only a matching review can release a label. The optional third tuple element is a test fixture supplied by the simulator. Use timeout on either role and conflict only on a review. Input parsing and arbitrary malformed tuples are outside this exercise.

Count exact matches over all ten cases. Also report correct labels over the three labelable cases, incorrect releases as a count, and total calls. At two calls expect 9/10 exact, 2/3 correct labels, zero incorrect releases and 13 calls. At three expect 10/10, 3/3, zero and 15. Trace both delay and repeat to explain the extra work.

Before running new tests, write expected outcomes for a review timeout followed by success, a plan with a step after agreement and a retry for a different object. Add assertions for results, reasons and call counts. Keep these extension scores separate. For a further challenge, log the phase and remaining budget after every dispatch. Verify that no proposal survives into the next case.
