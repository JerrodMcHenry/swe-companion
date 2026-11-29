import type { Topic } from "../types";

const topic: Topic = {
  slug: "distributed-processing-spark",
  title: "Distributed processing with Spark",
  summary: "Spark architecture, DataFrames, partitions and shuffles, joins at scale, skew and tuning basics.",
  why: "When data is too large for one machine, data engineers process it in parallel across a cluster. Spark is the most widely used engine, and its performance questions (shuffles, skew, joins) come up in data engineering interviews.",
  know: [
    "Why distribute: when data or computation outgrows one machine, and when a warehouse, DuckDB or pandas is enough instead",
    "Spark architecture: driver, executors and cluster manager; jobs, stages and tasks",
    "DataFrames and Spark SQL; lazy transformations versus actions",
    "Partitions, and why a shuffle (from GROUP BY, JOIN or repartition) is the expensive step",
    "Join strategies: broadcast joins for a small table versus sort-merge joins for two large tables",
    "Data skew: how one hot key slows a whole stage, and fixes such as salting or AQE skew join handling",
    "Tuning basics in Spark 3 and 4: Adaptive Query Execution, file and partition sizes, caching only when reused",
  ],
  watch: ["zoomcamp-spark-groupby", "dataexpert-spark-iceberg", "databricks-aqe-talk"],
  read: ["spark-cluster-overview", "spark-perf-tuning"],
  practice: ["pyspark-df-quickstart", "zoomcamp-batch"],
  start: { read: "spark-cluster-overview", practice: "pyspark-df-quickstart" },
  howToUse: "Start with the official cluster overview and the PySpark quickstart, then the Zoomcamp module, which explains how GROUP BY and joins execute. The DataExpert lecture covers joins, partitioning and when not to use Spark; the AQE talk and the tuning page cover skew and adaptive execution. Salting is mentioned in none of these in depth.",
  interview: [
    { title: "Data Engineering: Storage & processing", href: "/questions/data-engineering?group=Storage+%26+processing", detail: "Partitioning, file formats and distributed processing." },
    { title: "Data Engineering: Pipelines", href: "/questions/data-engineering?group=Pipelines", detail: "Batch pipeline design and operation." },
  ],
  checked: "2026-11-28",
};

export default topic;
