# Leaf archive study

All records are synthetic. A museum model scores the chance that a printed caption is blurred. Use its output only as a ranking signal here. The school club needs to flag leaf photos where the central vein cannot be traced from base to tip at normal zoom. A club reviewer independently labeled every image, including those outside the queue. A 1 means the vein cannot be traced. Flower closeups and photos with no leaf are outside this study. Send those to the club curator separately.

Each batch contains six different leaves in arrival order. Only three review slots are available per batch. The current routine checks the first three. Extra reviews of clear photos cost one point each. Missed unreadable photos cost three points each. Lower loss wins. For this exercise ignore other costs.

## Lock the rule

On the indoor tuning batch compare inclusive thresholds 50, 70 and 85 on the 0–100 score. Reject queues above three before comparing loss. Break loss ties in favor of the higher threshold. Write your choice before opening the later batches. If a later queue exceeds three, record the breach and revert to arrival order for the whole batch.

```csv
id,score,unreadable
T1,25,0
T2,70,1
T3,53,0
T4,91,1
T5,79,0
T6,40,0
```

Make a row for each rule with queued IDs, count, unnecessary reviews, missed IDs and loss. A queued 0 is unnecessary. An unqueued 1 is missed. For example, the routine queues T1 through T3, spends two slots on clear photos and misses T4 for five points.

## Later batches

Score the locked threshold and routine separately on each batch. Permit a further trial in a setting only if its threshold stays within capacity and strictly beats routine loss there. Keep routine review elsewhere. One later batch per setting is exploratory.

Indoor

```csv
id,score,unreadable
I1,35,0
I2,81,1
I3,47,0
I4,90,1
I5,70,0
I6,24,0
```

Outdoor

```csv
id,score,unreadable
O1,29,1
O2,92,0
O3,63,1
O4,86,0
O5,21,0
O6,70,1
```

## Stress test and handoff

Change only the missed-photo penalty to one and repeat the tuning comparison. Keep this alternative separate from the frozen evaluation. Explain how you would test a possible outdoor failure mechanism with paired images, new leaves and independently assigned labels. Name the person responsible for reverting to the routine and a measurable trigger.
