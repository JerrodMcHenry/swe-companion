import type { Topic } from "../types";

const topic: Topic = {
  slug: "model-evaluation",
  title: "Model evaluation",
  summary: "Metrics, cross-validation, data leakage, and offline versus online evaluation.",
  why: "A model is only as trustworthy as its evaluation. Choosing the wrong metric or leaking data produces models that look good offline and fail in production, and interviewers probe this often.",
  know: [
    "Confusion matrix, precision, recall and F1, and choosing a threshold",
    "ROC-AUC versus precision-recall curves on imbalanced data",
    "Regression metrics (MAE, RMSE) and ranking metrics (precision at k, NDCG)",
    "Probability calibration and the Brier score",
    "K-fold, stratified and time-based cross-validation",
    "Data leakage: how it happens and how to prevent it",
    "Offline versus online evaluation, and A/B testing basics: metric, sample size and not peeking",
  ],
  watch: ["statquest-roc-auc", "statquest-cross-validation", "kohavi-ab-testing-intro"],
  read: ["sklearn-model-evaluation", "madewithml-evaluation", "evan-miller-ab-test"],
  practice: ["kaggle-intermediate-ml"],
  books: ["kohavi-trustworthy-experiments"],
  start: { watch: "statquest-roc-auc" },
  howToUse: "The scikit-learn page is the reference for every metric, including calibration and ranking metrics; Made With ML covers slicing and online evaluation. A/B testing is covered only by Kohavi's lesson and Evan Miller's article. Leakage practice is in Kaggle's Data Leakage lesson.",
  interview: [
    { title: "ML Fundamentals: Evaluation & metrics", href: "/questions/ml-fundamentals?group=Evaluation+%26+metrics", detail: "Metrics, thresholds and validation." },
    { title: "ML Fundamentals: Experimentation & statistics", href: "/questions/ml-fundamentals?group=Experimentation+%26+statistics", detail: "A/B tests and statistical significance." },
    { title: "ML System Design: Monitoring", href: "/questions/ml-system-design?group=Monitoring", detail: "Evaluating models after deployment." },
  ],
  checked: "2026-11-28",
};

export default topic;
