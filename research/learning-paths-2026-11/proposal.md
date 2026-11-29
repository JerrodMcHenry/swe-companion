# Learning Paths and career coverage: research and proposal (2026-11-28)

Internal. Proposal only: no production files were changed. Supporting evidence is in this folder:

- `specialties-and-languages.md`: 63 job boards, 15,672 postings, plus JPMorgan and Stack Overflow 2025.
- `videos-foundations-backend.md`, `videos-systems-infra-frontend-data.md` and `videos-ai-quant-interviews-career.md`: every video was checked against YouTube's own page metadata (title, channel, duration, upload date, playable).
- `written-books-practice.md`.
- The app gap audit is summarised in section 3.

Verification levels used throughout:

| Level | Meaning |
|---|---|
| **A** | Available, with metadata verified. |
| **T** | Topic relevance verified from the description or chapters. |
| **C** | Content substantively reviewed from the captions transcript. |

None of these is human expert review, and nothing was watched end to end.

## 1. Assessment of the existing application

- **Coverage:** V1 is a strong interview reference for entry-level candidates:
  - 20 employers and 10 roles;
  - 25 question sets with 569 questions;
  - 89 problems, 76 of them with an explanation video confirmed against its transcript;
  - 7 Getting Hired guides and a Resource Library.
- **Access:** everything is reachable within two clicks.
- **Verification:**
  - Every employer claim is labelled.
  - Every resource carries an access label.
  - A build-time check stops broken internal references.
- **What it is not:** by design, it isn't a place to learn a subject from scratch. CLAUDE.md says so ("not … a course, curriculum"), and the audit found no defects caused by that choice.
- **Where it is thin:**
  - **Videos outside coding problems.** Only three exist: one Google mock interview, a Jane Street mock and one CppCon talk. There are none in system design, behavioral, AI, frontend or Getting Hired.
  - **Help for candidates short on time.**
  - **Mock interviews.**
  - **A few problem patterns:** tries, 2-D dynamic programming and Merge Intervals.
  - **Java and C#.**

## 2. Mission coverage

| Mission question | Today | After the proposal |
|---|---|---|
| What should I know for my interview? | Strong | Unchanged, with small fixes (section 3) |
| How do I get hired? | Good (7 guides) | Small additions: seniority, returners, layoffs |
| What technical knowledge do I need, and what first? | Not covered | Learning Paths |
| What are the best videos, articles and books? | Interview-focused only | Topic pages with Watch, Read, Practice and Books |
| What type of engineer should I become? | 10 roles | 10 roles plus up to 4 approved specialties |
| How do I advance? | Not covered | Advanced paths, with a stated limit: they don't replace experience |

## 3. Genuine interview-prep gaps (from the app audit)

There are no P0 defects.

| # | Gap | Priority | Who benefits | Smallest fix |
|---|---|---|---|---|
| 1 | Nothing tells you what to do with one day, three days or a week. Problem priority sorts the list but is never shown. | P1 | Interview tomorrow; recently laid off | Show a subtle "Core" marker on `/problems`. Add one "Short on time" block to *Performing in interviews* that reuses existing links: tomorrow, 3 days, 1 week, several weeks (Grind 75). No new guide, schedule or tracker. |
| 2 | Missing patterns: tries (0 problems), 2-D/knapsack DP (0) and Merge Intervals. The DSA set already answers Merge Intervals with a video, but it isn't a problem. | P1 | Google, Amazon and general SWE candidates | Add LC 208 Implement Trie, LC 56 Merge Intervals, LC 62 Unique Paths and LC 416 Partition Equal Subset Sum, plus optionally LC 1143. Add a line on `/problems` pointing to NeetCode 150 and Grind 75 for more practice; both are already defined. |
| 3 | Free mock interviews are scattered: one Google video, the Jane Street page, and a peer platform mentioned but not linked. | P1 | Everyone | Link verified official mocks on company pages: Google coding and system design mocks, Amazon STAR and SDE coding example, Microsoft technical interviews. Collect them in *Performing in interviews*, labelled representative versus official. The peer platform still needs verifying. |
| 4 | No videos in the system design and behavioral question sets. | P2 | Video learners | One resource each: Hello Interview's delivery framework (14:22, 2026) and Amazon's official STAR video (5:59). |
| 5 | Pair programming isn't mentioned; returners after a career break aren't addressed. | P2 | Returners; startup candidates | One bullet each in existing guides. |
| 6 | No Java, C# or Go material (see section 5). | P1 (learning) / P2 (question sets) | Enterprise, bank and insurer candidates | See section 5. |
| 7 | DevInterview is linked in 9 sets for about 15 free answers each. | P3 | — | Optionally drop it where a stronger resource exists. Not required. |

## 4. Recommended engineering career coverage

**Evidence:**
- 63 public job boards on 2026-11-28, with 15,672 unique postings;
- 99 JPMorgan postings;
- Google's SRE NALSD guidance and the CNCF Platforms white paper.

**Caveat:** the sample is tech-heavy and US-weighted. Banks, insurers and healthcare employers are under-represented because a Workday sweep was rate-limited and not retried.

| Specialty | Evidence (approximate) | Recommendation | Priority |
|---|---|---|---|
| **Infrastructure & Reliability** (DevOps, Platform, SRE, Cloud as one path, with emphasis notes per title) | About 500 titles at about 50 employers; SRE had 1 explicit entry title in 100 and a median 3-year minimum. Google gives every SRE candidate a large-scale design (NALSD) round. | One path covering Linux, networking, containers and Kubernetes, IaC, CI/CD, observability, SLOs and incident response. Interview prep reuses existing sets plus one new small set: Linux troubleshooting, NALSD, SLOs. It is mostly a transition role, and the page should say so. | P1 path, P2 question set |
| Cloud Engineer as its own path | 13 titles, median 8 years, none entry-level | Fold into Infrastructure, with a provider note: AWS leads, concepts are provider-neutral | P3 |
| **Application Security** | 247 security titles, about 101 of them AppSec; rare new-grad roles | Path covering secure design, OWASP, secure code review, threat modeling and the PortSwigger labs. A question set later. Security operations is deferred as a different job family. | P2 |
| **Mobile** (iOS and Android) | 106 titles at 31 employers; Kotlin 57%, Swift 39% | One path with a platform choice (Swift/SwiftUI or Kotlin/Compose); question set later | P2 |
| **Embedded & Firmware** | 132 titles, concentrated at a few employers; a real new-grad entry point there (37 of 100 postings say 2 years or less); C++ 62%, C 55%, RTOS 36% | Path first: C, microcontrollers, RTOS, hardware interfaces, debugging. Interview set later. | P2 |
| QA Automation / SDET | 54 titles; little difference from SWE | Fold into Software Engineer, with a testing emphasis note plus the existing Testing set | P3 |
| Security operations | Analyst-style job family | Defer | P3 |

**Consolidation answers:**
- DevOps and Platform share a path, since the CNCF treats platform engineering as organised DevOps.
- Cloud and SRE don't need separate preparation.
- SDET isn't distinct enough to be its own role.

**Approval needed:** these are additions to the frozen V1 scope.

## 5. Programming language coverage

Languages are alternatives within a role. A backend candidate picks one of Java, C#/.NET, Go, Python or TypeScript; the app must never imply all of them.

| Language | Evidence | Recommendation | Priority |
|---|---|---|---|
| Java | 66% of the JPMorgan sample (Spring 21%); 26–37% across tech sectors; 29.6% of professionals in Stack Overflow 2025 | A learning topic (videos, docs, Exercism) in the Backend, Full-Stack and Software paths, plus a "banks and enterprise" note. A small question set (collections, equals/hashCode, JVM and GC, concurrency, Spring basics) only if candidate evidence of language rounds is documented first. | P1 topic, P2 set |
| C# / .NET | 29.9% in Stack Overflow 2025, level with Java; ASP.NET Core 21.3%; 24% of the healthcare sample; insurer postings ask for C#, ASP.NET Core and SQL Server or Azure | Same as Java, aimed at insurers, healthcare and government. A possible small set on async/await, LINQ, dependency injection and EF Core, under the same evidence condition. | P1 topic, P2 set |
| Go | 28% overall; 46% of SRE postings | A learning topic in the Backend and Infrastructure paths | P1 (topic) |
| C | 56% of embedded postings | A topic inside the Embedded path | P2, with Embedded |
| Kotlin, Swift | Mobile postings | Topics inside the Mobile path | P2, with Mobile |
| Rust | Small, specialised | Curated resources only | P3 |

Same principle elsewhere:
- **Frontend:** React is the default (84% of frontend postings), with one line on Angular in enterprise (JPMorgan: react 268, angular 69).
- **Cloud:** concepts stay provider-neutral (AWS 45.9%, Azure 27.2%, GCP 24.3%).
- **Databases:** PostgreSQL is the default example, with notes on SQL Server in .NET shops and Oracle in banks.

## 6. Proposed topic sequences

Paths are ordered lists of shared topics, each with a one-line emphasis for the role. The order is a recommendation; there are no locks, prerequisites or progress tracking. Entry paths are for becoming a credible junior candidate. Advanced paths say they complement experience and don't replace it.

**Backend Engineer**

| Level | Topics |
|---|---|
| Entry (drafted in the prototype) | 1. one backend language (Java, C#, Python, Go or TypeScript; alternatives) · 2. DSA · 3. OOP, SOLID and patterns · 4. Git and the command line · 5. OS and networking basics · 6. **Databases and SQL** · 7. HTTP and REST APIs · 8. a backend framework · 9. authentication and web security · 10. testing and debugging · 11. Docker and deployment · 12. build and explain a backend project |
| Advanced (drafted) | 1. language runtime and performance · 2. software architecture · 3. concurrency and async · 4. database internals and query optimization · 5. caching and messaging · 6. **distributed systems** · 7. observability and reliability · 8. production security · 9. system design · 10. technical ownership |

**AI Engineer**

| Level | Topics |
|---|---|
| Entry (drafted) | 1. Python · 2. Git and the command line · 3. HTTP APIs · 4. how LLMs work · 5. prompting, structured outputs and tool calls · 6. **embeddings and RAG** · 7. agents · 8. evaluating AI systems · 9. AI security and privacy · 10. shipping an AI application |
| Advanced | fine-tuning decisions · AI system design · production evals and monitoring · serving, latency and cost · multi-agent and long-running systems · ML fundamentals for AI engineers |

**Other existing careers** (to be drafted in implementation; most topics are shared):

| Career | Entry | Advanced |
|---|---|---|
| Software Engineer | language · DSA · OOP · Git · OS and networking · databases · testing and debugging · one web or backend stack · project | system design · architecture · performance · reliability · ownership |
| Frontend | HTML and CSS layout · JavaScript and the browser · TypeScript · React · accessibility · HTTP APIs · frontend testing · Git · project | web performance · frontend architecture and state · frontend system design · security in the browser · design systems |
| Full-Stack | Backend entry topics 1–11 with frontend HTML/CSS, JavaScript and React in place of the backend framework emphasis · full-stack project | Backend advanced 2, 5, 7, 9 · web performance · frontend system design |
| Data Engineer | SQL (shared) · Python · data modeling · batch pipelines and orchestration · warehouses and dbt · data quality · Git and the command line | Spark and distributed processing · streaming (Kafka) · data system design · cost and performance |
| ML Engineer | Python · math and statistics essentials · ML fundamentals · deep learning basics · feature engineering · model evaluation · SQL | ML system design · serving and MLOps · monitoring and drift · distributed training |
| Forward Deployed Engineer | Full-stack entry core · AI entry topics 4–8 · customer discovery · integrations | Customer-facing architecture · production AI · technical leadership with customers |
| Solutions Engineer | HTTP APIs · auth · SQL · cloud basics · discovery · demos and presentations · integration design | Solution architecture · objection handling · AI solutions |
| Quantitative Developer | modern C++ · DSA · OS and memory · concurrency · Linux · networking basics | low-latency C++ · lock-free programming · performance measurement · trading-system architecture |

## 7. Shared foundational topics

About 70 topics in all, each written once and used by several paths. Each path shows its own one-line emphasis. Examples:

- **Shared foundations:** programming language topics (Python, Java, C#, Go, JavaScript and TypeScript, C++); DSA; OOP and SOLID; Git and the command line; OS and networking; databases and SQL; HTTP and REST APIs; authentication and web security; testing and debugging; Docker and deployment.
- **Shared advanced topics:** system design; distributed systems; caching and messaging; observability and reliability; concurrency; performance.

## 8. Role-specific and advanced topics

| Role | Topics |
|---|---|
| Frontend | HTML/CSS, React, accessibility, web performance, frontend system design |
| Data | data modeling, orchestration, dbt, Spark, streaming |
| ML | ML fundamentals, evaluation, ML system design, MLOps |
| AI | LLMs, prompting, RAG, agents, evals, AI security |
| Customer-facing | discovery, demos, integrations |
| Quant | low-latency C++, lock-free programming, measurement |
| Infrastructure (if approved) | Linux troubleshooting, Kubernetes, IaC, SLOs and incident response, NALSD |
| AppSec, Mobile, Embedded (if approved) | Their own small sets |

## 9. Representative verified free videos

All entries below were checked with YouTube page metadata on 2026-11-28. Level C means captions were sampled and topic terms counted.

**Prototype topics**

| Topic | Video | Channel | Length | Uploaded | Level |
|---|---|---|---|---|---|
| Databases and SQL | CS50 SQL, Lecture 0: Querying | CS50 | 1:19:13 | 2023-10-01 | C |
| Databases and SQL | CS50 SQL, Lecture 5: Optimizing | CS50 | 1:28:52 | 2023-10-01 | C |
| Databases and SQL | Transactions: myths, surprises and opportunities | Strange Loop (Kleppmann) | 41:08 | 2015-09-27 | C |
| Distributed systems | Distributed Systems 1.1: Introduction | Martin Kleppmann | 14:35 | 2020-10-28 | C |
| Distributed systems | Distributed Systems lecture series (23 videos) | Martin Kleppmann | 8–39 min each | 2020–21 | A+T |
| Distributed systems | Try again: tools and techniques behind resilient systems | AWS Events (Brooker) | 58:59 | 2024-12-06 | A+T |
| Embeddings and RAG | Transformers, the tech behind LLMs (embeddings chapter at 12:27) | 3Blue1Brown | 27:14 | 2024-04-01 | A+T |
| Embeddings and RAG | RAG From Scratch (15 videos) | LangChain | — | 2024 | A+T |

**Other examples**
- **Foundations:**
  - CS50x Lecture 0; Missing Semester (Git, shell); William Fiset's data structures course on freeCodeCamp.
  - NeetCode Big-O; Christopher Okhravi's design patterns; ByteByteGo on REST and caching.
  - OktaDev on OAuth and OIDC; its own description flags the Implicit Flow section as dated.
  - TechWorld with Nana on Docker; Rob Pike's Go concurrency talk (Google for Developers); the official dotnet C# playlist.
- **Systems and infrastructure:**
  - Hello Interview's delivery framework (14:22); Google SLIs/SLOs (8:05); Brendan Gregg's Linux performance talk (USENIX).
  - HashiCorp Terraform intro; GitHub Actions (official); the CNCF platform engineering talk.
  - TechWorld with Nana on Kubernetes (2021; it needs a currency caveat).
- **Security and frontend:**
  - Security: OWASP Top 10 2025 talk (OWASP, 2026); PortSwigger on SQL injection.
  - Frontend: Kevin Powell; Lydia Hallie on the event loop; React Conf "What's new in React 19"; Chrome for Developers on INP and accessibility.
- **Mobile, embedded, QA, data:**
  - WWDC24 SwiftUI essentials; Android Compose (2021, dated); DigiKey RTOS series; Playwright official (2025).
  - Confluent Kafka 101 (2025); Seattle Data Guy on dimensional modeling.
- **AI:**
  - 3Blue1Brown, "LLMs explained briefly"; Karpathy, "Intro to LLMs".
  - Anthropic's prompt engineering deep dive and "Building more effective agents"; OpenAI structured outputs and tool calling.
  - Hamel Husain on evals; Simon Willison on prompt injection (C, read against his own transcript).
- **Interviews, official employer channels:**
  - Google mock coding and system design interviews and its resume video.
  - Amazon STAR method and SDE coding example.
  - Microsoft technical interviews (2020).
- **Quant:**
  - Optiver's FPGA video and Jane Street's production engineering talk (official); David Gross (Optiver) at CppCon 2024.
  - Herb Sutter and Fedor Pikus on lock-free programming and atomics.

## 10. Video coverage assessment

**Good free coverage:**
- CS fundamentals, DSA, databases, distributed systems, system design, Docker and Kubernetes;
- cloud and IaC (official vendors), frontend (React Conf, Chrome), AI and LLMs (3Blue1Brown, Karpathy, Anthropic, OpenAI);
- official Big Tech mock interviews.

**Gaps (left empty rather than filled with weak material):**
- Mock interviews and LLD:
  - no credible free LLD mock interview;
  - official interview prep for Meta, the AI companies and most quant firms;
  - frontend system design interviews;
  - data engineering mocks (as opposed to analyst mocks).
- Languages and depth:
  - modern Java (17/21) and modern C++ (17/20);
  - operating systems at interview depth.
- Specific topics:
  - debugging;
  - message-queue delivery semantics;
  - React Native, Airflow, hands-on dbt and introductory threat modeling;
  - recruiter communication.

For these, the Read section carries the topic.

**Currency risk:** Kubernetes (2021), Android Compose (2021), Microsoft's interview video (2020) and all AI tooling videos need a recheck every 3 to 6 months.

## 11–13. Articles, repositories, books, courses and practice

Full tables are in `written-books-practice.md`. Highlights:

- **Read:**
  - PostgreSQL tutorial and isolation docs; Use The Index, Luke;
  - Kleppmann's Cambridge lecture notes (free PDF); Jeff Hodges; the AWS Builders' Library;
  - Anthropic's agents, tools and contextual retrieval posts; Hamel Husain on evals;
  - OWASP Top 10 for LLM Applications 2026; MDN; the Python tutorial.
- **Practice:**
  - SQLBolt, PostgreSQL Exercises, LeetCode SQL 50;
  - Gossip Glomers, MIT 6.5840 labs;
  - Exercism, Hugging Face LLM and Agents courses, Claude and HF cookbooks;
  - PortSwigger Web Security Academy (free account), OverTheWire, Playwright docs.
- **Free courses (optional):**
  - CMU 15-445, CS50x and CS50 SQL, Missing Semester;
  - Full Stack Open, Google ML Crash Course, Hugging Face courses.
- **Paid, optional only:**
  - *Designing Data-Intensive Applications*, 2nd ed. (2026; confirm chapter numbers);
  - *AI Engineering* (Huyen); *Understanding Distributed Systems* (Vitillo).
  - Several book editions are still marked Unverified.
- **Cost note:** AI exercises need a paid API key unless local models are used, and the page should say so.
- **Affiliate links:** none.

## 14. Coding problem and assessment gaps

As in section 3:

| Priority | Item |
|---|---|
| P1 | Add 4–5 named problems: trie, Merge Intervals, 2-D DP, knapsack. |
| P1 | Add a pointer to NeetCode 150 and Grind 75 for volume practice. |
| P2 | Add Jump Game (greedy). |
| P2 | Add a second data system design question. |
| P3 | Grow the catalogue. 89 problems plus the external lists is enough. |

## 15. Time-constrained preparation

Add one short block to *Performing in interviews*, reusing existing content:

| When | What to do |
|---|---|
| Tomorrow | The company page; Core problems; Interview approach; three behavioral stories; the company's official prep link. |
| 3 days | Add Important problems and the role's top categories. |
| 1 week | Add Optional problems and one system design walkthrough if relevant. |
| Several weeks | Grind 75 or NeetCode 150, plus the Learning Path topics you are weak in. |

There is no schedule, calendar or tracking. Making "Core" visible on `/problems` is required for this to work.

## 16. Seniority and career switchers

The app is for entry-level candidates by design, but Advanced paths raise expectations. Recommendations:

- **P1:** one "What changes with experience" block in *Performing in interviews*, written as general tendencies:
  - juniors: fundamentals and coding;
  - mid-level: production depth and system design;
  - senior and staff: architecture, ownership, influence and business impact.
- **P2:** short lines for:
  - returners: explaining a gap, refreshing skills;
  - laid-off engineers: application cadence, references, severance timing in negotiation.
- **No matrix:** no role × company × seniority grid.

## 17. Content reuse strategy

- **Topics are defined once.** Paths reference them by slug, with a one-line role emphasis, so shared topics are never copied.
- **One shared resource type.** `Resource` gains optional fields: `kind` (video, article, docs, repo, book, course, exercise), `access` (Free, Free with account, Partly free, Paid), `by`, `duration` and `level`. Existing records keep working unchanged.
- **No copied links.** The topic page's "Interview preparation" section links to question groups and problem filters rather than repeating their resources.
- **One build check:** reject the same URL defined in two content files, so each resource has one source of truth. Intentional cross-links point to the page that owns the resource.
- **The Resource Library adds a "Learning topics" directory** linking to topic pages. A format filter (videos, reading, practice) is P2.

## 18. Proposed minimal file structure

```
content/learning.ts            careers, entry/advanced paths (topic slug + emphasis), build checks
content/topics/<slug>.ts       one file per topic: why, know, watch, read, practice, books, interview links
content/types.ts               + Topic, + optional Resource fields (kind, access, by, duration, level)
app/learn/page.tsx             /learn            careers and the topic directory
app/learn/[career]/page.tsx    /learn/backend-engineer (entry) and /learn/backend-engineer/advanced
app/learn/topics/[slug]/page.tsx
app/header.tsx                 + "Learning Paths" in the nav and mobile tabs (4 tabs)
app/search-index.json/route.ts + careers, topics and video titles
```

**Not added:** client components (all new pages are static), dependencies, video player, YouTube API, thumbnails or tracking.

## 19. Architecture changes

None to the architecture: it stays a static Next.js export. There are three new route files and one new content folder. The page count rises from about 170 to about 270: 20 path pages and about 70 topic pages for the 10 existing careers, or about 100 topics with the approved specialties.

**Document updates after approval:**
- CLAUDE.md and README.md need updating, because Learning Paths change the stated product definition ("not a course or curriculum").
- Suggested wording: "Learning Paths are an optional curated reference with a suggested order: no stages, prerequisites, locks, progress or completion."

## 20. Effort and maintenance

| Work | Size | Notes |
|---|---|---|
| Interview-prep P1 fixes (section 3, items 1–3) | Small, about 1 session | Independent of Learning Paths |
| Shared structure, UI and search | About 1 session | Mostly reuses existing components and CSS |
| About 70 topics and 20 paths for the 10 existing careers | Large, 4–6 sessions | Each topic needs 6–12 verified items: about 600 links, with transcripts sampled for priority videos |
| Java, C# and Go topics | Within the above | Question sets only if evidence warrants (P2) |
| Approved specialties (Infrastructure first) | 1–2 sessions per specialty | Mostly new topics |

**Maintenance:**
- Link check before every release (existing process).
- Every 3 months: AI tooling and AI-company videos.
- Every 6 months: fast-moving topics (frontend, cloud, Kubernetes, AI).
- Every 12 months: stable CS topics.

Four providers moved docs URLs within this sample alone (Claude docs, OpenAI docs, AWS Builders' Library, Pydantic), so this is a real ongoing cost. Fewer, stronger links keep it manageable.

## 21. Evidence limitations and human review

- **Posting sample:**
  - one-day, tech-heavy and US-weighted;
  - banks, insurers, healthcare and Big Tech career sites are under-sampled;
  - tallies are regex-based and approximate.
  - Postings show job expectations, not interview content.
- **Videos:**
  - 9 priority foundation and backend videos, plus 1 AI video, reached C; all others are A or T.
  - No video was watched in full.
  - "Official" was judged from channel ownership.
- **Books:** several editions and chapter numbers are unverified, and O'Reilly blocks automated checks.
- **Human review:**
  - Consequential learning recommendations need human expert review before public launch, in addition to the outstanding review of the 569 answers.
- **Carried forward:**
  - legal and brand review;
  - real-device testing;
  - restricted beta;
  - user validation.
- **Required wording:** no claim that a path leads to employment or that the app improves outcomes; keep the independent-resource disclaimer, now also covering educators.

## 22. Prioritized recommendation

**P0:** none.

**P1:**
1. Interview-prep fixes: short-on-time block with a visible Core marker; 4–5 problems; official mock-interview links.
2. Learning Paths structure and UI, as in the prototype.
3. Entry and advanced paths for the 10 existing careers, built on about 70 shared topics. Start with the shared foundations, then Backend, AI, Frontend and Data.
4. Java, C# and Go learning topics.
5. Infrastructure & Reliability path, if approved.
6. A "What changes with experience" block.

**P2:**
- Application Security, Mobile and Embedded paths;
- Java and C# question sets only if candidate evidence warrants;
- one system design and one behavioral video in the question sets;
- a Resource Library format filter;
- returner and layoff lines;
- the Infrastructure question set.

**P3, unnecessary complexity:**
- a separate Cloud path or SDET role; security operations;
- per-language question sets by default;
- growing the problem catalogue;
- thumbnails, embedded players or YouTube API;
- progress, completion, schedules or personalised plans;
- a role × company × seniority matrix.

**Implementation sequence after approval:**
1. P1 interview fixes.
2. Structure and UI.
3. Shared foundation topics.
4. Paths for the 10 careers.
5. Language topics.
6. Approved specialties.
7. Full verification: build, links, 320 and 390 px widths, both themes, keyboard, and a transcript sample of the priority videos.

There are no intermediate approval gates beyond this proposal.

## Candidate scenarios (current app, then with the proposal)

| # | Scenario | Today | With the proposal | Remaining gap |
|---|---|---|---|---|
| 1 | Beginner learning from scratch | Out of scope | Software Engineer entry path | Long courses are linked, not built |
| 2 | Career switcher to backend | Yes (interview prep) | Plus Backend entry path | — |
| 3 | Java engineer to financial services | Partly | Java topic plus enterprise note | Java question set (P2, needs evidence) |
| 4 | C# engineer to an insurer | Partly | C#/.NET topic plus enterprise note | Same |
| 5 | Frontend improving React | Yes | Plus Frontend advanced topics | — |
| 6 | SWE preparing for Google | Yes | Plus trie and DP problems, official mocks | — |
| 7 | AI Engineer learning RAG and agents | Yes (interview) | Plus AI entry path with videos | — |
| 8 | MLE, advanced ML system design | Partly | ML advanced path | Depth beyond interviews is linked, not written |
| 9 | FDE preparing for OpenAI | Yes | Plus FDE path | Senior-skewed postings, already disclosed |
| 10 | Quant dev preparing for HRT | Yes | Plus quant advanced talks | No official quant interview videos exist |
| 11 | Data Engineer, SQL and pipelines | Yes | Plus Data path | Second data design question (P2) |
| 12 | Solutions Engineer, technical demo | Yes | Plus Solutions path | Few credible demo videos |
| 13 | DevOps engineer learning Kubernetes | Out of scope | Infrastructure path, if approved | Interview set is P2 |
| 14 | Security engineer, AppSec | Out of scope | AppSec path (P2, if approved) | — |
| 15 | Experienced engineer to senior | Out of scope | Advanced paths plus experience block | Paths don't replace experience |
| 16 | Learns from YouTube | Partly (problems only) | Watch section on every topic | Documented video gaps |
| 17 | Prefers articles and books | Yes | Read and Books sections | — |
| 18 | Can't afford courses | Yes | Free-first; paid items labelled optional | AI exercises need API credit or local models |
| 19 | Interview tomorrow | Partly | Short-on-time block plus Core marker | — |
| 20 | Recently laid off | Partly | Short-on-time block plus layoff lines | — |

**Complexity check:** the interview-prep journeys are unchanged, and Learning Paths are one extra nav item. A path is 1 page plus 1 topic page per subject, so any resource is three clicks from the homepage.
