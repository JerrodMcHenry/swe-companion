# Learning Paths video record: systems, infrastructure, frontend, mobile, embedded, QA, data

Compiled 2026-11-28. Internal evidence record, not page copy. Nothing here is in `content/` yet; none of these URLs duplicates an existing YouTube link in `content/` (the 26 existing links are NeetCode problem videos, one CppCon talk and one Life at Google coding video).

**Method.** Candidates were found through web search and YouTube's public search results page. Every row was then checked with `ytmeta.py`, which reads YouTube's public watch or playlist page for the real title, channel, duration, upload date, playability, whether captions exist, the opening of the description and the description chapters. Durations and dates below are copied from that output. Playlist sizes come from the playlist page on 2026-11-28.

**Verification levels.**
- A: availability and metadata verified (ytmeta).
- T: topic relevance verified from the description, the description chapters or an official recap page (named in Notes).
- C: content substantively reviewed. **No row reaches C.** No transcript was read and nothing was watched.

None of this is human expert review. Access is "Free, no account" for every row unless stated otherwise (all are public YouTube videos; ytmeta reported playable = true and captions present for every row unless a note says otherwise).

Types: Quick explanation (<20 min), Concept deep dive, Structured course/playlist, Practical walkthrough, Engineering deep dive (talk), Mock interview, Problem solution.

---

## 1. System design fundamentals and the system design interview

| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification level | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| How to Answer Any System Design Interview (The Delivery Framework) | Hello Interview (Evan King) | https://www.youtube.com/watch?v=FkLAEAcQXcc | 14:22 | 2026-11-10 | Quick explanation | Entry–Intermediate | Free | Current, short interview structure: requirements, entities, API, high-level design, deep dives, worked on Twitter. | A, T (14 description chapters) | Description links Hello Interview's site, which also sells paid products; the framework itself is free. |
| 8 Patterns to Pass Your System Design Interview | Hello Interview | https://www.youtube.com/watch?v=Rd_2oviGqnA | 12:25 | 2026-11-17 | Quick explanation | Intermediate | Free | Maps recurring problems (reads, writes, contention, blobs, real-time, proximity) to reusable patterns. | A, T (12 chapters) | Description says "Fixed audio video here!" and links to the written version on hellointerview.com: this upload may have an audio problem. Check before linking; the written page may be the better target. |
| Networking Essentials for System Design Interviews | Hello Interview | https://www.youtube.com/watch?v=SHkbPm1Wrno | 1:08:02 | 2025-03-02 | Concept deep dive | Intermediate | Free | Interview-scoped networking: TCP/UDP, HTTP, REST, gRPC, SSE, WebSockets, load balancing, retries, circuit breakers. | A, T (21 chapters) | Long; chapters allow linking a single section (e.g. 55:49 Timeouts, Backoff, and Retries). |
| System Design Interview: Design Ticketmaster w/ a Ex-Meta Staff Engineer | Hello Interview | https://www.youtube.com/watch?v=fhdPyoO6aXI | 58:39 | 2024-03-14 | Problem solution | Intermediate | Free | Full worked answer to a common question following the same delivery framework. | A, T (7 chapters) | One of 18 in the channel's "System Design Walkthroughs" playlist (https://www.youtube.com/playlist?list=PL5q3E8eRUieWtYLmRU3z94-vGRcwKr9tM). |
| What is LOAD BALANCING? | Gaurav Sen | https://www.youtube.com/watch?v=K0Ta65OqQkY | 13:50 | 2018-04-21 | Quick explanation | Entry | Free | Clear first explanation of load balancing; leads into consistent hashing. | A, T (10 chapters) | Older but the concept is stable. Companion: "What is CONSISTENT HASHING and Where is it used?" https://www.youtube.com/watch?v=zaRkONvyGr8 (10:50, 2018-04-21, A/T). Full playlist (26 videos): https://www.youtube.com/playlist?list=PLMCXHnjXnTnvo6alSjVkgxV-VH6EPyvoX |
| Systems Design in an Hour | Jordan has no life | https://www.youtube.com/watch?v=iYIjJ7utdDI | 1:11:00 | 2024-09-28 | Concept deep dive | Intermediate–Advanced | Free | Dense one-hour review of databases, replication, sharding, batch/stream, caching and load balancing. | A, T (11 chapters in description) | Fast, dense delivery; better as review than first exposure. Deeper series: "Systems Design 2.0" (60 videos) https://www.youtube.com/playlist?list=PLjTveVh7FakLdTmm42TMxbN8PvVn5g4KJ; "Systems Design Questions 3.0" (14 videos) https://www.youtube.com/playlist?list=PLjTveVh7FakLGZ36GbWAk_DMf_0xBZpGv |

Considered, not selected: ByteByteGo "System Design Interview: A Step-By-Step Guide" (https://www.youtube.com/watch?v=i7twT3x5yv8, 9:53, 2023-02-09, A only): no chapters, description is book promotion; the Hello Interview framework video is newer and more specific.

### 1a. System design mock interview

| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification level | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| Google India Engineers in a Mock System Design Interview | Life at Google | https://www.youtube.com/watch?v=S1DvEdR0iUo | 20:53 | 2023-06-21 | Mock interview | Entry–Intermediate | Free | Employer's own channel; shows clarifying questions, rationale and course-correcting on feedback. | A, T (8 chapters) | Official Google recruiting content, but one illustrative session, not a description of every Google loop. |
| Design FB Live Comments: Hello Interview Mock | Hello Interview | https://www.youtube.com/watch?v=tgSe27eoBG0 | 59:50 | 2024-02-27 | Mock interview | Intermediate–Advanced | Free | Anonymized recording of a real paid mock with a FAANG senior+ interviewer. | A, T (description) | No chapters. Description ends with a pitch for paid mocks. Alternative: "OpenAI & Meta Senior/Staff System Design Mock Interview: Design Online Auction" https://www.youtube.com/watch?v=o8nSXW-B7Rw (1:02:52, 2025-06-10, A/T), but it targets Senior/Staff, above entry level. |

## 2. Distributed systems talks and production case studies

| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification level | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| Distributed Systems lecture series (playlist, 23 videos) | Martin Kleppmann (University of Cambridge) | https://www.youtube.com/playlist?list=PLeKd45zvjcDFUEv_ohr_HdUFe97RItdiB | 23 videos (first: 14:35) | first video 2020-10-28 | Structured course/playlist | Intermediate | Free | Short undergraduate lectures by the author of DDIA; accompanying lecture notes PDF. | A, T (first video description) | A university lecture series: use particular lectures (replication, consensus, time) as references, not as an assigned course (CLAUDE.md rules out MOOCs as default preparation). |
| AWS re:Invent 2025 - An insider's look into architecture choices for Amazon DynamoDB (DAT436) | AWS Events | https://www.youtube.com/watch?v=4GKXx9vIqsk | 59:33 | 2025-12-04 | Engineering deep dive | Advanced | Free | Vendor's own engineers on the design of a large-scale distributed database. | A, T (description) | Vendor talk; product-focused in places. 2024 edition: https://www.youtube.com/watch?v=csvPepC6tKk (57:43). |
| AWS re:Invent 2024 - Try again: The tools and techniques behind resilient systems (ARC403) | AWS Events (Marc Brooker) | https://www.youtube.com/watch?v=rvHd4Y76-fs | 58:59 | 2024-12-06 | Engineering deep dive | Advanced | Free | Retries, circuit breakers, erasure coding and tail latency from an AWS distinguished engineer. | A, T (description) | No chapters. |
| Mastering Chaos - A Netflix Guide to Microservices | InfoQ (Josh Evans, QCon) | https://www.youtube.com/watch?v=CZ3wIuvmHeM | 53:13 | 2017-02-22 | Engineering deep dive | Intermediate | Free | Widely cited production case study of microservice failure modes and resilience. | A only (description is a generic QCon ad; topic known from title) | Speaker name not in the description; dated (2016 talk) but the architecture lessons are still cited. Similar: "Scaling Instagram Infrastructure" https://www.youtube.com/watch?v=hnpzNAPiC0E (51:11, 2017-07-14, A/T). |

## 3. Performance engineering

| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification level | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| "How NOT to Measure Latency" by Gil Tene | Strange Loop Conference | https://www.youtube.com/watch?v=lJ8ydIuPFeU | 42:59 | 2015-09-28 | Engineering deep dive | Intermediate | Free | Standard reference on percentiles, coordinated omission and why averages mislead. | A, T (description) | **No captions** reported. |
| "Performance Matters" by Emery Berger | Strange Loop Conference | https://www.youtube.com/watch?v=r-TLSBdHe1A | 42:15 | 2019-09-15 | Engineering deep dive | Intermediate | Free | Why naive benchmarking misleads; causal profiling. Research-based, practical conclusions. | A, T (description) | Academic speaker; some research-tool content (Coz). |
| LISA19 - Linux Systems Performance | USENIX (Brendan Gregg) | https://www.youtube.com/watch?v=fhBHvsi0Ql0 | 40:37 | 2019-11-14 | Engineering deep dive | Intermediate | Free | 40-minute summary of observability tools, methodologies, profiling, tracing and tuning. | A, T (description; Gregg's own blog post describes the talk) | Also listed under Linux troubleshooting. Gregg notes the sound effects are loud. |

## 4. Observability and reliability (SRE, SLOs, incident response)

| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification level | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| SLIs, SLOs, SLAs, oh my! (class SRE implements DevOps) | Google Cloud Tech (Liz Fong-Jones, Seth Vargo) | https://www.youtube.com/watch?v=tEylFyxbDLE | 8:05 | 2018-03-08 | Quick explanation | Entry | Free | Eight-minute definitive explanation from Google SREs; links the SRE book chapter. | A, T (description) | Concepts stable since 2018. |
| Improving Reliability w/ Error Budgets & SRE - Liz Fong-Jones | LeadDev | https://www.youtube.com/watch?v=9kphSZi69tg | 29:49 | 2018-05-21 | Concept deep dive | Intermediate | Free | How error budgets connect SLOs to engineering decisions. | A, T (description) | — |
| SREcon21 - Evolution of Incident Management at Slack | USENIX (D. Brent Chapman) | https://www.youtube.com/watch?v=FYYTglQoS3w | 28:20 | 2021-10-13 | Engineering deep dive | Intermediate | Free | Real incident-management process at scale from an incident-command practitioner. | A, T (description) | — |
| Postmortem Culture at Google: How Do We Learn From Failures and How Can You, Too? | Container Solutions (Martin Hoefling, WTF is SRE 2022) | https://www.youtube.com/watch?v=-pXoiqj7kRA | 48:07 | 2022-05-04 | Engineering deep dive | Intermediate | Free | Blameless postmortems explained by a Google speaker. | A only (description is an event ad; topic from title) | Speaker's Google affiliation is from the title only. |

Also verified (A/T): "Getting started with SLOs", Google Cloud Tech, https://www.youtube.com/watch?v=U53wC2A75Is (8:12, 2021-05-26, 7 chapters). Part of it shows the Google Cloud console.

## 5. Cloud fundamentals

| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification level | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| What is Cloud Architecture? Understanding SaaS, IaaS, Cloud Delivery Models & More | IBM Technology (Jamil Spain) | https://www.youtube.com/watch?v=phLPKVx3Cl4 | 13:02 | 2024-09-25 | Quick explanation | Entry | Free | Vendor-neutral overview of cloud components and IaaS/PaaS/SaaS delivery models. | A, T (description) | Description links IBM marketing material. |
| AWS Certified Cloud Practitioner Certification Course 2026 (CLF-C02) | freeCodeCamp.org (Andrew Brown, ExamPro) | https://www.youtube.com/watch?v=7HKot-brXFE | 13:46:27 | 2026-05-14 | Structured course/playlist | Entry | Free | Current AWS foundations. Use chapters only: 0:08:50 Cloud Concepts; 4:01:32 Shared Responsibility Model. | A, T (25 chapters) | Exam course, far too long to assign whole. Recommend specific chapters only. Description promotes ExamPro and a sponsor. Supersedes the 2023 upload (NhDYbskXRgc). |
| Learn Azure in 2026 | John Savill's Technical Training | https://www.youtube.com/watch?v=usvlTo0TDoA | 28:30 | 2026-01-26 | Practical walkthrough | Entry | Free | Current, credible route to Azure foundations, free Microsoft Learn and certifications. | A, T (14 chapters) | Mostly a how-to-learn guide, not a concept lesson. |

## 6. Kubernetes

| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification level | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| Kubernetes Crash Course for Absolute Beginners [NEW] | TechWorld with Nana | https://www.youtube.com/watch?v=s_o8dwzRlu4 | 1:12:03 | 2021-09-30 | Practical walkthrough | Entry | Free | Covers core objects (Pod, Service, Ingress, ConfigMap/Secret, Deployment/StatefulSet) plus a minikube demo. | A, T (15 chapters) | **Currency:** recorded 2021. The core objects are unchanged. Two things have changed since: dockershim was removed in v1.24 (2022), and ingress-nginx (the common Ingress controller) was retired in 2026, with Gateway API now the forward path. Pair it with the official docs. Description promotes a paid bootcamp. Prefer it over the 2020 four-hour course (X48VuDVv0do). |
| Kubernetes Simply Explained | TechWorld with Nana | https://www.youtube.com/watch?v=Xv9dnKHO8tg | 4:13 | 2026-09-23 | Quick explanation | Entry | Free | Very recent five-minute orientation before the crash course. | A, T (description) | Short; promotional links. Alternative: ByteByteGo "Kubernetes Explained in 6 Minutes" https://www.youtube.com/watch?v=TlHvYWVUZyc (6:28, 2023-01-11, A only). |

## 7. CI/CD and infrastructure as code (Terraform)

| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification level | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| How to use GitHub Actions \| GitHub for Beginners | GitHub | https://www.youtube.com/watch?v=BQrohJ3PT7I | 8:04 | 2026-03-16 | Quick explanation | Entry | Free | Official, current: CI/CD concepts and a first workflow. | A, T (6 chapters) | Its demo workflow labels issues rather than building or testing code. For a build pipeline see TechWorld with Nana "GitHub Actions Tutorial" https://www.youtube.com/watch?v=R8_veQiYBjI (32:30, 2020-10-08, A/T, 10 chapters). Being from 2020, its action versions and syntax may be outdated. |
| Introduction to Terraform | HashiCorp, an IBM Company (Armon Dadgar) | https://www.youtube.com/watch?v=ZFLWA1kQ3ls | 22:55 | 2025-08-26 | Concept deep dive | Entry | Free | Co-founder explains infrastructure as code and the Terraform lifecycle; current. | A, T (12 chapters) | Vendor talk; the second half covers HCP products (policy, Packer, Waypoint). The useful part is 0:00–10:13. |
| Complete Terraform Course - From BEGINNER to PRO! | DevOps Directive (Sid Palas) | https://www.youtube.com/watch?v=7xngnjfIlK4 | 2:38:04 | 2022-02-14 | Structured course/playlist | Entry–Intermediate | Free | Hands-on: state, variables, modules, environments, testing, GitHub Actions automation on AWS. | A, T (21 chapters) | Long; chapter links advisable. Recorded in 2022, before Terraform's 2023 licence change (BSL) and the OpenTofu fork; the HCL basics are unaffected. Demos create real AWS resources, which can incur cost. |

## 8. Platform engineering

| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification level | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| Platform Engineering for Software Developers and Architects - Daniel Bryant, Syntasso | CNCF | https://www.youtube.com/watch?v=qhfQfQmnNd4 | 34:13 | 2024-11-16 | Engineering deep dive | Intermediate | Free | Explains platform engineering from the developer's side: what a good platform looks like. | A, T (description) | Speaker works for a platform vendor. |
| Starting and Scaling a Platform Engineering Team - Camille Fournier & Ian Nowland | CNCF | https://www.youtube.com/watch?v=9lPp-6nJ8bI | 31:48 | 2025-04-15 | Engineering deep dive | Intermediate–Advanced | Free | By the authors of O'Reilly's *Platform Engineering*; how platform teams are formed and run. | A only (description is a KubeCon ad; topic from title) | Team and organisation focus rather than the technology itself. |

## 9. Linux troubleshooting

| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification level | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| LISA19 - Linux Systems Performance | USENIX (Brendan Gregg) | https://www.youtube.com/watch?v=fhBHvsi0Ql0 | 40:37 | 2019-11-14 | Engineering deep dive | Intermediate | Free | Methodologies and tools for finding CPU, memory, disk and network bottlenecks. | A, T | Same row as section 3. Older, longer version: "Linux Performance Tools, Brendan Gregg, part 1 of 2" https://www.youtube.com/watch?v=FJW8nGV4jxY (54:28, 2015-08-03, A only). |
| Linux Performance: Is it CPU, Memory, or I/O? \| Into the Terminal 166 | Red Hat Enterprise Linux | https://www.youtube.com/watch?v=0sZlaQr3e2w | 1:00:41 | 2025-10-31 | Practical walkthrough | Entry–Intermediate | Free | Current, vendor-official diagnosis of a slow Linux system. | A, T (description) | Livestream format with no chapters; RHEL-flavoured. |

## 10. Application security

| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification level | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| The OWASP Top Ten 2025 - Tanya Janca & Torsten Gigler | OWASP Foundation | https://www.youtube.com/watch?v=0ockeINy_mM | 49:35 | 2026-10-21 | Concept deep dive | Entry–Intermediate | Free | OWASP's own channel; current 2025 edition, presented with a Top 10 project leader. | A only (description is empty; topic from title and channel) | Content not verified. Do not use pre-2025 OWASP explainers as the primary link. |
| What is SQL injection? - Web Security Academy | PortSwigger | https://www.youtube.com/watch?v=wX6tszfgYp4 | 10:21 | 2020-05-21 | Quick explanation | Entry | Free | From the makers of Burp Suite; links free written guide and labs. | A, T (description) | Labs need a free PortSwigger account. |
| Cross-Site Scripting (XSS) Explained | PwnFunction | https://www.youtube.com/watch?v=EoaDgUgS6QA | 11:27 | 2020-03-22 | Quick explanation | Entry | Free | Concise, animated explanation of XSS types with a companion practice game. | A, T (description) | Independent educator. |
| DEF CON 32 - Threat Modeling in the Age of AI - Adam Shostack | DEFCONConference | https://www.youtube.com/watch?v=tYOJeChUM4M | 26:25 | 2024-10-16 | Engineering deep dive | Intermediate | Free | By the leading threat-modeling author (four-question framework). | A only (description says "abstract pending") | AI angle; content not verified. A more basic introduction to threat modeling was not found (see Gaps). |
| Finding Security Vulnerabilities through Code Review - The OWASP way | OWASP DevSlop (Dr. Michaela Greiler) | https://www.youtube.com/watch?v=kpf3UkMc5Y4 | 1:16:37 | 2021-02-07 | Concept deep dive | Intermediate | Free | Secure code review fundamentals by a code-review researcher. | A, T (description) | Presentation starts at 10:11 (description chapter). Link with `&t=611s`. Livestream format. |

## 11. Frontend: HTML/CSS layout

| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification level | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| Flexbox or grid - How to decide? | Kevin Powell | https://www.youtube.com/watch?v=3elGSZSWTbM | 18:51 | 2022-01-18 | Quick explanation | Entry | Free | The decision a frontend interview tends to probe; links his flexbox and grid videos. | A, T (5 chapters) | — |
| Learn flexbox the easy way | Kevin Powell | https://www.youtube.com/watch?v=u044iM9xsWU | 34:04 | 2021-12-23 | Practical walkthrough | Entry | Free | Builds real layouts with flex-grow, direction, justify and align. | A, T (10 chapters) | Description promotes his paid course; video is free. |
| Learn CSS Grid the easy way | Kevin Powell | https://www.youtube.com/watch?v=rg7Fvvl3taU | 37:03 | 2021-11-25 | Practical walkthrough | Entry | Free | Practical grid: columns, spanning, line placement, template areas, media queries. | A, T (15 chapters) | Does not cover newer features (subgrid, container queries). |

## 12. Frontend: modern JavaScript in the browser

| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification level | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| JavaScript Visualized - Event Loop, Web APIs, (Micro)task Queue | Lydia Hallie | https://www.youtube.com/watch?v=eiC58R16hb8 | 12:34 | 2024-04-04 | Quick explanation | Entry–Intermediate | Free | Clear visual explanation of call stack, task and microtask queues: a frequent interview question. | A, T (12 chapters) | — |
| Jake Archibald on the web browser event loop ("In The Loop", JSConf.Asia 2018) | JSConf | https://www.youtube.com/watch?v=cCOL7MC4Pl0 | 35:12 | 2018-02-09 | Engineering deep dive | Intermediate | Free | By a former Chrome engineer: tasks, microtasks and requestAnimationFrame rendering order. | A, T (description) | Deeper follow-up to the Hallie video. |

## 13. Frontend: React (current APIs)

| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification level | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| What's new in React 19 \| Lydia Hallie | React Conf (official) | https://www.youtube.com/watch?v=AJOGzVygGcY | 20:03 | 2024-07-25 | Quick explanation | Intermediate | Free | Official conference overview of React 19 features. | A, T (description; listed in the official React Conf 2024 recap) | Recorded at the React 19 RC stage; React 19 has since shipped, followed by 19.1 and 19.2. |
| React Unpacked: A Roadmap to React 19 \| Sam Selikoff | React Conf (official) | https://www.youtube.com/watch?v=R0B2HsSM78s | 30:32 | 2024-07-25 | Practical walkthrough | Intermediate | Free | Builds a UI step by step to motivate React 19 primitives (actions, transitions). | A, T (description) | Same RC-stage caveat. |
| React Conf 2025 Keynote | React Conf (official) | https://www.youtube.com/watch?v=bf3rxc26cC4 | 55:30 | 2026-01-07 | Engineering deep dive | Intermediate–Advanced | Free | The current state of React: 19.2 (Activity, useEffectEvent), Compiler 1.0 and the React Foundation. | A, T (speakers in description; coverage from the official react.dev React Conf 2025 recap) | Keynote, not a tutorial. View Transitions is still a Canary feature. |

Not recommended: "React Tutorial for Beginners", Programming with Mosh (SqcY0GlETPk, 2023, A only). It predates React 19, and the stronger free path is the react.dev docs plus the official talks above.

## 14. Frontend: web performance

| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification level | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| Optimizing INP: A deep dive | Chrome for Developers | https://www.youtube.com/watch?v=cmtfM4emG5k | 28:29 | 2024-04-26 | Practical walkthrough | Intermediate | Free | Official workflow for the current responsiveness metric (INP replaced FID in 2024). | A, T (description) | — |
| Performance debugging in DevTools | Chrome for Developers | https://www.youtube.com/watch?v=BHqxD9qr6Gw | 10:55 | 2025-05-21 | Quick explanation | Entry–Intermediate | Free | Current DevTools Performance panel, including live Core Web Vitals. | A, T (description) | Shows the AI-assistance feature; DevTools UI changes frequently. |
| Understanding performance with Core Web Vitals | Chrome for Developers | https://www.youtube.com/watch?v=F0NYT7DIlDQ | 8:47 | 2021-11-15 | Quick explanation | Entry | Free | Short official introduction to the Core Web Vitals. | A only | **Currency:** 2021, so it presents FID rather than INP. Use only with that caveat, or omit. |

## 15. Frontend: accessibility

| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification level | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| How I do an accessibility check -- A11ycasts #11 | Chrome for Developers (Rob Dodson) | https://www.youtube.com/watch?v=cOmehxAU_4s | 12:17 | 2017-01-13 | Practical walkthrough | Entry | Free | Fast, repeatable checklist of quick accessibility checks. | A, T (description) | 2017; the techniques are stable but the tool UIs have changed. Series (30 videos): https://www.youtube.com/playlist?list=PLNYkxOF6rcICWx0C9LVWWVqvHlYJyqw7g. Also "Screen Reader Basics: VoiceOver" https://www.youtube.com/watch?v=5R-6WvAihms (12:11, 2016-10-14, A/T). |
| Applied Accessibility: Practical Tips for Building More Accessible Front-Ends | Codegram (Sara Soueidan) | https://www.youtube.com/watch?v=are7ZZgA86I | 1:12:01 | 2019-09-05 | Engineering deep dive | Intermediate | Free | Case studies of accessible HTML, CSS, SVG and JS from a recognised accessibility specialist. | A, T (description) | Long; no chapters. |

## 16. Frontend system design interview

No video met the bar (see Gaps).

## 17. Full-stack walkthroughs

No video met the bar (see Gaps).

## 18. Mobile development

| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification level | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| WWDC24: SwiftUI essentials | Apple Developer | https://www.youtube.com/watch?v=HyQgpxX__-A | 24:16 | 2024-06-10 | Concept deep dive | Entry | Free | Apple's official tour of views, state and layout in SwiftUI. | A, T (5 chapters) | — |
| Stanford CS193p: iOS Development with SwiftUI (2025, playlist, 16 lectures) | Stanford Online (Paul Hegarty) | https://www.youtube.com/playlist?list=PLoROMvodv4rPHblRXKsJCQs8TLGpiCTrG | 16 lectures (L1: 1:10:04) | L1 2025-11-13 | Structured course/playlist | Entry–Intermediate | Free | Credible, current SwiftUI course; use specific lectures as references. | A, T (L1 description; course site) | A university course, so link individual lectures, not the whole playlist (curator rule). Press reports say it was recorded before iOS 26 / Xcode 26, with code mostly compatible; that claim was not checked. |
| Jetpack Compose basics \| Workshop | Android Developers | https://www.youtube.com/watch?v=qvDo0SKR8-k | 39:55 | 2021-05-24 | Practical walkthrough | Entry | Free | Official walkthrough of the Compose basics codelab. | A, T (description) | **Currency:** 2021 (Arctic Fox era). The Compose fundamentals still hold but the Android Studio UI has changed. Pair with "What's new in Jetpack Compose" https://www.youtube.com/watch?v=07Rrbj4hLmA (5:40, 2026-06-13, A/T, 9 chapters) and "Fundamentals of Compose Layouts and Modifiers - MAD Skills" https://www.youtube.com/watch?v=xc8nAcVvpxY (11:55, 2023-01-30, A only). |
| Welcome to the Dart and Flutter tutorial! | Flutter (official) | https://www.youtube.com/watch?v=2kjp9yAKpT4 | 3:18 | 2026-02-03 | Quick explanation | Entry | Free | Start of Flutter's official 2026 getting-started video series. | A, T (7 chapters) | Each video in the series is very short; the series pairs with written tutorials. Part 4: https://www.youtube.com/watch?v=sE1M2EayFes (2:36, 2026-02-11). React Native: no official video found (see Gaps). |

## 19. Embedded systems

| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification level | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| Introduction to RTOS (playlist, 12 videos) | DigiKey (Shawn Hymel) | https://www.youtube.com/playlist?list=PLEBQazB0HUyQ4hAPU1cJED6t3DU0h34bz | 12 videos (Part 1: 11:34) | Part 1 2021-01-04 | Structured course/playlist | Intermediate | Free | Short, practical FreeRTOS concepts: tasks, scheduling, queues, mutexes, semaphores. | A, T (Part 1 description; all 12 part titles read from the playlist page) | Parts cover FreeRTOS setup, scheduling, memory, queues, mutexes, semaphores, timers, interrupts, deadlock, priority inversion and multicore. The ESP32/Arduino hardware is from memory, not verified. |
| Blinky To Bootloader: Bare Metal Programming Series (playlist, 18 videos) | Low Byte Productions | https://www.youtube.com/playlist?list=PLP29wDx6QmW7HaCrRydOnxcy8QmW0SNdQ | 18 videos (Ep 1: 38:33) | 2023-03-12 onward | Practical walkthrough | Intermediate–Advanced | Free | Cortex-M4 (STM32F401) firmware from clock setup and GPIO to interrupts and a bootloader. | A, T (episode 1 and 2 titles and descriptions) | Long episodes; uses libopencm3. Needs an STM32 Nucleo board to follow along. |

## 20. QA and test automation

| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification level | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| Get Started with Playwright and VS Code (2025 edition) | Playwright (official) | https://www.youtube.com/watch?v=WvsLGZnHmzw | 19:45 | 2025-08-04 | Practical walkthrough | Entry | Free | Official, current: install, config, run, trace viewer, locators, codegen. | A, T (12 chapters) | Includes a "Fix with AI" segment (12:40). |
| Test Desiderata (playlist, 12 videos) | Kent Beck | https://www.youtube.com/playlist?list=PLlmVY7qtgT_lkbrk9iZNizp978mVzpBKl | 12 short videos (~5 min each) | 2020 | Structured course/playlist | Entry–Intermediate | Free | By the creator of TDD: properties of good tests (isolated, deterministic, specific). | A, T (titles of sampled videos) | Tool-agnostic test design. |
| It's Time We Go Beyond The Test Pyramid (& Do This Instead) | Modern Software Engineering (Emily Bache) | https://www.youtube.com/watch?v=IBvYFRSw4do | 11:00 | 2026-02-25 | Quick explanation | Intermediate | Free | Current discussion of test strategy beyond the classic pyramid. | A, T (description) | Opinion and discussion, not a definition of the pyramid. |

## 21. Data engineering

| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification level | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| Data Engineering Zoomcamp (playlist, 69 videos) | DataTalksClub (Alexey Grigorev) | https://www.youtube.com/playlist?list=PL3MmuxUbc_hJed7dXYoJw8DoCuVHhGEQb | 69 videos | updated through 2026 | Structured course/playlist | Entry–Intermediate | Free (course materials on GitHub) | Free, community-run, project-based: Docker, Terraform, pipelines, warehouse, analytics engineering. | A, T (2026 launch-stream chapters and description) | A full course: link specific modules, not the whole thing. The 2026 launch stream (https://www.youtube.com/watch?v=JgspdlKXS-w, 1:19:12, 2026-01-12) has a chapter "Technology Shifts: From Spark to Modern Tooling" (38:01), so the module tools change by cohort. The 2026-only playlist (13 videos) holds streams and office hours, not lessons. |
| Data Modeling - Walking Through How To Data Model As A Data Engineer - Dimensional Modeling 101 | Seattle Data Guy | https://www.youtube.com/watch?v=gG7upg6QaBI | 20:43 | 2024-02-14 | Practical walkthrough | Entry | Free | Practitioner walkthrough of dimensional modeling, a common data engineering interview topic. | A, T (description) | — |
| Apache Kafka 101 (2025 Edition, playlist, 12 videos) | Confluent Developer (Tim Berglund) | https://www.youtube.com/playlist?list=PLf38f5LhQtheK16nwnCYFqH23WUUvZfSb | 12 videos (e.g. Consumers 9:20) | 2025-05-13 | Structured course/playlist | Entry | Free | Current, short videos on topics, brokers and consumers by Kafka's best-known educator. | A, T (intro chapters; video titles) | Vendor channel; one video covers Confluent's own offerings (skip it). Concept companion: Jay Kreps "I ♥ Logs" Stanford seminar https://www.youtube.com/watch?v=SU8LaHLh6Ng (1:04:54, 2014-11-13, A/T). |
| Apache Spark Core—Deep Dive—Proper Optimization | Databricks (Daniel Tomes) | https://www.youtube.com/watch?v=daXEp4HmS-E | 1:30:18 | 2019-05-06 | Engineering deep dive | Advanced | Free | Partitions, shuffles and file sizing explained by a Databricks practitioner. | A, T (description) | **Currency:** 2019, before Spark 3's Adaptive Query Execution, which is on by default since 3.2 and automates part of the manual shuffle-partition tuning shown. |
| What Is DBT and Why Is It So Popular | Seattle Data Guy | https://www.youtube.com/watch?v=8FZZivIfJVo | 9:47 | 2022-04-15 | Quick explanation | Entry | Free | Short orientation to dbt's role in ELT. | A, T (description) | Concept only; product details (dbt Cloud, Fusion engine) have changed since 2022. |

---

## Gaps (no sufficiently credible free video found; not filled)

- **Frontend system design interview.** Candidates found were from small or commercial channels (theSeniorDev, Shivam Bhalla/FrontendLead, I Code It, Prepfully, Eric Tech). Their credibility could not be established and several promote paid platforms. GreatFrontEnd's written guide remains the better resource.
- **Full-stack walkthroughs.** Results were long framework tutorials (Next.js 15/16, 6–14 hours) from creator channels. They date quickly and are courses, not interview preparation. None recommended.
- **React Native.** No official React Native or Expo walkthrough was verified. The React Conf 2025 Day 2 stream has React Native talks, but only as timestamps inside an 8-hour stream.
- **Airflow.** There is no current official walkthrough of reasonable length. The Astronomer videos found were 1-minute clips or product demos. Data Engineering Zoomcamp cohorts now use other orchestrators (e.g. Kestra), per its 2026 office-hours titles.
- **dbt (hands-on).** No current official dbt Labs video was found (that search returned nothing). Only the 2022 conceptual explainer is listed.
- **Threat modeling (introductory).** Adam Shostack's own channel has very short clips (e.g. a 59-second four-question framework clip), and the DEF CON talk is AI-focused with no published abstract. No introductory talk of around 20–40 minutes was verified.
- **Embedded C on microcontrollers from university lectures.** None verified. The Low Byte series assumes some C.
- **Vendor-neutral GCP fundamentals.** Google Cloud Tech videos found were short product overviews; none listed.
- **Observability beyond SLOs.** No standout current talk on metrics, logs and traces or OpenTelemetry was verified (not searched in depth).

## Limitations

- **No content review (level C) anywhere.** No transcript was read and no video was watched. Relevance comes from titles, descriptions, description chapters and, for React Conf 2025, the official react.dev recap. Several rows (OWASP Top Ten 2025, the DEF CON Shostack talk, Netflix "Mastering Chaos", Fournier & Nowland, Google postmortem culture) are A only: their descriptions say nothing about content.
- **Accuracy is not verified.** No row has had qualified human expert review.
- **Search coverage.** Candidates came from web search and YouTube's search results page on 2026-11-28. Stronger videos may exist, and search ranking reflects popularity, not quality.
- **Currency notes come from general knowledge.** The Kubernetes ingress-nginx retirement, Spark AQE and Terraform licensing caveats were not re-verified against primary sources in this batch. Confirm them before they appear on any page.
- **Metadata can change.** Duration, playability, captions and playlist sizes reflect 2026-11-28. Playlists can grow, shrink or be reordered; videos can be removed or made private.
- **Playlist details were sampled.** Only the first video or two of each playlist was checked; later entries were not individually verified. The exception is the DigiKey RTOS playlist, where all part titles were read.
- **Chapter links.** Timestamps (e.g. `&t=611s` for the OWASP code-review talk) come only from the description chapters, so check that each link lands correctly before use.
- **Hello Interview audio.** The possible audio problem on "8 Patterns" was inferred from its description and has not been confirmed.
- **Promotion.** Many descriptions link paid courses, books or sponsors (Hello Interview, ByteByteGo, TechWorld with Nana, ExamPro, Kevin Powell). The videos themselves are free. Under the curator rule, link the video, not the upsell.
