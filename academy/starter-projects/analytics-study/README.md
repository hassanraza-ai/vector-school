# Bus reliability study

The fictional transit team has time to investigate one route and time period before its next scheduling review. Use the supplied data to recommend where to start and what evidence to collect next.

Open `bus-reliability.ipynb` from this folder in Jupyter to compare the weeks and develop your chart and decision memo. The saved output uses the five-minute threshold.

Run the starter with Python 3.13 in this folder. It uses only the standard library.

```sh
python summarize_arrivals.py arrivals.csv
```

A row represents one scheduled arrival at the selected stop. The scheduled arrival counts even if the bus has no recorded arrival time. The two weeks use the same route and time-period mix. All records were constructed for this exercise under the MIT license. A copy of the license comes with the download. All times are same-day local clock times. Under the default policy, a recorded arrival is late at five minutes or more after its scheduled time.

## Investigate the evidence

1. Check the unit of analysis and verify the scheduled and observed counts for each route and time period. Identify the group with the most missing readings in the current week.
2. Compare the two weeks within each group. State the denominator of every rate you quote. Rerun with `--late-minutes 8` and explain what changed.
3. Chart the route-by-period counts or rates. Label the threshold and denominator and include a short text summary. For the group you would investigate, show the range of late rates if all missing records were on time or all were late.
4. Write a one-page memo recommending an investigation. Distinguish a gap in recording from evidence of late arrivals. Name one additional data source and explain what observation could change your recommendation.

## Join schedules and observations

The SQL exercise uses three scheduled arrivals from an alternate recording scenario. One has a corrected reading, one has no reading, and one has a single reading. Before running the queries, predict the row count and observed count for each join.

```sh
python -m sqlite3 :memory:
```

Paste the SQL in [join-arrivals.sql](join-arrivals.sql), then run the same count against both views.

```sql
SELECT COUNT(*) AS rows, COUNT(DISTINCT arrival_id) AS scheduled,
       COUNT(recorded) AS observed
FROM raw_join;

SELECT COUNT(*) AS rows, COUNT(DISTINCT arrival_id) AS scheduled,
       COUNT(recorded) AS observed
FROM one_row_per_arrival;
```

The raw join yields four rows, three scheduled arrivals, and three observed rows. The corrected join yields three rows, three scheduled arrivals, and two observed rows. The case assumes that the highest reading ID is the newest correction. `ROW_NUMBER()` ranks readings within each arrival, and the left join keeps the schedule with no reading. [SQLite window functions](https://sqlite.org/windowfunctions.html#built_in_window_functions)

Add another correction for `a03` and check that only its recorded time changes. Then move `position = 1` from the join condition into a `WHERE` clause. Explain which scheduled arrival disappears and how that would bias a missing-data rate.

## Predict lateness on reserved days

Before opening the reserved file, compare two probability estimates. The baseline uses one historical late rate for all arrivals. The second uses the historical rate for each route and period, with the pooled rate as a fallback for a group with no observed history. Both use the same five-minute lateness definition and the same two historical weeks. Predict where the second approach might improve the most, then score both estimates on two later synthetic days.

```sh
python evaluate_arrivals.py arrivals.csv reserved-arrivals.csv
```

The Brier score averages the squared difference between the predicted probability and the observed outcome, which is 1 for late and 0 otherwise. Lower is better. For example, a 75% prediction has squared error 0.0625 when a bus is late and 0.5625 when it is on time. [Brier score reference](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.brier_score_loss.html)

<details>
<summary>Check your scores after recording your prediction</summary>

The pooled estimate scores 0.247 and the route-and-period estimate scores 0.205 on 14 observed arrivals. Both missing outcomes come from Route B in the morning. Report coverage alongside the scores and ask what the missing outcomes could change. Two synthetic days can show how to compare estimates. A decision about deployment needs more days and a plan to investigate missing readings.

</details>

In your memo, propose a way to test a schedule change separately from forecasting lateness. For example, compare equivalent weekdays before and after the change and track a similar service with no schedule change. State what other changes could affect your interpretation.

## Worked scoring example

In the current week on Route A in the morning, one of three recorded arrivals is late and one of four scheduled arrivals is missing. The observed late rate is 33.3%. The all-scheduled rate could range from 25% to 50% under the two extremes for the missing arrival. Check the two-week results and compare the other groups before choosing an investigation.

| Criterion | Proficient evidence |
|---|---|
| Data audit | Reproduces all group counts and explains what a missing arrival does to the observed denominator. |
| Comparison | Uses a fixed definition and compares like-for-like route and time groups against the baseline week. Labels the chart and provides a text equivalent. |
| Uncertainty | Shows the missing-data ranges for all four groups, reports small counts, and explains how changing the threshold affects the finding. |
| Prediction | Fits both estimates on the historical data, scores them on the same reserved arrivals, and reports how many outcomes could be scored. |
| Decision | Recommends one feasible investigation, names a concrete finding that could change the decision and specifies a comparison group for a schedule trial. |

## Test how missing readings affect the investigation priority

The team will investigate the route and period with the largest increase in the late share of **scheduled arrivals**. Start with the five-minute lateness rule and use the starter counts.

```sh
python summarize_arrivals.py arrivals.csv --late-minutes 5
```

1. For each group, compute the baseline rate and the lowest and highest possible current rates. Divide by scheduled arrivals in both weeks. For the lower bound, count only the known late arrivals. For the upper bound, add every missing arrival to the known late count.
2. Subtract the baseline rate from both current bounds. Report the range of changes in percentage points. Which group would you investigate? Can any setting of the missing outcomes produce a tie or a different leader?
3. Submit a four-row table and two sentences naming the priority and the missing readings that could affect it.

### Check your result

| Group | Baseline late share | Possible current late share | Change in percentage points |
|---|---|---|---|
| A morning | 1 of 4 (25%) | 1 to 2 of 4 (25% to 50%) | 0 to +25 |
| A evening | 2 of 4 (50%) | 4 of 4 (100%) | +50 |
| B morning | 1 of 4 (25%) | 1 to 3 of 4 (25% to 75%) | 0 to +50 |
| B evening | 1 of 4 (25%) | 0 of 4 (0%) | −25 |

Investigate Route A in the evening. It has a confirmed increase of 50 percentage points. Route B in the morning can tie if both missing arrivals were late, and no group can exceed that increase. Recover those two morning readings first to learn whether Route A in the evening is the sole priority under this rule.

Award one point for each of the following, up to three points.

- All four rows use scheduled arrivals in both weeks and keep the five-minute rule fixed.
- All four change ranges are correct and use percentage points.
- The recommendation identifies Route A in the evening and gives the exact tie condition for Route B in the morning.

For a further extension, add a second stop with a different route mix. Add the stop to the grouping keys and show whether pooled and within-group rates lead to the same investigation.
