---
title: NLP & LLM Engineer
summary: Trace text through a causal language model and measure what changes when you adapt its prediction head.
audience: Deep learning practitioners exploring language models
level: Practitioner
prerequisites:
  - Run Python scripts and compute a weighted mean.
  - Interpret logits, gradients and held-out losses.
outcomes:
  - Account for subword boundaries and position limits.
  - Trace a masked attention row from token embeddings.
  - Construct shifted targets and update a prediction head.
  - Compare paired losses and surface regressions on a reserved slice.
capstone: Compare two language checkpoints on synthetic radio messages.
evidence:
  - A runnable prefix test and reproducible checkpoint comparison.
  - A decision memo with a hand calculation, subgroup results and limits.
beyondPreview: Larger-scale study would train a tokenizer, adapt a pretrained LLM with low-rank updates and evaluate generation across languages.
order: 8
sources:
  - id: nlp-bpe
    use: Motivate subword units for rare words.
  - id: attention-is-all-you-need
    use: Trace masked decoder attention.
  - id: nlp-gpt
    use: Connect language pretraining with adaptation.
---
