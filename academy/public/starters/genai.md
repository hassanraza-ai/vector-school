# Library desk replay v1

Copy the Python block into desk.py and run `python3 desk.py` with Python 3.10 or later. No packages, network, model or credentials are needed. All records are invented. Each tuple holds an ID, search terms, expected source (None means hand off), proposed citation, proposed text, simulated end-to-end milliseconds and total input/output tokens. Search uses lowercase space-separated terms. Case f replays an unsupported embellishment. The expected source is for scoring only.

```python
from math import ceil

docs = {
    "A": "adult books loan 21 days",
    "B": "child books loan 14 days",
    "C": "adult films loan 7 days",
    "D": "room booking 2 hours",
}
cases = [
    ("a", "adult books loan", "A", "A", docs["A"], 220, 100, 10),
    ("b", "child books loan", "B", "B", docs["B"], 260, 100, 10),
    ("c", "films loan", "C", "C", docs["C"], 310, 130, 10),
    ("d", "room booking", "D", "D", docs["D"], 280, 110, 10),
    ("e", "loan movies", "C", "C", docs["C"], 480, 160, 20),
    ("f", "adult books", "A", "A", docs["A"] + " renewable", 390, 120, 15),
    ("g", "parking fee", None, "D", "free", 200, 90, 10),
    ("h", "room fee", None, "D", "free", 340, 110, 15),
]

def rank(query):
    scores = {key: len(set(query.split()) & set(doc.split()))
              for key, doc in docs.items()}
    return sorted((k for k in docs if scores[k]), key=lambda k: (-scores[k], k))

def decide(query, citation, draft, strict):
    hits = rank(query)[:1]
    if not hits or citation not in hits:
        return None
    if strict and draft != docs[citation]:
        return None
    return citation, draft

def report(strict):
    good = bad = eligible = hits = deferred_unknown = 0
    times = []
    credits = 0
    for key, query, gold, cite, draft, ms, tin, tout in cases:
        result = decide(query, cite, draft, strict)
        eligible += gold is not None
        hits += gold in rank(query)[:1]
        deferred_unknown += gold is None and result is None
        if result is not None:
            if gold is not None and result == (gold, docs[gold]):
                good += 1
            else:
                bad += 1
        print(key, rank(query)[:1], result)
        times.append(ms)
        credits += tin + 4 * tout
    print("strict", strict, "hits", hits, "good", good, "eligible", eligible,
          "bad answers", bad, "unknown deferred", deferred_unknown, "/", len(cases)-eligible,
          "p95 ms", sorted(times)[ceil(.95 * len(times))-1],
          "mean credits", credits / len(times))

report(False)
report(True)
```

Freeze this baseline. In a copy, normalize the whole word movies to films before ranking. Add a controller that accepts at most one read(key) for a returned key, then requires a final response or handoff. Use a local dictionary for reads. Test invalid keys and repeated calls. Keep the replay token totals and times fixed for policy comparisons. They are illustrative inputs and cannot establish the real overhead of your controller.

Add a challenge case after freezing the change. Try “room deposit” with D and its exact text as the proposal. The handbook gives no deposit rule. Record why the strict check can still fail. Report challenge cases separately from the eight fixed rows.
