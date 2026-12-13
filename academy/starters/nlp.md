# Radio completion trial

Copy the code into trial.py. Run `python3 trial.py` with Python 3.10+ to fit on historical messages and adapt once on recent messages. Freeze the rule before running `python3 trial.py score`. Everything is fictional. Use only these invented signals.

Each line represents one distinct transmission. Letters A and B encode two signal pieces. Predict the final word (yes = 1 or no = 0) given the letters. Different events can have identical prefixes. The text is already tokenized. This miniature conditional model has a frozen scalar embedding table, uniform causal attention and one trainable weight. It has no learned position signal and cannot distinguish permutations at the last row.

```python
import math
import sys

E = {"A": 1, "B": -1}

def context(prefix, i):
    visible = prefix[:i+1]
    return sum(E[t] for t in visible) / len(visible)

def probability(w, prefix):
    return 1 / (1 + math.exp(-w * context(prefix, len(prefix)-1)))

def step(w, rows, rate):
    gradient = sum((probability(w, s)-y)*context(s, len(s)-1)
                   for s, y in rows) / len(rows)
    return w - rate * gradient

def loss(w, s, y):
    p = probability(w, s)
    return -math.log(p if y else 1-p)

history = [("AA",1), ("BB",0), ("AAB",1), ("BBA",0)]
recent = [("AAA",0), ("BBB",1), ("AA",0), ("BB",1)]
base = step(0, history, 3)
adapted = step(base, recent, 2)
print("base, adapted", base, adapted)
assert context("AAB", 1) == context("AAA", 1)
assert context("AAB", 2) != context("AAA", 2)

if sys.argv[1:] == ["score"]:
    reserved = [
        ("r1","new","BAA",0), ("r2","new","ABB",1),
        ("r3","new","AAAA",0), ("r4","new","BBBB",1),
        ("r5","legacy","AAA",1), ("r6","legacy","BBB",0),
    ]
    print("id slice base_loss adapted_loss")
    for key, group, s, y in reserved:
        print(key, group, loss(base,s,y), loss(adapted,s,y))
```

Extend the score branch with means for each slice and all rows. Compute adapted minus base for every pair. Round only for display. The decision rule requires lower overall mean loss and no increase on legacy messages. A tie overall keeps the original checkpoint. This is an open teaching fixture. A fresh, hidden sample would be needed to support a deployment decision.
