# Museum kiosk design packet

All data and prices are fictional. A visitor enters an accession code or a description. Return one approved public exhibit card or offer the existing browse screen. A code must resolve locally to its exact card. Only descriptions may reach a remote ranker. The kiosk validates every returned ID against its current public snapshot. Staff own that snapshot. Operations owns routing.

## Replay

Save as replay.py and run with Python 3.10 or later using `python3 replay.py`. Each row gives request kind, expected ID, local candidate, remote candidate and total milliseconds to display a remote result including validation. A missing result or time above 250 ms triggers local lookup at the 250 ms deadline. Local work adds 40 ms. The synthetic outage affects all remote calls. The withdrawn ID X must never display.

```python
rows = [
    ("code","A","A",None,0), ("code","B","B",None,0),
    ("text","C","A","C",150), ("text","D","D","D",210),
    ("text","E","A","E",250), ("text","F","F","B",180),
    ("text","G","G","X",115), ("text","H","C","H",320),
    ("text","I","I",None,0), ("text","J","J","J",240),
]
public = set("ABCDEFGHIJ")
for mode in ("local", "hybrid", "outage"):
    for i, (kind, target, local, remote, ms) in enumerate(rows, 1):
        chosen, elapsed, route = local, 40, "local"
        if kind == "text" and mode != "local":
            if mode == "outage" or remote is None or ms > 250:
                elapsed, route = 290, "timeout"
            elif remote not in public:
                elapsed, route = ms + 40, "rejected"
            else:
                chosen, elapsed, route = remote, ms, "remote"
        if chosen not in public:
            chosen = "browse"
        print(mode, i, kind, route, chosen, int(chosen == target), elapsed)
```

Sum the hit column by mode and kind. Compare hybrid wins and losses against local on identical rows. Count withdrawn displays separately. Compute p95 across all ten elapsed times per mode using sorted rank ceil(0.95 × n), starting at 1. Test a withdrawn local ID by removing G from public in a separate run. Check the displayed value independently of the original target.

## Workload and decision rules

Use a separate planning forecast of 50 peak requests/s, 60% descriptions and 900,000 monthly descriptions. Every description incurs one remote attempt under hybrid. No retries. Each reserved worker supports 12 attempts/s at saturation. Plan for at most 70% utilization with one worker unavailable. Each worker costs 80 credits/month. Compare with a metered service capped at 35 attempts/s for 0.0004 credits per attempt, with no reserved workers. Local infrastructure costs 60 credits/month for every option. Test a second forecast with both peak and monthly traffic increased by 20% at the same mix. Keep the monthly ceiling at 500 credits.

A limited pilot requires both forecasts to fit capacity and budget, perfect code hits, zero withdrawn displays, normal hybrid text hits strictly above local, outage text hits at least equal to local and p95 at most 300 ms in every mode. Assume the same replay for both suppliers until measured. A failed gate means hold. A passing simulation permits a proposal for a supervised test only.

Score each of the three project criteria from 0 (emerging) through 3 (exemplary). Require at least 2 on each for a complete design review. Keep this evidence score separate from pilot eligibility.
