# Source and attribution register

The preview uses these sources as linked references for sequencing and verifying concepts. The [source register](src/lib/source-register.ts) records each exact URL and the date it was reached. The public Sources and corrections page renders each entry, its review status, and every path and lesson that cites it. The table below records review cycles by source family.

| Source | Use in the academy | Treatment | Review cycle |
|---|---|---|---|
| [Elements of AI](https://www.elementsofai.com/) and [course](https://course.elementsofai.com/) | Foundations terminology and data literacy | Link to publisher | Annual |
| [Google AI Essentials](https://grow.google/ai-essentials/) | Prompting and verification exercises | Link to publisher | Quarterly |
| [AI for Everyone](https://www.deeplearning.ai/courses/ai-for-everyone) | Capabilities, stakeholder risk, and use-case audits | Link to publisher | Six months |
| [AI and Data Scientist Roadmap](https://roadmap.sh/ai-data-scientist) | ML and data sequence | Link to publisher | Six months |
| [Made With ML](https://madewithml.com/) | Framing, reproducibility, evaluation, and serving | Link to publisher | Six months |
| [Full Stack Deep Learning](https://fullstackdeeplearning.com/) | Deployment, monitoring, and operational testing | Link to publisher | Six months |
| [Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course) | Held-out testing, generalization, and embeddings | Link to publisher | Annual |
| [Deep Learning](https://www.deeplearningbook.org/) | Numerical optimization, forward passes, and convolution | Link to authors | Every two years |
| [Attention Is All You Need](https://arxiv.org/abs/1706.03762) | Scaled attention, weighting, and masking | Link to paper | Every two years |
| [pandas documentation](https://pandas.pydata.org/docs/) | Reading and preparing tabular data | Link to documentation | Six months |
| [scikit-learn documentation](https://scikit-learn.org/stable/) | Evaluation, thresholds, pipelines, ensemble methods, and clustering | Link to documentation | Six months |
| [NIST AI Risk Management Framework](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf) | Context, affected groups, measurement, and response in the risk lesson | Link to publisher | Six months |

The repository’s [MIT license](../LICENSE) covers original school material. The preview’s synthetic inspection data, readings, policy card, worked examples, and lab geometry were created for this project. The combined artifact includes the existing school logo under the same license. Its legacy textbooks and course references remain external links. Private textbook files, learner data, credentials, and Git metadata are excluded from the combined build.

The academy embeds the original Atkinson Hyperlegible regular and bold WOFF2 files from the Braille Institute’s font repository. They are shipped with their SIL Open Font License 1.1 notice. [Upstream font revision](https://github.com/googlefonts/atkinson-hyperlegible/tree/1cb311624b2ddf88e9e37873999d165a8cd28b46) · [Font license](public/licenses/atkinson-hyperlegible.txt)

| Launch materials | Provenance and reuse decision |
|---|---|
| Foundations examples and figures | The fictional policy and lab figures were written or produced in the academy. Course references go to their publishers. Any later screenshot needs its rights and accessibility description recorded before inclusion. |
| ML Engineer datasets and code | The inspection CSV contains 96 fictional observations across eight batches. Machine labels, temperatures, vibrations, and inspection outcomes were authored for the exercise in commit `2b3005b`. The repository’s MIT license travels with the ZIP. The prep lesson’s small CSV is an authored fixture in its companion script. Keep learner work and real inspection data outside the bundled examples. |
| Legacy code and artwork | Keep the original Vector School copyright and MIT notice in the combined artifact. Continue linking to third-party textbooks. Obtain redistribution rights before bundling any textbook page or screenshot. |
| Browser and search code | The production build generates dependency notices from the browser bundle and copies the Tailwind CSS and Pagefind notices from the locked packages. React Three Fiber’s npm archive omits its full license, so the build supplies the [notice from the v9.8.2 release tag](https://github.com/pmndrs/react-three-fiber/blob/d74622ea8ed717f7212d7e19d65ff3e325508389/LICENSE). All notices are linked from Sources and corrections in the preview. |
| Python runner | The build extracts unmodified runtime files from the checksum-pinned [Pyodide 314.0.8 core release](https://github.com/pyodide/pyodide/releases/tag/314.0.8). The preview links to the [upstream license and corresponding source](https://github.com/pyodide/pyodide/blob/314.0.8/LICENSE). |

When adding a citation, reuse the existing source ID or add one permanent ID for the new URL. Put the ID and a note about what the source informed in the path or lesson frontmatter. In lesson prose, place the citation next to its supporting claim. Each public source record links back to these citations so a reviewer can check them in context. Update the access date after reaching the URL and schedule its next review using the cycle above. An access check confirms a URL responds. Record the reviewer and date after they verify the material supports its cited use. Keep the lesson’s own review record up to date as well.

Record explicit reuse rights before adapting any linked reference. For external media, preserve its license, attribution, procurement date, and any redistribution constraints in the source record before shipping it.
