---
title: NLP & LLM Engineer
summary: Trace text through a causal language model and measure what changes when you adapt its prediction head.
audience: Deep learning practitioners exploring language models
level: Practitioner
prerequisites:
  - Run Python scripts and compute a weighted mean.
  - Interpret logits, gradients and held-out losses.
outcomes:
  - Train a small merge list and account for subword boundaries and position limits.
  - Compare recurrent states with masked attention over token embeddings.
  - Construct shifted targets and measure token-weighted pretraining loss.
  - Update a prediction head and trace a rank-one correction to a frozen layer.
  - Score generated replies across two languages under a fixed output rule.
  - Compare paired losses and surface regressions on a reserved slice.
capstone: Compare two language checkpoints on synthetic radio messages.
evidence:
  - A runnable prefix test and reproducible checkpoint comparison.
  - A decision memo with a hand calculation, subgroup results and limits.
beyondPreview: Larger-scale study would train a production tokenizer, fit low-rank adapters in a pretrained LLM and evaluate open-ended generation with multilingual reviewers.
order: 8
sources:
  - id: nlp-bpe
    use: Motivate subword units for rare words.
  - id: attention-is-all-you-need
    use: Trace masked decoder attention.
  - id: nlp-gpt
    use: Connect language pretraining with adaptation.
  - id: made-with-ml-evaluation
    use: Evaluate generated labels by language.
---
