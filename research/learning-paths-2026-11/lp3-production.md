# LP3 verification record: production group (2026-11-28)

Topics: `database-internals`, `observability-reliability`, `system-design`, `technical-ownership`, `cloud-fundamentals`.
Records: `content/library/production.ts` (new) and `content/library/databases.ts` (database-internals entries appended; existing entries unchanged).

Levels. Videos: **A** = metadata from `ytmeta.py` (title, channel, duration, upload date, playable); **T** = topic confirmed from the description, description chapters or the course schedule; **C** = captions sampled in a muted Chrome tab (English track turned on, the player's own `timedtext` request re-read as json3, `v=` checked, one ad transcript discarded). For C rows the record gives the opening, one mid passage and term counts. No video was watched in full, and sampling captions does not establish technical accuracy. Web pages: **Content** = page fetched and the promised sections or text found; **Partial** = existence confirmed only by search or the page is a listing; **Status** = HTTP only.
No human expert review has taken place.

Duplicate check: every URL was compared with `content/questions.ts`, `content/problems.ts`, `content/resources.ts`, `content/companies/*.ts` and `content/library/`. No added URL appears in a question-set resource list, the featured resources or employer official links. Two added URLs appear only as answer sources inside question files: `postgresql.org/docs/current/using-explain.html` (sql-databases.ts) and `docs.aws.amazon.com/wellarchitected/latest/framework/workloads.html` (customer-scenarios.ts). Both were kept because they are the exact pages needed; remove them if answer sources count as duplicates. Avoided: System Design Primer root, Hello Interview "in a hurry" introduction, Google's mock system design video, the Google code-review pages already used by question sets (`looking-for.html` and others) and OpenTelemetry `signals`.

## 1. database-internals

| id | URL | Verified | Notes |
|---|---|---|---|
| cmu-15445-btree | https://www.youtube.com/watch?v=u7ii_Lvm9rM | A (1:24:42, 2025-09-22, CMU Database Group), T (Fall 2025 schedule #08), **C** | Opening: class banter, then Pavlo calls this "the most important lecture". Mid: worked insert of keys 17 and 16 that splits a node. Counts: b+tree 63, leaf 58, split 63, node 165, sibling 19, merge 16. |
| cmu-15445-lsm | https://www.youtube.com/watch?v=2_sTdS4h-bY | A (1:19:18, 2025-09-10), T (schedule #05; description shows SingleStore flash talk at the end), **C** | Mid: building an SSTable from the memtable in key order and flushing it to disk. Counts: compaction 26, level 70, bloom 3, LSM 3 (the auto-captions write "mem table" and "SS table"). |
| cmu-15445-optimizer | https://www.youtube.com/watch?v=b53huOGcsZ8 | A (1:19:39, 2025-10-27), T (schedule #15 "Query Planning & Optimization I"; part 2 is azTHRpzl10o, 1:21:17) | |
| cmu-15445-mvcc | https://www.youtube.com/watch?v=tUFha9-DuSk | A (1:23:20, 2025-11-12), T (schedule #20), **C** | Opening: pre-class banter and a cancelled guest speaker. Mid: live PostgreSQL demo calling the current-transaction-ID function during an update. Counts: version 238, transaction 174, postgres 36, isolation 19, garbage 15, vacuum 14, snapshot 10, timestamp 10, time travel 10. |
| postgres-using-explain | https://www.postgresql.org/docs/current/using-explain.html | Content | PostgreSQL 19 docs (released 2026-11-19); sections 14.1.1 Basics, 14.1.2 EXPLAIN ANALYZE, 14.1.3 Caveats; "Seq Scan/Index Scan" 64 mentions. |
| postgres-isolation (existing) | https://www.postgresql.org/docs/current/transaction-iso.html | reused | Defined in databases.ts earlier. |
| pgbouncer-features | https://www.pgbouncer.org/features.html | Content | Session, transaction and statement pooling text and the SQL feature compatibility table. |
| cmu-15445-assignments | https://15445.courses.cs.cmu.edu/fall2025/assignments.html | Content | Six homeworks with solution links (SQL, Storage, Indexes & Filters, Execution & Planning, Transactions, Recovery); projects C++ Primer, Buffer Pool Manager, Database Index, Query Execution, Concurrency Control. Archived course. Outside autograding was not confirmed, so it is not claimed. |
| cstack-db-tutorial | https://cstack.github.io/db_tutorial/ | Content | 15 parts up to B-tree splitting; page says the project is no longer actively developed. |
| cmu-15445 (existing) | https://15445.courses.cs.cmu.edu/fall2025/ | reused | Schedule confirms #18 Two-Phase Locking and #23 Distributed Databases, which `howToUse` points to for locking and replication. Fall 2025 playlist PLSE8ODhjZXjYMAgsGH-GtY5rJYZ6zjsd5 has 25 videos (A). |
| ddia-2e (existing) | https://dataintensive.net/ | reused | |
| petrov-database-internals | https://www.databass.dev/ | Content | Author site: two parts, Storage Engines (B-tree variants, log-structured storage) and Distributed Systems (consistency models, leader election, consensus); links to O'Reilly Learning. No edition or year is given because the site does not state one (its footer copyright is 2024, which is not a publication date). |

Start: watch `cmu-15445-mvcc` (transactions are the consequential part, and it was captions-sampled). The lectures are independent, so the start pick only names where to begin. Read `postgres-using-explain` (the most directly applicable skill). Practice `cmu-15445-assignments` (posted solutions let you check yourself).
Gaps: no free single page covers B-tree versus LSM trade-offs side by side, so the two lectures and the paid books cover it. Locking and replication have no dedicated listed item beyond the course and DDIA. This is stated in `howToUse`.

## 2. observability-reliability

| id | URL | Verified | Notes |
|---|---|---|---|
| google-slis-slos-slas | https://www.youtube.com/watch?v=tEylFyxbDLE | A (8:05, 2018-03-08, Google Cloud Tech), T (description), **C** | Opening: Seth Vargo (Google developer advocate) and Liz Fong-Jones (Google SRE) introduce themselves. Mid: example SLIs ("latency ... less than 300 milliseconds", error ratio under 1%), then "how does that SLI become an SLO?". Counts: SLO 15, availability 11, SLA 9, SLI 7, customer 7, error budget 1. Concepts are stable since 2018. |
| fong-jones-error-budgets | https://www.youtube.com/watch?v=9kphSZi69tg | A (29:49, 2018-05-21, LeadDev), T (description: error budgets and SRE practices for reliability and feature velocity) | |
| slack-incident-management | https://www.youtube.com/watch?v=FYYTglQoS3w | A (28:20, 2021-10-13, USENIX), T, **C** | Opening: Brent Chapman, staff engineer in Slack's reliability group, focused on incident management. Mid: staffing the major-incident-commander rota across San Francisco, Melbourne and Dublin. Counts: incident 148, commander 47, on-call 24, responder 10, severity 7. The first caption attempt found no track; a second toggle worked. |
| sre-monitoring-distributed-systems | https://sre.google/sre-book/monitoring-distributed-systems/ | Content | Chapter 6; sections Symptoms Versus Causes, The Four Golden Signals, Worrying About Your Tail. |
| sre-service-level-objectives | https://sre.google/sre-book/service-level-objectives/ | Content | Chapter 4; Indicators, Objectives, Agreements, Aggregation, Choosing Targets. |
| otel-observability-primer | https://opentelemetry.io/docs/concepts/observability-primer/ | Content | Sections Reliability and metrics, Understanding distributed tracing, Logs, Spans, Distributed traces. |
| otel-demo | https://opentelemetry.io/docs/demo/ | Content | Docker and Kubernetes deployment docs; the feature-flags page lists failure scenarios (adFailure, cartFailure, paymentFailure, productCatalogFailure, emailMemoryLeak and others). Machine requirements were not checked. |
| sre-workbook-implementing-slos | https://sre.google/workbook/implementing-slos/ | Content | Workbook chapter 2 with "A Worked Example" and "Decision Making Using SLOs and Error Budgets". |
| sre-example-postmortem | https://sre.google/sre-book/example-postmortem/ | Content | Appendix D: the Shakespeare Sonnet++ postmortem, with Lessons Learned and Timeline. |
| google-sre-book | https://sre.google/sre-book/table-of-contents/ | Content | Chapter numbers confirmed from the chapter pages: 11 Being On-Call, 14 Managing Incidents, 15 Postmortem Culture. |

Start: watch `google-slis-slos-slas` (eight minutes, authoritative, C). Read `sre-monitoring-distributed-systems` (foundation for alerting). There is no start pick for practice, because the three items cover different skills.
Considered, not selected: "What is OTel?" (OpenTelemetry channel, iEEIabOha8U, 9:11, 2025-02-26; C sampled). It is about vendor neutrality and mentions traces, metrics and logs once each, so it is too thin for signals. freeCodeCamp OpenTelemetry course (2021) and Ted Young GopherCon 2020 were judged older than needed (A only). The "Postmortem Culture at Google" talk (-pXoiqj7kRA) was dropped because its description is an event advert, and the SRE chapter is the stronger source.
Gap: no current, credible short video on logs, metrics and traces was found; the written primer and the demo cover this.

## 3. system-design

| id | URL | Verified | Notes |
|---|---|---|---|
| hello-interview-delivery-video | https://www.youtube.com/watch?v=FkLAEAcQXcc | A (14:22, 2026-11-10), T (14 chapters), **C** | Opening: the authors say candidates fail through time management, not missing knowledge. Mid: REST endpoints mapped one-to-one to functional requirements. Counts: requirement 21, deep dive 10, high-level 9, API 8, entities 7. Description links paid products; the video is free. |
| hello-interview-ticketmaster | https://www.youtube.com/watch?v=fhdPyoO6aXI | A (58:39, 2024-03-14), T (7 chapters: requirements, entities and APIs, high-level design, deep dives) | The written breakdown has deep-dive headings on seat reservation (locks, TTL) and scaling the view API. |
| hello-interview-core-concepts | https://www.hellointerview.com/learn/system-design/in-a-hurry/core-concepts | Content | Networking, API design, data modeling, indexing, caching, sharding, consistent hashing, CAP, numbers to know. No paywall text found in the server HTML. |
| hello-interview-patterns | https://www.hellointerview.com/learn/system-design/in-a-hurry/patterns | Content | Eight patterns. No paywall text found. |
| aws-timeouts-retries (existing, backend.ts) | builder.aws.com article | reused | Mentions idempotency (confirmed). |
| hello-interview-bitly | https://www.hellointerview.com/learn/system-design/problem-breakdowns/bitly | Content | Full breakdown with "Bad/Good/Great Solution" deep dives. No paywall text found. |
| sdp-pastebin | https://github.com/donnemartin/system-design-primer/blob/master/solutions/system_design/pastebin/README.md | Content | Use cases, constraints (10M users, 4 writes/s and 40 reads/s on average), high-level and scaled design. A different URL from the repository root used by question sets. |
| ddia-2e (existing) | | reused | |

Start: watch the delivery-framework video (short, current, C); read Core Concepts; practice Bitly (the most common first question, with graded options).
Not selected: Hello Interview "8 Patterns" video (Rd_2oviGqnA), because its own description points to a "fixed audio" version on Hello Interview's site; the written Patterns page is used instead. ByteByteGo step-by-step video (i7twT3x5yv8): no chapters, and the description is a book promotion. The Hello Interview "Numbers to Know" page ends at a "Purchase Premium to Keep Reading" wall and was not used. A paid system design book was not added.

## 4. technical-ownership

| id | URL | Verified | Notes |
|---|---|---|---|
| reilly-being-glue | https://www.youtube.com/watch?v=KClAPipnKqw | A (28:19, 2019-05-10, LeadDev), T (description: onboarding, roadmap, talking to users, design-document questions) | The author's page https://www.noidea.dog/glue has slides and video links (Content). Not captions-sampled (not a consequential subject). |
| design-docs-at-google | https://www.industrialempathy.com/posts/design-docs-at-google/ | Content | Malte Ubl, 2020-07-06. Sections: context and scope, goals and non-goals, alternatives considered, cross-cutting concerns, length, when not to write one, lifecycle. |
| google-code-review-standard | https://google.github.io/eng-practices/review/reviewer/standard.html | Content | Principles, Mentoring, Resolving Conflicts. A different page from those used by question sets. |
| kaplan-moss-estimation | https://jacobian.org/2021/may/25/my-estimation-technique/ | Content | Five steps: break down, estimate uncertainty, do the math, refine, track accuracy. Part of a five-post series. |
| nygard-adr | https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions | Content | Context, Decision, Status, Consequences. 2011; the format is unchanged and widely used. |
| sre-launch-checklist | https://sre.google/sre-book/launch-checklist/ | Content | Appendix E; the checklist covers rollout, capacity and monitoring. Chapter 27 (reliable-product-launches) has the full discussion. |
| reilly-staff-engineers-path | https://www.oreilly.com/library/view/the-staff-engineers/9781098118723/ | Partial | O'Reilly returns 403 to scripted fetches. Title, author, publisher and 2022 were confirmed by web search (O'Reilly catalogue and Ingram listings). No chapters are named. |

Start: read `design-docs-at-google` only. There is a single video, and the practice items cover different skills.
Gap: no strong free resource on working with product managers specifically; the Being Glue talk covers it only partly. Mentoring is covered only within code review and the talk. The topic `why` states that these practices complement experience and do not replace it.

## 5. cloud-fundamentals

| id | URL | Verified | Notes |
|---|---|---|---|
| fcc-aws-cloud-practitioner | https://www.youtube.com/watch?v=7HKot-brXFE | A (13:46:27, 2026-05-14, freeCodeCamp.org), T (25 chapters: Cloud Concepts 0:08:50, AWS Global Infrastructure 1:26:54, Shared Responsibility 4:01:32, Compute 4:20:29, Storage 5:12:16, Databases 5:52:47, Networking 6:28:31, EC2 Pricing Models 7:42:01, Identity 8:01:00, Well-Architected 11:12:40) | An exam course; the note tells users to watch only the listed chapters. Coverage of least privilege, zone-failure design and pricing comes from the chapter titles only (T), not from sampled captions. |
| ms-learn-cloud-concepts | https://learn.microsoft.com/en-us/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/ | Content | Three modules: Describe cloud computing (shared responsibility, cloud models, consumption-based model, pricing models), benefits, and service types (IaaS, PaaS, SaaS). The page says assessments need sign-in. Reading the units without an account was not checked in a browser. |
| gcp-service-comparison | https://cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison | Content | Redirects to docs.cloud.google.com; a large mapping table across the three providers. |
| aws-well-architected-pillars | https://docs.aws.amazon.com/wellarchitected/latest/framework/workloads.html | Content | Lists the six pillars. Also an answer source in customer-scenarios.ts (see the duplicate note above). |
| cloud-resume-challenge | https://cloudresumechallenge.dev/docs/the-challenge/ | Content | AWS, Azure and GCP versions, 16 steps. Step 1 asks for a certification (exam about USD 100); the note marks it optional, in line with "no certification required". A domain costs about USD 10, and cloud usage may cost money. The guidebook is a separate paid product; the challenge page is free. No author is named on the pages read, so `by` is the project name. |

Start: read `ms-learn-cloud-concepts` (short, mostly provider-neutral). No video start, because the only video is a long exam course used by chapter.
Provider note in `howToUse`: AWS leads in surveys and postings (specialties-and-languages.md: SO 2025 pro AWS 45.9% / Azure 27.2% / GCP 24.3%), and Azure is common in Microsoft-based enterprises.
Considered, not selected: IBM Technology "What is Cloud Architecture?" (phLPKVx3Cl4, 13:02, 2024; C sampled). It is mostly about hypervisors and delivery models, with no security or networking depth, so it is too thin. The Adam Marczak AZ-900 episodes (2020) are Azure-specific and dated. The IBM video was captions-sampled but not used.
Gap: no strong vendor-neutral short video on cloud fundamentals was found; vendor channels and certification courses dominate.

## Limitations
- Captions were sampled (C) for 8 videos, 6 of them listed (the OpenTelemetry and IBM videos were sampled and rejected). Other videos are A and T only.
- JS-rendered content was judged from the server HTML only. The Hello Interview "no paywall" finding relies on that HTML; premium boundaries could change.
- Machine requirements for the OpenTelemetry Demo were not checked.
- CMU lecture-notes PDFs were downloaded but could not be read (no PDF text tool available); topics come from the official schedule, video titles and captions instead.
