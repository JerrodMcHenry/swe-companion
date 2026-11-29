import type { Topic } from "../types";

const topic: Topic = {
  slug: "feature-engineering",
  title: "Feature engineering",
  summary: "Encoding, scaling, missing values, feature crosses, embeddings and training-serving skew.",
  why: "Features usually matter more than the choice of model, and ML engineers spend much of their time building and maintaining them. Feature questions appear in both ML breadth and ML system design interviews.",
  know: [
    "One-hot, ordinal and target encoding of categorical features, and the leakage risk of target encoding",
    "Scaling and normalizing numerical features, binning and handling outliers",
    "Handling missing values: dropping, imputing and adding missing indicators",
    "Feature crosses for interactions between features",
    "Using embeddings as features for high-cardinality IDs, text and images",
    "What a feature store does, at a conceptual level",
    "Training-serving skew: computing features the same way in training and production",
  ],
  watch: ["statquest-categorical-encoding"],
  read: ["mlcc-numerical-data", "mlcc-categorical-data", "hellointerview-feature-engineering"],
  practice: ["kaggle-intermediate-ml", "kaggle-feature-engineering"],
  books: ["huyen-designing-ml-systems"],
  start: { watch: "statquest-categorical-encoding", practice: "kaggle-intermediate-ml" },
  howToUse: "The two Google modules cover encoding, scaling and feature crosses; missing values are practised in Kaggle's Intermediate ML lessons. Embeddings as features and training-serving skew are covered by Hello Interview, and feature stores only briefly; Chip Huyen's real-time ML article in the MLOps topic explains them properly.",
  interview: [
    { title: "ML Fundamentals: Data & features", href: "/questions/ml-fundamentals?group=Data+%26+features", detail: "Encoding, leakage and missing data." },
    { title: "ML System Design: Data & training", href: "/questions/ml-system-design?group=Data+%26+training", detail: "Labels, features and feature stores in design interviews." },
  ],
  checked: "2026-11-28",
};

export default topic;
