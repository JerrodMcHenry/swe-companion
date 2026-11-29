import type { Topic } from "../types";

const topic: Topic = {
  slug: "data-pipelines-orchestration",
  title: "Data pipelines and orchestration",
  summary: "Batch ETL and ELT, idempotent and incremental loads, backfills, scheduling and orchestrators.",
  why: "Moving data reliably from sources to a warehouse on a schedule is the core of most data engineering jobs. Interviewers ask how a pipeline behaves when it fails, reruns or receives late data.",
  know: [
    "ETL versus ELT, and why cloud warehouses made ELT common",
    "Full loads versus incremental loads (time-ranged or lookback windows, watermark columns)",
    "Idempotent tasks: overwrite a partition, delete then write, or merge (upsert), so reruns never duplicate rows",
    "Backfills and catchup: rerunning a pipeline safely for past dates",
    "Orchestration: DAGs, task dependencies, schedules, retries, sensors and alerts",
    "Airflow concepts (DAG run, logical date, operators, assets), with Dagster, Prefect and Kestra as alternatives that share the same ideas",
    "Source replayability: whether you can re-extract the same data later, and what to store if you cannot",
  ],
  watch: ["marc-airflow3-concepts", "zoomcamp-etl-vs-elt", "dataexpert-scd-idempotency"],
  read: ["sde-idempotent-pipelines", "sde-pipeline-patterns", "astronomer-rerun-dags"],
  practice: ["zoomcamp-orchestration", "airflow-101-tutorial"],
  start: { watch: "marc-airflow3-concepts", read: "sde-pipeline-patterns", practice: "zoomcamp-orchestration" },
  howToUse: "The Airflow 3 video, the official tutorial and the Astronomer page cover orchestration, retries and backfills; the Zoomcamp module teaches the same ideas with Kestra, so do one of the two hands-on routes. The Start Data Engineering articles cover incremental extraction, idempotency and replayability without tying them to a tool.",
  interview: [
    { title: "Data Engineering: Pipelines", href: "/questions/data-engineering?group=Pipelines", detail: "ETL and ELT, idempotency, incremental loads, backfills and orchestration." },
    { title: "Data Engineering: Practical exercises", href: "/questions/data-engineering?group=Practical+exercises", detail: "Representative pipeline exercises." },
  ],
  checked: "2026-11-28",
};

export default topic;
