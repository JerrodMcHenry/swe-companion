import type { Topic } from "../types";

const topic: Topic = {
  slug: "ml-fundamentals",
  title: "Machine learning fundamentals",
  summary: "Supervised and unsupervised learning, common models, overfitting and the scikit-learn workflow.",
  why: "Every machine learning role expects fluent command of the core ideas: how models learn, why they overfit and which model to try first. ML breadth questions test exactly this.",
  know: [
    "Supervised versus unsupervised learning, and regression versus classification",
    "Training, validation and test sets, and why the test set is used only once",
    "Bias and variance, overfitting and underfitting, and L1 and L2 regularization",
    "Linear and logistic regression, decision trees, random forests, gradient boosting and k-means",
    "Loss functions such as mean squared error and cross-entropy",
    "Gradient descent and stochastic gradient descent, and the learning rate",
    "The scikit-learn workflow: preprocessing, fit, predict, pipelines and cross-validation",
  ],
  watch: ["statquest-intro-ml", "statquest-gradient-descent", "statquest-machine-learning"],
  read: ["google-ml-crash-course", "sklearn-getting-started"],
  practice: ["kaggle-intro-ml"],
  practiceNote: "Then implement linear regression with gradient descent in NumPy and compare it with scikit-learn's LinearRegression on the same data.",
  books: ["islp"],
  start: { watch: "statquest-intro-ml", read: "google-ml-crash-course", practice: "kaggle-intro-ml" },
  howToUse: "Google's crash course is the main path; use the StatQuest playlist to look up any single model or idea, such as boosting or k-means, which the crash course covers only briefly. ISLP is optional depth for the theory.",
  interview: [
    { title: "ML Fundamentals: Core concepts", href: "/questions/ml-fundamentals?group=Core+concepts", detail: "Splits, bias and variance, overfitting and regularization." },
    { title: "ML Fundamentals: Algorithms", href: "/questions/ml-fundamentals?group=Algorithms", detail: "How common models work and when to use them." },
    { title: "ML Fundamentals: Practical exercises", href: "/questions/ml-fundamentals?group=Practical+exercises", detail: "ML coding exercises." },
  ],
  checked: "2026-11-28",
};

export default topic;
