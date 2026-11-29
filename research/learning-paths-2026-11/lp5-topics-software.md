# LP5 audit: software topics (learning-objective coverage and resource quality), 2026-11-28

Scope: 31 topics (`programming-fundamentals`, `python`, `javascript`, `typescript`, `java`, `csharp-dotnet`, `go`, `cpp`, `data-structures-algorithms`, `oop-solid`, `git-version-control`, `linux-command-line`, `operating-systems`, `networking`, `testing`, `debugging`, `databases-sql`, `database-internals`, `http-apis`, `auth`, `security-fundamentals`, `backend-frameworks`, `docker-deployment`, `concurrency-async`, `caching-messaging`, `software-architecture`, `distributed-systems`, `observability-reliability`, `system-design`, `technical-ownership`, `cloud-fundamentals`) and their records in `content/library/{languages,foundations,databases,backend,production}.ts`.

## Method

- Every `know` item was compared with the coverage that the existing verification records establish (`lp3-languages.md`, `lp3-foundations.md`, `lp3-backend-web.md`, `lp3-production.md`, `lp2-verification.md`, `lp4-caption-pass.md`). Those recent checks were reused, not redone. Pages and videos were re-fetched only where coverage was in doubt.
- New and re-checked videos were run through `ytmeta.py` on 2026-11-28 for title, channel, duration, upload date, playability and description chapters. Levels: **A** = metadata, **T** = topic from the title, description or chapters. No captions were sampled in this pass (the browser was not used, per the brief), and no video was watched in full.
- Web pages were fetched with curl (browser User-Agent) or WebFetch, and the promised headings and terms were searched for in the text (**Content**).
- After the edits, `npx tsc --noEmit` passed. The `content/learning.ts` checks also passed when the module was imported under Node 24 with type stripping: ids, Watch kinds, start ids, interview links, unused records, durations and duplicate library URLs. `npm run build` was not run.
- This is automated review, not human expert review.

## Coverage results

Status after this pass. Material gaps found before the fixes: testing, databases-sql and distributed-systems. Partial gaps that were fixed: python, java (video), csharp-dotnet, cpp and cloud-fundamentals (video).

| Topic | Status | Notes and uncovered items |
|---|---|---|
| programming-fundamentals | Adequate | CS50P Lectures 0–3 cover every item (LP3: chapters include Bugs and Debugging, Scope). Start picks confirmed: CS50P, Think Python 3e and the CS50P problem sets are genuine zero-prerequisite starts. |
| python | Adequate (was Partial) | Collection operation costs had no resource. **Added** `python-time-complexity` (docs.python.org/3/builtins/time-complexity.html, Content: list, tuple, dict, set, str tables, "amortized"). Tutorial ch. 9 confirmed to mention dataclasses (4 matches); howToUse now says so. Added an interview link to the "Built-in collections" group (22 questions). No watch start: the talks cover different items, and CS50P is the start for beginners. |
| javascript | Adequate | javascript.info Part 1 covers every item (LP3). The videos complement it on types, closures and the event loop. |
| typescript | Partial (documented) | Runtime validation of API data is only mentioned. howToUse already says a validation library's own docs are needed. |
| java | Adequate (was Partial: no video beyond basics) | **Added** three short Coding with John videos (generics, lambdas, checked vs unchecked). Streams, try-with-resources and GC stay written-only (Dev.java Learn), and howToUse says so. See "Modern Java video" below. |
| csharp-dotnet | Adequate (was Partial) | "using for disposal" was not covered: the tour page had 0 matches for "dispos". **Added** `csharp-using-statement` (Microsoft Learn, Content: IDisposable 4, Dispose 6, await using 2). |
| go | Adequate | Tour, How to Write Go Code and Learn Go with Tests together cover the list (LP3). |
| cpp | Adequate (was Partial) | Iterator invalidation was only partly covered (learncpp ch. 18 is under construction). **Added** `cppreference-iterator-invalidation` (`#Iterator_invalidation` anchor present, table per container confirmed). |
| data-structures-algorithms | Adequate | The five videos each cover different items. No start pick, justified in LP3. Pattern recognition is left to the in-app patterns and guide. |
| oop-solid | Adequate | The adapter pattern rests on Okhravi ep. 8, whose playlist position is inferred (LP3). |
| git-version-control | Adequate | Learn Git Branching is a JS app: Status only. |
| linux-command-line | Adequate | |
| operating-systems | Adequate | `remzi-threads-intro` is one lecture from the CS 537 course page. It was kept as a direct link to the concurrency lecture (C-sampled in LP3), not as a duplicate. |
| networking | Adequate | Watch start deliberately omitted: the ByteByteGo URL video is known from its title only (T), and Kurose is a course menu. The HPBN read start stays. |
| testing | Adequate (was Material gap) | Systematic test design depended on the paid Aniche book. **Added** MIT 6.031 Reading 3 (Content: sections "Choosing test cases by partitioning", "Include boundaries in the partition", "Using multiple partitions", black/glass box, coverage; partition 116, boundar 21; TypeScript examples and exercises; no login). **Added** the ISTQB CTFL v4.0.1 syllabus PDF (text extracted from the PDF: §4.2.1 Equivalence Partitioning, 4.2.2 Boundary Value Analysis, 4.2.3 Decision Table Testing, 4.2.4 State Transition Testing, pp. 39–41; §5.2 Risk Management with product risk analysis; dated 2024-09-15, 78 pages; free download, ISTQB copyright). The `know` item was rewritten to name partitions, boundaries, decision tables or state transitions, and risk. Aniche is now optional deeper study. |
| debugging | Adequate | |
| databases-sql | Adequate (was Material gap) | Normalization had no listed resource (Lecture 0's note pointed to unlisted lectures). The NoSQL item and the "using a database from code" item were uncovered. **Added** CS50 SQL Lecture 2 "Designing" (QzRW6bfv3Fo, 1:21:24, 2023-10-01; chapters Normalization 14:04, CREATE TABLE, Table and Column Constraints). The `know` item was narrowed from "third normal form" to "constraints and normalization". Reused `hello-interview-core-concepts` (data model 13, relational 10, document 11, NoSQL 6; key-value 0). howToUse points the code-use item (parameterized queries, pools, migrations) to the security, internals and frameworks topics. Window functions: PostgreSQL tutorial §3.5 (Content). |
| database-internals | Partial (documented) | Locking and replication are covered only by CMU lectures 18 and 23 (not linked individually) and by the paid books. howToUse already says so. |
| http-apis | Adequate | |
| auth | Adequate | The "JWT validation in the APIs interview answers" pointer was confirmed: apis.ts has "How should a server validate a JWT it receives?" |
| security-fundamentals | Adequate | |
| backend-frameworks | Partial (documented) | Database access, middleware and endpoint tests go beyond the short official tutorials, as howToUse says. |
| docker-deployment | Partial (documented) | Deploying to a managed platform has no vendor-neutral free resource (practiceNote only). |
| concurrency-async | Partial (documented) | Atomics beyond the basics have no resource, and thread pool sizing is covered only briefly (Oracle page). |
| caching-messaging | Adequate | |
| software-architecture | Adequate | |
| distributed-systems | Adequate (was Material gap) | The full Kleppmann playlist titles were re-read: 1.1–8.2 cover networking, models, time, broadcast, replication, quorums, Raft, 2PC, linearizability, eventual consistency and Spanner. There is **no partitioning/sharding, CAP/PACELC or saga/outbox content**. Fix: reused `hello-interview-core-concepts` (sharding 57, consistent hashing 27, CAP 59, PACELC 3). **Added** microservices.io "Pattern: Saga" (Content: compensating, choreography, orchestration; promotes the author's workshops). The outbox was dropped from the `know` item ("two-phase commit versus sagas with compensating actions"): no question set mentions it, and adding a second pattern page was not justified. |
| observability-reliability | Adequate | |
| system-design | Adequate | |
| technical-ownership | Partial (documented) | Working with product managers is covered only partly (Being Glue). |
| cloud-fundamentals | Adequate (was Partial: only a 13-hour exam course) | See "Cloud video" below. |

Totals: Adequate 25, Partial (documented in howToUse) 6, Material gap remaining 0, Unable to verify 0.

## Start picks

- All existing start picks were confirmed as entry-level, free and of reasonable length, or as clearly the best first item of their list, using the LP3 justifications.
- Changes:
  - `distributed-systems` watch start moved from `kleppmann-ds-intro` to `kleppmann-ds-series`. The playlist begins with that same video.
  - `cloud-fundamentals` gains a watch start, `bebetterdev-cloud-concepts`.
- `testing` keeps SWE at Google ch. 11 as its read start. The MIT reading is the complement for test design, not the overview.

## Duplication

- **Removed** `kleppmann-ds-intro`. It was the first video of `kleppmann-ds-series` listed separately (a different URL for the same content) and was used only by distributed-systems.
- Kept as genuine alternatives, now labelled as such in howToUse:
  - Brooker's talk and article (video versus written).
  - The Kleppmann notes and the videos.
  - Hello Interview's caching video and the page with the same material.
  - The two system-design practice write-ups.
- `python-time-complexity` uses a URL that also appears as an answer `source` in questions/python.ts and data-structures-algorithms.ts (sometimes with a `#fragment`). The build does not check answer sources, and the LP3 groups kept the same kind of overlap. The orchestrator can remove it if answer sources should count as duplicates.

## Access labels and books

- Microsoft Learn cloud-concepts units are readable without signing in. Checked on unit 4 (shared responsibility): full text present. Sign-in is needed only for assessments, so **Free** is correct.
- No access label needed correcting. The ISTQB PDF is free to download (no form). The MIT reading needs no login.
- Books checked against the LP3 records, with no changes:
  - Fluent Python 2e: title and author, no year.
  - Think Python 3e.
  - Eloquent JavaScript 4e.
  - A Tour of C++ 3e: Addison-Wesley, 2022.
  - Aniche: Manning, 2022.
  - DDIA 2e: 2026.
  - Petrov: no edition.
  - Reilly: 2022, confirmed by search only.
  - TLCL: edition omitted.
- The fcc AWS course note now begins "Optional deeper study, not required".

## Targeted gap research

### Modern Java video

- Searched YouTube for streams, generics, collections, exceptions, lambdas, records and GC.
- Chosen (A, T):
  - Coding with John, "Generics In Java - Full Simple Tutorial" (K1iu1kXkVoA, 17:34, 2021-12-20).
  - Coding with John, "Lambda Expressions in Java - Full Simple Tutorial" (tj5sLSFjVj4, 13:05, 2022-02-07).
  - Coding with John, "Checked vs. Unchecked Exceptions" (bCPClyGsVhc, 10:14, 2021-11-08).
  - All three are playable and have captions. Their descriptions promote a paid course, which the notes say.
- Seen, not added:
  - Coding with John "Exception Handling" (1XAfapkBQjk, 13:20), "Map and HashMap" (H62Jfv1DJlU, 10:09), "Java's Garbage Collection Explained" (Mlbyft_MFYM, 9:01, 2023; chapters on how the GC chooses what to collect) and "Virtual Threads Explained in 9 Minutes".
  - Java channel: "All New Java Language Features Since Java 21 #RoadTo25" (X0-TGhktFnE, 35:08, 2025-08-31, 20 chapters), "Garbage Collection in Java: Choosing the Correct Collector" (2Obf2LqEvyk, 47:36, 2025-11-28; too deep), and Maurice Naftalin's "Journey's End: Collection and Reduction in the Streams API" (GOMovkQCYD4, 1:56:51, 2017; too long and too deep).
  - Java Brains "Java 8 Lambda Basics" playlist (2016 uploads, Java 8 era, promotes javabrains.io).
  - camelCase "Java Streams Crash Course" (yv9Q2E39kJM, 8:50, 2024; thin, unknown channel).
- Remaining: no credible short free streams video was chosen, so streams stay written (Dev.java).

### Shorter cloud video

- **Added** Be A Better Dev, "Cloud Computing Explained: The Most Important Concepts To Know" (ZaA0kNm18pE, 45:31, 2025-02-17; A, T from 11 chapters: Scaling, Load Balancing, Autoscaling, Serverless, Event Driven Architecture, Container Orchestration, Storage, Availability, Durability, IaC, Cloud Networks).
  - The channel author is a former AWS engineer, but the video itself is mostly provider-neutral.
  - It does not cover IAM, shared responsibility or pricing. Those stay with Microsoft Learn and, optionally, the exam course.
- Seen, not used:
  - Be A Better Dev "AWS Explained" (1:05:13, no chapters).
  - Fireship "Top 50+ AWS Services" (11:45; a service list).
  - AWS "Networking Fundamentals" (2019, VPC only).
  - John Savill "Learn Azure in 2026" (28:30; a learning-route video).
  - Simplilearn shorts.

### Free systematic test design

- Added: MIT 6.031 reading and the ISTQB syllabus (above).
- Seen, not used:
  - Maurício Aniche, ACM TechTalk "Effective Developer Testing" (Jh1CiWZDAQk, 59:32, 2023; description promises "write tests in a more systematic way… beyond the happy path"). A possible future video, but T only.
  - Aniche's 2018 TU Delft clips (15-video playlist, no test-design episode).
  - The sttp.site free book (domain returns 404 / no response).
  - Ministry of Testing: no free article on these techniques found by search.
  - Low-provenance tutorial channels (Guru99, Software Testing Mentor).

### Java and C# interview resources (proposed, not edited)

- DevInterview GitHub repos `Devinterview-io/java-interview-questions` and `Devinterview-io/c-sharp-interview-questions`.
  - README fetched: 15 answered questions each. Java covers JDK/JRE/JVM, int vs Integer, GC, final and static overriding. C# covers value vs reference types, boxing, == vs Equals, const vs readonly and GC.
  - The remaining 85 answers are on devinterview.io.
  - This matches the existing DevInterview entries in questions.ts (same "About 15 questions free" note pattern).
- The official Java channel's "Cracking the Java Coding Interview" shorts playlist (393 one-minute videos, per LP3) is credible but fragmentary. Optional.
- Baeldung's interview series could not be checked (403 Cloudflare).

## Topic and question-set consistency

Spot checks found no contradictions:

- Implicit flow: apis.ts does not recommend it.
- CAP: system-design.ts states it precisely, matching the topic.
- Password hashing: backend-engineering.ts agrees with the OWASP algorithms.
- 400 versus 422: apis.ts agrees.
- Rebase/merge policy: git-tools-ai.ts.
- Test pyramid: testing-debugging.ts.
- JWT validation: apis.ts.

Two minor internal points remain:

- The java topic links to the OS concurrency question group, but no java `know` item covers concurrency. The old howToUse mention of virtual threads was removed in this pass. The link can stay as a next step.
- No question set covers sagas or the outbox pattern.

## For the orchestrator (files I do not own)

- `fastapi-tutorial` (ai.ts) still has an AI-specific note while backend-frameworks uses it as the Python framework tutorial (LP3 recommendation, still open).
- Optional: add the DevInterview Java and C# repos to a question set (no Java or C# set exists). Java and C# topics currently link only to language-neutral sets.

## Limitations

- No captions were sampled. All new videos are A and T only.
- The ISTQB PDF text was extracted with a small script from its compressed streams. Headings and section text were read, but not the whole document.
- The MIT reading is a 2022 semester archive. Newer semesters' URLs return 404.
- Counts on Exercism and other track pages were not rechecked.
- No human expert review.
