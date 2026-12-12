type LinkedSource = {
  title: string;
  url: string;
  type: "Course" | "Roadmap" | "Documentation" | "Book chapter" | "Research paper" | "Framework";
  accessed: string;
  nextReview: string;
  license?: string;
  review?: { reviewer: string; date: string };
};

export const sourceRegister = {
  "elements-of-ai": {
    title: "Elements of AI",
    url: "https://www.elementsofai.com/",
    type: "Course",
    accessed: "2026-12-11",
    nextReview: "2027-12-11",
  },
  "elements-of-ai-course": {
    title: "Elements of AI, Related fields",
    url: "https://course.elementsofai.com/en-lu/1/2/",
    type: "Course",
    accessed: "2026-12-11",
    nextReview: "2027-12-11",
  },
  "google-ai-essentials": {
    title: "Google AI Essentials",
    url: "https://grow.google/ai-essentials/",
    type: "Course",
    accessed: "2026-12-11",
    nextReview: "2027-03-11",
  },
  "ai-for-everyone": {
    title: "AI for Everyone",
    url: "https://www.deeplearning.ai/courses/ai-for-everyone",
    type: "Course",
    accessed: "2026-12-11",
    nextReview: "2027-06-11",
  },
  "ai-data-scientist-roadmap": {
    title: "AI and Data Scientist Roadmap",
    url: "https://roadmap.sh/ai-data-scientist",
    type: "Roadmap",
    accessed: "2026-12-11",
    nextReview: "2027-06-11",
  },
  "made-with-ml": {
    title: "Made With ML",
    url: "https://madewithml.com/",
    type: "Course",
    accessed: "2026-12-11",
    nextReview: "2027-06-11",
  },
  "full-stack-deep-learning": {
    title: "Full Stack Deep Learning",
    url: "https://fullstackdeeplearning.com/",
    type: "Course",
    accessed: "2026-12-11",
    nextReview: "2027-06-11",
  },
  "google-ml-dividing-datasets": {
    title: "Machine Learning Crash Course, Dividing Datasets",
    url: "https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets",
    type: "Course",
    accessed: "2026-12-11",
    nextReview: "2027-12-11",
  },
  "google-ml-embedding-space": {
    title: "Machine Learning Crash Course, Embedding Space",
    url: "https://developers.google.com/machine-learning/crash-course/embeddings/embedding-space",
    type: "Course",
    accessed: "2026-12-11",
    nextReview: "2027-12-11",
  },
  "google-ml-generalization": {
    title: "Machine Learning Crash Course, Generalization",
    url: "https://developers.google.com/machine-learning/crash-course/overfitting/generalization",
    type: "Course",
    accessed: "2026-12-11",
    nextReview: "2027-12-11",
  },
  "deep-learning-numerical-computation": {
    title: "Deep Learning, Chapter 4, Numerical Computation",
    url: "https://www.deeplearningbook.org/contents/numerical.html",
    type: "Book chapter",
    accessed: "2026-12-11",
    nextReview: "2028-12-11",
  },
  "deep-learning-feedforward-networks": {
    title: "Deep Learning, Chapter 6, Deep Feedforward Networks",
    url: "https://www.deeplearningbook.org/contents/mlp.html",
    type: "Book chapter",
    accessed: "2026-12-11",
    nextReview: "2028-12-11",
  },
  "deep-learning-convolutional-networks": {
    title: "Deep Learning, Chapter 9, Convolutional Networks",
    url: "https://www.deeplearningbook.org/contents/convnets.html",
    type: "Book chapter",
    accessed: "2026-12-11",
    nextReview: "2028-12-11",
  },
  "attention-is-all-you-need": {
    title: "Attention Is All You Need",
    url: "https://arxiv.org/html/1706.03762v7#S3.SS2.SSS1",
    type: "Research paper",
    accessed: "2026-12-11",
    nextReview: "2028-12-11",
  },
  "jain-wallace-attention": {
    title: "Jain and Wallace, Attention is not Explanation",
    url: "https://aclanthology.org/N19-1357/",
    type: "Research paper",
    accessed: "2026-12-12",
    nextReview: "2028-12-12",
  },
  "wiegreffe-pinter-attention": {
    title: "Wiegreffe and Pinter, Attention is not not Explanation",
    url: "https://aclanthology.org/D19-1002/",
    type: "Research paper",
    accessed: "2026-12-12",
    nextReview: "2028-12-12",
  },
  "pandas-tabular-data": {
    title: "pandas, Reading and writing tabular data",
    url: "https://pandas.pydata.org/docs/getting_started/intro_tutorials/02_read_write.html",
    type: "Documentation",
    accessed: "2026-12-11",
    nextReview: "2027-06-11",
  },
  "scikit-learn-classification-threshold": {
    title: "Tuning the decision threshold, scikit-learn",
    url: "https://scikit-learn.org/stable/modules/classification_threshold.html",
    type: "Documentation",
    accessed: "2026-12-11",
    nextReview: "2027-06-11",
  },
  "scikit-learn-precision-and-recall": {
    title: "Precision, recall and F-measures, scikit-learn",
    url: "https://scikit-learn.org/stable/modules/model_evaluation.html#precision-recall-and-f-measures",
    type: "Documentation",
    accessed: "2026-12-11",
    nextReview: "2027-06-11",
  },
  "scikit-learn-clustering": {
    title: "Clustering, scikit-learn",
    url: "https://scikit-learn.org/stable/modules/clustering.html",
    type: "Documentation",
    accessed: "2026-12-11",
    nextReview: "2027-06-11",
  },
  "scikit-learn-cross-validation": {
    title: "Cross-validation, scikit-learn",
    url: "https://scikit-learn.org/stable/modules/cross_validation.html",
    type: "Documentation",
    accessed: "2026-12-11",
    nextReview: "2027-06-11",
  },
  "scikit-learn-ensemble": {
    title: "Ensemble methods, scikit-learn",
    url: "https://scikit-learn.org/stable/modules/ensemble.html",
    type: "Documentation",
    accessed: "2026-12-11",
    nextReview: "2027-06-11",
  },
  "scikit-learn-pipelines": {
    title: "Pipelines and composite estimators, scikit-learn",
    url: "https://scikit-learn.org/stable/modules/compose.html",
    type: "Documentation",
    accessed: "2026-12-11",
    nextReview: "2027-06-11",
  },
  "scikit-learn-pitfalls": {
    title: "scikit-learn, Common pitfalls and recommended practices",
    url: "https://scikit-learn.org/stable/common_pitfalls.html",
    type: "Documentation",
    accessed: "2026-12-11",
    nextReview: "2027-06-11",
  },
  "nist-ai-risk-management-framework": {
    title: "NIST AI Risk Management Framework",
    url: "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf",
    type: "Framework",
    accessed: "2026-12-11",
    nextReview: "2027-06-11",
  },
  "google-ml-selection-bias": {
    title: "Machine Learning Crash Course, Types of bias",
    url: "https://developers.google.com/machine-learning/crash-course/fairness/types-of-bias#selection_bias",
    type: "Course",
    accessed: "2026-12-11",
    nextReview: "2027-12-11",
  },
  "google-ai-hallucination": {
    title: "Google Machine Learning Glossary, Hallucination",
    url: "https://developers.google.com/machine-learning/glossary/generative#hallucination",
    type: "Documentation",
    accessed: "2026-12-11",
    nextReview: "2027-03-11",
  },
  "google-use-ai-responsibly": {
    title: "Google, Use AI Responsibly",
    url: "https://www.coursera.org/learn/google-use-ai-responsibly",
    type: "Course",
    accessed: "2026-12-11",
    nextReview: "2027-03-11",
  },
  "gemini-apps-history": {
    title: "Google, Manage & delete your history in Gemini Apps",
    url: "https://support.google.com/gemini/answer/13278892?hl=en",
    type: "Documentation",
    accessed: "2026-12-12",
    nextReview: "2027-03-12",
  },
  "made-with-ml-product-design": {
    title: "Made With ML, Machine Learning Product Design",
    url: "https://madewithml.com/courses/mlops/product-design/",
    type: "Course",
    accessed: "2026-12-11",
    nextReview: "2027-06-11",
  },
  "made-with-ml-versioning": {
    title: "Made With ML, Versioning Code, Data and Models",
    url: "https://madewithml.com/courses/mlops/versioning/",
    type: "Course",
    accessed: "2026-12-11",
    nextReview: "2027-06-11",
  },
  "made-with-ml-serving": {
    title: "Made With ML, Model Serving",
    url: "https://madewithml.com/courses/mlops/serving/",
    type: "Course",
    accessed: "2026-12-11",
    nextReview: "2027-06-11",
  },
  "made-with-ml-evaluation": {
    title: "Made With ML, Evaluating Machine Learning Models",
    url: "https://madewithml.com/courses/mlops/evaluation/",
    type: "Course",
    accessed: "2026-12-11",
    nextReview: "2027-06-11",
  },
  "fsdl-deployment-monitoring": {
    title: "Full Stack Deep Learning, Deployment and Monitoring",
    url: "https://fullstackdeeplearning.com/spring2021/lecture-11/#ii-model-monitoring",
    type: "Course",
    accessed: "2026-12-11",
    nextReview: "2027-06-11",
  },
  "scikit-learn-linear-regression": {
    title: "scikit-learn, LinearRegression",
    url: "https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LinearRegression.html",
    type: "Documentation",
    accessed: "2026-12-11",
    nextReview: "2027-06-11",
  },
  "scikit-learn-mean-absolute-error": {
    title: "Mean absolute error, scikit-learn",
    url: "https://scikit-learn.org/stable/modules/model_evaluation.html#mean-absolute-error",
    type: "Documentation",
    accessed: "2026-12-12",
    nextReview: "2027-06-12",
  },
  "sqlite-window": {
    title: "SQLite, Window Functions",
    url: "https://sqlite.org/windowfunctions.html",
    type: "Documentation",
    accessed: "2026-12-12",
    nextReview: "2027-06-12",
  },
  "brier-score": {
    title: "scikit-learn, Brier score loss",
    url: "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.brier_score_loss.html",
    type: "Documentation",
    accessed: "2026-12-12",
    nextReview: "2027-06-12",
  },
  "scikit-learn-linear-models": {
    title: "scikit-learn, Linear Models",
    url: "https://scikit-learn.org/stable/modules/linear_model.html",
    type: "Documentation",
    accessed: "2026-12-12",
    nextReview: "2027-06-12",
  },
  "scikit-learn-calibration": {
    title: "scikit-learn, Probability calibration",
    url: "https://scikit-learn.org/stable/modules/calibration.html",
    type: "Documentation",
    accessed: "2026-12-12",
    nextReview: "2027-06-12",
  },
  "scikit-learn-roc": {
    title: "scikit-learn, ROC AUC score",
    url: "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.roc_auc_score.html",
    type: "Documentation",
    accessed: "2026-12-12",
    nextReview: "2027-06-12",
  },
  "scikit-learn-pca": {
    title: "scikit-learn, Decomposing signals in components",
    url: "https://scikit-learn.org/stable/modules/decomposition.html",
    type: "Documentation",
    accessed: "2026-12-12",
    nextReview: "2027-06-12",
  },
  "scikit-learn-outliers": {
    title: "scikit-learn, Novelty and Outlier Detection",
    url: "https://scikit-learn.org/stable/modules/outlier_detection.html",
    type: "Documentation",
    accessed: "2026-12-12",
    nextReview: "2027-06-12",
  },
  "pandas-merge": {
    title: "pandas, Database-style merge",
    url: "https://pandas.pydata.org/docs/reference/api/pandas.merge.html",
    type: "Documentation",
    accessed: "2026-12-12",
    nextReview: "2027-06-12",
  },
  "docker-build": {
    title: "Docker, Building best practices",
    url: "https://docs.docker.com/build/building/best-practices/",
    type: "Documentation",
    accessed: "2026-12-12",
    nextReview: "2027-06-12",
  },
} satisfies Record<string, LinkedSource>;

export type SourceId = keyof typeof sourceRegister;

export function isSourceId(id: string): id is SourceId {
  return Object.hasOwn(sourceRegister, id);
}

export function getSource(id: SourceId): LinkedSource {
  return sourceRegister[id];
}
