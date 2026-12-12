# Dock feed v1

Save the Python block as feed.py and run `python3 feed.py` with Python 3.10 or newer. The ranked query requires SQLite 3.25.0 or newer for window functions. Check the linked version with `python3 -c "import sqlite3; print(sqlite3.sqlite_version)"`. No packages required. All data are fictional. Times are integer minutes after 08:00 on one day. The source guarantees globally unique event IDs and immutable measurements. Delivery time is when a message becomes usable. The first delivery wins for exact retries. Stop on conflicting payloads.

```python
import sqlite3

# delivery minute, event ID, dock, observation minute, free places
stream = [
    (2, "e1", "A", 1, 6),
    (3, "e2", "B", 2, 4),
    (4, "e1", "A", 1, 6),
    (7, "e3", "A", 6, 2),
    (9, "e4", "B", 5, 0),
    (10, "e5", "A", 4, 8),
    (12, "e6", "B", 11, 3),
]
requests = [(f"{d}{t}", d, t) for t in (4, 8, 10, 12) for d in "AB"]

def ingest(state, batch):
    for arrived, key, dock, observed, free in batch:
        if not key or dock not in ("A", "B") or not (0 <= observed <= arrived and 0 <= free <= 10):
            raise ValueError(key)
        if key in state:
            old = state[key]
            if old[1:] != (dock, observed, free):
                raise ValueError(key)
            arrived = min(old[0], arrived)
        state[key] = (arrived, dock, observed, free)

state = {}
ingest(state, stream)
before = state.copy()
ingest(state, stream)
assert state == before and len(state) == 6
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE events(id TEXT PRIMARY KEY, arrived INT, dock TEXT, observed INT, free INT)")
db.execute("CREATE TABLE requests(req TEXT PRIMARY KEY, dock TEXT, cutoff INT)")
db.executemany("INSERT INTO events VALUES (?,?,?,?,?)", [(k, *v) for k, v in state.items()])
db.executemany("INSERT INTO requests VALUES (?,?,?)", requests)
print(sorted(state.items()))
# Append the ranked SQL query and an independent stream simulation here.
```

Use a left join. For each request take the eligible event with greatest observation minute, breaking ties by greatest ID in text order. Both times must be at or before the cutoff. Missing or older than five minutes means hold. Zero free places is valid.

For an independent check start with empty state. Before each cutoff ingest only new deliveries through that minute. For each dock take the maximum (observation minute, ID) from state, or record missing. Save a copy of each result immediately. Compare all eight request IDs, selected IDs and values with SQL.

Score one point for each passing test and show the actual outputs.

1. Seven deliveries yield six events and replay leaves every stored field unchanged.
2. Inject (11, "e1", "A", 1, 7) into a copy and catch the conflict.
3. All eight requests survive. B8 selects e2 and B10 selects e4 with zero places.
4. Live and historical ledgers agree, including A10 selecting e3.
5. B alone is held at minute 8. Both docks pass at 10.
6. Remove e6 and show how the decision changes at minute 12.

Aim for 6/6. Include the failed assertion and repair for any earlier miss.
