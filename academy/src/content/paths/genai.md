---
title: AI Application / GenAI Engineer
summary: Build a local test harness for a library assistant, from selecting evidence to deciding when to hand off a question.
audience: Software developers building applications around language models
level: Intermediate
prerequisites:
  - Read Python functions, sets and dictionaries and run a script locally.
  - Calculate a percentage and distinguish a prediction from a reference answer.
outcomes:
  - Write an answer contract and trace a retrieval failure separately from a generation error.
  - Limit a simulated agent to a read-only tool and test its stopping conditions.
  - Compare two policies on answer quality, abstention, simulated cost and latency.
capstone: Audit a handbook assistant using recorded proposals and recommend whether to advance to a supervised pilot.
evidence:
  - A reproducible Python replay with a versioned prompt, retrieval traces and boundary tests.
  - A scored comparison and a release memo with a fallback owner.
beyondPreview: Further work includes model integration, vector search, access controls across tenants, repeated sampling and monitoring a deployed service.
order: 5
sources:
  - id: google-ai-hallucination
    use: Identify plausible claims that need verification.
  - id: made-with-ml-evaluation
    use: Report quality separately for different kinds of requests.
---
