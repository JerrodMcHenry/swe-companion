# Learning Paths — written resources, books, courses and practice

Research record, 2026-11-28. Internal evidence for the *proposed* optional Learning Paths. Nothing here is approved scope; CLAUDE.md still says SWE Companion is not a course or curriculum, so this record also argues where we should link rather than build (see Differentiation).

**Method.** Candidate URLs were fetched with curl (browser User-Agent) on 2026-11-28 and the page text searched for the promised material; PDFs were downloaded only to read their text streams (no binaries executed); GitHub READMEs and the roadmap.sh source were read raw. Book facts came from the publisher/author page where reachable, otherwise from web search results (O'Reilly returns 403 to scripts). No accounts were created or used.

**Verified column.** **Content** = promised material read on the page. **Partial** = page loads and the main claim confirmed, not every detail. **Status** = only reachability (or a JS-rendered page whose text could not be read). **Unverified** = bibliographic facts from prior knowledge, not re-checked this pass — confirm before publishing.

**Reuse.** Items marked **(existing)** are already in `content/questions.ts`, `content/problems.ts` or `content/resources.ts` and were verified in `research/phase-e/resource-problem-review.md` (2026-11-27); they are reused, not duplicated.

---

## PRIORITY 1 — Databases and SQL (entry-level Backend)

### Read

| Title | Author/org | URL | Kind | Access | Why (≤20 words) | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| PostgreSQL Tutorial (Part I), esp. 2 "The SQL Language" and 3.4 "Transactions" | PostgreSQL Global Development Group | https://www.postgresql.org/docs/current/tutorial.html | Docs | Free | Short official tutorial: tables, joins, aggregates, views, foreign keys, transactions — exactly the entry-level core. | Content | `current` now resolves to v19; fine for fundamentals. |
| Transaction Isolation (13.2) | PostgreSQL | https://www.postgresql.org/docs/current/transaction-iso.html | Docs | Free | Precise, readable definition of dirty/non-repeatable/phantom reads and the isolation levels. | Content | Postgres-specific behaviour (e.g. Read Uncommitted acts as Read Committed). |
| Use The Index, Luke — Anatomy of an Index **(existing)** + Chapter 11 Indexes | Markus Winand; PostgreSQL | https://use-the-index-luke.com/sql/anatomy · https://www.postgresql.org/docs/current/indexes.html | Article / Docs | Free | Developer-focused B-tree indexing; covers why a query uses (or ignores) an index. | Content | Use The Index, Luke is the free web edition of the paid book *SQL Performance Explained*. |

### Practice

| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| SQLBolt | SQLBolt | https://sqlbolt.com/ | Exercise | Free, no account | 18 in-browser lessons (SELECT → joins → aggregates → INSERT/UPDATE/DELETE → CREATE/ALTER/DROP). Best first hour. | Content | Basic only; no window functions. |
| PostgreSQL Exercises **(existing)** | Alisdair Owens | https://pgexercises.com/ | Exercise | Free, no account | Real Postgres against one schema: joins, modifying data, aggregates (incl. window functions), dates, recursive. | Content | Window functions sit inside "Aggregates". |
| LeetCode — SQL 50 **(existing)** | LeetCode | https://leetcode.com/studyplan/top-sql-50/ | Exercise | Free account | Interview-shaped SQL problems; ~32 Easy / 17 Medium / 1 Hard. | Content (prior review) | Some editorials Premium; not needed. |
| SQL Murder Mystery (optional) | Northwestern Knight Lab | https://mystery.knightlab.com/ | Exercise | Free | One self-contained investigation that forces multi-table joins; good confidence builder. | Content | Single puzzle; not interview-shaped. |
| Small project: add a Postgres schema with constraints, indexes and a transaction to your own API | Editorial | — | Project | Free | Demonstrates schema design and transactions in a portfolio project; pairs with the backend framework tutorials below. | — | Editorial suggestion, not a linked resource. |

### Books & courses (optional)

| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| CMU 15-445/645 Intro to Database Systems (Fall 2025, archived) | Carnegie Mellon (Andy Pavlo et al.) | https://15445.courses.cs.cmu.edu/fall2025/ | Course | Free (videos, slides, notes); projects autograded free on Gradescope for non-CMU students | Best free database-internals course; lectures on indexes, joins, query execution, concurrency control, recovery. | Content | Internals, not entry-level SQL; use lectures selectively. Fall 2026 is in progress (`/fall2026/`). BusTub projects: do not publish solutions (repo README). |
| *Designing Data-Intensive Applications*, 2nd ed. | Martin Kleppmann & Chris Riccomini (O'Reilly, Feb/Mar 2026) | https://dataintensive.net/ | Book | Paid | Ch. 3 Data Models and Query Languages, ch. 4 Storage and Retrieval, ch. 8 Transactions. | Partial | 2nd edition published (Kleppmann's 2026-03-24 post; ISBN 9781098119065). Chapter numbers from O'Reilly page snippets via search — confirm against the ToC. dataintensive.net itself does not yet mention the 2nd edition. |
| *Select Star SQL* (alternative to SQLBolt) | Zi Chong Kao | https://selectstarsql.com/ | Book (interactive) | Free, no registration | Interactive book on a real dataset; good for learners who prefer narrative. | Content | Redundant with SQLBolt — list one, not both. |

---

## PRIORITY 2 — Distributed systems (advanced Backend)

### Read

| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| Distributed Systems lecture notes (Cambridge, Concurrent and Distributed Systems) | Martin Kleppmann | https://www.cl.cam.ac.uk/teaching/2122/ConcDisSys/dist-sys-notes.pdf | Article (lecture notes, PDF) | Free | ~90 pages: two generals, Byzantine, clocks (Lamport/vector), broadcast, quorums, Raft, 2PC, linearizability, eventual consistency. | Content | PDF text read: ToC sections confirmed. University course notes — present as a reference, not an assignment. |
| Notes on Distributed Systems for Young Bloods | Jeff Hodges | https://www.somethingsimilar.com/2013/01/14/notes-on-distributed-systems-for-young-bloods/ | Article | Free | Short, practical failure-mode intuition (partial failure, backpressure, metrics) before theory. | Content | 2013; principles still valid. |
| Timeouts, retries and backoff with jitter (Amazon Builders' Library) | Marc Brooker / AWS | https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter | Article | Free | How a real large system handles transient failure; directly usable in system design answers. | Content | Builders' Library moved from aws.amazon.com/builders-library to AWS Builder Center (old URL redirects). |
| Consistency models map (supporting reference) | Jepsen (Kyle Kingsbury) | https://jepsen.io/consistency | Docs | Free | Clear definitions of linearizable, serializable, causal etc., with a hierarchy diagram. | Content | Reference, not reading order. |

### Practice

| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| Gossip Glomers (Fly.io distributed systems challenge) | Fly.io + Jepsen Maelstrom | https://fly.io/dist-sys/ | Exercise | Free | Six progressive challenges (echo, unique IDs, broadcast, grow-only counter, Kafka-style log, transactions) tested under partitions. | Content | Go examples; any language works. Needs local Maelstrom (Java/JVM). |
| MIT 6.5840 Distributed Systems labs (MapReduce, Raft, fault-tolerant KV, sharded KV) | MIT PDOS | https://pdos.csail.mit.edu/6.824/ | Lab | Free (public lab handouts) | The canonical hands-on Raft implementation; serious portfolio signal. | Partial | Spring 2026 site; heavy time cost (weeks). Do not publish solutions. Go only. |
| The Secret Lives of Data — Raft | Ben Johnson | https://thesecretlivesofdata.com/raft/ | Exercise (interactive visual) | Free | 10-minute visual walk-through of leader election and log replication before the labs. | Status | Visualization only. |

### Books & courses (optional)

| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| *Designing Data-Intensive Applications*, 2nd ed. | Kleppmann & Riccomini (O'Reilly, 2026) | https://dataintensive.net/ | Book | Paid | The standard reference: ch. 6 Replication, ch. 7 Sharding, ch. 9 The Trouble with Distributed Systems, ch. 10 Consistency and Consensus. | Partial | See DB section. 1st edition (2017) chapters 5–9 cover the same ideas if a learner already owns it. |
| Distributed Systems lecture series (video, companion to notes) | Martin Kleppmann | https://www.youtube.com/playlist?list=PLeKd45zvjcDFUEv_ohr_HdUFe97RItdiB | Course (video) | Free | Same course as the notes, ~8 hours; good for listeners. | Partial | Playlist owner confirmed as Martin Kleppmann; video list not reviewed. |
| *Understanding Distributed Systems*, 2nd ed. | Roberto Vitillo (self-published, 2022) | https://understandingdistributed.systems/ | Book | Paid | Shorter, practitioner-oriented bridge between backend work and DDIA. | Partial | Edition/year from search results (ISBN 9781838430214); site text JS-rendered. Optional only. |
| Patterns of Distributed Systems (catalog) | Unmesh Joshi / martinfowler.com | https://martinfowler.com/articles/patterns-of-distributed-systems/ | Article | Free | Named patterns (write-ahead log, leader and followers, high-water mark) useful as interview vocabulary. | Status | Book version paid (Addison-Wesley, 2023 — Unverified). |
| PingCAP talent-plan (TinyKV/TinySQL) | PingCAP | https://github.com/pingcap/talent-plan | Course | Free | Alternative to MIT labs: build a Raft-based distributed KV in Go. | Partial | Overlaps MIT 6.5840; list one. Maintenance activity not checked. |

---

## PRIORITY 3 — Entry-level AI Engineer path

Short picks per topic. All provider docs are free to read; **running the code needs a paid API key** (Anthropic/OpenAI) unless a free model is used — say so on the page.

| Topic | Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|---|
| Python | The Python Tutorial | Python Software Foundation | https://docs.python.org/3/tutorial/ | Docs | Free | Official, complete and short enough; sections 3–9 cover what AI app code uses. | Content | Now shows 3.15 docs. |
| Python | Exercism — Python track | Exercism | https://exercism.org/tracks/python | Exercise | Free account | Small graded exercises with optional free human mentoring. | Status | Account needed to submit. |
| Python | Python FAQ **(existing)**; `typing` + Pydantic docs | PSF; Pydantic | https://docs.python.org/3/library/typing.html · https://pydantic.dev/docs/validation/latest/get-started/ | Docs | Free | Type hints and Pydantic models are how structured outputs and tool schemas are written in Python. | Status | Pydantic docs moved from docs.pydantic.dev (redirects). |
| LLM APIs & prompting | Claude — Prompt engineering overview → Prompting best practices | Anthropic | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview | Docs | Free | Official techniques (clarity, examples, XML structure, roles, chaining) and when prompting is the wrong fix. | Content | Old docs.claude.com URL redirects here. |
| LLM APIs & prompting | OpenAI — Prompt engineering guide | OpenAI | https://developers.openai.com/api/docs/guides/prompt-engineering | Docs | Free | Second provider's view: instructions, message roles, few-shot, model choice. | Partial | Moved from platform.openai.com (redirects); JS-heavy page. |
| LLM APIs & prompting | Anthropic Prompt Engineering Interactive Tutorial | Anthropic | https://github.com/anthropics/prompt-eng-interactive-tutorial | Exercise | Free repo; needs API key (paid usage) | 9 chapters with exercises and playgrounds; also a Google Sheets version. | Content | Examples reference Claude 3 models — older, concepts still valid. |
| LLM APIs & prompting | Anthropic courses — API fundamentals | Anthropic | https://github.com/anthropics/courses | Course (notebooks) | Free repo; API key | SDK basics: keys, parameters, streaming, multimodal. | Content | Same model-age caveat. |
| Structured outputs / tool use | Claude — Tool use overview; Structured outputs | Anthropic | https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview · https://platform.claude.com/docs/en/build-with-claude/structured-outputs | Docs | Free | How tool calls flow (client vs server tools, parallel, strict) and schema-constrained JSON. | Content | Feature availability varies by model/platform — the page lists it. |
| Structured outputs / tool use | OpenAI — Structured Outputs; Function calling | OpenAI | https://developers.openai.com/api/docs/guides/structured-outputs · https://developers.openai.com/api/docs/guides/function-calling | Docs | Free | Same concepts on the other major API; notes you still must handle refusals and validate business rules. | Content / Partial | JS-heavy. |
| Structured outputs / tool use | Anthropic courses — Tool use (practice) | Anthropic | https://github.com/anthropics/courses/tree/master/tool_use | Exercise (notebooks) | Free; API key | Hands-on: define tools, handle calls, build a small tool-using chatbot. | Status | |
| Embeddings & RAG | Contextual Retrieval | Anthropic | https://www.anthropic.com/research/contextual-retrieval | Article | Free | Explains chunking, embeddings + BM25 hybrid and reranking with measured gains (49% / 67% fewer failed retrievals). | Content | Vendor research post; numbers are Anthropic's own evaluation. |
| Embeddings & RAG | Hugging Face LLM Course — Semantic search with FAISS (ch. 5.6) | Hugging Face | https://huggingface.co/learn/llm-course/chapter5/6 | Course page | Free | Build an embedding index and query it locally with open models — no paid key. | Status | Single lesson; rest of course is optional. |
| Embeddings & RAG | Claude Cookbooks — Retrieval Augmented Generation | Anthropic | https://github.com/anthropics/claude-cookbooks/tree/main/capabilities/retrieval_augmented_generation | Repo (notebooks) | Free; API key | Working RAG notebook including evaluation of retrieval. | Status | Repo renamed from anthropic-cookbook; README links still use the old name (redirect). |
| Embeddings & RAG | HF Cookbook — Advanced RAG | Hugging Face (Aymeric Roucher) | https://huggingface.co/learn/cookbook/en/advanced_rag | Article / notebook | Free | Chunk size, top-k, reranking choices explained in code. | Content | Uses LangChain. |
| Agents | Building effective agents **(existing)** | Anthropic | https://www.anthropic.com/engineering/building-effective-agents | Article | Free | Workflows vs agents; when not to build an agent. The single best first read. | Content (prior) | |
| Agents | Writing effective tools for AI agents | Anthropic | https://www.anthropic.com/research/writing-tools-for-agents | Article | Free | Tool design, namespacing, token-efficient responses, evaluating tools. | Content | |
| Agents | Claude Cookbooks — patterns/agents | Anthropic | https://github.com/anthropics/claude-cookbooks/tree/main/patterns/agents | Repo | Free; API key | Reference implementations of the patterns in "Building effective agents". | Status | |
| Agents | Hugging Face AI Agents Course | Hugging Face | https://huggingface.co/learn/agents-course/unit0/introduction | Course | Free (HF account for certificate) | Units on agent basics, smolagents/LlamaIndex/LangGraph, agentic RAG, final certified project. | Content | Framework-heavy; use Unit 1 + final project, skip what you don't need. |
| Evals | Evals FAQ **(existing)**; Your AI Product Needs Evals | Hamel Husain (& Shreya Shankar) | https://hamel.dev/blog/posts/evals-faq/ · https://hamel.dev/blog/posts/evals/ | Article | Free | Error analysis first, then assertions and LLM judges; the practical industry view. | Content / Status | Authors sell a paid course; articles are free. |
| Evals | Define success criteria and build evaluations | Anthropic | https://platform.claude.com/docs/en/test-and-evaluate/develop-tests | Docs | Free | How to write test cases and graders (code, model, human). | Content | |
| Evals | Task-specific LLM evals that do & don't work | Eugene Yan | https://eugeneyan.com/writing/evals/ | Article | Free | Which metrics work for classification, summarization, translation, etc. | Status | |
| Evals (practice) | promptfoo — Intro | promptfoo (open source) | https://www.promptfoo.dev/docs/intro/ | Docs / tool | Free (OSS CLI) | Turn a prompt into a regression test suite in a config file. | Status | Company also sells enterprise product. Alternative: Anthropic `courses/prompt_evaluations`. |
| AI security | OWASP Top 10 for LLM Applications 2026 | OWASP GenAI Security Project | https://genai.owasp.org/top-10-for-llm-applications-2026/ | Docs | Free | Current risk list (prompt injection, sensitive info disclosure, excessive agency, improper output handling…). | Content | 2026 edition now exists; 2025 still linked. Also "Top 10 for Agentic Applications 2026": https://genai.owasp.org/top-10-for-agentic-applications-2026/ |
| AI security | The lethal trifecta for AI agents | Simon Willison | https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/ | Article | Free | One memorable model of when prompt injection becomes data exfiltration. | Status | Series page: https://simonwillison.net/series/prompt-injection/ |
| AI security (practice) | Web Security Academy — Web LLM attacks | PortSwigger | https://portswigger.net/web-security/llm-attacks | Lab | Free account | Labs on exploiting LLM APIs, indirect prompt injection, insecure output handling. | Partial | Free account needed for labs; Burp Community (free) suffices. |
| Shipping an AI app | What We've Learned From A Year of Building with LLMs | Yan, Bischof, Frye, Husain, Liu, Shankar (2024) | https://applied-llms.org/ | Article | Free | Tactical/operational/strategic lessons: evals, guardrails, caching, when to fine-tune. | Content | June 2024; some tooling dated. |
| Shipping an AI app | Building a GenAI platform **(existing)** | Chip Huyen | https://huyenchip.com/2024/07/25/genai-platform.html | Article | Free | Architecture of a production LLM app: guardrails, routing, caching, observability. | Content (prior) | |
| Shipping an AI app | FastAPI Tutorial – User Guide | Sebastián Ramírez / FastAPI | https://fastapi.tiangolo.com/tutorial/ | Docs | Free | Wrap the model call in a typed HTTP API; the common Python serving choice. | Status | |
| Shipping an AI app (project) | Build and deploy one small RAG or tool-using app with an eval suite and a README | Editorial | — | Project | Free except API usage | The portfolio artefact employers can inspect; reuse the cookbook notebooks as a base. | — | Editorial. |
| Book (optional) | *AI Engineering: Building Applications with Foundation Models* | Chip Huyen (O'Reilly, Dec 2024 / 2025 print) | https://github.com/chiphuyen/aie-book | Book | Paid (repo with ToC, summaries and resources free) | Ch. 3–4 evaluation, 5 prompt engineering, 6 RAG and agents, 10 architecture and user feedback. | Content (ToC from repo) | Repo README states an ISBN that does not match O'Reilly's (9781098166304) — cite O'Reilly's. |
| Course (optional) | DeepLearning.AI short courses | DeepLearning.AI | https://www.deeplearning.ai/courses | Course | Free with account (most short courses) | Many 1–2 h vendor-partnered courses (e.g. Anthropic, LlamaIndex, Neo4j). | Partial | URL moved to /courses; account required; quality varies and many are vendor marketing. Pick specific ones only. |
| Course (excluded as default) | Neural Networks: Zero to Hero | Andrej Karpathy | https://karpathy.ai/zero-to-hero.html | Course | Free | Excellent, but model-building, not application engineering — optional depth for ML-leaning candidates. | Status | |

---

## Other topics (strongest picks)

Format condensed: each row is one item. Kind: R = Read, P = Practice, B = Book/Course.

### Programming fundamentals
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| CS50x 2026 | Harvard (David Malan) | https://cs50.harvard.edu/x/ | Course (B) | Free (paid edX certificate optional) | Strongest free first course; C, Python, SQL, web. | Content | Long; only for true beginners. |
| Think Python, 3rd ed. | Allen Downey | https://allendowney.github.io/ThinkPython/ | Book (R) | Free online | Short, free beginner book with exercises. | Content | |
| Exercism | Exercism | https://exercism.org/ | Exercise (P) | Free account | 70+ language tracks with mentoring. | Status | |

### Python
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| Python Tutorial (official) | PSF | https://docs.python.org/3/tutorial/ | Docs (R) | Free | Official baseline. | Content | |
| CS50P | Harvard | https://cs50.harvard.edu/python/ | Course (B) | Free | Problem sets with automated checks. | Content | |
| *Fluent Python*, 2nd ed. | Luciano Ramalho (O'Reilly, 2022) | — | Book (B) | Paid | Idiomatic Python for intermediate engineers (data model, iterators, concurrency). | Unverified | |

### Java
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| Dev.java — Learn | Oracle | https://dev.java/learn/ | Docs (R) | Free | Official, modern-Java tutorials. | Status | |
| Java Programming MOOC (I & II) | University of Helsinki | https://java-programming.mooc.fi/ | Course (P) | Free (account to submit) | 14 parts of auto-tested exercises. | Content | |
| *Effective Java*, 3rd ed. | Joshua Bloch (Addison-Wesley, 2018) | — | Book (B) | Paid | The standard idioms book; items on equals/hashCode, generics, immutability. | Unverified | Predates Java 21 features. |

### C# / .NET
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| C# Guide | Microsoft Learn | https://learn.microsoft.com/en-us/dotnet/csharp/ | Docs (R) | Free | Official language guide and tutorials. | Status | |
| Exercism — C# | Exercism | https://exercism.org/tracks/csharp | Exercise (P) | Free account | Graded practice. | Status | |
| *C# in Depth*, 4th ed. | Jon Skeet (Manning, Mar 2019) | https://www.manning.com/books/c-sharp-in-depth-fourth-edition | Book (B) | Paid | Language evolution through C# 7/8. | Content | Older than current C#; optional. |

### Go
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| A Tour of Go; Effective Go | Go team | https://go.dev/tour/ · https://go.dev/doc/effective_go | Docs (R) | Free | Official intro and idioms. | Status | Effective Go is dated in places (no generics). |
| Learn Go with Tests | Chris James | https://quii.gitbook.io/learn-go-with-tests | Book (P) | Free | Learn the language by TDD — doubles as testing practice. | Status | |
| Go by Example | Mark McGranaghan | https://gobyexample.com/ | Docs (R) | Free | Fast syntax lookup. | Status | |

### JavaScript / TypeScript
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| javascript.info | Ilya Kantor | https://javascript.info/ | Docs (R) | Free | Most complete free modern JS tutorial (existing event-loop page). | Status | |
| TypeScript Handbook | Microsoft | https://www.typescriptlang.org/docs/handbook/intro.html | Docs (R) | Free | Official. | Status | |
| Eloquent JavaScript | Marijn Haverbeke | https://eloquentjavascript.net/ | Book (B) | Free online | Free book with exercises. | Status | Edition not re-checked. |
| type-challenges | community | https://github.com/type-challenges/type-challenges | Exercise (P) | Free | TS type-system practice. | Status | Mostly beyond interview needs past "medium". |

### DSA
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| Tech Interview Handbook — Algorithms **(existing)** | Yangshun Tay | https://www.techinterviewhandbook.org/algorithms | Article (R) | Free | Per-topic cheatsheets and corner cases. | Content (prior) | |
| NeetCode roadmap **(existing)** | NeetCode | https://neetcode.io/roadmap | Exercise (P) | Free (Pro paid) | Pattern-ordered problems with free videos. | Content (prior) | |
| *Algorithms* | Jeff Erickson | https://jeffe.cs.illinois.edu/teaching/algorithms/ | Book (B) | Free PDF | Free rigorous textbook for depth (recursion, DP, graphs). | Status | Academic; optional. |

### OOP / SOLID / design patterns
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| Refactoring.Guru **(existing)** | Alexander Shvets | https://refactoring.guru/design-patterns/catalog | Article (R) | Free pages | Clear pattern catalog. | Content (prior) | Book paid. |
| Awesome Low-Level Design **(existing)** | Ashish Pratap Singh | https://github.com/ashishps1/awesome-low-level-design | Repo (P) | Free | LLD problems with solutions. | Content (prior) | |
| *Head First Design Patterns*, 2nd ed. / *Clean Architecture* | Freeman & Robson (2020) / Robert C. Martin (2017) | — | Book (B) | Paid | Optional; one each, not both up front. | Unverified | Clean Architecture is opinionated. |

### Git & Linux / command line
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| Pro Git **(existing chapter)** | Scott Chacon, Ben Straub | https://git-scm.com/book/en/v2 | Book (R) | Free | Ch. 2–3 basics and branching. | Status | |
| Learn Git Branching | Peter Cottle | https://learngitbranching.js.org/ | Exercise (P) | Free | Visual branching/rebase practice. | Status | |
| The Missing Semester (2026) | MIT | https://missing.csail.mit.edu/ | Course (B) | Free | Shell, scripting, editors, Git, debugging. | Partial | |
| OverTheWire Bandit | OverTheWire | https://overthewire.org/wargames/bandit/ | Exercise (P) | Free | Shell skills via SSH levels. | Status | Security wargame framing. |
| The Linux Command Line | William Shotts | https://linuxcommand.org/tlcl.php | Book (B) | Free PDF | Comprehensive free shell book. | Status | |

### Operating systems
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| OSTEP | Remzi & Andrea Arpaci-Dusseau | https://pages.cs.wisc.edu/~remzi/OSTEP/ | Book (R) | Free chapters (print paid) | Processes, scheduling, virtual memory, concurrency, persistence chapters. | Status | Existing threads-cv chapter linked. |
| MIT 6.1810 (xv6) labs | MIT PDOS | https://pdos.csail.mit.edu/6.1810/ | Lab (P) | Free | Kernel labs for depth. | Status | Advanced; optional. |

### Networking
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| High Performance Browser Networking | Ilya Grigorik | https://hpbn.co/ | Book (R) | Free online | TCP, TLS, HTTP/2 from a developer's view. | Status | HTTP/3 coverage limited (2013, updated). |
| What happens when… **(existing)** | alex / community | https://github.com/alex/what-happens-when | Repo (R) | Free | Classic interview walk-through. | Content (prior) | |
| Beej's Guide to Network Programming | Brian Hall | https://beej.us/guide/bgnet/ | Book (P) | Free | Sockets hands-on. | Status | C. |
| *Computer Networking: A Top-Down Approach*, 9th ed. | Kurose & Ross (Pearson, summer 2025) | https://gaia.cs.umass.edu/kurose_ross/index.php | Book (B) | Paid (authors' site: free lectures, Wireshark labs, interactive problems) | Standard textbook; ch. on application and transport layers. | Content | Free Wireshark labs are the practice. |

### HTTP / REST / API design
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| MDN HTTP **(existing)** | MDN | https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview | Docs (R) | Free | | Content (prior) | |
| Microsoft REST API Guidelines | Microsoft | https://github.com/microsoft/api-guidelines | Repo (R) | Free | Real company API standard (versioning, errors, pagination). | Status | |
| Google AIP | Google | https://google.aip.dev/ | Docs (R) | Free | Resource-oriented design rules. | Status | Alternative to Microsoft's; list one. |

### Authentication / security (OWASP)
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| OWASP Cheat Sheets: Authentication, Password Storage, Session Management | OWASP | https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html | Docs (R) | Free | Concise, authoritative defaults. | Status | |
| OAuth 2.0 Simplified | Aaron Parecki | https://www.oauth.com/ | Book (R) | Free online | Readable OAuth flows. | Status | Sponsored by Okta. |
| PortSwigger Web Security Academy | PortSwigger | https://portswigger.net/web-security | Lab (P) | Free account | Authentication, access-control, SQLi labs. | Content | |

### Backend frameworks (official tutorials)
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| Django tutorial (Python) | Django | https://docs.djangoproject.com/en/stable/intro/tutorial01/ | Docs (P) | Free | | Status | v6.1 |
| FastAPI tutorial (Python) | FastAPI | https://fastapi.tiangolo.com/tutorial/ | Docs (P) | Free | | Status | |
| Spring — Building a RESTful Web Service (Java) | VMware/Broadcom | https://spring.io/guides/gs/rest-service | Docs (P) | Free | | Status | |
| ASP.NET Core — Create a web API (C#) | Microsoft | https://learn.microsoft.com/en-us/aspnet/core/tutorials/first-web-api | Docs (P) | Free | | Status | |
| Go — RESTful API with Gin | Go team | https://go.dev/doc/tutorial/web-service-gin | Docs (P) | Free | | Status | |
| Express — Getting started (Node) | Express | https://expressjs.com/en/starter/installing.html | Docs (P) | Free | | Status | |
| Rails — Getting Started | Rails | https://guides.rubyonrails.org/getting_started.html | Docs (P) | Free | | Status | |

### Testing & debugging
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| Practical Test Pyramid **(existing)** | Ham Vocke / martinfowler.com | https://martinfowler.com/articles/practical-test-pyramid.html | Article (R) | Free | | Content (prior) | |
| Software Engineering at Google, ch. 11–14 (testing) | Winters, Manshreck, Wright | https://abseil.io/resources/swe-book/html/ch11.html | Book (R) | Free online | Test sizes, unit testing, test doubles at scale. | Status | |
| pytest — Get Started | pytest | https://docs.pytest.org/en/stable/getting-started.html | Docs (P) | Free | | Status | |

### Docker & deployment
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| Docker — Get started / Learn | Docker | https://docs.docker.com/get-started/ | Docs (P) | Free | Official workshop: build, run, compose. | Status | Redirects to /learn/. |
| Twelve-Factor App **(existing)** | Heroku authors | https://12factor.net/ | Article (R) | Free | | Content (prior) | |
| Play with Docker | Docker | https://labs.play-with-docker.com/ | Lab (P) | Free with Docker/GitHub login | Browser sandbox if no local Docker. | Status | Login required. |

### Concurrency
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| OSTEP concurrency chapters **(existing CV chapter)** | Arpaci-Dusseau | https://pages.cs.wisc.edu/~remzi/OSTEP/ | Book (R) | Free | Locks, condition variables, semaphores, common bugs. | Status | |
| The Deadlock Empire | Petr Hudeček, Michal Pokorný | https://deadlockempire.github.io/ | Exercise (P) | Free | Game: break concurrent code — trains race-condition intuition. | Status | C#-like pseudocode. |
| The Little Book of Semaphores | Allen Downey | https://greenteapress.com/wp/semaphores/ | Book (B) | Free PDF | Synchronization puzzles. | Status | |
| *Java Concurrency in Practice* / *C++ Concurrency in Action*, 2nd ed. | Goetz et al. (2006) / Anthony Williams (Manning, Feb 2019) | https://www.manning.com/books/c-plus-plus-concurrency-in-action-second-edition | Book (B) | Paid | Language-specific depth. | Unverified / Content | JCIP predates virtual threads. |

### Database internals & query optimization
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| Using EXPLAIN (14.1) | PostgreSQL | https://www.postgresql.org/docs/current/using-explain.html | Docs (R) | Free | Read query plans. | Status | |
| Let's Build a Simple Database | cstack | https://cstack.github.io/db_tutorial/ | Project (P) | Free | SQLite-style clone in C: B-tree, pager. | Status | Unfinished series. |
| CMU 15-445 + BusTub | CMU | https://15445.courses.cs.cmu.edu/fall2025/ · https://github.com/cmu-db/bustub | Course / Lab (B/P) | Free | See DB section. | Content | |
| *Database Internals* | Alex Petrov (O'Reilly, 2019) | https://www.databass.dev/ | Book (B) | Paid | Storage engines (B-trees, LSM) and distributed part. | Partial | First edition only; year from memory. |

### Caching & messaging
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| Caching Best Practices | AWS | https://aws.amazon.com/caching/best-practices/ | Article (R) | Free | Cache-aside, write-through, TTL, thundering herd. | Status | |
| Kafka — Introduction | Apache | https://kafka.apache.org/intro | Docs (R) | Free | Topics, partitions, consumer groups. | Status | |
| RabbitMQ Tutorials | RabbitMQ | https://www.rabbitmq.com/tutorials | Docs (P) | Free | Queues, pub/sub, routing, RPC in many languages. | Status | |
| Redis — Develop with Redis | Redis | https://redis.io/docs/latest/develop/ | Docs (P) | Free | | Status | |

### System design
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| System Design Primer **(existing)** | Donne Martin | https://github.com/donnemartin/system-design-primer | Repo (R) | Free | | Content (prior) | |
| Hello Interview — SD in a Hurry **(existing)** | Hello Interview | https://www.hellointerview.com/learn/system-design/in-a-hurry/introduction | Article (R) | Free core; some premium | | Content (prior) | |
| DDIA 2nd ed. | Kleppmann & Riccomini | https://dataintensive.net/ | Book (B) | Paid | | Partial | |

### Observability / SRE
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| Site Reliability Engineering (book) + Workbook | Google | https://sre.google/sre-book/table-of-contents/ · https://sre.google/workbook/table-of-contents/ | Book (R) | Free online | ch. 4 SLOs, ch. 6 Monitoring, ch. 15 Postmortem culture. | Status | Chapter numbers from memory — confirm. |
| OpenTelemetry concepts | CNCF | https://opentelemetry.io/docs/concepts/ | Docs (R) | Free | Traces, metrics, logs vocabulary. | Status | |
| Prometheus — Getting started | Prometheus | https://prometheus.io/docs/prometheus/latest/getting_started/ | Docs (P) | Free | Instrument and query a local service. | Status | |
| *Observability Engineering*, 2nd ed. | Majors, Fong-Jones, Miranda (O'Reilly, 2026) | — | Book (B) | Paid | Rewritten 2026 edition incl. LLM observability. | Partial (search) | Dates conflict across listings. |

### Cloud, Kubernetes & IaC
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| Kubernetes Basics tutorial | Kubernetes | https://kubernetes.io/docs/tutorials/kubernetes-basics/ | Docs (P) | Free | Official first deployment. | Status | |
| Kubernetes the Hard Way | Kelsey Hightower | https://github.com/kelseyhightower/kubernetes-the-hard-way | Lab (P) | Free (needs 4 machines/VMs — may cost) | Understand control-plane components. | Partial | Beyond entry level. |
| Terraform tutorials | HashiCorp | https://developer.hashicorp.com/terraform/tutorials | Docs (P) | Free | | Status | BSL licence; OpenTofu alternative. |
| Killercoda | Killercoda | https://killercoda.com/ | Lab (P) | Free (PLUS paid) | Free browser K8s/Linux scenarios. | Partial | |
| AWS Well-Architected Framework | AWS | https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html | Docs (R) | Free | Pillars vocabulary for cloud design answers. | Status | |
| KodeKloud free labs | KodeKloud | https://kodekloud.com/studio/labs | Lab | **Not verified** | Excluded: JS-rendered, free scope could not be confirmed. | Status | Do not list until checked in a browser. |

### Application security
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| OWASP Top 10:2025 **(existing project page)** | OWASP | https://top10.owasp.org/2025/ | Docs (R) | Free | Current release. | Status | |
| OWASP ASVS | OWASP | https://asvs.owasp.org/ | Docs (R) | Free | Verification checklist. | Status | Reference, not reading. |
| OWASP Juice Shop | OWASP | https://owasp.org/www-project-juice-shop/ | Lab (P) | Free (run locally/Docker) | Deliberately vulnerable app. | Status | |
| PortSwigger Web Security Academy | PortSwigger | https://portswigger.net/web-security/all-labs | Lab (P) | Free account | | Content | |

### Frontend (HTML/CSS, React, accessibility, performance)
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| MDN — Learn web development | MDN | https://developer.mozilla.org/en-US/docs/Learn_web_development | Docs (R) | Free | HTML/CSS/JS core. | Status | |
| React — Learn | Meta/React team | https://react.dev/learn | Docs (R/P) | Free | Official, with challenges. | Status | |
| web.dev — Learn Accessibility; Learn Performance | Google | https://web.dev/learn/accessibility · https://web.dev/learn/performance | Course (R) | Free | Short official courses. | Status | |
| Frontend Mentor | Frontend Mentor | https://www.frontendmentor.io/ | Project (P) | Free tier (Pro paid) | Real designs to build. | Partial | Login with GitHub to submit. |
| Full Stack Open | University of Helsinki | https://fullstackopen.com/en/ | Course (B) | Free (certificate and ECTS free) | React, Node, MongoDB, GraphQL, TypeScript. | Content | |
| GreatFrontEnd | GreatFrontEnd | https://www.greatfrontend.com/ | Exercise | Partly free | Prior review: 2 free / 18 premium SD questions. | Status (429 today) | |

### Mobile
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| SwiftUI tutorials | Apple | https://developer.apple.com/tutorials/swiftui | Docs (P) | Free | Official. | Status | Needs a Mac. |
| Android Basics with Compose | Google | https://developer.android.com/courses/android-basics-compose/course | Course (P) | Free | Official Kotlin/Compose course. | Status | |
| Stanford CS193p | Stanford | https://cs193p.stanford.edu/ | Course (B) | Free | SwiftUI lectures. | Status | |
| 100 Days of SwiftUI | Paul Hudson | https://www.hackingwithswift.com/100/swiftui | Course (P) | Free | | Status | |

### Embedded
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| Interrupt blog | Memfault | https://interrupt.memfault.com/ | Article (R) | Free | Practical firmware articles. | Status | Vendor blog. |
| Wokwi | Wokwi | https://wokwi.com/ | Lab (P) | Free tier | Browser simulator for ESP32/Arduino/Pi Pico. | Status | |
| The Embedded Rust Book | Rust Embedded WG | https://docs.rust-embedded.org/book/ | Book (R) | Free | | Status | Rust-specific. |
| *Making Embedded Systems*, 2nd ed. | Elecia White (O'Reilly, Mar 2024) | — | Book (B) | Paid | Standard practical book; companion repo free. | Partial (search) | |

### QA automation
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| Playwright docs | Microsoft | https://playwright.dev/docs/intro | Docs (R/P) | Free | | Status | |
| Selenium docs | Selenium | https://www.selenium.dev/documentation/ | Docs (R) | Free | | Status | |
| The Internet (herokuapp); Swag Labs | Dave Haeffner; Sauce Labs | https://the-internet.herokuapp.com/ · https://www.saucedemo.com/ | Exercise (P) | Free | Standard practice targets for UI automation. | Status | |

### Data engineering
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| Data Engineering Zoomcamp | DataTalks.Club | https://github.com/DataTalksClub/data-engineering-zoomcamp | Course (P) | Free | 9-week course; Docker, dbt, Spark, Kafka; project. | Content | Cloud credits may be needed. |
| Kimball techniques **(existing)**; Start Data Engineering **(existing)** | | | Article (R) | Free | | Content (prior) | |
| Airflow 101 tutorial | Apache | https://airflow.apache.org/docs/apache-airflow/stable/tutorial/fundamentals.html | Docs (P) | Free | | Status | Airflow 3.4. |
| dbt Fundamentals | dbt Labs | https://learn.getdbt.com/courses/dbt-fundamentals | Course | Free with account (believed) | | Status | JS-rendered; confirm free. |
| *Fundamentals of Data Engineering* | Joe Reis & Matt Housley (O'Reilly, 2022) | — | Book (B) | Paid | | Unverified | |

### Machine learning
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| Google ML Crash Course **(existing page)** | Google | https://developers.google.com/machine-learning/crash-course | Course (R) | Free | | Status | |
| Practical Deep Learning for Coders | fast.ai | https://course.fast.ai/ | Course (P) | Free | Top-down, project-first. | Status | |
| Kaggle Learn | Kaggle | https://www.kaggle.com/learn | Exercise (P) | Free account | Short notebook courses. | Status | |
| *Designing Machine Learning Systems* | Chip Huyen (O'Reilly, 2022) | — | Book (B) | Paid | Production ML; data, features, monitoring. | Unverified | |

### LLMs / RAG / agents / evals (beyond entry level)
See Priority 3. Add: Hugging Face LLM Course (https://huggingface.co/learn/llm-course/chapter1/1, Free, Status); *Build a Large Language Model (From Scratch)*, Sebastian Raschka (Manning, Sep 2024), https://www.manning.com/books/build-a-large-language-model-from-scratch, Paid, Content; Karpathy Zero to Hero (Free).

### Quantitative development
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| LearnCpp **(existing lesson)** | Alex | https://www.learncpp.com/ | Docs (R) | Free | | Status | |
| C++ Core Guidelines **(existing)** | isocpp | https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines | Docs (R) | Free | | Content (prior) | |
| *C++ Concurrency in Action*, 2nd ed. | Anthony Williams (Manning, 2019) | https://www.manning.com/books/c-plus-plus-concurrency-in-action-second-edition | Book (B) | Paid | Atomics, memory model, lock-free. | Content | |
| Project: limit order book + matching engine | Editorial | — | Project (P) | Free | Common self-directed quant-dev portfolio project. | — | No verified canonical free resource found; do not invent one. |

### Customer-facing engineering (FDE / Solutions)
| Title | Author/org | URL | Kind | Access | Why | Verified | Caveats |
|---|---|---|---|---|---|---|---|
| Pragmatic Engineer — FDEs **(existing)** | Gergely Orosz | https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers | Article (R) | Free | | Content (prior) | |
| Claude / OpenAI cookbooks | Anthropic / OpenAI | https://github.com/anthropics/claude-cookbooks · https://github.com/openai/openai-cookbook | Repo (P) | Free; API key | Base for a customer-style demo build. | Status | |
| Project: build and present a 10-minute demo for a fictional customer problem | Editorial | — | Project (P) | Free | Mirrors take-home/presentation rounds. | — | |

---

## Differentiation

Candid assessment, based on the pages read above and the roadmap.sh source repository.

| Site | What it already does well (link, don't recreate) | Gaps where SWE Companion could add value |
|---|---|---|
| **roadmap.sh** | Topic maps for ~every role (Backend, AI Engineer…), free project ideas by level (`/backend/projects`), and its own interview Q&A pages (`/questions/backend`). Huge reach. | Each topic node lists 3–6 links tagged only by type (`@official@`, `@article@`, `@video@`, `@book@`, `@course@`) — **no free/paid label** (e.g. ACID lists *Database System Concepts*, a paid textbook, tagged just `@book@`). Lists are not ranked, mix vendor blogs, and quality is uneven: the backend CAP node says systems "can only guarantee two of three", the oversimplification interviewers push back on. Learning and interview prep live on separate pages. Monetisation (AI Tutor, paid SQL course) sits beside the free maps. |
| **Tech Interview Handbook** | The interview process end-to-end: coding techniques, algorithm cheatsheets, Grind 75, behavioral, resume. | Little on role-specific technical depth (databases, distributed systems, AI engineering). |
| **NeetCode** | Pattern-ordered problems with free video explanations. | DSA only; paid Pro course upsell. |
| **Hello Interview** | Best current system design write-ups; free core with premium deep dives. | Premium boundary not always obvious per page; design-focused. |
| **DevInterview** | Breadth of tech-specific question lists. | ~15 free answers per topic; rest premium. We already label this. |
| **Full Stack Open** | A complete, free, well-maintained web course with exercises, certificate and ECTS. | It *is* a course — the thing we are not. Link it as the "learn full-stack properly" option. |
| **The Odin Project** | Free project-based Foundations + Full Stack JavaScript/Ruby paths with a large community. | Same: a curriculum; long. Link, don't replicate. |
| **freeCodeCamp** | Free certifications and a vast article/video library. | Huge, unranked library; finding *the* best piece is the user's problem. (Page JS-rendered; Status only.) |

**Conclusions.**
1. Learning paths that sequence topics would duplicate roadmap.sh, Odin and Full Stack Open, and break CLAUDE.md ("not a course or curriculum… no stages, prerequisites"). The product owner should decide explicitly before building them.
2. Where we add value: **one ranked, verified pick per need** (Read / Practice / optional Book) with an **honest access label** (free, account, paid with what is free) and the **exact chapter or section**. No competitor read here labels free vs paid per link, and roadmap.sh has no ranking.
3. **Tie depth to the interview.** Every pick should say which interview round or question it helps with and link back to our question set (`?group=`). That is the thing neither roadmap.sh nor the course sites do.
4. Keep it short: 1–3 items per topic. If an item can't be ranked above alternatives, leave it out. roadmap.sh's long lists are the anti-pattern.
5. Risk: it's a broad catalogue to maintain (provider docs moved URLs at least four times in this sample alone: Claude docs, OpenAI docs, AWS Builders' Library, Pydantic). Restrict scope to the in-scope roles, or maintenance will outrun the 6–12-month review policy.

## Limitations

- O'Reilly pages return 403 to scripts; DDIA 2e chapter numbers, *AI Engineering* dates, *Observability Engineering* 2e and *Making Embedded Systems* 2e details come from web-search snippets and author pages, not the publisher ToC. Several books are marked **Unverified** (from prior knowledge): *Effective Java* 3e, *Fluent Python* 2e, *Designing ML Systems*, *Fundamentals of DE*, *Head First Design Patterns* 2e, *Clean Architecture*, *JCIP*, *Patterns of Distributed Systems* (book).
- JS-rendered pages (OpenAI docs, freeCodeCamp, Odin path details, KodeKloud, dbt Learn, Lakera, Frontend Mentor tiers) were checked by status or raw HTML only; no browser session was used. GreatFrontEnd returned 429; Cloudflare Learning and W3C WCAG quick-ref returned bot-check 403s and were not used.
- Lakera Gandalf (`gandalf.lakera.ai`) now redirects to a different "Agent Breaker" game; it was dropped rather than relabelled.
- Many "Status" items were not read for content; before any of them ship, they need a content pass per the evidence standards.
- Course pages change term to term (CMU, MIT, Missing Semester); archived terms were preferred for stable links.
- Running AI-path exercises needs paid API usage unless local open models are used; that must be disclosed on any page.
- This is automated research, not human expert review.
