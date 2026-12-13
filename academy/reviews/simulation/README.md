# Simulated curriculum review and guest walkthroughs

On 13 December 2026, six GPT-6.3 Astra agents at medium reasoning reviewed [the expansion preview at af8dd72](https://github.com/hassanraza-ai/vector-school/tree/af8dd72b655fa4d3b68d235ec3081f01d875ab2c/academy). Ten separate agents with the same model and setting used the rendered local preview in Chromium. Each tried five guest scenarios in fresh browser contexts. Each report describes the original preview, before fixes.

These are AI simulations. The 50 journeys share a model and environment. They provide reproducible examples of friction, with no human sign-off, learner sample, measured learning gains or release approval. Physical device testing, learning effectiveness and accessibility evaluation were outside this pass. Existing release requirements and automated checks remain in place.

## What was checked

| Reviewer role | Lessons | Guest perspectives |
| --- | ---: | --- |
| [Foundations, safety, agents and media](foundations.md) | 31 | [First-time learners and safety reviewers](learners/01.md) |
| [Machine learning engineering](ml.md) | 26 | [Python users comparing optimizer runs](learners/02.md) |
| [Analytics, MLOps, data engineering and domain AI](data.md) | 31 | [Analysts](learners/03.md) and [operations engineers](learners/06.md) |
| [Deep learning, vision, edge and robotics](deep.md) | 31 | [Deep learning engineers](learners/04.md) and [vision developers](learners/08.md) |
| [NLP, generative AI and architecture](language.md) | 27 | [Assistant builders](learners/05.md) and [language developers](learners/07.md) |
| [Research and product](research.md) | 22 | [Researchers](learners/09.md) and [product managers](learners/10.md) |

One scenario per guest group compared the two launch overviews. Five began with Foundations and five with ML. Other scenarios explored practice, labs, specializations, fieldwork and project work. The agents used visible page controls and text. A report of a disabled control describes the state the agent encountered. It does not establish that all interactions failed.

## Changes after review

| Finding | Resolution and scope |
| --- | --- |
| Guest assessment fields were disabled before scrolling. Partial saves were easy to mistake for completion. | Load the rubric controls on page load, show loading and draft states, count missing levels and flag empty evidence. The guest regression test checks the save, reload and JSON export for every project. |
| Some overview requirements conflicted with first lessons. Learners had to add minutes to a project hour range. | Link back to path prerequisites, identify the first lesson and explain optional placement. Show the combined estimate and a separate project link with its duration. |
| Changing the optimizer rate erased the first run. Some questions and retry prompts were ambiguous. | Retain the previous starting losses. Show the rate-1 oscillation and label the fixed recall example. Explain retry behavior, optional writing and saving in progress. |
| Cumulative checks sample a subset of lesson skills. | Across both forms, 116 of 168 lesson IDs have a direct module question mapping. The 23 affected modules link to separate checks for 52 lessons. Projects offer 47 related optional evidence tasks. These exercises carry no extra rubric credit. Thresholds and earned progress are unchanged. |
| Follow-up challenges lacked a way to check the result. | Add worked comparisons to five Foundations exercises and all 18 fieldwork variations. Keep the latter in a second reveal on the site and in SOLUTION.md in each portfolio kit. |
| The inspection example could display a score equal to the threshold yet return false. Its version was fixed. | Compare the same five-decimal score returned to the caller. A regression test covers the 0.88064 tie and the run label on both endpoints. Operators must supply a new version for retraining. Clarify pooled versus per-batch budgets and limits of cluster summaries. |
| The handbook assistant received incomplete questions. | Separate full questions from ranking terms and keep expected IDs for scoring. Normalized strict replay produced six retrieval hits, five correct answers, zero bad answers and two unknown handoffs. The known deposit case still blocks the fictional pilot. |
| The arrival exercise and starter handled spaces differently. | Normalize clocks and IDs, identify bad records and test invalid clocks, duplicate IDs and padded times. Hide the reserved score comparison in a self-check. |
| Several worked examples required missing assumptions. | Teach bias and softmax before use. Clarify the mixed-lighting test, service latency, rollback probes, end-to-end delivery, gradient accumulation, tracking coordinates, frame indexing and fixed research endpoint. |

## Reproducing the checks

Run the following from the academy directory after installing the pinned dependencies and Playwright Chromium. The archive tests also need the Python environment described in the [academy README](../../README.md).

```sh
pnpm check
pnpm test
pnpm build
pnpm package:preview
pnpm test:links
pnpm test:budgets
node tests/reading-audit.mjs
node tests/guest-projects.mjs
ACADEMY_CAPSTONE_ARCHIVE=dist/starters/ml-service-starter.zip ACADEMY_EXPANSION_STARTERS=dist/starters python tests/python-examples.py
```

The report tests check unique baseline lesson and journey IDs. They do not certify the content of a review. Future lessons require separate review. Additional source checks, broader module question banks and fresh unseen evaluation data remain follow-up work. Each reviewer lists what they checked directly and what they inferred from the source.

On the check date, GitHub Pages served the original school from the root of main. The public academy path returned HTTP 404. The expansion preview has not been deployed by this work. Optional account and community integrations require their own configuration and verification.
