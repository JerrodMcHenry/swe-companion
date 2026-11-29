# Learning Paths: free videos for foundations and backend (verification record)

Internal evidence for the planned "Learning Paths" Watch sections. Compiled 2026-11-28. Nothing here is in the product yet.

## Method

- **A (availability and metadata).** Every row was checked with `ytmeta.py` against YouTube's public watch or playlist page on 2026-11-28: title, channel, duration, upload date, playability (`OK`) and whether captions exist. Durations and dates are copied from that output. Playlist rows show the title, channel and video count the playlist page reported.
- **T (topic relevance).** Checked against the description, the description's chapter list (only chapters that appear in the description are cited) or the playlist/course page context (CMU and CS50 course pages, the dotnet beginner-series repository).
- **C (content substantively reviewed, transcript).** The direct method failed: each `captionTracks` baseUrl on the watch page returned an empty body (0 bytes, with and without `fmt=json3`), as earlier attempts also found. C-level checks therefore used the method from `research/phase-e/resource-problem-review.md` section B. In a Chrome tab, the video was loaded muted in the YouTube player and its own English caption track was turned on. The player's own `timedtext` request was then re-read as json3. Ads have their own captions, so one ad transcript was caught and thrown away, and each transcript's `v=` and opening line were checked against the video. For each C row, the record says what was read. That is the opening, at least one passage from the middle and counts of topic terms across the whole transcript. **No video was watched in full.** C means "the auto-caption transcript supports the coverage claim," not expert review.
- No row is human expert review. Every recommendation still needs qualified human review before release.
- Existing repo videos were reused, not duplicated. `content/` already links 76 NeetCode/NeetCodeIO/Frederik Müller problem-solution videos, the Carl Cook CppCon 2017 talk (`NH1Tta7purM`) and Google's official mock interview (`Ti5vfu9arXQ`). None is repeated here. The per-problem solutions remain the DSA "Problem solution" layer.
- Excluded on purpose: unofficial re-uploads. These are Rob Pike's "Concurrency is not Parallelism" on channel *gnbitcom* and Bob Martin's SOLID talk on channel *People career*. A channel that does not own the talk can vanish and gives no provenance.

Types: Quick explanation (<20 min) · Concept deep dive · Structured course/playlist · Practical walkthrough · Engineering deep dive (talk) · Mock interview · Problem solution · Career guidance. All rows: Access = Free (no account needed to watch; YouTube may show ads).

---

## PRIORITY 1: Databases and SQL (entry-level Backend)

Recommended Watch section, in order: 1 → 2 → 3. Add 4 for isolation levels, which CS50 does not cover.

| # | Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | CS50 SQL - Lecture 0 - Querying | CS50 (Harvard; Carter Zenke) | https://www.youtube.com/watch?v=vHYeChEf2lA | 1:19:13 | 2023-10-01 | Structured course (lecture) | Entry | Free | Clear first SQL lecture: SELECT, WHERE, NULL, LIKE, ranges, ORDER BY, aggregates. | A, T (14 description chapters), **C** (transcript: opening identifies CS50 SQL querying lecture; select 99, where 70, order by 28, count 36, null 18 mentions) | Uses SQLite. Long: link the chapters (e.g. 00:13:56 SELECT, 01:02:00 Aggregate Functions). Course site: cs50.harvard.edu/sql. |
| 2 | CS50 SQL - Lecture 1 - Relating | CS50 (Harvard; Carter Zenke) | https://www.youtube.com/watch?v=_2t18Hy9Z0Y | 1:41:39 | 2023-10-01 | Structured course (lecture) | Entry | Free | Keys, ER diagrams, subqueries, joins, set operations and GROUP BY: the core of SQL interview questions. | A, T (8 chapters), **C** (transcript: join 129, primary key 25, foreign key 12, left join 12, subquery 26, group by 8, having 9, many-to-many 8) | Chapters: 00:13:35 Keys, 00:26:35 Subqueries, 00:55:47 Joins, 01:30:29 Groups. Window functions are not in this lecture. Lecture 4 "Viewing" (jZwGVuA8PMI, 1:22:26) has CTEs (00:38:49) and partitioning (00:44:28). |
| 3 | CS50 SQL - Lecture 5 - Optimizing | CS50 (Harvard; Carter Zenke) | https://www.youtube.com/watch?v=qa5-mKVSQHQ | 1:28:52 | 2023-10-01 | Concept deep dive (lecture) | Entry–Intermediate | Free | Indexes, query plans, covering indexes, B-trees, transactions, ACID, race conditions and locks in one approachable lecture. | A, T (11 chapters), **C** (transcript: index 208, transaction 89, lock 35, query plan 15, covering 14; ACID passage read: atomicity, consistency, isolation, durability defined correctly) | SQLite-specific (EXPLAIN QUERY PLAN, VACUUM, SQLite locking). Isolation levels are **not** covered: 0 mentions of read committed, serializable or dirty reads. Chapters: 00:12:00 Indexes, 00:59:49 Transactions, 01:16:07 Race Conditions. |
| 4 | "Transactions: myths, surprises and opportunities" by Martin Kleppmann | Strange Loop Conference (Martin Kleppmann) | https://www.youtube.com/watch?v=5ZjhNTM8XU8 | 0:41:08 | 2015-09-27 | Engineering deep dive (talk) | Intermediate | Free | Author of *Designing Data-Intensive Applications* on what ACID really guarantees and isolation levels. | A, T (description), **C** (transcript: isolation 30, serializ- 23, read committed 9, snapshot 11, repeatable read 4, dirty 4, atomic 16; opening confirms speaker and topic) | 2015, but the concepts are stable. Fills the isolation-level gap left by #3. Some NoSQL/"new databases" remarks are dated. |

Considered and not chosen as the primary picks:
- freeCodeCamp "SQL Tutorial - Full Database Course for Beginners", https://www.youtube.com/watch?v=HXV3zeQKqGY, 4:20:39, 2018-07-02, MySQL. A, T. Long and no description chapters, so CS50 SQL is the better choice.
- freeCodeCamp re-upload "Harvard CS50's Intro to Databases with SQL – Full University Course", https://www.youtube.com/watch?v=WXk7yDqsKxs, 11:08:48, 2025-10-09. A. It duplicates the CS50 playlist in one 11-hour file. Use the official per-lecture videos instead.
- Full playlist: "CS50's Introduction to Databases with SQL", https://www.youtube.com/playlist?list=PLhQjrBD2T382v1MBjNOhPu9SiJ1fsD4C0 (CS50, 8 videos). A. Lecture 6 "Scaling" (jXbXGkgT2Xg, 2:09:29) covers replication, sharding, SQL injection and prepared statements by chapter.

## PRIORITY 2: Distributed systems (advanced Backend)

Recommended Watch section: 1 (quick start) → 2 (structured series) → 3 (one concrete algorithm) → 4 (university course, for depth). Use 5 as an alternative overview.

| # | Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Distributed Systems 1.1: Introduction | Martin Kleppmann (University of Cambridge course) | https://www.youtube.com/watch?v=UEAMfLPZZhE | 0:14:35 | 2020-10-28 | Quick explanation | Intermediate | Free | Short, precise opening: what a distributed system is and why (inherent distribution, reliability, performance). | A, T (description links Cambridge lecture notes PDF), **C** (transcript: opening, middle and reliability passage read; "distributed system" 38, network 20, concurrency 10) | Cambridge undergraduate lecture. Mentions Cambridge course logistics briefly. Free lecture notes: cl.cam.ac.uk/teaching/2122/ConcDisSys/dist-sys-notes.pdf. |
| 2 | Distributed Systems lecture series (playlist) | Martin Kleppmann | https://www.youtube.com/playlist?list=PLeKd45zvjcDFUEv_ohr_HdUFe97RItdiB | 23 videos (each 8–39 min; all A-verified individually) | 2020-10-28 to 2021-10-13 | Structured course/playlist | Intermediate–Advanced | Free | Best free structured treatment: RPC, failures, clocks, broadcast, replication, quorums, consensus, 2PC, linearizability, eventual consistency. | A (all 23 videos: titles, durations, captions), T (titles map to the lecture notes) | Short videos make it easy to link exact topics: 5.1 Replication (mBUCF1WGI_I, 25:20), 5.2 Quorums (uNxl3BFcKSA, 9:36), 7.1 Two-phase commit (-_rdWB9hN1c, 18:44), 7.2 Linearizability (noUNH3jDLC0, 18:43), 7.3 Eventual consistency (9uCP3qHNbWw, 14:58). |
| 3 | Distributed Systems 6.2: Raft | Martin Kleppmann | https://www.youtube.com/watch?v=uXEYuDwm7e4 | 0:38:08 | 2021-10-13 | Concept deep dive | Advanced | Free | Walks through the whole Raft algorithm: terms, elections, log replication, commit, with pseudocode. | A, T, **C** (transcript: opening states it walks through the entire Raft algorithm; log 206, term 109, leader 83, follower 66, candidate 55, commit 44, election 18) | The speaker himself calls it the course's most complex algorithm. Watch 6.1 Consensus (rN6ma561tak, 18:14) first. |
| 4 | Lecture 1: Introduction (MIT 6.824 Spring 2020) and playlist | MIT 6.824: Distributed Systems (Robert Morris) | https://www.youtube.com/watch?v=cQP8WApzIQQ · playlist https://www.youtube.com/playlist?list=PLrw6a1wE39_tb2fErI4-WkMbsvGQk9_UB | 1:19:35 (L1); playlist 20 videos | 2020-02-06 | Structured course/playlist | Advanced | Free | MIT's graduate course: paper-driven lectures (MapReduce, GFS, primary-backup, Raft) explain how real systems handle faults. | A (L1–L5 and playlist), T, **C** for L1 (transcript: defines distributed systems, then MapReduce; mapreduce 66, fault tolerance 19, consistency 14, replication 18, GFS 23) | 2020 is the latest official recording. The current course (6.5840, Spring 2026 site) lists no lecture videos. L1 has a lot of lab/course logistics ("lab" 60 mentions). Assumes the assigned papers are read. Later lectures: L3 GFS (EpIgvowZr00), L4 Primary-Backup (M_teob23ZzY), L5 Go, Threads, and Raft (UzzcUS2OHqo). |
| 5 | Distributed Systems in One Lesson by Tim Berglund | Devoxx Poland (Tim Berglund) | https://www.youtube.com/watch?v=Y6Ev8GIlbxc | 0:49:00 | 2017-08-01 | Engineering deep dive (talk) | Intermediate | Free | Practical tour of distributed storage, computation and messaging: replication, sharding, consistent hashing, CAP. | A, T (description), **C** (transcript: partition 18, kafka 21, spark 19, hadoop 14, cassandra 10, shard 9, consistency 13, CAP theorem 3) | Tool examples date from 2017 (Hadoop, Spark, Cassandra, Kafka). The speaker worked at Confluent (Kafka), so Kafka gets extra weight. Concepts still apply. Optional alternative to #1–#3. |

Also verified as a database-side bridge: CMU "#22 - Distributed Database Architectures ✸ DataStax Database Talk", https://www.youtube.com/watch?v=o7bjRUcDMx0, 1:23:02, 2024-11-21. A, T. Includes a sponsor "flash talk".

---

## Other topics (best 1–2)

### Programming fundamentals (absolute beginner)
| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| CS50x - Lecture 0 - Scratch (and "CS50x Lectures" playlist) | CS50 (Harvard; David J. Malan) | https://www.youtube.com/watch?v=UuIEbpQms8o · playlist https://www.youtube.com/playlist?list=PLhQjrBD2T380hlTqAU8HfvVepCcjCqTg6 | 2:00:53; playlist 13 videos | 2025-12-31 | Structured course/playlist | Entry | Free | The most credible free start: binary, algorithms, abstraction, then C, Python, SQL, web. | A, T (chapters; linked from cs50.harvard.edu/x/2026 week 0) | CS50x 2026 edition. Lecture 0 opens with a section on AI (00:02:24). Long lectures. |

### Python
| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| Python for Beginners – Full Course [Programming Tutorial] | freeCodeCamp.org (Beau Carnes) | https://www.youtube.com/watch?v=eWRfhZUzrAc | 4:39:59 | 2022-08-09 | Structured course | Entry | Free | Recent, project-based introduction to core Python from a reputable free educator. | A, T (description) | No description chapters extracted. Alternative: Programming with Mosh "Python Full Course for Beginners", _uQrJ0TkZlc, 6:14:07, 2019-02-18, 25 chapters (A, T). |

### Java
| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| Java Full Course for Beginners | Programming with Mosh | https://www.youtube.com/watch?v=eIrMbAQSU34 | 2:30:48 | 2019-07-15 | Structured course | Entry | Free | Concise, well-chaptered core Java: types, control flow, how Java code executes. | A, T (chapters) | 2019: predates records, var patterns and other modern Java features. Description promotes the author's paid course. Bro Code "Java Full Course for free" (xk4_1vDrzzo, 12:00:00) is too long. |

### C# / .NET
| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| C# for Beginners (playlist) | dotnet (official Microsoft .NET) | https://www.youtube.com/playlist?list=PLdo4fOcmZ0oULFjxrOagaERVAMbmG20Xe | 19 videos (first: "What is C#? [Pt 1]", 1:43) | 2023-11-10 (first video) | Structured course/playlist | Entry | Free | Official, current, short episodes; linked from Microsoft's dotnet/beginner-series repository. | A (playlist + first video), T (aka.ms/dotnet/beginnervideos/youtube/csharp redirects here) | Episodes are short. Links to a Microsoft certification in the description. Older alternative: freeCodeCamp GhQdlIFylQ8 (4:31:08, 2018). |

### JavaScript
| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| Learn JavaScript - Full Course for Beginners | freeCodeCamp.org (Beau Carnes) | https://www.youtube.com/watch?v=PkZNo7MFNFg | 3:26:43 | 2018-12-10 | Structured course | Entry | Free | Fully chaptered, 134-part basics course; easy to link exact concepts. | A, T (chapters) | 2018, covers ES6 but not later features. |
| What the heck is the event loop anyway? | JSConf (Philip Roberts) | https://www.youtube.com/watch?v=8aGhZQkoFbQ | 0:26:52 | 2014-10-09 | Concept deep dive (talk) | Intermediate | Free | The standard explanation of call stack, callbacks and the event loop; a common interview topic. | A, T (description) | Predates promises/microtask discussion. Add a microtask note in the product. |

### TypeScript
| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| TypeScript Tutorial for Beginners | Programming with Mosh | https://www.youtube.com/watch?v=d56mG7DezGs | 1:04:28 | 2022-05-23 | Structured course | Entry | Free | One-hour, chaptered introduction to types, compiler setup and core features. | A, T (chapters) | Promotes the paid full course. Quick primer: Fireship "TypeScript in 100 Seconds", zQnBQ4tB3ZA, 2:25 (A). |

### Go
| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| Go Programming – Golang Course with Bonus Projects | freeCodeCamp.org (Lane Wagner, Boot.dev) | https://www.youtube.com/watch?v=un6ZyFkqFKo | 9:32:47 | 2023-05-11 | Structured course | Entry–Intermediate | Free | Recent, chaptered course on idiomatic Go: structs, interfaces, errors, concurrency. | A, T (chapters) | Long. Author runs a paid platform. Link chapters. |
| Google I/O 2012 - Go Concurrency Patterns | Google for Developers (Rob Pike) | https://www.youtube.com/watch?v=f6kdp27TYZs | 0:51:27 | 2012-07-02 | Engineering deep dive (talk) | Intermediate | Free | Go's co-creator on goroutines and channels patterns; still idiomatic. | A, T (title/official channel) | Old, but the patterns are unchanged. |

### C
| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| CS50x - Lecture 1 - C | CS50 (Harvard) | https://www.youtube.com/watch?v=SlqjA04_dpk | 2:30:18 | 2025-12-31 | Structured course (lecture) | Entry | Free | Current, carefully taught C introduction; CS50 Lectures 2–5 continue with arrays, memory and data structures. | A, T (chapters) | Uses CS50's helper library (cs50.h). Alternative: freeCodeCamp KJgsSFOSQv0 (3:46:13, 2018). |

### C++ (beyond the existing CppCon talk)
| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| C++ Tutorial for Beginners - Full Course | freeCodeCamp.org (Mike Dane) | https://www.youtube.com/watch?v=vLnPwxZdW4Y | 4:01:18 | 2018-08-24 | Structured course | Entry | Free | Basic syntax only; acceptable fallback. | A, T (description) | **Weak pick.** Pre-C++20, no modern idioms (RAII, smart pointers, move semantics depth). See Gaps. |

### Data structures and algorithms concepts
| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| Data Structures Easy to Advanced Course - Full Tutorial from a Google Engineer | freeCodeCamp.org (William Fiset) | https://www.youtube.com/watch?v=RBSGKlAvoiM | 8:03:17 | 2019-09-19 | Structured course | Entry–Intermediate | Free | Animated, rigorous coverage of arrays to union-find, trees, heaps and hash tables. | A, T (description) | Long. No description chapters were extracted, so the course cannot be deep-linked from this record. |
| Algorithms (playlist) / "1. Introduction to Algorithms" | Abdul Bari | https://www.youtube.com/playlist?list=PLDN4rrl48XKpZkf03iYFl-O29szjTrs_O · first video https://www.youtube.com/watch?v=0IAPZzGSbME | first video 0:11:48; playlist count not reported | 2018-01-18 | Structured course/playlist | Intermediate | Free | Clear whiteboard explanations of analysis, divide and conquer, greedy, DP and graphs. | A (first video; playlist page reachable but channel/count not parsed), T | Academic in places. Link specific videos rather than the whole list. Heavier alternative: MIT 6.006 Spring 2020 playlist PLUl4u3cNGP63EdVPNLG3ToM6LaEUuStEY (MIT OpenCourseWare, 32 videos; L1 ZA-tUyM_y7s, 45:38). |

### Big-O
| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| Big-O Notation - For Coding Interviews | NeetCode | https://www.youtube.com/watch?v=BgLTDT03QtU | 0:20:37 | 2022-10-10 | Concept deep dive | Entry | Free | Interview-focused Big-O with common complexities and examples; 13 chapters. | A, T (chapters) | Just over 20 minutes. |
| Big O Notation | HackerRank (Gayle Laakmann McDowell) | https://www.youtube.com/watch?v=v4cd1O4zkGw | 0:08:36 | 2016-09-27 | Quick explanation | Entry | Free | The *Cracking the Coding Interview* author on how to reason about runtime. | A, T (description) | Old but stable. |

### OOP, SOLID and design patterns
| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| Design Patterns in Object Oriented Programming (playlist) | Christopher Okhravi | https://www.youtube.com/playlist?list=PLrhzvIcii6GNjpARdnO4ueTUAVR9eMBpc | 18 videos (ep 1 Strategy, 35:11, 2016-12-28) | 2016– | Structured course/playlist | Intermediate | Free | Thorough, well-regarded walkthrough of GoF patterns with design reasoning. | A (playlist + ep 1), T | Episodes are long (30+ min). Follows *Head First Design Patterns*. No verified official SOLID video (see Gaps). |

### Low-level design
No credible free mock LLD interview was verified. See Gaps. Use the design-patterns playlist above plus the existing written LLD resources.

### Git and Linux/command line
| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| Lecture 6: Version Control (git) (2020) | Missing Semester (MIT) | https://www.youtube.com/watch?v=2sjqTHE0zok | 1:24:59 | 2020-02-01 | Concept deep dive (lecture) | Entry–Intermediate | Free | Explains Git's data model (snapshots, commits, refs), so commands make sense. | A, T (description links lecture notes) | Quick primer: Fireship "Git Explained in 100 Seconds", hwP7WQkmECE, 1:57 (A). |
| Lecture 1: Course Overview + The Shell (2020) | Missing Semester (MIT) | https://www.youtube.com/watch?v=Z56Jmr9Z34Q | 0:48:16 | 2020-02-01 | Practical walkthrough (lecture) | Entry | Free | Practical shell basics from MIT's tools course, with notes and exercises. | A, T (description) | Later lectures cover shell tools, scripting and the command-line environment. Long alternative: freeCodeCamp/Colt Steele ZtqBQ68cfJc (5:00:16, 2021). |

### Operating systems (processes, threads, memory, concurrency)
| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| Operating Systems: Crash Course Computer Science #18 | CrashCourse (Carrie Anne Philbin) | https://www.youtube.com/watch?v=26QPDBe-NB8 | 0:13:35 | 2017-06-28 | Quick explanation | Entry | Free | Accurate, compact overview: multitasking, virtual memory, memory protection, kernels. | A, T (title/series) | Historical framing. Not interview depth. |
| FANG Interview Question \| Process vs Thread | ByteByteGo | https://www.youtube.com/watch?v=4rLW7zg21gI | 0:03:50 | 2022-12-15 | Quick explanation | Entry | Free | Short answer to a very common interview question. | A, T (title) | Description is newsletter/book promotion. |

### Networking (TCP/IP, DNS, HTTP, TLS)
| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| The Internet: Crash Course Computer Science #29 | CrashCourse | https://www.youtube.com/watch?v=AEaKrq3SpW8 | 0:11:58 | 2017-09-20 | Quick explanation | Entry | Free | IP, TCP/UDP, DNS and the layered model in 12 minutes. | A, T (title/series) | Precede with #28 Computer Networks (3QhU9jd03a0, 12:19). |
| Everything You Need to Know About DNS: Crash Course System Design #4 | ByteByteGo | https://www.youtube.com/watch?v=27r4Bzuj5NQ | 0:05:45 | 2023-03-14 | Quick explanation | Entry | Free | Resolver, root, TLD and authoritative servers plus caching, animated and concise. | A, T (title) | Also: "SSL, TLS, HTTPS Explained", j9QmMEWmcfo, 5:54, 2022-12-08 (A, T). Descriptions promote newsletter/books. |

### HTTP and REST APIs; API design
| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| What Is REST API? Examples And How To Use It: Crash Course System Design #3 | ByteByteGo | https://www.youtube.com/watch?v=-mN3VyJuCjM | 0:05:21 | 2022-08-24 | Quick explanation | Entry | Free | Resources, HTTP verbs, status codes, statelessness and pagination in five minutes. | A, T (title) | Depth: Traversy Media "HTTP Crash Course & Exploration", iYM2zFP3Zn0, 38:30, 2019 (A). |
| How To Design A Good API and Why it Matters | Google TechTalks (Joshua Bloch) | https://www.youtube.com/watch?v=aAb7hSCtvGw | 1:00:19 | 2007-10-08 | Engineering deep dive (talk) | Intermediate | Free | Classic, still-cited principles of API design from the author of *Effective Java*. | A, T (title) | 2007, Java-library focus rather than HTTP APIs. Principles transfer. Low video quality likely (not checked). |

### Authentication and authorization
| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| OAuth 2.0 and OpenID Connect (in plain English) | OktaDev (Nate Barbettini) | https://www.youtube.com/watch?v=996OiexHze0 | 1:02:17 | 2018-02-05 | Concept deep dive (talk) | Intermediate | Free | The clearest explanation of OAuth flows versus OIDC identity. | A, T (description) | **Description itself warns** content is partly out of date, mainly the Implicit Flow. Pair with a note: use Authorization Code + PKCE. Vendor channel. Description promotes a course and book. |
| Session vs Token Authentication in 100 Seconds | Fireship | https://www.youtube.com/watch?v=UBUNrFtufWo | 0:02:18 | 2020-10-29 | Quick explanation | Entry | Free | Fast contrast of server sessions and JWT tokens. | A, T (title) | Very brief. Alternatives: ByteByteGo "OAuth 2 Explained In Simple Terms", ZV5yTm4pT8g, 4:32, 2023. Web Dev Simplified "What Is JWT…", 7Q17ubqLfaM, 14:53, 2019 (both A). |

### Backend framework walkthroughs
| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| Building web applications in Java with Spring Boot 3 – Tutorial | freeCodeCamp.org (Dan Vega, Spring developer advocate) | https://www.youtube.com/watch?v=31KTdfRH6nY | 3:30:40 | 2024-03-18 | Practical walkthrough | Entry–Intermediate | Free | Current Spring Boot 3 by a Spring developer advocate. | A, T (description; freeCodeCamp article 2024-03-19) | Long. No description chapters extracted. |
| Back-end Web Development with .NET for Beginners (playlist) | dotnet (official) | https://www.youtube.com/playlist?list=PLdo4fOcmZ0oWunQnm3WnZxJrseIw2zSAk | 9 videos (first "Introduction to APIs with .NET [Pt 1]", 2:30, 2024-02-01) | 2024 | Structured course/playlist | Entry | Free | Official ASP.NET Core Web API series, short episodes. | A, T (aka.ms/dotnet/beginnervideos/youtube/webapi) | Brief episodes. FastAPI option: freeCodeCamp "FastAPI Course for Beginners", tLKKmouUams, 1:04:33, 2021-08-12 (A). Older FastAPI, check against current docs. |

### Testing and debugging
| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| Python Tutorial: Unit Testing Your Code with the unittest Module | Corey Schafer | https://www.youtube.com/watch?v=6tNS--WetLI | 0:39:12 | 2017-08-16 | Practical walkthrough | Entry | Free | Clear hands-on unit testing: assertions, setUp/tearDown, mocking. | A, T (title) | unittest, not pytest. 2017, but the API is stable. |
| TDD, Where Did It All Go Wrong (Ian Cooper) | DevTernity Conference | https://www.youtube.com/watch?v=EZ05e7EMOLM | 1:03:55 | 2017-12-20 | Engineering deep dive (talk) | Intermediate | Free | Widely cited talk on testing behaviour, not implementation. | A, T (description) | Opinionated. Conference description promotes events. Debugging: see Gaps. |

### Docker and deployment basics
| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| Docker Crash Course for Absolute Beginners [NEW] | TechWorld with Nana | https://www.youtube.com/watch?v=pg19Z8LL06w | 1:07:39 | 2023-02-15 | Practical walkthrough | Entry | Free | Recent, chaptered: images, containers, Dockerfile, registries, compose. | A, T (18 chapters) | Description promotes paid courses. Primer: Fireship "Docker in 100 Seconds", Gjnup-PuquQ, 2:07 (A). Older 3-hour course: 3c-iBn73dDE (2020). |

### Concurrency and async programming
| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| Python Threading Tutorial: Run Code Concurrently Using the Threading Module | Corey Schafer | https://www.youtube.com/watch?v=IEEhzQoKtQU | 0:36:05 | 2019-09-12 | Practical walkthrough | Entry–Intermediate | Free | Practical threads and ThreadPoolExecutor, with I/O- vs CPU-bound reasoning. | A, T (title) | Pre-free-threaded Python (GIL behaviour is changing in 3.13+). |
| What the heck is the event loop anyway? / Go Concurrency Patterns | (see JavaScript and Go above) | | | | | | | Language-specific async models. | | Listed once above. |

### Database internals and query optimization
| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| CMU Intro to Database Systems (15-445/645 - Fall 2024) (playlist) | CMU Database Group (Andy Pavlo) | https://www.youtube.com/playlist?list=PLSE8ODhjZXjYDBpQnSymaectKjxCy6BYq | 26 videos | 2024-08 to 2024-12 | Structured course/playlist | Advanced | Free | The definitive free database-internals course; link single lectures. | A (playlist), T (course schedule maps each lecture) | Picks: #08 Tree Indexes: B+Trees (scUtG_6M_lU, 1:22:14, 2024-09-23). #15 Query Planning & Optimization (X8EHO8VLeG0, 1:21:18). #16 Concurrency Control Theory (4y656idl8ZU, 1:27:09). #19 MVCC (niLwbfE3V9Q, 1:27:07). All A, T. Some lectures end with a sponsor "Database Flash Talk". Beyond most interview needs. |

### Caching and message queues
| Title | Channel/educator | URL | Duration | Uploaded | Type | Level | Access | Why recommended (≤20 words) | Verification | Notes/caveats |
|---|---|---|---|---|---|---|---|---|---|---|
| Cache Systems Every Developer Should Know | ByteByteGo | https://www.youtube.com/watch?v=dGAgxozNWFE | 0:05:48 | 2023-04-04 | Quick explanation | Entry | Free | Cache layers from CPU to CDN to database, in one diagram. | A, T (title) | Follow with "Caching Pitfalls Every Developer Should Know", wh98s0XhMmQ, 6:40, 2024-03-07 (A): stampede, penetration, avalanche. |
| Kafka in 100 Seconds | Fireship | https://www.youtube.com/watch?v=uvb00oaa3k8 | 0:02:34 | 2023-01-10 | Quick explanation | Entry | Free | Minimal orientation to topics, partitions and consumers. | A, T (title) | Too brief to stand alone. See Gaps for message queues. |

---

## Gaps (no sufficiently credible free video verified; do not fill with weak material)

- **Low-level design mock interview.** No free, credible recorded LLD mock (interviewer plus candidate, current) was found and verified. Searches returned paid mock services and written walkthroughs. Keep LLD as written resources plus the design-patterns playlist.
- **SOLID.** The only well-known talk found (Bob Martin) is an unofficial re-upload. It was excluded. No official SOLID explainer was verified.
- **Modern C++ (C++17/20) concepts.** Only a 2018 basic-syntax course was verified. A CppCon "Back to Basics" talk on the official CppCon channel would fit but was not verified in this pass.
- **Message queues and delivery semantics** (at-least-once, idempotency, ordering, RabbitMQ vs Kafka). Only a 2.5-minute primer was verified. Kleppmann 4.2/4.3 broadcast lectures are related but not a substitute.
- **Debugging** (debugger use, systematic debugging). Nothing credible and language-neutral was verified.
- **Operating systems at interview depth** (scheduling, virtual memory, synchronization). Only short overviews were verified. University series exist (e.g. Waterloo CS350, IIT Delhi), but none were metadata-verified here.
- **Java concurrency and modern Java (17/21).** Not verified. The Java pick is 2019.
- **Current MIT 6.5840 recordings.** The course site (Spring 2026) lists no videos. 2020 is the latest official set.

## Limitations

- No video was watched. C-level rows rest on auto-generated English captions, read as the opening, one or two passages and whole-transcript term counts. C does not cover every claim or the accuracy of every statement.
- Direct caption fetching (watch-page `captionTracks` baseUrl) returned empty bodies. C-level checks needed the browser-player method, so only the nine priority-topic videos were taken to C. Everything else is A and T.
- T relies on titles, descriptions and description chapters. Where a video has no chapters, the coverage claim is only as good as its title and description.
- Durations, dates and availability are as of 2026-11-28. Videos can be removed, made private or re-edited. Re-check links before each release (maintenance policy).
- Several channels (ByteByteGo, Mosh, TechWorld with Nana, Okta, Boot.dev) promote paid products in descriptions. The videos themselves are free and need no account, but YouTube may show ads.
- The playlist count for Abdul Bari's "Algorithms" list was not parsed. Only its first video was verified.
- Selection reflects one automated research pass. None of this is human expert review. Each pick needs qualified human review before it appears in the product.
