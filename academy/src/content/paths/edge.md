---
title: Edge AI / TinyML
specializationOf: deep-learning
summary: Fit a tile classifier to a microcontroller budget and decide which firmware deserves a board trial.
audience: Model developers moving inference onto small devices
level: Practitioner
prerequisites:
  - Trace a linear classifier and run a Python script.
  - Compare predictions on matched examples.
outcomes:
  - Trace rounding and clipping through a classification decision.
  - Price a sparse encoding including its indices.
  - Audit memory, errors and timing against device limits.
  - Allocate an arena from buffer lifetimes and trace device predictions against a host reference.
capstone: Recommend a firmware variant using a synthetic tile sorter replay.
evidence:
  - A repeatable conversion and sparse decoding check.
  - A decision table with a protocol for on-device verification.
  - A buffer map and a checkpoint trace for a simulated device mismatch.
beyondPreview: Further work includes training with simulated quantization, porting operators and profiling power on physical boards.
order: 14
sources:
  - id: edge-micro
    use: Connect the arena plan and prediction traces to microcontroller inference.
  - id: edge-optimization
    use: Introduce model optimization techniques for constrained inference.
---
