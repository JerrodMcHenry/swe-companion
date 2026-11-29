# Learning Paths research: engineering specialties and programming languages

Checked: 2026-11-28. Read-only web and public job-board API research. No accounts, logins or forms.

Labels: **[JOB]** job posting (eligibility and expectations, not interview content) · **[OFF]** official employer guidance · **[FW]** framework or authoritative definition · **[SURVEY]** developer survey · **[3P]** third-party, vendor or candidate report · **[ED]** editorial judgement (mine).

Certification outlines are cited only as evidence of skill scope. They are not recommendations.

---

## 0. Method

| Item | Detail |
|---|---|
| Boards sampled | 63 public boards returned data: 52 Greenhouse (`boards-api.greenhouse.io/v1/boards/<co>/jobs?content=true`), 4 Lever (`api.lever.co/v0/postings/<co>?mode=json`) and 7 Ashby (`api.ashbyhq.com/posting-api/job-board/<co>`), all fetched 2026-11-28. Plus JPMorgan Chase's public Oracle HCM search API (`jpmc.fa.oraclecloud.com/hcmRestApi/resources/latest/recruitingCEJobRequisitions`, site CX_1001), also 2026-11-28. |
| Employers | **Fintech/neobank:** Stripe, Robinhood, Coinbase, Brex, Affirm, Chime, SoFi, Block, Carta, Ramp, Monzo, Nubank, Betterment. **Healthcare:** Oscar, Clover Health, Zocdoc, Flatiron Health, Veeva. **Hardware, embedded, defence and autonomy:** Anduril, SpaceX, Relativity Space, Samsara, Zoox, Nuro, Waymo, Pure Storage, Verkada, Axon. **AI:** OpenAI. **SaaS, infra and consumer:** Airbnb, Asana, Cloudflare, Cursor, Databricks, Datadog, Discord, Dropbox, Duolingo, Elastic, Epic Games, Figma, Flexport, GitLab, Gusto, Instacart, Jamf, Linear, Lyft, MongoDB, Notion, Okta, Palantir, Pinterest, Reddit, Roblox, Rubrik, SentinelOne, Snowflake, Spotify, Squarespace, Tanium, Toast, Twilio and Vanta. **Bank:** JPMorgan Chase. |
| Volume | 15,672 unique (company, title) postings after deduplicating multi-location copies. |
| Title classification | Regex on titles. Hardware titles (mechanical, propulsion, flight/field test, supplier or manufacturing quality, mission reliability) were excluded. Platform/Infra excludes SRE, security and embedded titles. "Entry" means a non-senior title containing new grad, intern, early career, junior, associate, "I" or a 2026/2027 cohort year. "Min years" is the smallest "N+ years" figure in the description. |
| Skill and language tallies | Share of postings whose description mentions the term (regex). Case-sensitive rules for Go, C, C++ and Swift. Go was spot-checked on 12 random matches and all were language lists. |
| Not accessible | A Workday sweep (Capital One, Allstate, Travelers, CVS Health, State Street, Mastercard, Humana, NVIDIA) hit HTTP 429 rate limiting and was not retried. Banks, insurers and healthcare carriers are therefore under-represented (see Limitations). |

All counts are **approximate** and describe a tech-heavy, US-weighted sample on one day. Treat them as signals, not market shares.

---

## Part 1: Specialties

### 1.1 Posting sample by specialty [JOB, 2026-11-28, boards above]

| Specialty (title match) | Unique titles | Employers | Non-senior titles | Explicit entry titles (of which interns) | Median min-years stated | Postings stating ≤2 yrs / ≤1 yr |
|---|---|---|---|---|---|---|
| Site Reliability / Production Eng. | 100 | 24 | 33 | 1 (0) | 3 | 25 / 17 of 84 |
| DevOps / Release | 18 | 10 | 8 | 1 (0) | 3 | 2 / 2 of 14 |
| Platform / Infrastructure SWE | 389 | 49 | 133 | 16 (9) | 5 | 53 / 22 of 295 |
| Cloud Engineer / Architect | 13 | 10 | 4 | 0 | 8 | 0 / 0 of 7 |
| Security (all) | 247 | 51 | 104 | 7 (4) | 5 | 38 / 4 of 179 |
| ↳ AppSec/product security-ish titles | 101 | — | — | — | — | — |
| ↳ SecOps/detection/IR-ish titles | 69 | — | — | — | — | — |
| Mobile (iOS/Android) | 106 | 31 | 42 | 7 (5) | 4 | 17 / 7 of 81 |
| Embedded / Firmware / Flight SW | 132 | 16 | 69 | 7 (3) | 5 | 37 / 9 of 100 |
| SDET / QA / Test Automation (software) | 54 | 16 | 30 | 6 (2) | 4 | 15 / 8 of 43 |

Concentration: Embedded is dominated by Anduril (38), SpaceX (23) and Verkada (21). SDET is led by Veeva (11). SRE is led by SpaceX (27) and Okta (13).

Example entry-level postings [JOB, 2026-11-28]:

- Stripe, "Security Engineer, New Grad": https://stripe.com/jobs/search?gh_jid=8257892
- Samsara, "Security Operations Engineer I": https://www.samsara.com/company/careers/roles/8353283?gh_jid=8353283
- Anduril, "2027 New Grad Information Security Engineer": https://boards.greenhouse.io/andurilindustries/jobs/5270839007
- Anduril, "2027 Early Career Firmware Engineer": https://boards.greenhouse.io/andurilindustries/jobs/5246141007
- Anduril, "2027 Early Career Flight Software Engineer": https://boards.greenhouse.io/andurilindustries/jobs/5228868007
- Relativity Space, "Software Development Engineer in Test I" ("0-1 years of professional experience; new grads welcome"): https://boards.greenhouse.io/relativity/jobs/8892460002
- Lyft, "Software Engineer Intern, Test Automation" ("less than 2 years of relevant full-time work experience"): https://app.careerpuck.com/job-board/lyft/job/8767534002
- Palantir, "Software Engineer, New Grad - Production Infrastructure": https://jobs.lever.co/palantir/15844944-fb69-4b57-9531-e988650b20c6
- Palantir, "Software Engineer, New Grad - Infrastructure": https://jobs.lever.co/palantir/4abf26b4-795c-420a-bf22-1ab98db268b4
- Counter-example: MongoDB, "Cloud Operations Engineer", asks for at least 8 years on call as DevOps, SRE or Cloud Ops: https://www.mongodb.com/careers/job/?gh_jid=8184637

At JPMorgan Chase, keyword search totals on 2026-11-28 were "site reliability" 117 and "embedded" 185. Multi-word searches such as "devops" (4,609) or "cloud engineer" (1,170) return fuzzy totals that are not usable as counts [JOB].

### 1.2 Recurring skills in descriptions (share of postings mentioning) [JOB, 2026-11-28]

| Specialty (n) | Most frequent terms |
|---|---|
| SRE (97) | Observability/monitoring 83%, Kubernetes 79%, Terraform/IaC 75%, Python 65%, on-call/incident 64%, networking (TCP/DNS/load balancing) 55%, Linux 52%, cloud 52%, CI/CD 50%, Go 46%, SLO/SLI/error budget 22% |
| Platform/Infra (398) | Observability 59%, Python 52%, Kubernetes 38%, cloud 34%, on-call 33%, Go 32%, networking 29%, Java 26%, CI/CD 26%, IaC 25%, C++ 24% |
| Security (177) | Python 64%, detection/SIEM terms 58% (loose regex), incident 55%, cloud 41%, Go 38%, networking 37%, threat modelling 33%, code review/SAST/DAST 24%, Linux 24% |
| Mobile (107) | Kotlin 57%, SwiftUI/Compose 40%, Swift 39%, Java 22%, React Native/Flutter 15% |
| Embedded (123) | C++ 62%, C 55%, Linux 52%, Python 42%, microcontroller/ARM 41%, I2C/SPI/UART/CAN 40%, RTOS 36%, Rust 33%, oscilloscope/JTAG/logic analyser 25% |
| SDET (53) | Python 66%, CI/CD 60%, test plans/cases/strategy 52%, test frameworks (pytest/JUnit/TestNG) 33%, Selenium/Playwright/Cypress/Appium 32%, Java 32% |

### 1.3 Frameworks and authoritative definitions

| Source | Label | Checked | What it establishes |
|---|---|---|---|
| Google SRE book, Introduction: https://sre.google/sre-book/introduction/ | FW | 2026-11-28 | "SRE is what happens when you ask a software engineer to design an operations team"; 50% cap on ops work; error budget = 1 − availability target; SRE owns capacity planning; playbooks give ~3x MTTR improvement. |
| Google Research, "Interviewing for Systems Design Skills" (SRECon18 Asia): https://research.google/pubs/interviewing-for-systems-design-skills/ | OFF | 2026-11-28 | Every Google SRE candidate takes one NALSD interview, which assesses scalability, reliability, capacity planning and change management for a specific problem. |
| CNCF TAG App Delivery, Platforms white paper: https://tag-app-delivery.cncf.io/whitepapers/platforms/ | FW | 2026-11-28 | A platform is "an integrated collection of capabilities defined and presented according to the needs of the platform's users". Platform engineering is an explicit form of DevOps cooperation, run as an internal product (golden paths, self-service, CI/CD, observability, identity and secrets). |
| CNCF Platform Engineering Maturity Model v1.0: https://tag-app-delivery.cncf.io/whitepapers/platform-eng-maturity-model/ | FW | 2026-11-28 | Five aspects (investment, adoption, interfaces, operations, measurement) across four levels (provisional, operationalized, scalable, optimizing). This is organisational maturity, not individual skills. |
| DORA metrics: https://dora.dev/guides/dora-metrics/ | FW | 2026-11-28 | Change lead time, deployment frequency, failed deployment recovery time, change fail rate and deployment rework rate. |
| OWASP Top 10:2025: https://top10.owasp.org/2025 | FW | 2026-11-28 | A01 Broken Access Control … A10 Mishandling of Exceptional Conditions. Includes the new A03 Software Supply Chain Failures. |
| OWASP ASVS 5.0.0 (30 May 2025): https://asvs.owasp.org/ | FW | 2026-11-28 | Verification standard for application security requirements. |
| ISTQB CTFL v4.0.1 syllabus: https://www.istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/ | FW | 2026-11-28 | Test scope: fundamentals, SDLC test levels and types, static testing, test analysis and design (black-box, white-box, experience-based), test management, tools and automation. |
| AWS DevOps Engineer – Professional: https://aws.amazon.com/certification/certified-devops-engineer-professional/ | FW (scope) | 2026-11-28 | Recommends "2 or more years of experience in provisioning, operating, and managing AWS environments". Positioned as a post-experience credential. |
| Microsoft DevOps Engineer Expert (AZ-400): https://learn.microsoft.com/en-us/credentials/certifications/devops-engineer/ | FW (scope) | 2026-11-28 | DevOps engineer is "a developer or infrastructure administrator" with process expertise. Requires an Azure Administrator or Developer associate first. Page states retirement on 2027-02-01 in favour of an "Agentic DevOps Engineer Expert". |

### 1.4 Official and reported interview guidance

| Specialty | Evidence | Label | Checked |
|---|---|---|---|
| SRE (Google) | NALSD is universal for SRE candidates (paper above). No current official Google SRE prep page was found in this pass. Third-party guides describe a troubleshooting round of about 45 minutes on a simulated outage (https://www.tryexponent.com/guides/google-site-reliability-engineer-interview) plus Unix internals and coding (https://www.interviewkickstart.com/companies/google-sre-interview-prep). | OFF + 3P | 2026-11-28 |
| Production Engineer (Meta) | Candidate and vendor reports describe coding, Linux systems internals and troubleshooting, networking and behavioural rounds (https://prepfully.com/accelerate/meta-production-eng; Blind https://www.teamblind.com/post/meta-pe-interview-fwki8mcq). No official Meta page was read. | 3P | 2026-11-28 |
| Others (Amazon, Microsoft, Apple for security, mobile, embedded and SDET) | Not found or not read in this pass. Leave empty. | — | — |

### 1.5 What these specialties test beyond existing Software/Backend prep [ED, from 1.2–1.4]

| Specialty | Distinct interview content not covered by existing sets (OS, Net, SysDes, Backend, Testing) |
|---|---|
| SRE / Production Eng. | Linux troubleshooting under live scenario (processes, memory, disk, network tools); NALSD with concrete capacity arithmetic; SLOs and error budgets; incident response and postmortems; monitoring and alerting design |
| Platform / DevOps | CI/CD pipeline design, IaC (Terraform), containers and Kubernetes, release strategies (canary, blue-green), developer self-service and golden paths, DORA metrics |
| Cloud | Provider-specific IAM, networking (VPC, subnets, routing), managed services, cost. Largely the Platform/SRE set with a provider lens |
| AppSec / product security | Threat modelling, secure code review (spotting injection, authz and crypto bugs in code), OWASP Top 10, auth protocols (OAuth/OIDC), supply chain |
| SecOps / detection | Log analysis, SIEM queries, incident triage, attacker techniques (ATT&CK). A distinct, less SWE-like loop |
| Mobile | App lifecycle, UI frameworks (SwiftUI/UIKit, Jetpack Compose), concurrency on device, offline and sync, app size and performance, release and store process, mobile system design |
| Embedded / firmware | C (pointers, memory, volatile, bit manipulation), interrupts, RTOS scheduling and concurrency, peripherals and protocols (I2C/SPI/UART/CAN), memory-constrained design, hardware debugging |
| SDET / QA automation | Test design techniques (equivalence, boundary, pairwise), test strategy for a feature, automation framework design (page objects, flakiness), API and UI automation tooling, CI integration. Coding bar is usually SWE-like but lighter [3P-level confidence; no official guidance read] |

### 1.6 Consolidation answers [ED, based on 1.1–1.5]

| Question | Answer |
|---|---|
| Should DevOps and Platform share a path? | **Yes.** CNCF frames platform engineering as the organised form of DevOps (1.3). "DevOps Engineer" is a rare title in this tech sample (18) while platform/infra SWE titles are common (389). Skills overlap heavily: CI/CD, IaC, Kubernetes, observability. |
| Do Cloud and SRE need distinct preparation? | **No separate path.** "Cloud Engineer" titles were rare (13), senior (median 8 yrs, zero entry) and mostly security or architect variants in tech. They are likely more common at enterprises and consultancies, which could not be sampled. Cloud content belongs inside the infra path as a provider-lens note. SRE has one genuinely distinct interview element (troubleshooting + NALSD). |
| One "Infrastructure / DevOps / Platform / SRE / Cloud" path? | **Yes, one path with emphasis notes:** SRE (troubleshooting, NALSD, SLOs, on-call), Platform/DevOps (CI/CD, IaC, developer platform), Cloud (one provider's IAM, networking and managed services). This matches CLAUDE.md's existing future candidate "Infrastructure/DevOps/Platform/SRE". |
| Is SDET distinct enough from Software Engineer? | **Partly.** Coding expectations overlap with SWE. The distinct part (test design, automation frameworks, flakiness, CI) is narrow and already adjacent to the existing Testing set. Volume is small (54 titles, 16 employers). Better as a short path or an emphasis note on Software Engineer plus the Testing set than as a full role. |
| Should Security be one path? | **Split by focus.** AppSec/product security is SWE-adjacent and fits a path. Security operations is a different job family (analyst-like loop) and should be deferred or linked out. |

### 1.7 Entry-level reality, resources, maintenance [ED, from 1.1]

| Specialty | Entry point? | Free resources (candidates, not verified this pass) | Maintenance burden |
|---|---|---|---|
| Infra (SRE/Platform/DevOps/Cloud) | **Mostly a transition role.** Explicit entry titles were scarce (SRE 1 of 100; platform 16 of 389, mostly interns and Palantir new-grad infra). Median stated minimum is 3–5 years. Infra-flavoured new-grad SWE roles exist. | Google SRE books (free at sre.google), CNCF papers, DORA, Kubernetes docs, Brendan Gregg Linux performance pages | Medium: tooling churn (Kubernetes, IaC, cert changes such as AZ-400 retirement 2027-02-01) |
| AppSec | Rare entry roles (Stripe and Anduril new grad, interns) but they exist. Median 5 yrs. | OWASP Top 10, ASVS, Cheat Sheet Series; PortSwigger Web Security Academy (free, account needed; verify) | Medium (OWASP revisions) |
| Mobile | Entry mostly via internships (5 intern titles) and generic SWE new-grad roles. Median 4 yrs. | Apple and Android developer docs and courses (verify) | Medium-high: yearly OS and framework releases |
| Embedded | **Real entry point in defence, aerospace and robotics** (Anduril early career, 37 of 100 stating ≤2 yrs). Concentrated in few employers. | Memfault Interrupt blog, vendor docs, Zephyr/FreeRTOS docs (verify) | Low-medium: fundamentals are stable |
| SDET | Some entry (Relativity SDET I "0-1 years", Lyft intern). Small volume. | Playwright/Cypress docs, ISTQB syllabus (free download) | Low-medium |
| SecOps | Some "I" roles (Samsara). Different loop. | — | — |

### 1.8 Recommendation table: specialties

| Specialty | Recommendation | Priority | Reasons |
|---|---|---|---|
| Infrastructure / Platform / DevOps / SRE / Cloud (one combined path with emphasis notes) | **Dedicated path + interview prep** (troubleshooting/Linux and NALSD/SLO question sets) | **P1** | Largest specialty volume (~500 titles across 50 employers); distinct interview content (troubleshooting, NALSD); strong free authoritative sources. Mostly mid-level, so frame it as a target after 1–3 years or for infra-flavoured new-grad SWE roles. |
| Cloud Engineer (separate) | **Fold into the infra path** (emphasis note per provider) | P3 as a standalone | Rare and senior in the sample; skills overlap SRE/Platform. |
| AppSec / product security | **Dedicated path + interview prep** (threat modelling, secure code review, OWASP) | **P2** | Distinct, testable content; entry roles exist but are rare; OWASP gives stable authoritative scope. |
| Security operations | **Defer** | P3 | Different job family; poor fit for an SWE prep hub. |
| Mobile (iOS/Android/cross-platform) | **Dedicated path + interview prep** (platform lifecycle and mobile system design) | **P2** | 106 titles at 31 employers; distinct content; entry mainly via internships; higher maintenance. |
| Embedded & Firmware | **Path only first**, interview set later if demand is shown | **P2** | Genuine new-grad entry in defence and aerospace, but concentrated in few employers in this sample. Distinct C/RTOS content. Stable fundamentals. |
| QA Automation / SDET | **Fold into Software Engineer** (emphasis note + existing Testing set), optionally a short path | **P3** | Small volume; narrow delta over SWE + Testing. |

---

## Part 2: Programming languages

### 2.1 Posting evidence: share of SWE-family postings mentioning each term [JOB, 2026-11-28]

SWE-family postings are titles containing software engineer, developer, backend, frontend, full-stack, platform/infra, mobile, SRE, DevOps, SDET or embedded, excluding managers, interns and sales. MongoDB was excluded because its product name skews database counts.

| Term | All (n=2,351) | Fintech/neobank (330) | Healthcare (45) | Hardware/defence (850) | SaaS/infra (956) | OpenAI (170) | **JPMorgan Chase (99)** |
|---|---|---|---|---|---|---|---|
| Python | 44% | 38% | 42% | 59% | 35% | 34% | 51% |
| Java | 26% | 26% | 27% | 19% | 37% | 3% | **66%** |
| C#/.NET | 7% | 1% | 24% | 12% | 5% | 0% | 2% |
| Go | 28% | 27% | 9% | 30% | 28% | 18% | 7% |
| C | 11% | 3% | 2% | 22% | 4% | 8% | — |
| C++ | 32% | 2% | 0% | 57% | 25% | 18% | 6% |
| Rust | 15% | 1% | 4% | 22% | 13% | 24% | — |
| Kotlin | 8% | 25% | 4% | 2% | 9% | 3% | 6% |
| Swift | 2% | 7% | 2% | 0% | 3% | 1% | 4%* |
| TypeScript | 16% | 13% | 20% | 10% | 22% | 14% | 10% |
| React | 18% | 19% | 29% | 18% | 19% | 9% | 21% |
| Angular | 4% | 0% | 0% | 10% | 2% | 1% | 7% |
| Vue | 2% | 5% | 2% | 0% | 2% | 1% | 1% |
| AWS | 22% | 33% | 60% | 11% | 29% | 6% | 54% |
| Azure | 9% | 2% | 0% | 5% | 15% | 8% | 9% |
| GCP | 10% | 5% | 9% | 4% | 18% | 4% | 7% |
| PostgreSQL | 13% | 7% | 7% | 14% | 14% | 6% | 14% |
| MySQL | 4% | 12% | 4% | 2% | 4% | 5% | — |
| SQL Server | 3% | 0% | 0% | 8% | 0% | 0% | 0% |
| Oracle (any mention) | 1% | 1% | 0% | 1% | 1% | 0% | 8% |
| Kubernetes | 25% | 24% | 9% | 28% | 25% | 17% | 32% |

\* Swift at a bank may refer to the SWIFT payments network.

JPMorgan Chase: top 100 relevance-ranked results for "software engineer" out of 1,475 matches, of which 99 details were readable. 21% mention Spring, 18% Kafka and 53% "system design". Software Engineer II/III postings mostly state 3+ years; Lead roles mostly 5+.

C#/.NET hotspots in the sample were SpaceX (81 postings), Roblox (35), Axon (10), Anduril (10) and Zocdoc (9). Java was broad: SpaceX, Snowflake, Palantir, Okta, Databricks, Toast, Stripe.

By role [JOB, same sample]:

| Role | Languages and tools |
|---|---|
| Backend (175) | Python 55%, Java 30%, Go 29%, Kotlin 18%, C++ 14%, Rust 12%, C# 3%; AWS 40%, Kubernetes 46% |
| Frontend (51) | React 84%, TypeScript 73%, Vue 14%, Angular 6% |
| Mobile (92) | Kotlin 59%, Swift 41%, Java 24%, React Native/Flutter ~15% |
| Embedded (122) | C++ 61%, C 56%, Linux 52%, Python 44%, Rust 31% |
| Infra/SRE/Platform (516) | Python 56%, Go 35%, Java 25%, C++ 25%; Kubernetes 45%, Terraform 29% |

JPMorgan Chase keyword totals, 2026-11-28 (single-word, approximate): java 736, python 1,145 (includes data and analytics roles), .net 385, c# 232, react 268, angular 69, swift 57, android 41, ios 35, rust 34, golang 28, kotlin 23 [JOB].

Insurance C#/.NET (search snippets, not a systematic sample) [3P/JOB, 2026-11-28]:

- Chubb, Senior Software Engineer (.NET full stack): C#, ASP.NET, Entity Framework, Azure or AWS. https://jobs.anitab.org/companies/chubb/jobs/98701506-senior-software-engineer-net-full-stack-developer
- General Re (London): C#/.NET, ASP.NET Core, EF Core. https://www.efinancialcareers.com/jobs-UK-London-Senior_Software_Engineer.id24467297
- Insurity (insurance software vendor): C#/.NET, ASP.NET Core, SQL Server. https://job-boards.greenhouse.io/insurityindia/jobs/4337500009

These are consistent with C#/.NET, SQL Server and Azure being common in insurance. They do not measure share.

### 2.2 Survey evidence

| Source | Label | Checked | Figures (professional developers) |
|---|---|---|---|
| Stack Overflow Developer Survey 2025, Technology: https://survey.stackoverflow.co/2025/technology | SURVEY | 2026-11-28 | **Languages** (n=24,759 professionals): JavaScript 68.8%, SQL 61.3%, Python 54.8%, TypeScript 48.8%, **C# 29.9%, Java 29.6%**, C++ 21.8%, C 19.1%, Go 17.4%, Rust 14.5%, Kotlin 11.5%, Swift 5.7%. **Web frameworks** (n=19,460): React 46.9%, ASP.NET Core 21.3%, Angular 19.8%, Vue.js 18.4%, Spring Boot 15.6%. **Cloud** (n=20,070): AWS 45.9%, Azure 27.2%, Google Cloud 24.3%. **Databases** (n=21,126): PostgreSQL 58.2%, MySQL 39.6%, SQLite 36.9%, SQL Server 30.9%, Redis 30.7%, MongoDB 24.3%, Oracle 10.4%. |
| JetBrains State of Developer Ecosystem 2025: https://devecosystem-2025.jetbrains.com/ and https://devecosystem-2025.jetbrains.com/tools-and-trends | SURVEY | 2026-11-28 | 24,534 developers, April–June 2025. Exact language percentages were not rendered in the fetched text, so none are cited. Qualitative only: TypeScript rising sharply; Rust, Go and Kotlin "steadily growing"; PHP, Ruby and Objective-C declining. |

Survey and posting evidence diverge for C#. The survey puts C# level with Java, but the tech-company boards (and JPMorgan) show it far below Java. The likely reason is that C# employers (enterprise, insurance, government, game studios, Microsoft-stack shops) mostly use Workday or Taleo, which were not sampled [ED].

### 2.3 Recommendations: languages [ED, from 2.1–2.2]

Principle: languages are **alternatives within a role**. A backend candidate picks one of Java, C#/.NET, Go, Python or TypeScript (Node) and prepares DSA plus backend concepts in it. Interviews generally let candidates choose a language for DSA. Paths should say "pick one" rather than sequence several. No per-language question sets by default.

| Language | Recommendation | Roles served | Evidence basis |
|---|---|---|---|
| **Java** | **Role-specific recommendation note + curated external resources.** Consider a small language-fundamentals question set (collections, concurrency, JVM/GC, Spring basics) only if a documented gap appears. | Backend, Full-Stack, Software (enterprise and banks), Android (legacy), Data (JVM ecosystem) | 66% of JPMorgan sample (21% Spring); 26–37% in tech sectors; SO 29.6% |
| **C#/.NET** | **Role-specific note + curated external resources.** Same conditional small set as Java (async/await, LINQ, DI in ASP.NET Core, EF). | Backend and Full-Stack at enterprise, insurance, healthcare and government; game dev (Unity) | SO 29.9% and ASP.NET Core 21.3%; 24% of healthcare sample; insurer snippets; low in tech boards (sampling bias) |
| **Go** | **Curated resources + note** | Backend, Infra/Platform/SRE | 28% overall, 35% infra, 46% of SRE postings; low at the bank (7%) |
| **C** | **Dedicated learning topic inside the Embedded path** (pointers, memory, bit ops, volatile, interrupts); otherwise nothing | Embedded/Firmware; OS-level infra | 56% of embedded postings; 3–4% elsewhere |
| **Rust** | **Curated resources only** (mention as an alternative in Embedded and Infra) | Infra, systems, embedded, AI infra | 15% overall, 24% OpenAI, 31% embedded; rarely the sole requirement |
| **Kotlin** | **Topic inside the Mobile path** (Android); note for Kotlin backend (fintech) | Mobile (Android), some Backend | 59% of mobile postings; 25% fintech (e.g. Monzo/Nubank backend) |
| **Swift** | **Topic inside the Mobile path** (iOS) | Mobile (iOS) | 41% of mobile postings; 2% overall |
| Python / TypeScript | Already covered by existing sets | — | — |

Other technology choices follow the same principle:

| Area | Recommendation | Evidence |
|---|---|---|
| Frontend frameworks | React stays the default. Add a one-line note that Angular is common in enterprise and finance and that Vue appears in some product companies; link official docs. No Angular or Vue question sets. | React 84% and Angular 6% of frontend postings in the tech sample; JPMorgan React 21% vs Angular 7% (keyword totals 268 vs 69); Angular concentrated at SpaceX (71 postings); SO pro React 46.9%, Angular 19.8%, Vue 18.4% |
| Cloud providers | Teach concepts provider-neutrally (IAM, networking, compute, storage, managed DBs). Add a note: AWS most common; Azure in Microsoft-stack enterprises and insurers; GCP in some SaaS and data. Pick the target employer's provider. | AWS 22% overall, 54% JPMorgan, 60% healthcare sample; Azure 15% in SaaS; SO pro AWS 45.9% / Azure 27.2% / GCP 24.3% |
| Databases | Keep SQL concepts provider-neutral with PostgreSQL as the default example. Note SQL Server in .NET/enterprise and Oracle in banks. No per-database sets. | PostgreSQL 13% of postings (most-named DB); Oracle 8% at JPMorgan vs ~1% in tech; SQL Server mostly in hardware/defence (8%); SO pro PostgreSQL 58.2% |

---

## Limitations

- **Sector bias:** 62 of 63 boards are tech companies on Greenhouse, Lever or Ashby. Traditional banks (except JPMorgan), insurers, healthcare payers and big tech (Google, Amazon, Microsoft, Apple, Meta use their own systems) were not sampled. A Workday sweep was stopped by rate limiting (HTTP 429) and not retried. Enterprise demand for C#/.NET, Angular, Azure, SQL Server, QA/SDET and "Cloud Engineer" titles is therefore probably **under-stated**.
- **Board size skews totals:** SpaceX and Anduril are very large boards (de-duplicated by company + title, not by requisition), and Veeva dominates SDET.
- **Classification is regex-based.** Titles such as "Software Engineer, Infrastructure" vs "Platform" blur, the security detection term is loose, and the C and Swift patterns are approximate. Years-of-experience is the minimum number found anywhere in a description, not a parsed requirement.
- **JPMorgan figures:** the posting sample is relevance-ranked (top 100 of 1,475), not random. Keyword totals come from a fuzzy search engine; only single-word totals are quoted.
- **Single snapshot** (2026-11-28), US-weighted. Postings show expectations, not interview content.
- **Official interview guidance** was found only for Google SRE (NALSD paper). Meta Production Engineer and other formats rely on third-party or candidate reports. No official Amazon, Microsoft or Apple pages for these specialties were read.
- **Resources** listed in 1.7 were not content-verified in this pass. JetBrains 2025 percentages could not be read and are not cited.
- No human expert review. All recommendations marked [ED] are editorial judgement for product-owner review.
