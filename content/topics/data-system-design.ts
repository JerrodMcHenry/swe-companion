import type { Topic } from "../types";

const topic: Topic = {
  slug: "data-system-design",
  title: "Data system design",
  summary: "Designing data platforms and pipelines end to end: requirements, batch or streaming, storage, modeling, quality and cost.",
  why: "Senior data engineering interviews and real projects ask you to design a whole pipeline or platform and defend the trade-offs. This brings together modeling, processing, quality and operations.",
  know: [
    "Requirements first: consumers, questions to answer, freshness (latency), volume and growth, and correctness needs",
    "Batch versus streaming, and why a single path that can reprocess from a log is often simpler than separate batch and streaming paths",
    "Storage choices: warehouse, lake or lakehouse, file formats and partitioning for the main query patterns",
    "Modeling the serving layer at a stated grain, and how history is kept",
    "Reliability: idempotent stages, replayable sources, backfills and late data",
    "Quality and observability: checks, freshness monitoring, alerting and ownership",
    "Cost, retention, access control and handling personal data",
  ],
  watch: ["exponent-netflix-clickstream"],
  read: ["sde-pipeline-patterns", "kreps-questioning-lambda", "sde-dq-checks"],
  practice: ["zoomcamp-project"],
  practiceNote: "Practise aloud: design a daily revenue pipeline and a near-real-time clickstream pipeline, stating requirements, grain, storage, backfill plan and checks for each.",
  books: ["fundamentals-of-data-engineering", "ddia-2e"],
  start: { read: "sde-pipeline-patterns", practice: "zoomcamp-project" },
  howToUse: "Use the mock interview to see the shape of a design round, the two pattern articles for batch versus streaming and replayable pipelines, and the quality article for checks and monitoring. The earlier data topics cover each part in depth. Cost, governance and personal data are covered only in the books.",
  interview: [
    { title: "Data Engineering: Data system design", href: "/questions/data-engineering?group=Data+system+design", detail: "Designing a pipeline end to end." },
    { title: "Data Engineering questions", href: "/questions/data-engineering", detail: "Modeling, pipelines, storage, quality and practical exercises." },
    { title: "System Design: Approach", href: "/questions/system-design?group=Approach", detail: "How to structure any design interview." },
  ],
  checked: "2026-11-28",
};

export default topic;
