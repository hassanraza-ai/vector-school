# Vector School

[Open the school](https://hassanraza-ai.github.io/vector-school/) · [Explore the curriculum](docs/CURRICULUM.md) · [Advanced roadmap and sources](docs/ADVANCED-ROADMAP.md)

Vector School is an open-source, browser-based introduction to artificial intelligence. Its eight learning paths contain 58 interactive lessons across beginner, intermediate, and advanced stages. Each pairs a prediction and worked example with a visual experiment, a retrieval checkpoint, and a connection to the capstone. The review queue brings completed lessons back with fresh examples. [Learning design and evidence](docs/LEARNING-DESIGN.md) The resource library has 27 study prompts linked to first-party courses, textbooks, and tools.

## Academy revamp preview

The [academy preview](academy/README.md) includes 168 lessons, 18 capstone projects and 12 interactive labs. Explore ten core path previews and eight shorter specializations in the [curriculum inventory](academy/CURRICULUM-SCOPE.md). Each path includes a fieldwork challenge and a portfolio kit you can use offline. See the [verification report](academy/EXPANSION-VERIFICATION.md) for the checks and remaining release work. Independent review and learner pilots are pending. The combined build serves the original school alongside the academy so reviewers can test old bookmarks and progress. Follow the [revamp checklist](ai-academy-plan/REVAMP-CHECKLIST.md) and [pilot protocol](academy/PILOT.md) for release evidence.

See the [contribution guide](academy/CONTRIBUTING.md) for lesson fixes and proposed additions, and the [community standards](CODE_OF_CONDUCT.md) for sharing and reporting.

## Learn

Start with the quality-control project in **Learning studio**, or open **3D models** for sixteen interactive scenes. Rotate, tilt, and zoom to examine each model. Change the experiment controls to test a prediction, or switch to the 2D or data view. Open **Learning paths** for the recommended sequence and each path's prerequisites. All paths are open.

- Foundations leads to machine learning and classical search.
- Machine learning leads to neural networks and responsible AI.
- Neural networks leads to computer vision and language models.
- Foundations and search prepare learners for reinforcement learning.

Each branch ends with a browser-based JavaScript capstone. Start with the editable starter functions, follow three guided steps, and run one step or all checks. Feedback shows the input, expected result, actual result, or error for each case. All three checks must pass for automatic completion. You can keep reflection notes and download your code, starter CSV, or Markdown report.

A lesson counts as complete after you reach its experiment goal and answer its checkpoint correctly. You can revisit a completed experiment and change parameters. The studio remembers your last lesson.

## Textbook companion

The [textbook companion](https://hassanraza-ai.github.io/vector-school/#textbook) follows Stuart Russell and Peter Norvig’s *Artificial Intelligence: A Modern Approach*, third edition. It maps all 27 chapters to study topics and links school activities where available. Ten original activities, including eight interactive 3D demonstrations, are woven into the regular courses with their own quizzes, retrieval prompts, and reading citations. The reference edition is described on the [authors’ website](https://aima.cs.berkeley.edu/3rd-ed/). Local book files belong in the ignored `books/` directory.

## Progress

The app stores lesson state, experiment settings, completion, review timing, predictions, and project code, check progress, and notes in the current browser's local storage under `vector-school.progress.v1`. **My progress → Export progress** creates a JSON backup. Importing a backup restores missing lessons and projects, merges completions and checked criteria, and keeps existing nonempty project notes. It retains edited local code when incoming code differs and merges check progress for identical code. Export before clearing site data or switching browsers or devices.

## Run locally

From this directory, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000/). The app uses static HTML, CSS, JavaScript, SVG diagrams, and a Canvas 2D projection of interactive 3D geometry. It has no install step, runtime package dependencies, analytics, API keys, or model downloads. For a fork, configure GitHub Pages to deploy from the root of the main branch.

## Contribute a lesson

1. Add the lesson in `curriculum.js` or `advanced.js` and include its ID in the stage list in `advanced.js`. Include the concept, a worked example, a measurable experiment goal, and a checkpoint with its explanation.
2. Register the lab under the same lesson ID in `labs.js` or `advanced.js`. Compute the graphic, metric, and goal check from the same state.
3. Add relevant first-party resources to `resources.js`. Use original study prompts and link to the publisher.
4. Check the goal from the default state, try a wrong and a correct answer, reload the page, and verify progress export and import. Check mobile navigation and keyboard controls.

The original code, lessons, and artwork are available under the [MIT License](LICENSE). External resources remain under their publishers' terms.

## Contribute a guided capstone

Define the brief, data, and reflection criteria in `projects.js`. Add function signatures, step-by-step instructions, hints, and public test cases in `workshops.js`. Include at least one normal case and one edge case per step. The browser runner evaluates synchronous JavaScript in a time-limited worker inside an opaque-origin iframe. The runner has no network or storage access. Learner code runs locally and is included in exported progress backups.
