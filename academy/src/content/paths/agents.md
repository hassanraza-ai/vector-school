---
title: Agentic AI & Automation
specializationOf: genai
summary: Coordinate two simulated gallery agents and trace what happens when observations arrive late or disagree.
audience: Python developers who have evaluated a single tool-using assistant
level: Advanced
prerequisites:
  - Read tuples and loops in Python and run a local script.
  - Compare model proposals with independent reference answers.
outcomes:
  - Check a planner’s tool request against a task contract.
  - Coordinate a reader and a reviewer under one shared call limit.
  - Replan from remaining calls and validate a simulated MCP lookup.
  - Measure whether retrying improves supported answers without hiding failures.
capstone: Audit a gallery label workflow and recommend a retry policy from recorded runs.
evidence:
  - A runnable coordinator with a trace of each decision.
  - Paired scores, regression tests and a recommendation for the curator.
beyondPreview: Further study covers MCP session negotiation, concurrent workers and recovery across persistent sessions.
order: 11
sources:
  - id: google-ai-hallucination
    use: Motivate checking proposed labels against the catalogue.
  - id: mcp-tools
    use: Trace tool discovery and invocation under the 2025-06-18 protocol.
  - id: made-with-ml-evaluation
    use: Compare performance across failure types.
---
