# Bus reliability study

The fictional transit team has time to investigate one route and time period before its next scheduling review. Use the supplied data to recommend where to start and what evidence to collect next.

Open `bus-reliability.ipynb` from this folder in Jupyter to compare the weeks and develop your chart and decision memo. The saved output uses the five-minute threshold.

Run the starter with Python 3.13 in this folder. It uses only the standard library.

```sh
python summarize_arrivals.py arrivals.csv
```

A row represents one scheduled arrival at the selected stop. The scheduled arrival counts even if the bus has no recorded arrival time. The two weeks use the same route and time-period mix. All records were constructed for this exercise and are covered by the [repository’s MIT license](../../../LICENSE). All times are same-day local clock times. Under the default policy, a recorded arrival is late at five minutes or more after its scheduled time.

## Investigate the evidence

1. Check the unit of analysis and verify the scheduled and observed counts for each route and time period. Identify the group with the most missing readings in the current week.
2. Compare the two weeks within each group. State the denominator of every rate you quote. Rerun with `--late-minutes 8` and explain what changed.
3. Chart the route-by-period counts or rates. Label the threshold and denominator and include a short text summary. For the group you would investigate, show the range of late rates if all missing records were on time or all were late.
4. Write a one-page memo recommending an investigation. Distinguish a gap in recording from evidence of late arrivals. Name one additional data source and explain what observation could change your recommendation.

## Worked scoring example

In the current week on Route A in the morning, one of three recorded arrivals is late and one of four scheduled arrivals is missing. The observed late rate is 33.3%. The all-scheduled rate could range from 25% to 50% under the two extremes for the missing arrival. Check the two-week results and compare the other groups before choosing an investigation.

| Criterion | Proficient evidence |
|---|---|
| Data audit | Reproduces all group counts and explains what a missing arrival does to the observed denominator. |
| Comparison | Uses a fixed definition and compares like-for-like route and time groups against the baseline week. Labels the chart and provides a text equivalent. |
| Uncertainty | Shows a missing-data range, reports small counts, and explains how changing the threshold affects the finding. |
| Decision | Recommends one feasible next investigation and names a concrete finding that could change the decision. |

For an extension, add a second stop with a different route mix. Add the stop to the grouping keys and show whether pooled and within-group rates lead to the same investigation.
