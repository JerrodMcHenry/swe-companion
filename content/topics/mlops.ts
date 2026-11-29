import type { Topic } from "../types";

const topic: Topic = {
  slug: "mlops",
  title: "MLOps",
  summary: "Serving models, reproducible pipelines, model registries, CI/CD, monitoring, drift and retraining.",
  why: "Most ML value is lost between a working notebook and a reliable production service. ML engineers are hired to package, deploy, monitor and retrain models, not only to train them.",
  know: [
    "Batch versus online prediction, and serving a model behind an API in a container",
    "Reproducible training: versioned code, data and environments, and experiment tracking",
    "Model registries and promoting a model from staging to production",
    "Automated training pipelines and CI/CD for ML",
    "Monitoring model inputs, outputs and business metrics, not only uptime",
    "Data drift and concept drift, and how to detect them",
    "Retraining strategies: schedules, triggers and testing a new model before full rollout",
  ],
  watch: ["fsdl-2022-deployment", "fsdl-2022-continual-learning", "mlops-zoomcamp-playlist"],
  read: ["google-mlops-pipelines", "huyen-real-time-ml"],
  practice: ["mlops-zoomcamp-repo"],
  books: ["huyen-designing-ml-systems"],
  start: { watch: "fsdl-2022-deployment", practice: "mlops-zoomcamp-repo" },
  howToUse: "The two Full Stack Deep Learning lectures cover serving, monitoring and retraining as concepts; MLOps Zoomcamp is the hands-on route through registries, deployment, monitoring and CI/CD with specific tools. Google's guide frames pipeline automation, and Chip Huyen covers batch versus online prediction.",
  interview: [
    { title: "ML System Design: Serving", href: "/questions/ml-system-design?group=Serving", detail: "Batch and online inference, latency and rollout." },
    { title: "ML System Design: Monitoring", href: "/questions/ml-system-design?group=Monitoring", detail: "Drift, skew and what to monitor." },
    { title: "ML System Design: Data & training", href: "/questions/ml-system-design?group=Data+%26+training", detail: "Training pipelines and feature stores." },
  ],
  checked: "2026-11-28",
};

export default topic;
