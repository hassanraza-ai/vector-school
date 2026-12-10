# 04 — Curriculum and Paths

## 1. Levels

| Level | Name | Outcome | Typical learner |
|---|---|---|---|
| L0 | Explorer | AI literacy and safe tool use | Everyone |
| L1 | Foundation | Python, math, data, classical ML | Beginner |
| L2 | Practitioner | Build and evaluate models | Career switcher / developer |
| L3 | Specialist | Deep expertise in a domain | Practitioner |
| L4 | Advanced | Research-level depth or production scale | Senior / researcher |
| L5 | Contributor | Capstone, open source, or portfolio | Graduating learner |

## 2. Core career paths

| Path | For | Core modules | Capstone | Hours |
|---|---|---|---|---|
| **AI Foundations** | Everyone | AI vs ML vs DL; data; lifecycle; ethics; prompting; no-code tools | Audit an AI use case | 15–20 |
| **Data Science & Analytics** | Analysts, beginners | Python; pandas; SQL; statistics; visualization; experimentation; classical ML | End-to-end analysis + model | 120–150 |
| **Machine Learning Engineer** | Developers | Supervised/unsupervised ML; features; evaluation; scikit-learn; XGBoost; deployment basics | Production-style ML service | 150–200 |
| **Deep Learning Engineer** | ML practitioners | PyTorch; training loops; regularization; CNNs; transformers; GPU efficiency | Train and evaluate a deep model | 150–200 |
| **Computer Vision Engineer** | DL learners | CNNs; detection; segmentation; ViT; diffusion; video | Vision app with evaluation | 120–160 |
| **NLP & LLM Engineer** | DL learners | Tokenization; embeddings; RNN→Transformer; pretraining; fine-tuning; eval | Fine-tune and evaluate an LLM | 120–160 |
| **AI Application / GenAI Engineer** | Software devs | Prompting; RAG; tools; agents; evals; guardrails; cost/latency | Production RAG or agent app | 100–140 |
| **MLOps / LLMOps Engineer** | DevOps + ML | Docker; CI/CD; serving; monitoring; drift; vector DB ops; observability | Deploy and monitor a model | 120–160 |
| **AI Product Manager** | PMs, founders | Discovery; prioritization; data strategy; evals; ROI; risk | AI product spec + eval plan | 40–60 |
| **AI Researcher** | Strong math/coding | Advanced ML; optimization; papers; reproducibility; research methods | Reproduction or novel experiment | 200+ |

## 3. Specializations

| Specialization | Focus | Hours |
|---|---|---|
| Agentic AI & Automation | Tool use, planning, multi-agent systems, MCP, reliability | 60–80 |
| Reinforcement Learning & Robotics | MDPs, Q-learning, policy gradients, sim2real | 120–160 |
| AI Safety, Ethics & Governance | Alignment, bias, privacy, red teaming, regulation | 40–80 |
| Edge AI / TinyML | Quantization, pruning, microcontrollers, on-device inference | 60–80 |
| Generative Media | Image/video/audio generation, ComfyUI, diffusion, licensing | 60–80 |
| Domain AI | Healthcare, finance, law, education, climate | 40–80 each |
| AI Solutions Architect | Scoping, architecture, cost, delivery, risk | 60–80 |
| Data Engineering for AI | Pipelines, warehouses, feature stores, streaming | 80–120 |

## 4. Prerequisite map

```
AI Foundations (L0)
└─ Python & Math Foundations (L1)
   ├─ Data Science & Analytics (L2)
   │  └─ Machine Learning Engineer (L2–L3)
   │     ├─ Deep Learning Engineer (L3)
   │     │  ├─ Computer Vision (L3)
   │     │  ├─ NLP & LLMs (L3)
   │     │  └─ Generative Media (L3)
   │     ├─ MLOps / LLMOps (L3)
   │     └─ AI Researcher (L4)
   ├─ AI Application / GenAI Engineer (L2–L3)
   │  ├─ Agentic AI & Automation (L3)
   │  └─ AI Solutions Architect (L3)
   └─ AI Product Manager (L1–L2)
```

Safety, ethics, and evaluation are **cross-cutting** and appear in every path, not only in the safety specialization.

## 5. Launch path A: AI Foundations

**Audience:** Everyone, including non-coders.  
**Outcome:** Understand what AI can and cannot do; use AI tools safely; evaluate an AI use case.

| Module | Lessons | Key concepts | Practice |
|---|---|---|---|
| 1. What AI is and isn’t | 3 | AI vs ML vs DL; narrow vs general; hype vs reality | Classify examples |
| 2. Data and uncertainty | 3 | Data types; bias; sampling; confidence | Critique a dataset |
| 3. How models learn (intuition) | 3 | Patterns; loss; training vs inference; overfitting | Train a no-code classifier |
| 4. Using AI tools safely | 3 | Prompting; privacy; hallucinations; verification | Write and test prompts |
| 5. AI in the world | 3 | Bias; labor; environment; regulation; safety | Stakeholder analysis |
| 6. Capstone | 1 | Audit an AI use case | Written audit + presentation |

**3D labs:** Neural Network Builder (intuition), Embedding Space (how meaning becomes numbers).

## 6. Launch path B: Machine Learning Engineer

**Audience:** Developers with basic Python.  
**Outcome:** Frame an ML problem, build and evaluate models, and deploy a small service.

| Module | Lessons | Key concepts | Practice |
|---|---|---|---|
| 1. Python and data refresher | 3 | NumPy; pandas; train/test; reproducibility | Data wrangling exercise |
| 2. Framing ML problems | 3 | Target; labels; leakage; baselines; metrics | Write a problem brief |
| 3. Supervised learning I | 4 | Linear/logistic regression; regularization | Implement and compare |
| 4. Model evaluation | 3 | Cross-validation; ROC/AUC; precision/recall; calibration | Evaluation report |
| 5. Feature engineering and pipelines | 3 | Encoding; scaling; imputation; leakage prevention | Build a pipeline |
| 6. Tree models and ensembles | 3 | Random forests; gradient boosting; hyperparameters | Kaggle-style task |
| 7. Unsupervised learning | 3 | Clustering; dimensionality reduction; anomaly detection | Customer segmentation |
| 8. Deployment basics | 3 | API; Docker; monitoring; rollback | Deploy a model service |
| 9. Capstone | 1 | End-to-end ML service | Repo + report + demo |

**3D labs:** Gradient Descent Landscape, Decision Boundary Lab, Bias–Variance Tightrope, Embedding Space, PCA Playground.

## 7. Project ladder

Projects increase in autonomy and realism.

| Level | Project type | Scaffolding | Example |
|---|---|---|---|
| 1 | Guided notebook | High | Predict housing prices with a provided pipeline |
| 2 | Semi-guided | Medium | Build a churn classifier from a raw dataset |
| 3 | Open brief | Low | Design an evaluation plan for an LLM feature |
| 4 | Capstone | Minimal | Deploy a RAG assistant with evals and monitoring |
| 5 | Portfolio / open source | None | Contribute to an open-source AI project |

Every project includes:

- A real-world framing
- Success criteria and rubric
- Starter repo or dataset
- Evaluation requirements
- Reflection prompts
- Optional extension

## 8. Path Finder

A short quiz recommends paths based on:

1. What excites you most: models, products, research, strategy, creative work, robots.
2. Python comfort: none → expert.
3. Math comfort: none → strong.
4. Time budget: 3, 5, 10, 20 hours/week.
5. Goal: job, promotion, project, curiosity.
6. Domain interest: health, finance, creative, robotics, education.
7. Preferred style: guided steps vs open exploration.
8. Desired output: build, analyze, deploy, or lead.

Output:

- 2–3 recommended paths
- Honest time estimate
- Prerequisite gaps
- A first 7-day plan

## 9. Sequencing rules

- Teach evaluation before tuning.
- Teach baselines before complex models.
- Teach data leakage before feature engineering.
- Teach failure modes alongside methods.
- Introduce tools only after the concept they serve.
- Revisit ethics and safety in every path.
- Space retrieval of earlier concepts in later modules.

## 10. Content depth rule

Each path should answer:

1. What is this field?
2. What does a beginner build first?
3. What does a practitioner do daily?
4. What does good evaluation look like?
5. What are the common failure modes?
6. What does advanced work look like?
7. What should the learner build to prove competence?

If a path cannot answer these, it is not ready to publish.

## 11. Time estimates and workload

| Path type | Hours | Weeks at 5 h/week | Weeks at 10 h/week |
|---|---|---|---|
| Foundations | 15–20 | 3–4 | 2 |
| Core career path | 120–200 | 24–40 | 12–20 |
| Specialization | 40–80 | 8–16 | 4–8 |
| Capstone | 20–40 | 4–8 | 2–4 |

Show ranges, not false precision. Let learners set a weekly goal.
