---
title: Data Engineering for AI
summary: Replay a stream of bicycle dock readings and reconstruct the features available at each forecast.
audience: Analysts who want to build and operate training data pipelines
specializationOf: data-science
level: Intermediate
prerequisites:
  - Read Python tuples and SQL joins and calculate a proportion.
outcomes:
  - Reconcile message deliveries with unique observations after retries.
  - Build historical features that respect observation and availability times.
  - Detect stale inputs and check recovery against a recorded stream.
  - Rebuild affected warehouse windows and recover an online feature table after a simulated restart.
capstone: Deliver a replayable bicycle dock feature feed with a tested publication rule.
evidence:
  - A versioned observation table and a forecast ledger reconciled against live snapshots.
  - An incident trace that identifies the affected dock and proves recovery.
  - A repeatable partition repair and a comparison of restored and uninterrupted feature rows.
beyondPreview: Continue with physical warehouse layouts, distributed checkpoints and schema evolution.
order: 18
sources:
  - id: made-with-ml-versioning
    use: Identify the inputs and code needed for a replay.
  - id: sqlite-window
    use: Rank eligible observations within each request.
  - id: fsdl-deployment-monitoring
    use: Connect operational signals to publication decisions.
---
