# 05 — Sources and Alignment

## 1. Principles

- Use widely adopted, community-reviewed roadmaps and high-rated courses as **inputs**, not as copied content.
- Write original explanations, examples, and projects.
- Record source, license, access date, and reviewer.
- Say “aligned with” rather than “copied from.”
- Re-review fast-moving content frequently.
- Link out rather than reproducing proprietary material.

## 2. Source lineage by path

| Path | Primary source lineage | Why |
|---|---|---|
| AI Foundations | Elements of AI; Google AI Essentials; AI for Everyone | Accessible, widely used introductions |
| Data Science & Analytics | roadmap.sh Data Scientist; Kaggle Learn; Google Advanced Data Analytics | Community roadmap + practical micro-courses |
| Machine Learning Engineer | roadmap.sh AI/ML Engineer; Made With ML; Full Stack Deep Learning | Role-based roadmap + production focus |
| Deep Learning Engineer | DeepLearning.AI Specialization; fast.ai; Karpathy’s Zero to Hero | Theory + practical code |
| Computer Vision | Stanford CS231n; Hugging Face Vision Course | Canonical depth + modern tooling |
| NLP & LLMs | Stanford CS224n; Hugging Face LLM Course; Karpathy | Foundations + current practice |
| AI Application / GenAI Engineer | Hugging Face Agents Course; OpenAI Cookbook; Anthropic prompt engineering docs | Applied, current, tool-oriented |
| MLOps / LLMOps | MLOps Zoomcamp; Made With ML | End-to-end production workflows |
| AI Product Manager | AI for Everyone; AI product management resources | Product framing and evaluation |
| AI Researcher | Stanford CS229; Sutton & Barto; arXiv reading lists | Mathematical and research depth |
| Reinforcement Learning & Robotics | Berkeley CS188; Spinning Up; Sutton & Barto | Theory + implementations |
| AI Safety, Ethics & Governance | BlueDot Impact AI Safety Fundamentals; Alignment Forum | Structured safety introduction |
| Edge AI / TinyML | Harvard TinyML; TensorFlow Lite docs | Hardware-constrained deployment |
| Generative Media | Hugging Face Diffusion Course; ComfyUI docs | Modern generative workflows |

## 3. Source record schema

Each source should be recorded in `SOURCES.md` or a content source record:

```yaml
id: source-hf-llm-course
title: Hugging Face LLM Course
url: https://huggingface.co/learn/llm-course
type: course
usedFor:
  - nlp-llm-path
  - transformer-lessons
license: "Verify before reuse"
accessDate: 2026-12-10
reviewer: "..."
nextReview: 2027-03-10
notes: "Link and align; do not copy text or diagrams."
```

## 4. Review cadence

| Content type | Review interval |
|---|---|
| LLMs, agents, tooling | 3 months |
| MLOps and deployment | 6 months |
| Classical ML and statistics | 12 months |
| Math and fundamentals | 24 months |
| Safety and regulation | 6 months |
| Domain-specific | 6–12 months |

Every lesson displays:

- Last reviewed date
- Reviewer(s)
- Source links
- “Report an issue” link

## 5. Licensing and attribution

- Verify the license of every reused diagram, dataset, code sample, and text excerpt.
- Prefer original diagrams and permissively licensed assets.
- Keep a license column in the source register.
- Attribute CC BY, CC BY-SA, MIT, Apache, and similar licenses as required.
- Do not reuse NC (non-commercial) material in a monetized context without permission.
- Do not use trademarks in a way that implies endorsement.
- For datasets, record license, provenance, and privacy constraints.

## 6. What not to do

- Do not scrape and republish course content.
- Do not copy roadmap images or text wholesale.
- Do not present a course’s syllabus as your own without attribution.
- Do not imply certification or affiliation with source providers.
- Do not use “official” in path names unless authorized.

## 7. Quality signals for source selection

Prefer sources that are:

- Widely used and actively maintained
- Reviewed or community-moderated
- Explicit about prerequisites
- Practical, with runnable examples
- Honest about limitations
- Licensed for reuse or safe to link

Avoid sources that are:

- Purely promotional
- Outdated with no maintenance
- Full of unverified claims
- Behind restrictive licenses for reuse
- Focused only on hype

## 8. Transparency page

Publish an “Our sources” page that explains:

- Which roadmaps and courses informed each path
- What was original vs adapted
- How often content is reviewed
- How learners can report errors
- Who reviewed the content
