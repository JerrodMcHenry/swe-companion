# LP3 verification: data group (2026-11-28)

Internal. Topics: `data-modeling`, `data-pipelines-orchestration`, `data-warehouses-dbt`, `distributed-processing-spark`, `streaming`, `data-quality`, `data-system-design`. Resources are defined once in `content/library/data.ts` (45 records). These shared ids are referenced but not redefined: `gossip-glomers` (backend), `ddia-2e` (databases).

Levels. Videos: A = metadata re-checked with `ytmeta.py` on 2026-11-28 (title, channel, duration, upload date, playable); T = topic confirmed from description chapters, the description or playlist video titles; C = captions sampled. Web pages: Content = fetched (curl with a browser User-Agent, or WebFetch) and the promised material was found in the page text; Partial = only some of it confirmed; Status = HTTP status only. No video was watched in full. None of this is human expert review.

Duplicate check: every URL was grepped against `content/questions.ts`, `content/problems.ts`, `content/resources.ts`, `content/questions/*.ts`, `content/companies/*.ts`, `content/career-guides/*.ts` and `content/library/*.ts`. There were no matches. The Kimball techniques index, Start Data Engineering DE system design post, Airflow best practices, Kafka design doc, Spark RDD shuffle section, Spark watermarking section and dbt data-tests page are already linked from Interview Prep and were deliberately not reused.

## Caption sampling (C) attempt: failed, recorded as T

Streaming's start video is a delivery-guarantee subject, so it needed C. I tried this on "Consumers | Apache Kafka 101 (2025 Edition)" (mHaVGVLyfB4) in my own Chrome tab, which I closed afterwards. I tried three methods: (1) mute, play, turn on English captions, then re-read the player's `timedtext` request; (2) fetch the `captionTracks` baseUrl as json3 in the page; (3) open the "Show transcript" panel. The player never left buffering (state 3, position 0:00). The two `timedtext` requests it logged (v=mHaVGVLyfB4, lang=en, fmt=json3, 300 bytes transferred) gave empty bodies when re-read. The transcript panel rendered no segments. Several other agents were driving YouTube tabs in the same browser at the time. I stopped after three attempts as the brief requires. **The Kafka 101 playlist is therefore T, not C.** Its topic coverage rests on the chapter lists of the Topics, Partitions, Replication, Producers, Consumers and Stream Processing videos. Delivery semantics is not covered by the playlist; the topic sends users to the Confluent delivery-guarantees page for it. Re-attempt C before release.

## 1. Data modeling

| Resource (id) | URL | Verified | Level / how |
|---|---|---|---|
| seattle-dimensional-modeling | https://www.youtube.com/watch?v=gG7upg6QaBI | Seattle Data Guy, 20:43, 2024-02-14, playable. Description: a dimensional-modeling walkthrough. No chapters. | A, T (description) |
| dataexpert-scd-idempotency | https://www.youtube.com/watch?v=emQM9gYh0Io | DataExpert, 40:26, 2024-11-16. Description: SCD types, "SCD type 2 is the best by far", relation to idempotent pipelines. Part of the 21-video "Data Engineering Boot camp" playlist. | A, T (description). Description promotes a paid boot camp; the video is free |
| kimball-four-step | https://www.kimballgroup.com/.../dimensional-modeling-techniques/four-4-step-design-process/ | 200. Business process, grain, dimensions, facts all present. | Content |
| kimball-scd-type-2 | https://www.kimballgroup.com/.../dimensional-modeling-techniques/type-2/ | 200. "new row", surrogate key, effective and expiration dates, current row indicator present. | Content |
| dbt-project-structure | https://docs.getdbt.com/best-practices/how-we-structure/1-guide-overview | 200. Staging, intermediate and marts layers; naming conventions. | Content |
| dbt-kimball-walkthrough | https://docs.getdbt.com/blog/kimball-dimensional-model | Jonathan Neo, 20 Apr 2023. Parts 1–7: setup, business process, facts and dimensions, dimension tables, fact table, documentation, consumption. AdventureWorks OLTP schema, DuckDB or PostgreSQL, repo Data-Engineer-Camp/dbt-dimensional-modelling (200). Grain, star vs snowflake, surrogate keys covered. **No SCDs** (stated in the note). Mentions 3NF, Data Vault, OBT on a normalization scale. | Content (WebFetch) |
| kimball-dw-toolkit (book) | https://www.kimballgroup.com/.../books/data-warehouse-dw-toolkit/ | Kimball Group page: "3rd Edition", Ross, Wiley, 2013. Chapter numbers are not cited. | Content |

Start: the Seattle Data Guy video (short, entry-level, a full walkthrough); Kimball four-step (the method itself, one page); the dbt walkthrough (the only hands-on build from OLTP to star schema). Coverage: normalization is left to the existing Databases and SQL topic (said in howToUse). The OLTP-to-dimensional move is covered by the dbt walkthrough. Interview modeling is covered by the practice note and the Interview Prep link.

Considered, not used: Kahan Data Solutions star schema tutorial (16:33, 2023, chapters; good, but redundant with Seattle Data Guy); DataExpert "Learn Data Modeling in 8 minutes" (2025, promotional opening); Microsoft Learn star-schema guidance (thorough but Power BI-specific) and the Fabric dimensional modeling page (vendor-specific); Seattle Data Guy SCD video (2019; the DataExpert lecture is fuller).

## 2. Data pipelines and orchestration

| Resource (id) | URL | Verified | Level / how |
|---|---|---|---|
| marc-airflow3-concepts | https://www.youtube.com/watch?v=CG-qELfsU74 | Data with Marc (Marc Lamberti), 14:48, 2026-10-20. Description: Airflow 3.0–3.3, five levels covering first DAG, schedules/DAG runs/backfills/assets, retries/branching/sensors/concurrency/alerting, scheduler and executors, and changes from Airflow 2 (logical dates, catchup, deadline alerts). | A, T (description). The description links a paid Udemy course; the video is free |
| zoomcamp-etl-vs-elt | https://www.youtube.com/watch?v=E04yurp1tSU | Kestra channel, 3:36, 2026-01-08, Zoomcamp unit 2.4.1. Chapters: ETL, ETL vs ELT, ELT explained. | A, T (chapters) |
| dataexpert-scd-idempotency | (see 1) | Description explicitly links SCDs and idempotent pipelines. | A, T |
| sde-idempotent-pipelines | https://www.startdataengineering.com/post/why-how-idempotent-data-pipeline/ | Joseph Machado, 13 May 2021. Delete-write per run id in Python and SQL, and a backfill example. Upsert/merge **not** covered. | Content (WebFetch) |
| sde-pipeline-patterns | https://www.startdataengineering.com/post/design-patterns/ | Joseph Machado, 11 Dec 2022. Source replayability/ordering/overwritability; time-ranged, full snapshot, lookback and streaming extraction; idempotent and self-healing; multi-hop, conditional and disconnected pipelines. Backfills discussed. | Content (WebFetch) |
| astronomer-rerun-dags | https://www.astronomer.io/docs/airflow/rerunning-dags | 200 (redirected from /docs/learn/). backfill 61, catchup 56, "Airflow 3" 20 mentions. | Content |
| airflow-101-tutorial | https://airflow.apache.org/docs/apache-airflow/stable/tutorial/fundamentals.html | 200, "Airflow 3.4.0 Documentation". DAG, operators, retries, schedule present. | Content |
| zoomcamp-orchestration | https://github.com/DataTalksClub/data-engineering-zoomcamp/tree/main/02-workflow-orchestration | Module README (raw) lists 18 units: what orchestration is, Kestra install and concepts, loading taxi data to Postgres, scheduling and backfills (unit 8), ETL vs ELT (unit 9), GCP/BigQuery flows, AI copilot. Units have short videos (e.g. 2.1.1 at 5:01 and the backfills video at 4:39, both A). | Content |

Start: the Airflow 3 video (current to Airflow 3.3, covers most of `know`); Start Data Engineering patterns (the broadest tool-neutral read); the Zoomcamp module (free, local, with scheduling and backfills). Merge/upsert idempotency comes from the `know` list and the Airflow best-practices page already in Interview Prep. Dagster and Prefect are named as alternatives only and have no resource.

Considered, not used: Astronomer "Airflow 101" webinars (2021/2022, Airflow 2 era); Astronomer "Introducing Airflow 3" (7:13, a release announcement, not teaching); Marc Lamberti "Write your first DAG in Airflow 3" (20:13, 2025; a good alternative, but the concepts video covers more); Astronomer Academy (account; course contents not verified); Maxime Beauchemin's "Functional Data Engineering" (Medium returned 403 to curl and WebFetch, unverifiable).

## 3. Data warehouses and dbt

| Resource (id) | URL | Verified | Level / how |
|---|---|---|---|
| zoomcamp-bq-partitioning | https://www.youtube.com/watch?v=-CqXf7vhhDs | DataTalksClub, 7:43, 2022-01-26 (title on YouTube reads "Partioning"). Chapters: BigQuery partition, clustering, partitioning vs clustering, clustering over partitioning, automatic reclustering. | A, T (chapters). 2022 but still conceptually current |
| zoomcamp-dbt-models | https://www.youtube.com/watch?v=JQYz-8sl1aQ | Juanalytics, 13:07, 2026-01-13. Chapters: planning marts, facts vs dimensions, star schemas, intermediate layer, ref(). | A, T (chapters) |
| cmu-column-store-lecture | https://www.youtube.com/watch?v=yWnToWrskXE | CMU Database Group, 1:21:20, 2025-09-16. Andy Pavlo, 15-445 Fall 2025 lecture 6; description links slides 06-storage3. | A, T (title and description). The record says "compression and columnar file layouts" from the course topic (storage3); no captions sampled |
| bq-partitioned-tables | https://docs.cloud.google.com/bigquery/docs/partitioned-tables | 200 (redirect from cloud.google.com). Integer range, ingestion time, cost and pruning present. | Content |
| iceberg-intro | https://iceberg.apache.org/docs/latest/ | 200. Schema evolution, hidden partitioning, snapshots, time travel present. | Content |
| dbt-project-structure | (see 1) | | Content |
| dbt-duckdb-quickstart | https://docs.getdbt.com/guides/duckdb | WebFetch: runs locally with the dbt v1 CLI and DuckDB, no dbt platform account ("DuckDB is not supported in dbt platform"), Python 3.12+. `dbt build` runs models and 20 data tests; "Document your project" covers docs generate/serve. | Content |
| zoomcamp-analytics-engineering | https://github.com/DataTalksClub/data-engineering-zoomcamp/tree/main/04-analytics-engineering | 11 units: analytics engineering and dimensional modeling, dbt Core vs Cloud (incl. Fusion), project structure, sources, models, seeds and macros, documentation, tests (generic, singular, freshness, unit, contracts), packages, commands. Local DuckDB or BigQuery setup. | Content |
| zoomcamp-data-warehouse | https://github.com/DataTalksClub/data-engineering-zoomcamp/tree/main/03-data-warehouse | 6 units: OLTP vs OLAP and BigQuery, partitioning vs clustering, best practices (cost), internals, BigQuery ML. | Content |

Start: practice only, the dbt DuckDB quickstart (free, local, no account, current). No single video or read is clearly best for the whole topic. Snowflake and Redshift are named as alternatives without links. Delta Lake is named, with Iceberg linked as the representative table format.

Considered, not used: **dbt Fundamentals (dbt Learn)**: the page is JS-rendered and its free status and length could not be confirmed (third-party listings say free with account, about 5 hours). It is not linked; recheck in a browser. dbt Labs "What is dbt?" (2:04, marketing). Seattle Data Guy dbt explainer (2022, concept only). Zoomcamp 3.1.1 "Data Warehouse and BigQuery" (its description chapters describe BigQuery ML, which does not match the title). CMU Fall 2024 lecture 5 (superseded by Fall 2025). Prior research said "no hands-on dbt video". That gap is now filled by the 2026 Zoomcamp Module 4 videos (Juanalytics), each a few minutes long and tied to the module's units.

## 4. Distributed processing with Spark

| Resource (id) | URL | Verified | Level / how |
|---|---|---|---|
| zoomcamp-spark-groupby | https://www.youtube.com/watch?v=9qrDsY_2COo | DataTalksClub, 15:08, 2022-02-24. Chapters: group-by explained, combining sub-results, reshuffling (partitioning and sorting), shuffling. | A, T (chapters). Spark 3 era; the concept is version-independent |
| dataexpert-spark-iceberg | https://www.youtube.com/watch?v=3R-SLYK-P_0 | DataExpert, 1:15:01, 2024-11-30. Chapters: Lecture 0:00, Lab 48:25. Description: how Spark works under the hood and when to use it over other options. Title: memory tuning, joins, partitions. The lab link in the description (`bootcamp/materials/3-spark-fundamentals`) now returns 404, so the lab is not linked. | A, T (title, description) |
| databricks-aqe-talk | https://www.youtube.com/watch?v=jzrEc4r90N8 | Databricks, 45:38, 2020-08-10. Description: AQE in Spark SQL. The record names coalescing partitions, join switching and skew from AQE's documented features, not from captions. | A, T (title, description) |
| spark-cluster-overview | https://spark.apache.org/docs/latest/cluster-overview.html | 200, Spark 4.3.0. Driver, executor, cluster manager present. | Content |
| spark-perf-tuning | https://spark.apache.org/docs/latest/sql-performance-tuning.html | 200, Spark 4.3.0. "Adaptive Query Execution" 7, skew 29, broadcast 35, coalesce 25, cache 16, hint 29 mentions. | Content |
| pyspark-df-quickstart | https://spark.apache.org/docs/latest/api/python/getting_started/quickstart_df.html | 200, PySpark 4.3.0. DataFrame creation, grouping. | Content |
| zoomcamp-batch | https://github.com/DataTalksClub/data-engineering-zoomcamp/tree/main/06-batch | 16 units: batch vs streaming, when to use Spark instead of SQL, DataFrames (lazy vs actions), Spark SQL, cluster anatomy (driver, master, executors), GroupBy, joins (sort-merge vs broadcast), spark-submit, Dataproc. | Content |

Currency: the official docs are Spark 4.3.0. AQE is on by default since Spark 3.2 (stated in the prior research record, not re-verified against release notes). The Daniel Tomes 2019 talk was dropped because it predates AQE. Start: cluster overview (short, official) and the PySpark quickstart. Salting is named in `know`, and howToUse says plainly that these resources do not cover it in depth.

## 5. Streaming

| Resource (id) | URL | Verified | Level / how |
|---|---|---|---|
| kafka-101-2025 | https://www.youtube.com/playlist?list=PLf38f5LhQtheK16nwnCYFqH23WUUvZfSb | Confluent Developer, 12 videos, all uploaded 2025-05-13, all playable (each re-checked). Titles: intro (3:34), Topics 9:41, Partitions 3:56, Brokers 4:14, Replication 3:19, Producers 6:06, Consumers 9:20, Schema Registry 8:46, Kafka Connect 6:29, Stream Processing 8:50, Confluent's Offerings 6:00, trailer 0:44. Chapters confirm: log abstraction, "Misunderstanding Kafka as Queues", retention; ordering per partition; leader partitions; offset commits, consumer groups, rebalancing; Flink vs Kafka Streams. | A, T. **C attempted and failed** (see above) |
| flink-event-time-watermarks | https://www.youtube.com/watch?v=sdhwpUAjqaI | Confluent, 11:58, 2023-05-24, part of the "Apache Flink 101" playlist (9 videos). Description: processing time vs event time, and how operations determine when to stop waiting. | A, T (description) |
| seattle-cdc | https://www.youtube.com/watch?v=hNJCxF3IWC4 | Seattle Data Guy, 7:27, 2023-06-22. Chapters: write-ahead logs, trigger-based CDC, examples. | A, T (chapters) |
| akidau-streaming-101 | https://www.oreilly.com/radar/the-world-beyond-batch-streaming-101/ | Tyler Akidau, 5 Aug 2015. Bounded vs unbounded, event vs processing time, fixed/sliding/session windows. Watermarks only named (deferred to Streaming 102). | Content (WebFetch) |
| confluent-delivery-semantics | https://docs.confluent.io/kafka/design/delivery-semantics.html | Sections: semantic guarantees, producer delivery, consumer receipt, exactly-once support. Covers idempotent producer, transactions, read_committed and offset-commit timing. Apache Kafka in general; Confluent product links only in the chrome. | Content (WebFetch) |
| debezium-features | https://debezium.io/documentation/reference/stable/features.html | 200. "all data changes", "low delay", deletes, comparison with polling, no data model change. | Content |
| zoomcamp-streaming | https://github.com/DataTalksClub/data-engineering-zoomcamp/tree/main/07-streaming | 14 units: Redpanda (Kafka-compatible), produce/consume in Python, why Flink, offsets earliest vs latest, tumbling windows, late events and upserts with watermarks, window types. 2026 workshop video YDUgFeHQzJU (1:32:33, 2026-03-04, A/T chapters incl. "Window Aggregations and Watermarks in Flink"). | Content |
| gossip-glomers (shared, backend) | https://fly.io/dist-sys/ | Not re-verified here (owned by backend; includes a Kafka-style log challenge). | — |
| ddia-2e (shared) | https://dataintensive.net/ | Existing record; chapter numbers not cited. | — |

Start: the Kafka 101 playlist (current, short, covers most Kafka `know` items; level T only, see above); Akidau (the canonical explanation of windows and time); the Zoomcamp module (covers offsets, windows, watermarks and late data hands-on). Flink and Spark Structured Streaming are named as alternatives. The Spark watermarking doc is already in Interview Prep and was not duplicated.

Considered, not used: Jay Kreps "I ♥ Logs" Stanford seminar (2014, A/T; good, but the topic already has three videos). Kreps "The Log" LinkedIn article: every URL tried returned 404/400. Akidau "Streaming 102" (200, deep on watermarks and triggers; left out to keep reads at three). Kafka intro page (`/44/getting-started/introduction/`, 200; redundant with Kafka 101). DataExpert "Kafka and Flink" 2:41:36 course (long; Zoomcamp covers the same hands-on).

## 6. Data quality

| Resource (id) | URL | Verified | Level / how |
|---|---|---|---|
| zoomcamp-dbt-tests | https://www.youtube.com/watch?v=bvZ-rJm7uMU | Juanalytics, 8:29, 2026-01-16. Chapters: singular tests, source freshness, generic tests, custom generic tests, unit tests, model contracts. | A, T (chapters) |
| dataexpert-wap-contracts | https://www.youtube.com/watch?v=ja7VOqDVkuo | DataExpert, 27:35, 2024-12-10. Title "Master Data Contracts in 25 minutes!"; description opens on the write-audit-publish (WAP) pattern. | A, T (title and description only, no chapters). The note claims only what the title and description state |
| sde-dq-checks | https://www.startdataengineering.com/post/types-of-dq-checks/ | Joseph Machado, 16 Jul 2024. Input, mid and output checks; audit row counts; freshness; metric monitoring; "Not all DQ failures require you to stop the pipeline"; cost; tools (Great Expectations, dbt tests with dbt-expectations and elementary, Cuallee). WAP is not named; Soda is not covered. | Content (WebFetch) |
| dbt-model-contracts | https://docs.getdbt.com/docs/mesh/govern/model-contracts | 200. Contract, data_type, constraints. | Content |
| odcs | https://bitol-io.github.io/open-data-contract-standard/latest/ | 200. Contract definition, schema, quality, SLA, team/owner. YAML. Maintainer named from the repository organization (bitol-io). | Content |
| zoomcamp-analytics-engineering, dbt-duckdb-quickstart | (see 3) | Units 8 (documentation) and 9 (tests); quickstart runs 20 data tests. | Content |

Start: the Zoomcamp dbt tests video (current, short, covers every dbt test type) and the Start Data Engineering article (broadest coverage of the `know` list). No practice start: both practice items are shared dbt routes. Gaps (said in howToUse): quarantine patterns and cross-tool lineage (OpenLineage, 200, was considered but left out as a niche reference). Great Expectations and Soda are named as options. The GX 1.x docs introduction page was too thin (1.3k chars of text) to recommend, and the 2022 Start Data Engineering GX tutorial likely predates GX 1.0, so it was not used.

## 7. Data system design

| Resource (id) | URL | Verified | Level / how |
|---|---|---|---|
| exponent-netflix-clickstream | https://www.youtube.com/watch?v=53tcAZ6Qda8 | Aced (formerly Exponent), 41:32, 2024-08-12. Chapters: metrics monitoring pipeline, path analysis, scale (50,000 users/s), Spark streaming/Kafka/Flink/data lake, Kafka vs data lakes, NoSQL, design principles. | A, T (chapters). Description is promotional (discount link, stripped from our URL). Quality of the candidate's answers was not assessed |
| sde-pipeline-patterns | (see 2) | | Content |
| kreps-questioning-lambda | https://www.oreilly.com/radar/questioning-the-lambda-architecture/ | 200. Jay Kreps (2014). Lambda 20, reprocess 23 mentions; proposes the log-reprocessing alternative. | Content |
| sde-dq-checks | (see 6) | | Content |
| zoomcamp-project | https://github.com/DataTalksClub/data-engineering-zoomcamp/tree/main/projects | 200. Raw README: end-to-end pipeline, stream or batch, lake to warehouse to dashboard, technology alternatives (Airflow/Prefect; BigQuery/Snowflake/Redshift), peer reviewing and evaluation criteria. | Content |
| fundamentals-of-data-engineering (book) | https://www.oreilly.com/library/view/fundamentals-of-data/9781098108298/ | O'Reilly returned 403 to curl. Search results confirm Reis and Housley, O'Reilly, June/July 2022, ISBN 9781098108304 (print) / 9781098108298 (online). No chapter detail cited. | Partial |
| ddia-2e | (existing) | | — |

Start: Start Data Engineering patterns (read) and the Zoomcamp project (practice). The mock interview is not marked as a start pick because its quality was not assessed. The Start Data Engineering DE system design post, the most direct read, is already in Interview Prep and is reached through the interview link. Gaps (said in howToUse): cost, governance and personal data are covered only by the books.

Considered, not used: Surfalytics Microsoft DE system design mock (1:12:19, Azure-specific); The Big Data Show mock (59:59, mostly rapid-fire Q&A); Jash Radia DE system design patterns (11:44, links a paid program first); AWS Data Analytics Lens (thin landing page); Uber big data platform blog (406 to curl).

## Counts

- Records added: 45 distinct (Video 15, Playlist 1, Article 7, Docs 10, Exercise 5, Course 5, Book 2). Some are used by two topics.
- Video levels: 15 videos + 1 playlist, all A and T. **No C** (the one required C attempt failed; see above).
- `noVideo`: none. Every topic has at least one free video and at least two free reads.

## Limitations

- No human expert review. A and T rely on titles, descriptions and chapters; several videos (DataExpert lectures, the CMU lecture, the AQE talk, the WAP/contracts video) have no or coarse chapters.
- Kafka 101 needs a C check (captions) before release.
- dbt Fundamentals (dbt Learn) access is unverified and not linked.
- DataExpert videos are free, but their descriptions promote a paid boot camp. Exponent/Aced and Data with Marc descriptions link paid courses. Our URLs carry no tracking parameters.
- Metadata (duration, playability, playlist size) reflects 2026-11-28; the Zoomcamp module contents change by cohort (2026 cohort checked).

## Kafka 101 caption check (2026-11-28)

Second C attempt on `kafka-101-2025`, following the C method in `videos-foundations-backend.md`. **Result: failed again. The entry stays at A, T. It is not C.**

- Playlist re-checked with `ytmeta.py`. It reports Confluent Developer, **12 videos**, which matches `videos: 12`. The first ids, in playlist order, are hyfX3_RB5cw (intro, "Apache Kafka 101 is back!", 3:34), mAg9tCztTjc, 8L-1HSTf97E, LHvVH87Ny7E and CWe52zSeGxU.
- I used my own new Chrome tab and closed it afterwards. No other tab was touched.
- Attempt 1: I loaded hyfX3_RB5cw muted, called playVideo and turned on the English caption track through the player. The player stayed in buffering (state 3, 0:00, loaded fraction 0). No `timedtext` or `videoplayback` resource entries were logged.
- Attempt 2: I reloaded the page and clicked the player. It was the same: state 3, nothing loaded. `document.visibilityState` was `hidden` throughout, so Chrome treated the tab as not visible and did not load media. That is the likely cause. The previous attempt (mHaVGVLyfB4) stalled the same way.
- Attempt 3: I opened the "Show transcript" panel from the description. The button was found, but the panel stayed hidden with no segments. I also tried a direct in-page transcript-endpoint request; the session's permission layer blocked it, and it is outside the documented method.
- I stopped after three attempts. No transcript was read, so I have no opening lines, mid-passage summary or term counts.

Note check (T level only): the note says "topics as logs, partitions, brokers, replication, producers, consumer groups and offsets, Connect and stream processing. Skip the Confluent offerings episode." This matches the episode titles and chapters recorded above. It leaves out the Schema Registry episode, which is acceptable. It makes no delivery-semantics claim. No correction is needed at T level, but captions have not confirmed it. To reach C, the check must run in a Chrome window that is in the foreground (visible tab), or a human must spot-check the intro, Topics and Consumers videos.
