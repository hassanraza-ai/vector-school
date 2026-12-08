# Vector School

[Open the school](https://hassanraza-ai.github.io/vector-school/) · [Explore the curriculum](docs/CURRICULUM.md) · [Advanced roadmap and sources](docs/ADVANCED-ROADMAP.md)

Vector School is an open-source, browser-based introduction to artificial intelligence. Its eight learning paths contain 48 interactive lessons across beginner, intermediate, and advanced stages. Each pairs a worked example with a visual experiment and a transfer question. The resource library has 27 study prompts linked to first-party courses, textbooks, and tools.

## Learn

Start in **Learning studio → AI Foundations**, or launch the featured gradient descent lab and rotate the loss landscape. Open **Learning paths** for the recommended sequence and each path's prerequisites. All paths are open.

- Foundations leads to machine learning and classical search.
- Machine learning leads to neural networks and responsible AI.
- Neural networks leads to computer vision and language models.
- Foundations and search prepare learners for reinforcement learning.

Each branch ends with a browser-based JavaScript capstone. Start with the editable starter functions, follow three guided steps, and run one step or all checks. Feedback shows the input, expected result, actual result, or error for each case. All three checks must pass for automatic completion. You can keep reflection notes and download your code, starter CSV, or Markdown report.

A lesson counts as complete after you reach its experiment goal and answer its checkpoint correctly. You can revisit a completed experiment and change parameters. The studio remembers your last lesson.

## Progress

The app stores lesson state, experiment settings, completion, and project code, check progress, and notes in the current browser's local storage under `vector-school.progress.v1`. **My progress → Export progress** creates a JSON backup. Importing a backup restores missing lessons and projects, merges completions and checked criteria, and keeps existing nonempty project notes. It retains edited local code when incoming code differs and merges check progress for identical code. Export before clearing site data or switching browsers or devices.

## Run locally

From this directory, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000/). The app uses static HTML, CSS, JavaScript, SVG diagrams, and a Canvas 2D projection of a mathematical 3D surface. It has no install step, runtime package dependencies, analytics, API keys, or model downloads. For a fork, configure GitHub Pages to deploy from the root of the main branch.

## Contribute a lesson

1. Add the lesson in `curriculum.js` or `advanced.js` and include its ID in the stage list in `advanced.js`. Include the concept, a worked example, a measurable experiment goal, and a checkpoint with its explanation.
2. Register the lab under the same lesson ID in `labs.js` or `advanced.js`. Compute the graphic, metric, and goal check from the same state.
3. Add relevant first-party resources to `resources.js`. Use original study prompts and link to the publisher.
4. Check the goal from the default state, try a wrong and a correct answer, reload the page, and verify progress export and import. Check mobile navigation and keyboard controls.

The original code, lessons, and artwork are available under the [MIT License](LICENSE). External resources remain under their publishers' terms.

## Contribute a guided capstone

Define the brief, data, and reflection criteria in `projects.js`. Add function signatures, step-by-step instructions, hints, and public test cases in `workshops.js`. Include at least one normal case and one edge case per step. The browser runner evaluates synchronous JavaScript in a time-limited worker inside an opaque-origin iframe. The runner has no network or storage access. Learner code runs locally and is included in exported progress backups.
