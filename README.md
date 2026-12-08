# Vector School

[Open the school](https://hassanraza-ai.github.io/vector-school/) · [Explore the curriculum and sources](docs/CURRICULUM.md)

Vector School is an open-source, browser-based introduction to artificial intelligence. Its eight learning paths contain 16 interactive lessons. Each pairs a worked example with a visual experiment and a transfer question. The resource library has 27 study prompts linked to first-party courses, textbooks, and tools.

## Learn

Start in **Learning studio → AI Foundations**, or launch the featured gradient descent lab and rotate the loss landscape. Open **Learning paths** for the recommended sequence and each path's prerequisites. All paths are open.

- Foundations leads to machine learning and classical search.
- Machine learning leads to neural networks and responsible AI.
- Neural networks leads to computer vision and language models.
- Foundations and search prepare learners for reinforcement learning.

A lesson counts as complete after you reach its experiment goal and answer its checkpoint correctly. You can revisit a completed experiment and change parameters. The studio remembers your last lesson.

## Progress

The app stores lesson state, experiment settings, and completion in the current browser's local storage under `vector-school.progress.v1`. **My progress → Export progress** creates a JSON backup. Importing a backup restores missing lessons and merges earned completions. Export before clearing site data or switching browsers or devices.

## Run locally

From this directory, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000/). The app uses static HTML, CSS, JavaScript, SVG diagrams, and a Canvas 2D projection of a mathematical 3D surface. It has no install step, runtime package dependencies, analytics, API keys, or model downloads. For a fork, configure GitHub Pages to deploy from the root of the main branch.

## Contribute a lesson

1. Add the lesson and its learning path in `curriculum.js`. Include the concept, a worked example, a measurable experiment goal, and a checkpoint with its explanation.
2. In `labs.js`, add controls and a calculation keyed by the same lesson ID. Compute the graphic, metric, and goal check from the same state.
3. Add relevant first-party resources to `resources.js`. Use original study prompts and link to the publisher.
4. Check the goal from the default state, try a wrong and a correct answer, reload the page, and verify progress export and import. Check mobile navigation and keyboard controls.

The original code, lessons, and artwork are available under the [MIT License](LICENSE). External resources remain under their publishers' terms.
