import type { Topic } from "../types";

const topic: Topic = {
  slug: "data-warehouses-dbt",
  title: "Data warehouses and dbt",
  summary: "Columnar warehouses, lakehouse table formats, partitioning and cost, and transforming data with dbt.",
  why: "Most analytics data ends up in a cloud warehouse or lakehouse and is transformed with SQL. Knowing how these systems store data and charge for queries, and how to manage SQL transformations as code, is expected in data roles.",
  know: [
    "Why analytical warehouses store data by column, and what that means for SELECT * and wide scans",
    "Cloud warehouses (BigQuery, Snowflake, Redshift) as alternatives: separate storage and compute, pricing by bytes scanned or by compute time",
    "Partitioning and clustering (sort keys) to prune data and lower cost",
    "Data lakes and lakehouses: files in object storage plus an open table format (Iceberg, Delta) for schema evolution, snapshots and time travel",
    "dbt models: SQL SELECT statements linked with ref(), materialized as views, tables or incremental models",
    "dbt sources, tests and generated documentation, and organizing a project into staging, intermediate and marts",
  ],
  watch: ["zoomcamp-bq-partitioning", "zoomcamp-dbt-models", "cmu-column-store-lecture"],
  read: ["bq-partitioned-tables", "iceberg-intro", "dbt-project-structure"],
  practice: ["dbt-duckdb-quickstart", "zoomcamp-analytics-engineering", "zoomcamp-data-warehouse"],
  start: { practice: "dbt-duckdb-quickstart" },
  howToUse: "For dbt, run the DuckDB quickstart first, then build the Zoomcamp Module 4 project, which covers sources, models, tests and documentation with a short video per unit. Partitioning and cost are covered by the BigQuery page, video and Module 3 (other warehouses use the same ideas); the CMU lecture is optional depth on columnar storage.",
  interview: [
    { title: "Data Engineering: Storage & processing", href: "/questions/data-engineering?group=Storage+%26+processing", detail: "Columnar formats, partitioning, warehouses and lakes." },
    { title: "SQL & Databases: Analytical SQL", href: "/questions/sql-databases?group=Analytical+SQL", detail: "Window functions and analytical queries." },
  ],
  checked: "2026-11-28",
};

export default topic;
