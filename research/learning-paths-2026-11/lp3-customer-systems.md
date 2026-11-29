# LP3 verification record: customer-facing and systems topics (2026-11-28)

Group: customer-systems. Topics: `technical-discovery`, `technical-demos-pocs`, `enterprise-integrations`, `customer-communication`, `solution-architecture` (library `content/library/customer.ts`); `computer-architecture`, `low-latency-performance`, `trading-systems` (library `content/library/systems.ts`). All resources were checked on 2026-11-28. This is automated verification, not human expert review.

**Methods.**
- Videos: `ytmeta.py` for every video (title, channel, duration, upload date, playable, captions, description chapters). Durations are copied from it. **A** = metadata verified; **T** = topic verified from the description or chapters; **C** = captions sampled. For C, in my own new Chrome tab (Claude in Chrome), the video was loaded muted with English captions on, and the player's own `timedtext` request was re-fetched as json3 in the page. I checked that each transcript's `v=` matched the video (no ad transcripts were kept), then read the opening and a middle passage and counted topic terms (case-insensitive substring counts). The tab was closed afterwards. No video was watched in full. Captions sampled does not mean the content was checked for technical accuracy.
- Web pages: fetched with curl using a browser User-Agent, and keyword counts confirmed that the promised material is on the page. **Content** = material confirmed in the page text; **Partial** = page confirmed but not all of the material; **Status** = HTTP status only. Two PDFs (Drepper, Nasdaq ITCH) were fetched as documents, and their text was extracted with a small script to confirm the title, contents and topics.
- Duplicates: every URL was checked against `content/questions.ts`, `content/questions/*.ts`, `content/problems.ts`, `content/resources.ts`, `content/companies/*.ts`, `content/career-guides/*.ts` and `content/library/*.ts`. None is a duplicate. Excluded because they are already in Interview Prep: Carl Cook CppCon 2017 (`NH1Tta7purM`), Algorithmica CPU cache, Rigtorp ring buffer, Mechanical Sympathy false sharing, cppreference `std::atomic`, Brendan Gregg flame graphs, AWS T&C blogs #2 and #3, the AWS Well-Architected workloads page (`customer-scenarios.ts` and the `aws-well-architected-pillars` library entry), the Okta illustrated OAuth guide, and LeetCode "Number of Orders in the Backlog".
- Reused from another group: `design-docs-at-google`, which the production group defines in `production.ts`. It is referenced, not redefined.

## 1. technical-discovery

Scope evidence: discovery is a posting duty in OpenAI and Perplexity Applied AI Architect, Google CE and OpenAI FDE postings (`research/expansion-2026-11/phase-d-solutions.md` §1b, §2). A discovery role-play is likely but not guaranteed.

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| aced-mock-discovery-call | https://www.youtube.com/watch?v=5iaFb5A6Hug | 22:22, 2022-05-24, Aced (formerly Exponent), chapters: technical discovery 0:59, analysis 16:06. Captions: opening introduces a Dropbox (ex-Salesforce) SA. At 30% the SA asks about the customer's data warehouse (Snowflake). At 60% the SA follows up on data-export controls and defers pricing to sales. Counts: data 30, security 12, integrat 4, compliance 2, success 1, timeline 0, stakeholder 0 | A, T, **C**. A real worked example but shallow: it does not model success criteria or scope. The description promotes a paid course |
| bai-fde-101 | https://www.youtube.com/watch?v=KwhgfwOSToQ | 17:48, 2026-07-28, AI Engineer channel. Chapters include "Selling a solution, not a product or a service" and "How to start: two questions to ask" | A, T |
| ms-caf-assess-workloads | https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/plan/assess-workloads-for-cloud-migration | Sections: assess workload architecture, components (CPU, memory, IOPS, peaks, SLAs), configuration, security and identity, dependencies, databases. Microsoft CSA postings name CAF | Content |
| aced-sa-discovery | https://www.aced.io/blog/solutions-architect-discovery-process (tryexponent.com 301 → aced.io) | Q&A with a Salesforce SA covering preparation (account executive context, vertical regulations, news, builtwith) and starting with business context before technical detail. Page links a paid course | Content (Third-party) |
| design-docs-at-google (production group) | — | Defined by the production group | — |
| architecture-katas | https://fundamentalsofsoftwarearchitecture.com/katas/ | Describes the exercise: teams discover missing requirements by questioning the "customer", sketch a solution, present it and answer challenges. nealford.com/katas returns 404 | Content |
| mom-test (Book, Paid) | https://www.momtestbook.com/ | Author's site confirms the title and author. No edition or chapters claimed | Content |

Start picks: read `ms-caf-assess-workloads`, the only official and technical checklist for learning a customer's systems. Practice `architecture-katas`. No watch start: the mock call is useful but shallow.

Rejected: PostHog sales handbook "How to do discovery" (sales-oriented, and cites the 7/38/55 communication figure, which is widely misapplied); rework.com "Technical Discovery" (unverifiable anecdotal statistics); Gong discovery article (generic sales); GitLab "Technical Discovery" page (only a link to an internal guide).

## 2. technical-demos-pocs

Scope evidence: demos and proofs of value are posting duties at OpenAI, Anthropic and Perplexity. The AWS 2021 blog expects a presentation round. Databricks has a presentation panel (`phase-d-solutions.md` §1a, §1b).

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| winston-how-to-speak | https://www.youtube.com/watch?v=Unzc731iCUY | 1:03:42, 2019-12-20, MIT OpenCourseWare (IAP 2018). Chapters: how to start, tools (boards, props, slides), informing, persuading (job talks), how to stop | A, T |
| aced-mock-demo | https://www.youtube.com/watch?v=JnmpeY540Ig | 28:26, 2022-11-17. Chapters: requirements, security, demo 7:34, follow-up questions 19:40, analysis 24:25. Demonstrates a third-party product (Snowflake) | A, T. Promo for a paid course |
| naase-poc-checklist | https://sales-engineering.org/aspiring-se-tip-2-prudent-steps-for-your-proof-of-concept/ | Tony Matos, 12 May 2023. Checklist: current and desired state, objectives (top 3–5 workflows), success criteria, scope, roles, deliverables, closure, plus a worked example with measurable criteria | Content |
| gitlab-pov | https://handbook.gitlab.com/handbook/solutions-architects/playbooks/pov/ | Defines a POV (named participants, scope, measurable success criteria, owner, decision date, recorded result) and what a POV is not. Simple and Extended modes. Marked **"Working draft"** on the page | Content. Recheck at the next review in case the draft changes |
| claude-quickstarts | https://github.com/anthropics/claude-quickstarts | Repo with deployable example apps (customer support, financial data analyst, computer use). Running them needs API credits, hence "Partly free" | Content |

Start picks: watch `winston-how-to-speak` (presentation fundamentals, not product-specific); read `naase-poc-checklist` (short, with measurable criteria).

Gaps: no free official demo-round rubric from any employer (as in phase-d). No credible free resource on preparing for live demo failures. Great Demo! (Peter Cohan) was not added because only a training-company site was found and no edition could be confirmed.

## 3. enterprise-integrations

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| okta-saml-dev-guide | https://www.youtube.com/watch?v=l-6QSEqDJPo | 27:46, 2021-04-09, OktaDev. Captions: the opening defines SAML for single sign-on and says the talk covers what a developer needs to implement it. The middle covers assertion validity, attributes, the assertion consumer service and provisioning, then best practices. Counts: saml 71, identity provider 51, service provider 45, assertion 29, metadata 3, certificate 2, oidc 0 | A, T, **C** (auth: consequential) |
| stripe-webhooks-at-scale | https://www.youtube.com/watch?v=u2O-QS-A7jo | 31:25, 2025-06-19, official Stripe Developers channel; speaker is Hookdeck's co-founder. Chapters: idempotency 5:11, back pressure 11:12, failures and data integrity 17:30 | A, T |
| stripe-webhooks-docs | https://docs.stripe.com/webhooks | signature 225, retr 89, duplicate events 4, sandbox 45, Stripe CLI 34, 2xx 15 | Content |
| github-rest-best-practices | https://docs.github.com/en/rest/using-the-rest-api/best-practices-for-using-the-rest-api | rate limit 63, webhook 36, polling 19, pagination 13 | Content |
| okta-scim-concepts | https://developer.okta.com/docs/concepts/scim/ | provision 64, deprovision 12, SCIM 115 | Content |
| mock-saml | https://mocksaml.com/ | "A free SAML 2.0 Identity Provider for testing SAML SSO integrations" | Content |
| csa-caiq | https://cloudsecurityalliance.org/artifacts/star-level-1-security-questionnaire-caiq-v4-1 | CAIQ v4.1, released 27 Jan 2026: Yes/No questions mapped to the Cloud Controls Matrix. The page offers a download without an account. The questionnaire file itself was not downloaded or opened | Partial |

Start picks: watch `okta-saml-dev-guide` (C-sampled; SSO is the integration most specific to enterprises); read `stripe-webhooks-docs` (a complete real integration guide); practice `mock-saml`.

Coverage notes (stated in `howToUse`): OIDC is mentioned only in passing here. Bulk data integration (incremental sync, backfills) needs deeper study and has no resource in this topic. Rejected: Nate Barbettini's OAuth/OIDC talk (`996OiexHze0`, 2018; the description itself says the implicit-flow content is out of date; it may suit the auth topic instead); short SAML/SCIM marketing videos (Ping Identity 2010, Okta 1:34, ByteMonk); vendor SSO blogs (Clerk, SSOJet), which promote their own products.

## 4. customer-communication

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| aced-complex-customer-problem | https://www.youtube.com/watch?v=Z9S9oxvYUvk | 14:39, 2022-07-14. A Twilio SA's answer. Chapters: internal and external stakeholders 3:33, customer hesitations 5:28, what he would do differently 7:59, analysis 9:47 | A, T. Promo |
| design-docs-at-google (production group) | — | — | — |
| tatham-bug-reports | https://www.chiark.greenend.org.uk/~sgtatham/bugs.html | error message 9, reproduce 5; the classic essay | Content |
| atlassian-incident-communication | https://www.atlassian.com/incident-management/incident-communication | status page 24, customers 46, cadence/how often present, templates | Content |
| google-tech-writing-one | https://developers.google.com/tech-writing/one | Course intro page; audience, active voice, lists, paragraphs | Content |

Start pick: practice `google-tech-writing-one`. No watch or read start: no single resource is clearly best.

Gaps (also in `howToUse`): no strong free resource on escalation, saying no or objection handling grounded in technical facts. The GitLab objection-handling page was rejected as sales technique (closing techniques). This matches the phase-d gap. Rejected videos: McEnerney's "The Craft of Writing Effectively" (aimed at academic writing); generic "explain technical things" videos from small channels.

## 5. solution-architecture

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| savill-well-architected | https://www.youtube.com/watch?v=vTjasx3ahjM | 34:39, 2023-11-20, John Savill's Technical Training. Chapters: pillars, design principles, checklists, trade-offs 12:09, assessments 28:16. Captions: the opening says the principles apply to any cloud and to on-premises. The middle discusses cost-versus-reliability trade-offs and recovery objectives. Counts: workload 34, pillar 24, cost 18, reliability 12, tradeoff 11, checklist 9, assessment 8 | A, T, **C** (production reliability) |
| aws-multitenant-integrations | https://www.youtube.com/watch?v=LrqD96AtYkY | 52:25, 2025-12-07, AWS Events (re:Invent 2025 SAS312). The description covers multi-tenant integration trade-offs and tenant performance and data isolation | A, T (description) |
| azure-waf-pillars | https://learn.microsoft.com/en-us/azure/well-architected/pillars | Five pillars, design principles 8, tradeoff 10 | Content. Microsoft CSA postings name WAF |
| azure-tenancy-models | https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/considerations/tenancy-models | single-tenant 15, fully multitenant, vertically and horizontally partitioned, noisy neighbor 3 | Content |
| azure-waf-ai | https://learn.microsoft.com/en-us/azure/well-architected/ai/ | AI workload documentation hub: application design, data, operations, grounding, MLOps, responsible AI | Content (hub page; detail is on linked pages) |
| architecture-katas | (see §1) | | Content |
| azure-well-architected-review | https://learn.microsoft.com/en-us/assessments/azure-architecture-review/ | Assessment page renders (assessment 115). Saving results may need a Microsoft account; taking it does not appear to | Content |
| fundamentals-software-architecture (Book, Paid) | https://fundamentalsofsoftwarearchitecture.com/ | Authors' site: Richards and Ford, contents summary. The O'Reilly page returned 403, so **no edition is stated** | Content |

Start picks: watch `savill-well-architected` (C-sampled; teaches the review method); read `azure-waf-pillars`; practice `architecture-katas`.

Notes: Azure pages were chosen because the AWS workloads URL is already in Interview Prep. Google Cloud's framework (docs.cloud.google.com/architecture/framework, reviewed 2026-10-13) is a verified alternative and was not added, to avoid a redundant list. Not covered in depth (stated in `howToUse`): deploying into customer-managed environments. Cloud design patterns are left to the system design and cloud topics.

## 6. computer-architecture

Scope evidence: Optiver intern posting ("strong understanding of underlying computer architecture"); HRT ("system/processor performance"); Jane Street Low-Latency Engineer (x86 cache hierarchies); Optiver interview tips (memory layout) (`quant-firms.md`).

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| meyers-cpu-caches | https://www.youtube.com/watch?v=WDIkqP4JbkE | 1:16:57, 2015-01-05, uploaded by NOKIA Technology Center Wrocław (the conference host), minimal description. Captions: the opening introduces Scott Meyers and says the talk is about hardware, not C++. The middle covers false sharing (data written by one thread and read by others). Counts: cache 93, memory 70, core 36, false sharing 23, prefetch 10 | A, **C** (upgrades the earlier A-only record) |
| carruth-data-structures | https://www.youtube.com/watch?v=fHNmRkzxHWs | 1:13:41, 2014-10-21, CppCon. The description covers performance and data structures | A, T (description) |
| drepper-memory | https://www.akkadia.org/drepper/cpumemory.pdf | PDF text extracted: "What Every Programmer Should Know About Memory", Ulrich Drepper, Red Hat, 21 Nov 2007. NUMA 139, cacheline 272, prefetch 176, section "What Programmers Can Do" | Content |
| algorithmica-branching | https://en.algorithmica.org/hpc/pipelining/branching/ | "The Cost of Branching": branch 53, mispredict 4 | Content |
| algorithmica-simd | https://en.algorithmica.org/hpc/simd/ | "SIMD Parallelism": SIMD 23 | Content |
| igoro-cache-effects | https://igoro.com/archive/gallery-of-processor-cache-effects/ | Examples 1–7; cache line 37, associativity 4 | Content |
| csapp-3e (Book, Paid) | https://csapp.cs.cmu.edu/ | Title page "CS:APP3e, Bryant and O'Hallaron" confirms the third edition. No chapters claimed | Content |

Start picks: watch `meyers-cpu-caches` (the classic, focused explanation; C-sampled); practice `igoro-cache-effects`. No read start: Drepper is too long for a start, and Algorithmica covers separate subtopics.

Not added: Mike Acton "Data-Oriented Design and C++" (`rX0ItVEVjHc`, 1:27:46; console-game framing, overlaps Carruth); Dan Luu's branch prediction article (verified, Content; redundant with Algorithmica).

## 7. low-latency-performance

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| gross-cppcon-2024 | https://www.youtube.com/watch?v=sX2nF1fW7kI | 1:28:51, 2025-02-28, CppCon. Captions: the speaker has about 10 years in trading at a market maker and calls the talk practical engineering, not theory. The middle covers shared memory between processes on a host and user-space networking. Counts: latency 30, memory 28, queue 14, branch 10, order book 8, atomic 8, profil 6, lock 5, concurren 5, allocat 0 | A, T, **C** (concurrency: consequential). The employer was not named in the sampled transcript, so `by` omits it |
| tene-measuring-latency | https://www.youtube.com/watch?v=lJ8ydIuPFeU | 42:59, 2015-09-28, Strange Loop. The description covers latency measurement pitfalls. **No captions available**, so C was impossible | A, T (description) |
| pikus-atomics | https://www.youtube.com/watch?v=ZQFzMfHIxng | 1:14:22, 2017-10-10, CppCon. The description covers what atomics express and what they really do | A, T |
| gregg-perf-examples | https://www.brendangregg.com/perf.html | perf record 120, perf stat 37, flame 92 | Content |
| preshing-lock-free | https://preshing.com/20120612/an-introduction-to-lock-free-programming/ | lock-free 43, read-modify-write 6, compare-and-swap 5, ABA 3, memory ordering 7 | Content |
| rigtorp-low-latency-guide | https://rigtorp.se/low-latency-guide/ | isolcpus 8, interrupt 22, hugepage 10, transparent huge 8, power 7, kernel bypass 1 | Content |
| perf-ninja | https://github.com/dendibakh/perf-ninja | README: labs (315 mentions), YouTube video links, vectorization and branch labs | Content |
| cpp-concurrency-in-action-2e (Book, Paid) | https://www.manning.com/books/c-plus-plus-concurrency-in-action-second-edition | Manning page: title, Second Edition, Anthony Williams | Content |

Start picks: watch `gross-cppcon-2024` (recent, trading-specific overview; C-sampled); practice `perf-ninja`.

Not added: David Gross, Meeting C++ 2022 (`8uAW5FQtcvE`, 59:44, chapters; overlaps the 2024 talk); Herb Sutter lock-free Part I (`c1gO9aB9nbs`, 2014; two parts, overlaps Pikus and Preshing); Charles Frasch SPSC FIFO (`K3P_Lmq6pw0`; close to the Rigtorp ring buffer already in Interview Prep); Brendan Gregg LISA19 (`fhBHvsi0Ql0`; replaced by the written perf reference); Cloudflare "Kernel bypass" blog (verified; kernel bypass is kept conceptual). *Performance Analysis and Tuning on Modern CPUs* (Bakhvalov) was not added because no official free PDF link could be confirmed (easyperf.net/perf_book returns 404).

## 8. trading-systems

Scope evidence: firms state that finance knowledge is not required for engineering roles (Jane Street, Citadel, Jump). Order-book exercises are candidate-reported (Citadel Securities, Jump, Optiver aggregation). `quant-firms.md` rates trading-systems interview evidence as weak, so the topic is framed as the vocabulary and architecture engineers need, not interview content.

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| jane-street-build-exchange | https://www.youtube.com/watch?v=b1e4t2k2KJY | 38:17, 2017-03-13, official Jane Street channel. Description: design of JX, a crossing engine. Captions: the opening starts from the limit order book data structure (bids descending, offers ascending). The middle covers a passive replica running the identical state machine on the matching engine's sequenced output. Counts: matching 47, order 45, sequenc 23, cancel 18, determinis 6, replay 6, fair 6, multicast 4, market data 3. The speaker is not named in the description or the sampled transcript | A, T, **C** |
| jane-street-production-engineering | https://www.youtube.com/watch?v=zR9PpXWsKFQ | 1:08:22, 2026-04-10, official Jane Street; Mark Doss (named in the description). Chapters: production environment 5:29, sample incident 37:22 | A, T |
| optiver-fpga | https://www.youtube.com/watch?v=RCb8PsdipHI | 19:56, 2020-09-10, official Optiver; the description covers the building blocks of a simple trading system | A, T |
| databento-microstructure | https://databento.com/microstructure | Glossary index: L1/L2/L3, MBO, MBP, tick-to-trade, self-match prevention, Market Access Rule (Rule 15c3-5, own page verified). Vendor (market data seller) | Content |
| nasdaq-itch-spec | https://www.nasdaqtrader.com/content/technicalsupport/specifications/dataproducts/NQTVITCHspecification.pdf | PDF text extracted: Nasdaq TotalView-ITCH 5.0, 36 pages, file dated Feb 2024. Add Order, Order Executed, Order Cancel, Order Delete, Order Replace message formats | Content |

Start picks: watch `jane-street-build-exchange` (official, covers order book, matching and replication; C-sampled); read `databento-microstructure` (only read); practice `nasdaq-itch-spec` (a real protocol to build a book from).

Gaps (also in `howToUse`): no free, current introduction to FIX order entry was found. fixtrading.org's "What is FIX" and online-specification pages return 404, and the standards page has no tutorial content. There is no neutral, engineering-focused resource on backtesting infrastructure; candidates found were strategy-oriented. WK Selph's "How to Build a Fast Limit Order Book" survives only as a 2011 web archive copy, so it was not used.

## Counts

- Resources added: 49 (customer.ts 29, systems.ts 20), plus one cross-group reference (`design-docs-at-google`).
- Videos: 17 (no playlists). C: 6 (Gross, Okta SAML, Savill, Jane Street exchange, Aced discovery, Meyers). T: 11. Every video is at least A.
- Books: 4, all Paid: The Mom Test, Fundamentals of Software Architecture (edition omitted, unconfirmed), CS:APP 3e, C++ Concurrency in Action 2e. None for demos, integrations, communication or trading.
- `noVideo`: none.

## Limitations

- No video was watched in full. Five T-only videos (Tene, Pikus, Carruth, AWS SAS312, Optiver) rest on descriptions; Tene has no captions.
- Customer-facing videos are representative mock interviews from a company that sells a paid course (Aced), not employer formats.
- The CAIQ file and the Databricks PDF were not opened; the GitLab POV page is a working draft.
- Vendor sources (Stripe, GitHub, Okta, Microsoft, Atlassian, Databento) are used for concepts that transfer; their product details are not endorsements.
- No qualified human expert has reviewed these topics.
