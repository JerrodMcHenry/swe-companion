# LP3 verification: foundations topics (2026-11-28)

Internal evidence for eight topics: `data-structures-algorithms`, `oop-solid`, `git-version-control`, `linux-command-line`, `operating-systems`, `networking`, `testing` and `debugging`. Resource records live in `content/library/foundations.ts` (55 records). This group owns the shared ids `missing-semester-shell`, `missing-semester-git` and `ostep`.

## Method

- **Videos.** Every video and playlist was checked with `ytmeta.py` on 2026-11-28 for title, channel, duration, upload date and playability. Durations and counts are copied from that output. Levels: **A** means metadata was verified. **T** means the topic was verified from the description, its chapter list or a course page. **C** means auto-captions were sampled. For C, the video was loaded muted in a new Chrome tab and its English captions were turned on. The player's own `timedtext` request was then re-read as json3 in the page. Ad transcripts were discarded after checking `v=`. The record keeps the opening, a mid passage and topic-term counts. No video was watched in full. C is not a check of technical accuracy.
- **Web pages.** Pages were fetched with curl using a browser User-Agent, and the page text was searched for the promised material (**Content**). Cloudflare returns 403 to scripts, so its page was read in Chrome instead.
- **Duplicates.** Every URL was checked against all of `content/`. A scratch script reran the `learning.ts` topic checks on these eight topics: ids, Watch kinds, free route, start picks, interview links, unused records, durations, a note length of 30 words or fewer, duplicate library URLs and URLs defined elsewhere. All passed, and the script was then deleted. `npx tsc --noEmit` passes. The topics are not yet listed in `content/learning.ts`, which this group does not edit.
- Two URLs also appear as answer `source` links inside `content/questions/*.ts`, which the build does not check: `tih-recursion` (data-structures-algorithms.ts) and `chrome-devtools-debug-js` (javascript.ts). `tih-coding-techniques` was dropped because `content/career-guides/performing-in-interviews.ts` already lists it as a resource. That guide is linked from the DSA topic instead.
- No human expert review has happened.

## 1. data-structures-algorithms

| Resource (id) | URL | Verified | Notes |
|---|---|---|---|
| Video: CS50x 2026 Lecture 3 Algorithms (`cs50x-lecture-3`) | https://www.youtube.com/watch?v=6Svu_ae5ebk | A, T (17 chapters: linear and binary search, running time, selection, bubble and merge sort, recursion) | 1:59:35, CS50, 2026-01-01. Linked from cs50.harvard.edu/x/2026/weeks/3. |
| Video: NeetCode Big-O (`neetcode-big-o`) | https://www.youtube.com/watch?v=BgLTDT03QtU | A, T (13 chapters, O(1) to O(n!)) | 20:37, 2022-10-10. Not used in problems.ts. |
| Video: Fiset Data Structures (`fiset-data-structures`) | https://www.youtube.com/watch?v=RBSGKlAvoiM | A, T (description chapters: arrays to hash tables at 0:00–5:45, then Fenwick, suffix arrays, AVL, indexed PQ) | 8:03:17, 2019. The topic tells users to stop after hash tables. |
| Video: Graph Algorithms for Technical Interviews (`fcc-graph-algorithms`) | https://www.youtube.com/watch?v=tWVWeAqZ0WU | A, T (chapters: graph basics, DFS/BFS, has path, components, shortest path, islands) | 2:12:18, 2021. |
| Video: Dynamic Programming (`fcc-dynamic-programming`) | https://www.youtube.com/watch?v=oBt53YbR9Kk | A, T (chapters: memoization recipe, tabulation recipe) | 5:10:02, 2020. |
| TIH Array cheatsheet (`tih-array`) | https://www.techinterviewhandbook.org/algorithms/array/ | Content (time complexity, corner cases, sliding window, two pointers, precomputation) | The page ends with paid course recommendations, as all TIH pages do. |
| TIH Recursion cheatsheet (`tih-recursion`) | https://www.techinterviewhandbook.org/algorithms/recursion/ | Content (base case 7, memoiz 2) | |
| VisuAlgo (`visualgo`) | https://visualgo.net/en | Content (links to sorting, list, heap, bst, hashtable, dfsbfs and recursion visualizations) | |

The five videos each cover different `know` items. No single start video is clearly best, so `start` is omitted. The Abdul Bari playlist (84 videos) and MIT 6.006 (32 videos) were not used: they are too long and too academic for this purpose. Jeff Erickson's *Algorithms* was not added as a book because it is not exceptional for interview-level needs. Pattern recognition is left to the in-app problem patterns and the Performing in interviews guide, and `howToUse` says so.

## 2. oop-solid

| Resource | URL | Verified | Notes |
|---|---|---|---|
| Video: OOP Simplified (`mosh-oop-simplified`) | https://www.youtube.com/watch?v=pTB0EiLXUC8 | A, T (description: four pillars) | 7:34, 2018. |
| Video: The Flaws of Inheritance (`codeaesthetic-inheritance`) | https://www.youtube.com/watch?v=hxGOiiR9ZKg | A, T (chapters: inheritance, composition, interfaces) | 10:00, 2022. |
| Video: SOLID Made Easy (`arjancodes-solid`) | https://www.youtube.com/watch?v=pTB30aXS77U | A, T (chapters for all five principles) | 19:09, 2021-04-23. Python. |
| Playlist: Design Patterns (`okhravi-design-patterns`) | https://www.youtube.com/playlist?list=PLrhzvIcii6GNjpARdnO4ueTUAVR9eMBpc | A (18 videos), T (ep 1 Strategy 35:11, ep 2 Observer 49:46, ep 3 Decorator 54:34, ep 4 Factory Method 27:20, ep 5 Abstract Factory 25:54) | Ep 8 Adapter (2PKQtcJjYvc, 26:36) was found by YouTube search with that episode title. Its place in the playlist is inferred from the numbering; the full playlist list could not be parsed. Episodes are long (2016–17). |
| Hello Interview LLD: OOP Concepts (`hi-lld-oop-concepts`) | https://www.hellointerview.com/learn/low-level-design/in-a-hurry/oop-concepts | Content (encapsulation 42, polymorphism 56, composition 28); page data `premium:false` | |
| Hello Interview LLD: Design Principles (`hi-lld-design-principles`) | https://www.hellointerview.com/learn/low-level-design/in-a-hurry/design-principles | Content (SOLID 20; Liskov, Interface Segregation and Dependency Inversion present); `premium:false` | |
| Hello Interview LLD: Design Patterns (`hi-lld-patterns`) | https://www.hellointerview.com/learn/low-level-design/in-a-hurry/patterns | Content (strategy 208, observer 368, factory 67, decorator 132, adapter 0); `premium:false` | Adapter comes only from Okhravi ep 8, and `howToUse` says so. |
| Elevator worked problem (`hi-lld-elevator`) | https://www.hellointerview.com/learn/low-level-design/problem-breakdowns/elevator | Content; `premium:false` | Parking lot, file system and other breakdowns are premium. |
| Connect Four worked problem (`hi-lld-connect-four`) | https://www.hellointerview.com/learn/low-level-design/problem-breakdowns/connect-four | Content; `premium:false` | |

Start picks: ArjanCodes for Watch, because it is a short, code-driven SOLID video and SOLID is the topic's hardest gap. Hello Interview OOP Concepts for Read. On the earlier SOLID gap: a credible free explainer from an established educator channel now fills it. Bob Martin's talk is still excluded because the only copies are re-uploads. Refactoring.Guru was not reused: its catalog URL is in questions.ts, and its individual pattern pages repeat the Hello Interview coverage.

## 3. git-version-control

| Resource | URL | Verified | Notes |
|---|---|---|---|
| Video: Missing Semester 2026 L5 (`missing-semester-git`) | https://www.youtube.com/watch?v=9K8lB61dl3Y | A, T (chapters: data model, snapshots, references, staging, branching and merging, remotes) | 1:09:32, uploaded 2026-02-19. Replaces the 2020 lecture. Lecture notes mention rebase and merge conflicts. |
| Pro Git 2nd ed. (`pro-git`) | https://git-scm.com/book/en/v2 | Content (ToC: 2 Git Basics, 3 Git Branching, 5 Distributed Git); page states "2nd Edition (2014)", Chacon and Straub, CC BY-NC-SA | |
| Atlassian Merging vs Rebasing (`atlassian-merge-vs-rebase`) | https://www.atlassian.com/git/tutorials/merging-vs-rebasing | Content (Golden Rule 8, interactive 23) | |
| How to Write a Git Commit Message (`beams-commit-messages`) | https://cbea.ms/git-commit/ | Content (imperative, 50 characters) | |
| Learn Git Branching (`learn-git-branching`) | https://learngitbranching.js.org/ | Status, JS app (title confirmed) | Prior research: Status. |
| GitHub Skills Introduction to GitHub (`github-skills-intro`) | https://github.com/skills/introduction-to-github | Content (branch, commit, pull request) | Needs a GitHub account. |

Start picks: the lecture (Watch), Pro Git (Read) and Learn Git Branching (Practice). Each is the standard first resource of its kind, and the other resources fill specific gaps. Only one video is listed, because no second free video adds anything beyond the lecture.

## 4. linux-command-line

| Resource | URL | Verified | Notes |
|---|---|---|---|
| Video: Missing Semester 2026 L1 (`missing-semester-shell`) | https://www.youtube.com/watch?v=MSgoeuMqUmU | A, T (chapters: navigating, what is available in the shell, the bash language); notes contain grep 10, sed 13, awk 10 | 1:14:43, 2026-01-18. |
| Video: Missing Semester 2026 L2 (`missing-semester-cli-env`) | https://www.youtube.com/watch?v=ccBGsPedE9Q | A, T (chapters: arguments, streams, environment variables, return codes, signals, remote machines, multiplexers, customizing); notes cover package managers (Homebrew, apt) and SSH (49) | 1:06:19, 2026-01-18. |
| Learning the Shell (`linuxcommand-learning-shell`) | https://linuxcommand.org/lc3_learning_the_shell.php | Content (lessons: navigation, manipulating files, I/O redirection, expansion, permissions, job control) | |
| Writing Shell Scripts (`linuxcommand-shell-scripts`) | https://linuxcommand.org/lc3_writing_shell_scripts.php | Content (script 15) | |
| OverTheWire Bandit (`overthewire-bandit`) | https://overthewire.org/wargames/bandit/ | Content (SSH, levels, aimed at beginners) | Framed as a security wargame. |
| Book: The Linux Command Line (`tlcl-book`) | https://linuxcommand.org/tlcl.php | Content (free PDF, Creative Commons, print edition for sale) | Edition and chapter numbers are omitted: the page lists several internet editions, and the PDF was not opened. |

Start picks: the L1 lecture, Learning the Shell and Bandit. Each is the clearest entry point of its kind.

## 5. operating-systems

| Resource | URL | Verified | Notes |
|---|---|---|---|
| Course: CS 537 Fall 2021 lecture videos (`remzi-cs537-lectures`) | https://pages.cs.wisc.edu/~remzi/Classes/537/Fall2021/Discussion/videos.html | Content (35 YouTube links, each labelled with its topic: virtualizing CPU, scheduling, MLFQ, paging, TLBs, swapping, threads, locks, CVs, semaphores, persistence, RAID, file systems, SSDs). Sampled videos are on the channel "Remzi Arpaci-Dusseau": Lecture 1 Part 1 ld2an9qDgFI 50:25, L2 P1 39:43, L3 P2 (intro to CPU scheduling) 25:49, L6 P1 (paging) 44:11, L10 P1/P2 41:14/28:14, L12 P1 (locks with OS support) 47:23, L12 P2 (intro to CVs) 20:50. **C** on Lecture 1 Part 1: the opening identifies CS537; counts across the transcript: operating system 13, virtualiz 14, memory 38, cpu 21, concurren 5, persisten 4. One ad transcript (v=fHX0Dek79JA) was discarded. | Recorded in class in 2021, by an OSTEP author. Lecture 1 has a stretch of microphone trouble. Two lectures are on Kaltura, not YouTube. Video titles are generic ("Lecture N: Part M"); the course page gives the topics. |
| Video: Lecture 10 Part 1, intro to threads (`remzi-threads-intro`) | https://www.youtube.com/watch?v=yHnJiUA20wk | A, T (course page: "intro to threads and concurrency"), **C** (thread 105, process 56, stack 31, address space 17, concurren 12, atomic 11, race 2). Part 2 (9-VYk6OTT-A, 28:14) also **C**: critical section 17, lock 71, race 7, atomic 6; mid passage defines critical section, race condition and making the update atomic | |
| Video: Crash Course CS #18 (`crashcourse-os`) | https://www.youtube.com/watch?v=26QPDBe-NB8 | A, T (title, series, description) | 13:35, 2017. Historical framing; for orientation only. |
| Book: OSTEP (`ostep`) | https://pages.cs.wisc.edu/~remzi/OSTEP/ | Content (version 1.10, Nov 2023; free chapter PDFs; ToC confirmed: 4 Processes, 5 Process API, 6 Direct Execution, 7 CPU Scheduling, 13 Address Spaces to 19 TLBs, 26 Concurrency and Threads to 32 Concurrency Bugs, 39 Files and Directories) | The chapter numbers in `howToUse` come from this ToC. |
| OSTEP homework (`ostep-homework`) | https://github.com/remzi-arpacidusseau/ostep-homework | Content (simulators, homework) | |

Start pick: the CS 537 lecture page for Watch, because the author's own recorded course follows the anchor book. This closes the earlier "no interview-depth OS video" gap. OSTEP is the Read start. Berkeley CS162 recordings were not used because no current official playlist was found in search. MIT 6.1810 (xv6) was left out as too advanced for this topic.

## 6. networking

| Resource | URL | Verified | Notes |
|---|---|---|---|
| Video: What happens when you type a URL (`bytebytego-url`) | https://www.youtube.com/watch?v=AlkDbnbv7dk | A, T (title only; the description is promotional) | 5:20, 2022. The note was kept generic because the steps were not caption-checked. |
| Course: Kurose and Ross online lectures (`kurose-ross-lectures`) | https://gaia.cs.umass.edu/kurose_ross/lectures.php | Content (chapter pages 1–8 link YouTube lectures); A on 19 videos from the "JimKurose" channel, including 1.4 Performance 13:55, 1.5 Layering 10:50, 2.2 HTTP parts 1–2, 2.4 DNS 19:08, 3.3 UDP 12:19, 3.5-1 TCP 14:19, 4.3 IP part 2 20:49 | Recorded 2022 for the 8th edition; the page says they are being updated for the 9th. |
| Video: SSL, TLS, HTTPS Explained (`bytebytego-tls`) | https://www.youtube.com/watch?v=j9QmMEWmcfo | A, **C** (TLS 19, handshake 6, public key 6, asymmetric 5, symmetric 10, certificate 3; mid passage describes the client key exchange with RSA "as an example since it is the easiest to understand") | 5:54, 2022. The RSA key exchange is TLS 1.2 style, and the note says TLS 1.3 removed it. One ad transcript (v=YHO72tPQEro) was discarded. |
| HPBN: Primer on Latency and Bandwidth (`hpbn-latency-bandwidth`) | https://hpbn.co/primer-on-latency-and-bandwidth/ | Content | Book first published 2013. |
| HPBN: Building Blocks of TCP (`hpbn-tcp`) | https://hpbn.co/building-blocks-of-tcp/ | Content (three-way handshake 11, slow-start 23, head-of-line 4) | |
| Cloudflare: What is DNS? (`cloudflare-dns`) | https://www.cloudflare.com/learning/dns/what-is-dns/ | Content, read in Chrome because curl gets a 403 (headings: how DNS works, 4 DNS servers, authoritative vs recursive, steps in a lookup, caching) | Vendor learning center. |
| Wireshark labs (`kurose-wireshark-labs`) | https://gaia.cs.umass.edu/kurose_ross/wireshark.php | Content (v9 labs; HTTP, DNS, TCP, TLS) | |

Start pick: only Read, the HPBN latency primer, because it is short and best explains the concept the other resources assume. No single video is clearly the best start. The HPBN TLS chapter was not used: it predates TLS 1.3, which it mentions only twice. `what-happens-when` was not reused because it is defined in questions.ts.

## 7. testing

| Resource | URL | Verified | Notes |
|---|---|---|---|
| Video: Missing Semester 2026 L9 Code Quality (`missing-semester-code-quality`) | https://www.youtube.com/watch?v=XBiLUNx84CQ | A, T (chapters: formatting, linting, testing 20:42, pre-commit hooks, continuous integration 42:02) | 1:15:14, 2026-02-19. |
| Video: TDD, Where Did It All Go Wrong (`cooper-tdd`) | https://www.youtube.com/watch?v=EZ05e7EMOLM | A, T (description) | 1:03:55, 2017. Opinionated. |
| SWE at Google ch. 11 Testing Overview (`swe-google-testing-overview`) | https://abseil.io/resources/swe-book/html/ch11.html | Content (h1 "Testing Overview", written by Adam Bender, edited by Tom Manshreck; test size 10, flaky 5, pyramid 2) | |
| SWE at Google ch. 13 Test Doubles (`swe-google-test-doubles`) | https://abseil.io/resources/swe-book/html/ch13.html | Content (fake 96, stub 56, mock 87) | The chapter author was not extracted, so `by` names the editors. |
| Testing Trophy (`dodds-testing-trophy`) | https://kentcdodds.com/blog/the-testing-trophy-and-testing-classifications | Content | |
| Gilded Rose kata (`gilded-rose-kata`) | https://github.com/emilybache/GildedRose-Refactoring-Kata | Content (many languages, tests, refactoring) | |
| Book: Effective Software Testing (`aniche-effective-testing`) | https://www.manning.com/books/effective-software-testing | Partial: the Manning page confirms the title, author, ISBN 9781633439931, publication on 2022-03-17, 328 pages, and a description naming specification-based and boundary testing | Paid. Chapter numbers are omitted because the ToC is not in static HTML. |

Start picks: the Missing Semester lecture (Watch) and SWE at Google ch. 11 (Read), as the broad, neutral overviews. Gap: no free resource was verified that teaches boundary and equivalence-class test design systematically. Only the paid Aniche book covers it, and `howToUse` says so. The topic presents general testing only and makes no claim of SDET preparation. The Practical Test Pyramid was not reused because it is defined in questions.ts.

## 8. debugging

| Resource | URL | Verified | Notes |
|---|---|---|---|
| Video: Missing Semester 2026 L4 Debugging and Profiling (`missing-semester-debugging`) | https://www.youtube.com/watch?v=8VYT9TcUmKs | A, T (chapters: debugging, record-replay, system call tracing, bpftrace, network debugging, sanitizers, Valgrind, AI for debugging, profiling) | 1:13:09, 2026-01-25. |
| Video: Getting Unstuck, scientific method (`taymor-scientific-debugging`) | https://www.youtube.com/watch?v=spwAyEn2VXs | A, T (description: adapt the scientific method to bugs and production incidents) | 32:55, Confreaks, RubyConf 2017. Ruby conference, but the method is language-neutral. Alternatives seen: Vaidehi Joshi, RubyConf 2021 (jlX5AN8_cIo, 30:59, A); Stuart Halloway, ClojureTV 2015 (FihU5JxmnBg, 49:09, A). |
| The Debugging Book: Introduction to Debugging (`debuggingbook-intro`) | https://www.debuggingbook.org/html/Intro_Debugging.html | Content (scientific method 8, hypothes 55, traceback 7, assert 71) | Andreas Zeller. Python. |
| Julia Evans: Some ways to get better at debugging (`jvns-debugging-skills`) | https://jvns.ca/blog/2022/08/30/a-way-to-categorize-debugging-skills/ | Content (learn the codebase, the system, your tools, strategies, get experience) | |
| Pro Git: Debugging with Git (`pro-git-debugging`) | https://git-scm.com/book/en/v2/Git-Tools-Debugging-with-Git | Content (bisect 25, blame 5) | |
| Chrome DevTools: Debug JavaScript (`chrome-devtools-debug-js`) | https://developer.chrome.com/docs/devtools/javascript | Content (headings: reproduce the bug, breakpoints, step through, check values, apply a fix) | Also an answer source in questions/javascript.ts. |
| Missing Semester debugging exercises (`missing-semester-debugging-exercises`) | https://missing.csail.mit.edu/2026/debugging-profiling/#exercises | Content (`id="exercises"`; merge sort bug to find with a debugger) | |

Start picks: Taymor (Watch) and Zeller (Read), because the method is the core skill and the Missing Semester lecture is tool-heavy. The prior research had a gap here ("no debugging video"); it is closed by the 2026 Missing Semester lecture and a credible conference talk. *Debugging* by David Agans was not added: debuggingrules.com mostly promotes the author's fiction, and the book's details were not confirmed.

## Gaps and limitations

- Boundary and equivalence-class test design has no verified free resource (see testing).
- Level C was reached for the OS start material (two CS 537 lectures and the threads intro) and the TLS video. Every other video is A and T only.
- The playlist position of Okhravi's Adapter episode is inferred. The ByteByteGo URL video's coverage is known from its title only.
- The CS 537 recordings are 2021 classroom captures with uneven audio. The Kurose videos follow the 8th edition.
- No book chapter numbers were taken from memory: Pro Git and OSTEP numbers come from their own ToC pages; TLCL and Aniche have none.
- No resource has had human expert review.
