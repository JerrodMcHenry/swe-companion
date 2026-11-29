import type { LearningResource } from "../types";

// Data engineering: modeling, pipelines, warehouses, distributed processing, streaming, data quality.
const resources: Record<string, LearningResource> = {
  // ----- Data modeling -----
  "seattle-dimensional-modeling": {
    kind: "Video", title: "Dimensional Modeling 101: walking through how to data model as a data engineer", by: "Seattle Data Guy", url: "https://www.youtube.com/watch?v=gG7upg6QaBI",
    duration: "20:43", level: "Entry", access: "Free",
    note: "A practitioner's walkthrough of building a dimensional model: choosing facts and dimensions for a business process.",
  },
  "dataexpert-scd-idempotency": {
    kind: "Video", title: "Data Modeling: Slowly Changing Dimensions and Idempotency (Day 2 Lecture)", by: "Zach Wilson, DataExpert.io free boot camp (2024)", url: "https://www.youtube.com/watch?v=emQM9gYh0Io",
    duration: "40:26", level: "Intermediate", access: "Free",
    note: "SCD types and why type 2 is usually preferred, tied to idempotent pipelines that give the same result on every rerun.",
  },
  "kimball-four-step": {
    kind: "Article", title: "Four-Step Dimensional Design Process", by: "Kimball Group", url: "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/four-4-step-design-process/",
    access: "Free", note: "The original short statement of the method: pick the business process, declare the grain, then identify dimensions and facts.",
  },
  "kimball-scd-type-2": {
    kind: "Article", title: "Type 2: Add New Row", by: "Kimball Group", url: "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/type-2/",
    access: "Free", note: "A one-page definition of type 2 slowly changing dimensions: new rows, surrogate keys, effective and expiration dates and a current-row flag.",
  },
  "dbt-project-structure": {
    kind: "Docs", title: "How we structure our dbt projects", by: "dbt Labs", url: "https://docs.getdbt.com/best-practices/how-we-structure/1-guide-overview",
    access: "Free", note: "The widely copied staging, intermediate and marts layering for analytics engineering, with naming conventions.",
  },
  "dbt-kimball-walkthrough": {
    kind: "Exercise", title: "Building a Kimball dimensional model with dbt", by: "Jonathan Neo, dbt Developer Blog (2023)", url: "https://docs.getdbt.com/blog/kimball-dimensional-model",
    level: "Intermediate", access: "Free",
    note: "Step-by-step: turn the AdventureWorks OLTP schema into a star schema with dbt and DuckDB or PostgreSQL, including grain and surrogate keys. Does not cover SCDs.",
  },
  "kimball-dw-toolkit": {
    kind: "Book", title: "The Data Warehouse Toolkit, 3rd edition", by: "Ralph Kimball and Margy Ross (Wiley, 2013)", url: "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/books/data-warehouse-dw-toolkit/",
    access: "Paid", note: "The standard reference on dimensional modeling, organised as case studies by industry. Read the early chapters and the cases you need.",
  },

  // ----- Data pipelines and orchestration -----
  "marc-airflow3-concepts": {
    kind: "Video", title: "Every Airflow 3 Concept Explained in 15 mins", by: "Marc Lamberti (Data with Marc)", url: "https://www.youtube.com/watch?v=CG-qELfsU74",
    duration: "14:48", level: "Entry", access: "Free",
    note: "Current (Airflow 3.0 to 3.3) tour of DAGs, schedules, backfills, assets, retries, sensors and the scheduler, built around one daily pipeline.",
  },
  "zoomcamp-etl-vs-elt": {
    kind: "Video", title: "ETL vs ELT (Data Engineering Zoomcamp 2.4.1)", by: "Kestra, Data Engineering Zoomcamp 2026", url: "https://www.youtube.com/watch?v=E04yurp1tSU",
    duration: "3:36", level: "Entry", access: "Free",
    note: "A short, clear comparison of transforming before loading versus loading into the warehouse first.",
  },
  "sde-idempotent-pipelines": {
    kind: "Article", title: "How to make data pipelines idempotent", by: "Joseph Machado, Start Data Engineering", url: "https://www.startdataengineering.com/post/why-how-idempotent-data-pipeline/",
    access: "Free", note: "Why reruns and backfills need idempotent tasks, shown with the delete-write pattern per run in Python and SQL.",
  },
  "sde-pipeline-patterns": {
    kind: "Article", title: "Data Pipeline Design Patterns #1: Data flow patterns", by: "Joseph Machado, Start Data Engineering", url: "https://www.startdataengineering.com/post/design-patterns/",
    access: "Free", note: "Source replayability, time-ranged, snapshot, lookback and streaming extraction, idempotent and self-healing pipelines, and multi-hop structure.",
  },
  "astronomer-rerun-dags": {
    kind: "Docs", title: "Rerun Airflow DAGs and tasks", by: "Astronomer", url: "https://www.astronomer.io/docs/airflow/rerunning-dags",
    access: "Free", note: "How catchup, backfills and task reruns work in Airflow 3, with examples.",
  },
  "airflow-101-tutorial": {
    kind: "Exercise", title: "Airflow 101: Building Your First Workflow", by: "Apache Airflow documentation", url: "https://airflow.apache.org/docs/apache-airflow/stable/tutorial/fundamentals.html",
    level: "Entry", access: "Free", note: "The official tutorial: write a DAG with operators, default retries, a schedule and task dependencies.",
  },
  "zoomcamp-orchestration": {
    kind: "Course", title: "Data Engineering Zoomcamp, Module 2: Workflow Orchestration", by: "DataTalksClub", url: "https://github.com/DataTalksClub/data-engineering-zoomcamp/tree/main/02-workflow-orchestration",
    level: "Entry", access: "Free",
    note: "Build, schedule and backfill a real pipeline with Kestra and Postgres (units 1 to 9), then an ELT flow into BigQuery. Each unit has a short video.",
  },

  // ----- Data warehouses and dbt -----
  "cmu-column-store-lecture": {
    kind: "Video", title: "Column-Store Databases (15-445 Fall 2025, Lecture 6)", by: "Andy Pavlo, Carnegie Mellon University", url: "https://www.youtube.com/watch?v=yWnToWrskXE",
    duration: "1:21:20", level: "Advanced", access: "Free",
    note: "Why analytical databases store data by column, and how compression and columnar file layouts make scans cheap.",
  },
  "zoomcamp-bq-partitioning": {
    kind: "Video", title: "Partitioning and Clustering (Data Engineering Zoomcamp 3.1.2)", by: "DataTalksClub", url: "https://www.youtube.com/watch?v=-CqXf7vhhDs",
    duration: "7:43", level: "Entry", access: "Free",
    note: "BigQuery partitioning versus clustering and when to choose each, with their effect on query cost. Recorded in 2022; the concepts still apply.",
  },
  "zoomcamp-dbt-models": {
    kind: "Video", title: "dbt Models (Data Engineering Zoomcamp 4.4.1)", by: "Juanalytics, Data Engineering Zoomcamp 2026", url: "https://www.youtube.com/watch?v=JQYz-8sl1aQ",
    duration: "13:07", level: "Entry", access: "Free",
    note: "Building intermediate and mart models with ref(), and how facts and dimensions map onto dbt layers.",
  },
  "bq-partitioned-tables": {
    kind: "Docs", title: "Introduction to partitioned tables", by: "Google Cloud BigQuery documentation", url: "https://docs.cloud.google.com/bigquery/docs/partitioned-tables",
    access: "Free", note: "Time, ingestion-time and integer-range partitioning, partition pruning and how partitioning lowers scanned bytes and cost.",
  },
  "iceberg-intro": {
    kind: "Docs", title: "Apache Iceberg: Introduction", by: "Apache Iceberg documentation", url: "https://iceberg.apache.org/docs/latest/",
    access: "Free", note: "What an open table format adds to files in object storage: schema evolution, hidden partitioning, snapshots and time travel.",
  },
  "dbt-duckdb-quickstart": {
    kind: "Exercise", title: "Quickstart for dbt using DuckDB", by: "dbt Labs", url: "https://docs.getdbt.com/guides/duckdb",
    level: "Entry", access: "Free", note: "Run a sample dbt project locally: build models, run its data tests and generate documentation, with no cloud warehouse.",
  },
  "zoomcamp-analytics-engineering": {
    kind: "Course", title: "Data Engineering Zoomcamp, Module 4: Analytics Engineering", by: "DataTalksClub", url: "https://github.com/DataTalksClub/data-engineering-zoomcamp/tree/main/04-analytics-engineering",
    level: "Entry", access: "Free",
    note: "A full dbt project on taxi data: sources, staging and mart models, seeds, macros, documentation and tests, locally with DuckDB or on BigQuery.",
  },
  "zoomcamp-data-warehouse": {
    kind: "Course", title: "Data Engineering Zoomcamp, Module 3: Data Warehousing", by: "DataTalksClub", url: "https://github.com/DataTalksClub/data-engineering-zoomcamp/tree/main/03-data-warehouse",
    level: "Entry", access: "Free",
    note: "OLTP versus OLAP, BigQuery partitioning and clustering, cost best practices and BigQuery internals. Needs a Google Cloud project.",
  },

  // ----- Distributed processing with Spark -----
  "dataexpert-spark-iceberg": {
    kind: "Video", title: "Spark + Iceberg in 1 Hour: memory tuning, joins, partitions", by: "Zach Wilson, DataExpert.io free boot camp (2024)", url: "https://www.youtube.com/watch?v=3R-SLYK-P_0",
    duration: "1:15:01", level: "Intermediate", access: "Free",
    note: "How Spark works under the hood, when to use it over other options, joins, partitioning and memory. The lecture is the first 48 minutes; a lab follows.",
  },
  "zoomcamp-spark-groupby": {
    kind: "Video", title: "GroupBy in Spark (Data Engineering Zoomcamp 5.4.2)", by: "DataTalksClub", url: "https://www.youtube.com/watch?v=9qrDsY_2COo",
    duration: "15:08", level: "Entry", access: "Free",
    note: "Traces a GROUP BY through per-partition aggregation and a shuffle by key, which is the core idea behind Spark performance.",
  },
  "databricks-aqe-talk": {
    kind: "Video", title: "Adaptive Query Execution: Speeding Up Spark SQL at Runtime", by: "Databricks (2020)", url: "https://www.youtube.com/watch?v=jzrEc4r90N8",
    duration: "45:38", level: "Advanced", access: "Free",
    note: "How Spark 3 re-plans queries at runtime: coalescing shuffle partitions, switching join strategies and splitting skewed partitions.",
  },
  "spark-cluster-overview": {
    kind: "Docs", title: "Cluster Mode Overview", by: "Apache Spark documentation", url: "https://spark.apache.org/docs/latest/cluster-overview.html",
    access: "Free", note: "A short official description of the driver, executors, cluster manager, jobs, stages and tasks.",
  },
  "spark-perf-tuning": {
    kind: "Docs", title: "Performance Tuning (Spark SQL)", by: "Apache Spark documentation", url: "https://spark.apache.org/docs/latest/sql-performance-tuning.html",
    access: "Free", note: "Caching, join strategy hints, broadcast joins and Adaptive Query Execution, including skew join handling, for the current Spark release.",
  },
  "pyspark-df-quickstart": {
    kind: "Exercise", title: "Quickstart: DataFrame (PySpark)", by: "Apache Spark documentation", url: "https://spark.apache.org/docs/latest/api/python/getting_started/quickstart_df.html",
    level: "Entry", access: "Free", note: "Create, select, filter, group and join DataFrames in PySpark; runs locally or as a notebook.",
  },
  "zoomcamp-batch": {
    kind: "Course", title: "Data Engineering Zoomcamp, Module 6: Batch Processing", by: "DataTalksClub", url: "https://github.com/DataTalksClub/data-engineering-zoomcamp/tree/main/06-batch",
    level: "Entry", access: "Free",
    note: "PySpark on real taxi data: DataFrames, Spark SQL, cluster anatomy, how GROUP BY and joins execute, and spark-submit.",
  },

  // ----- Streaming -----
  "kafka-101-2025": {
    kind: "Playlist", title: "Apache Kafka 101 (2025 Edition)", by: "Tim Berglund, Confluent Developer", url: "https://www.youtube.com/playlist?list=PLf38f5LhQtheK16nwnCYFqH23WUUvZfSb",
    videos: 12, level: "Entry", access: "Free",
    note: "Short videos on topics as logs, partitions, brokers, replication, producers, consumer groups and offsets, Connect and stream processing. Skip the Confluent offerings episode.",
  },
  "flink-event-time-watermarks": {
    kind: "Video", title: "Event Time and Watermarks (Apache Flink 101)", by: "Confluent", url: "https://www.youtube.com/watch?v=sdhwpUAjqaI",
    duration: "11:58", level: "Intermediate", access: "Free",
    note: "Processing time versus event time, and how watermarks let a stream processor decide when a window is complete.",
  },
  "seattle-cdc": {
    kind: "Video", title: "What Is Change Data Capture", by: "Seattle Data Guy", url: "https://www.youtube.com/watch?v=hNJCxF3IWC4",
    duration: "7:27", level: "Entry", access: "Free",
    note: "Log-based (write-ahead log) versus trigger-based change data capture, with examples from practice.",
  },
  "akidau-streaming-101": {
    kind: "Article", title: "Streaming 101: The world beyond batch", by: "Tyler Akidau, O'Reilly (2015)", url: "https://www.oreilly.com/radar/the-world-beyond-batch-streaming-101/",
    access: "Free", note: "The classic explanation of bounded and unbounded data, event time versus processing time, and fixed, sliding and session windows.",
  },
  "confluent-delivery-semantics": {
    kind: "Docs", title: "Kafka Message Delivery Guarantees", by: "Confluent documentation", url: "https://docs.confluent.io/kafka/design/delivery-semantics.html",
    access: "Free", note: "At-most-once, at-least-once and exactly-once in Kafka: idempotent producers, transactions and when consumers commit offsets.",
  },
  "debezium-features": {
    kind: "Docs", title: "Debezium Features", by: "Debezium documentation", url: "https://debezium.io/documentation/reference/stable/features.html",
    access: "Free", note: "What log-based change data capture provides compared with polling: all changes including deletes, low delay and no change to the source data model.",
  },
  "zoomcamp-streaming": {
    kind: "Course", title: "Data Engineering Zoomcamp, Module 7: Streaming", by: "DataTalksClub", url: "https://github.com/DataTalksClub/data-engineering-zoomcamp/tree/main/07-streaming",
    level: "Intermediate", access: "Free",
    note: "Produce and consume events with a Kafka-compatible broker, then use PyFlink for tumbling windows, watermarks, late events and upserts. A 2026 workshop recording accompanies it.",
  },

  // ----- Data quality -----
  "zoomcamp-dbt-tests": {
    kind: "Video", title: "dbt Tests (Data Engineering Zoomcamp 4.5.2)", by: "Juanalytics, Data Engineering Zoomcamp 2026", url: "https://www.youtube.com/watch?v=bvZ-rJm7uMU",
    duration: "8:29", level: "Entry", access: "Free",
    note: "Generic, singular, source freshness and unit tests in dbt, plus model contracts.",
  },
  "dataexpert-wap-contracts": {
    kind: "Video", title: "Master Data Contracts in 25 minutes (Week 3 Day 2, analytics track)", by: "Zach Wilson, DataExpert.io free boot camp (2024)", url: "https://www.youtube.com/watch?v=ja7VOqDVkuo",
    duration: "27:35", level: "Intermediate", access: "Free",
    note: "Data contracts and the write-audit-publish pattern: check data before it reaches the table people read.",
  },
  "sde-dq-checks": {
    kind: "Article", title: "What are the types of data quality checks?", by: "Joseph Machado, Start Data Engineering (2024)", url: "https://www.startdataengineering.com/post/types-of-dq-checks/",
    access: "Free", note: "Input, mid-pipeline and output checks, freshness and metric monitoring, when not to stop a pipeline, check cost and a comparison of tools.",
  },
  "dbt-model-contracts": {
    kind: "Docs", title: "Model contracts", by: "dbt Labs", url: "https://docs.getdbt.com/docs/mesh/govern/model-contracts",
    access: "Free", note: "Enforcing column names, data types and constraints on a dbt model so downstream users can rely on its shape.",
  },
  "odcs": {
    kind: "Docs", title: "Open Data Contract Standard (ODCS)", by: "Bitol project", url: "https://bitol-io.github.io/open-data-contract-standard/latest/",
    access: "Free", note: "An open, YAML-based standard for writing a data contract: schema, quality rules, ownership and service levels.",
  },

  // ----- Data system design -----
  "exponent-netflix-clickstream": {
    kind: "Video", title: "Data Engineering Interview: Netflix Clickstream Data Pipeline", by: "Aced (formerly Exponent)", url: "https://www.youtube.com/watch?v=53tcAZ6Qda8",
    duration: "41:32", level: "Advanced", access: "Free",
    note: "A mock interview designing a near-real-time clickstream pipeline: metrics, scale, Kafka, Spark and Flink, storage choices and trade-offs.",
  },
  "kreps-questioning-lambda": {
    kind: "Article", title: "Questioning the Lambda Architecture", by: "Jay Kreps, O'Reilly (2014)", url: "https://www.oreilly.com/radar/questioning-the-lambda-architecture/",
    access: "Free", note: "Why running separate batch and streaming paths is costly, and how reprocessing from a replayable log can replace it.",
  },
  "zoomcamp-project": {
    kind: "Exercise", title: "Data Engineering Zoomcamp: course project", by: "DataTalksClub", url: "https://github.com/DataTalksClub/data-engineering-zoomcamp/tree/main/projects",
    level: "Intermediate", access: "Free",
    note: "Design and build an end-to-end batch or streaming pipeline on a dataset you choose, from lake to warehouse to dashboard, with peer review criteria.",
  },
  "fundamentals-of-data-engineering": {
    kind: "Book", title: "Fundamentals of Data Engineering", by: "Joe Reis and Matt Housley (O'Reilly, 2022)", url: "https://www.oreilly.com/library/view/fundamentals-of-data/9781098108298/",
    access: "Paid", note: "A vendor-neutral survey of the data engineering lifecycle: ingestion, storage, transformation, serving and the concerns that cut across them.",
  },
};

export default resources;
