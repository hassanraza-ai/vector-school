---
title: AI Solutions Architect
summary: Decide when a learned search ranker belongs in a museum kiosk and how to keep exhibits searchable during outages.
audience: Engineers responsible for design reviews and service delivery
specializationOf: mlops
level: Advanced
prerequisites:
  - Interpret service metrics and model evaluation counts.
  - Read Python loops and calculate rates and percentiles.
outcomes:
  - Translate a visitor task into a testable service boundary.
  - Size a serving pool under peak traffic and estimate monthly spend.
  - Budget fallback time and bound the number of calls before a pilot stops.
  - Defend a staged release with a fallback and recovery test.
capstone: Present a design review for a museum catalog search service.
evidence:
  - An annotated request diagram and a reproducible workload model.
  - Two fallback timelines and a fleet-wide pilot limit with a shutdown test.
  - A scored replay and a release decision with named owners.
beyondPreview: Extend the simulation with live load tests, regional failover and procurement estimates.
order: 17
sources:
  - id: made-with-ml-product-design
    use: Define users and acceptance criteria before choosing components.
  - id: fsdl-deployment-monitoring
    use: Connect release stages to observable service behavior.
---
