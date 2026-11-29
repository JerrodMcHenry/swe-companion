import type { Topic } from "../types";

const topic: Topic = {
  slug: "data-quality",
  title: "Data quality",
  summary: "Testing data, data contracts, monitoring, handling bad records and lineage.",
  why: "Wrong numbers in a dashboard or model cost more trust than a failed job. Engineers who build data products are expected to test data as well as code and to catch problems before users do.",
  know: [
    "Common checks: schema, not null, uniqueness, accepted values, referential integrity, row counts and freshness",
    "Where to check: on inputs, mid-pipeline and on outputs, and write-audit-publish (check before exposing data)",
    "Data contracts: an agreed schema and quality rules between data producers and consumers",
    "Monitoring over time: freshness, volume and metric anomalies, and which failures should stop a pipeline",
    "Handling bad data: fail, quarantine the bad rows or warn, and backfill once fixed",
    "Lineage: knowing which sources and models feed a table so you can find causes and affected users",
    "Tools as options: dbt tests and contracts, Great Expectations, Soda and similar libraries",
  ],
  watch: ["zoomcamp-dbt-tests", "dataexpert-wap-contracts"],
  read: ["sde-dq-checks", "dbt-model-contracts", "odcs"],
  practice: ["zoomcamp-analytics-engineering", "dbt-duckdb-quickstart"],
  start: { watch: "zoomcamp-dbt-tests", read: "sde-dq-checks" },
  howToUse: "The Start Data Engineering article covers types of checks, where to run them, monitoring, when to stop a pipeline and tools. The dbt video, contracts page and Zoomcamp Module 4 (units 8 and 9) show tests, contracts and the documentation site with its lineage graph. Quarantine patterns and lineage across tools are not covered in depth here.",
  interview: [
    { title: "Data Engineering: Data quality & operations", href: "/questions/data-engineering?group=Data+quality+%26+operations", detail: "Data tests, monitoring and handling bad data." },
    { title: "Data Engineering: Pipelines", href: "/questions/data-engineering?group=Pipelines", detail: "Idempotency and backfills after fixing bad data." },
  ],
  checked: "2026-11-28",
};

export default topic;
