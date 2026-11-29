import type { Topic } from "../types";

const topic: Topic = {
  slug: "math-for-ml",
  title: "Mathematics for ML",
  summary: "The working linear algebra, calculus, probability and statistics behind machine learning.",
  why: "Machine learning interviews and daily ML work assume you can read a loss function, reason about gradients and judge whether a result is statistically meaningful. Applied roles need working intuition, not research-level proofs.",
  know: [
    "Vectors, matrices, dot products and matrix multiplication, and how data is stored as arrays",
    "Derivatives, partial derivatives and gradients, and the chain rule as the idea behind backpropagation",
    "Common distributions (normal, binomial, uniform) and what a probability distribution describes",
    "Expectation, variance and standard deviation, and standard error versus standard deviation",
    "Conditional probability and Bayes' theorem, with a worked example such as a medical test",
    "Sampling, the central limit theorem and confidence intervals at a practical level",
    "Hypothesis tests, p-values and statistical power, and the mistakes they invite",
  ],
  watch: ["3b1b-essence-linear-algebra", "3b1b-essence-calculus", "statquest-statistics-fundamentals"],
  read: ["mml-book", "seeing-theory"],
  practice: ["khan-statistics-probability"],
  practiceNote: "Then implement mean, variance and matrix multiplication with plain Python loops and check each against NumPy.",
  books: ["mit-18-06"],
  start: { watch: "3b1b-essence-linear-algebra", practice: "khan-statistics-probability" },
  howToUse: "Watch the 3Blue1Brown series for intuition and pick StatQuest videos by topic for statistics. Partial derivatives and gradients are not in the calculus series; read the Vector Calculus chapter of Mathematics for Machine Learning or see the gradient chapters of the neural networks topic. MIT 18.06 is optional depth only.",
  interview: [
    { title: "ML Fundamentals: Experimentation & statistics", href: "/questions/ml-fundamentals?group=Experimentation+%26+statistics", detail: "Statistics as it appears in ML interviews." },
    { title: "ML Fundamentals: Core concepts", href: "/questions/ml-fundamentals?group=Core+concepts", detail: "Bias and variance, overfitting and the ideas the maths supports." },
    { title: "Math & bits problems", href: "/problems?pattern=Math+%26+bits", detail: "Coding problems that use arithmetic and number reasoning." },
  ],
  checked: "2026-11-28",
};

export default topic;
