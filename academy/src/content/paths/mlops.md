---
title: MLOps / LLMOps Engineer
summary: Release a ticket router, detect a regression and prove recovery using synthetic traffic.
audience: Software and operations engineers who have evaluated a classifier
level: Advanced
prerequisites:
  - Run Python scripts and read assertions, dictionaries and command-line output.
  - Interpret classifier scores, thresholds and error rates on labeled data.
  - Understand version control and the purpose of a continuous integration job.
outcomes:
  - Pin model and retrieval dependencies and test the prediction boundary before rollout.
  - Compare a canary with a control using service metrics and delayed labels.
  - Restore a previous release and verify both traffic routing and decision quality.
capstone: Deploy a local ticket classifier in a replay harness and document a rollback drill.
evidence:
  - Two reproducible release manifests, serving tests and a minimal event schema.
  - A scored replay with a decision log, recovery checks and an escalation plan.
beyondPreview: Extend this local rehearsal with Docker builds, automated delivery pipelines, distributed tracing, vector database migrations and live language model evaluation.
order: 6
sources:
  - id: made-with-ml-versioning
    use: Track dependencies across releases.
  - id: fsdl-deployment-monitoring
    use: Connect deployment decisions with ongoing monitoring.
---
