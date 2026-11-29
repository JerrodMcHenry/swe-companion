import type { LearningResource } from "./types";

// Learning resources, each defined once and referenced by id from topics (content/topics/<slug>.ts) and, where the
// same resource also serves interview preparation, from question sets or problem patterns.
// Every entry was verified by opening it (videos: title, channel, duration and availability on the video page);
// the evidence is in research/learning-paths-2026-11/. Verification is not a human expert review.
// `note` says why the resource is recommended. Keep access in `access`, not in the note, for new entries.
export const library: Record<string, LearningResource> = {
  // ----- Databases and SQL -----
  "cs50-sql-querying": {
    kind: "Video", title: "CS50 SQL, Lecture 0: Querying", by: "CS50, Harvard (Carter Zenke)", url: "https://www.youtube.com/watch?v=vHYeChEf2lA",
    duration: "1:19:13", level: "Entry", access: "Free",
    note: "A clear first SQL lecture with a real dataset: SELECT, filtering, sorting and aggregates. Lecture 1 continues with keys and joins.",
  },
  "cs50-sql-optimizing": {
    kind: "Video", title: "CS50 SQL, Lecture 5: Optimizing", by: "CS50, Harvard", url: "https://www.youtube.com/watch?v=qa5-mKVSQHQ",
    duration: "1:28:52", level: "Entry", access: "Free",
    note: "Indexes, B-trees, query plans, transactions and locking. Uses SQLite and does not cover isolation levels.",
  },
  "kleppmann-transactions-talk": {
    kind: "Video", title: "Transactions: myths, surprises and opportunities", by: "Martin Kleppmann, Strange Loop 2015", url: "https://www.youtube.com/watch?v=5ZjhNTM8XU8",
    duration: "41:08", level: "Intermediate", access: "Free",
    note: "What ACID and the isolation levels actually guarantee, and the anomalies each one allows.",
  },
  "postgres-tutorial": {
    kind: "Docs", title: "PostgreSQL Tutorial, Part I", by: "PostgreSQL documentation", url: "https://www.postgresql.org/docs/current/tutorial.html",
    access: "Free", note: "The official short tutorial: tables, joins, aggregates, views, foreign keys and transactions (section 3.4).",
  },
  "use-the-index-luke": {
    kind: "Article", title: "Use The Index, Luke — Anatomy of an index", by: "Markus Winand", url: "https://use-the-index-luke.com/sql/anatomy",
    access: "Free", note: "The clearest free explanation of how indexes work, for performance questions.",
  },
  "postgres-isolation": {
    kind: "Docs", title: "Transaction isolation (section 13.2)", by: "PostgreSQL documentation", url: "https://www.postgresql.org/docs/current/transaction-iso.html",
    access: "Free", note: "Precise definitions of dirty, non-repeatable and phantom reads, and what each isolation level prevents in PostgreSQL.",
  },
  sqlbolt: {
    kind: "Exercise", title: "SQLBolt", by: "SQLBolt", url: "https://sqlbolt.com/",
    access: "Free", note: "18 short interactive lessons in the browser, from SELECT to joins, aggregates and schema changes. No account.",
  },
  "pg-exercises": {
    kind: "Exercise", title: "PostgreSQL Exercises", by: "Alisdair Owens", url: "https://pgexercises.com/questions/basic/",
    access: "Free", note: "Interactive exercises on joins and aggregates (including window functions) in the browser. Free, no account.",
  },
  "leetcode-sql-50": {
    kind: "Exercise", title: "LeetCode — SQL 50", by: "LeetCode", url: "https://leetcode.com/studyplan/top-sql-50/",
    access: "Free with account", note: "Fifty SQL interview problems, mostly easy with some medium. Free; needs a LeetCode account.",
  },
  "cmu-15445": {
    kind: "Course", title: "CMU 15-445 Intro to Database Systems (Fall 2025)", by: "Carnegie Mellon University", url: "https://15445.courses.cs.cmu.edu/fall2025/",
    level: "Advanced", access: "Free", note: "The best free course on how databases work inside: storage, indexes, query execution, concurrency control and recovery. Pick the lectures you need.",
  },
  "ddia-2e": {
    kind: "Book", title: "Designing Data-Intensive Applications, 2nd edition", by: "Martin Kleppmann and Chris Riccomini (O'Reilly, 2026)", url: "https://dataintensive.net/",
    access: "Paid", note: "The standard reference on data systems: data models, storage engines, transactions, replication, sharding and consistency. Read the chapters you need.",
  },

  // ----- Distributed systems -----
  "kleppmann-ds-intro": {
    kind: "Video", title: "Distributed Systems 1.1: Introduction", by: "Martin Kleppmann, University of Cambridge", url: "https://www.youtube.com/watch?v=UEAMfLPZZhE",
    duration: "14:35", level: "Intermediate", access: "Free",
    note: "A precise, short explanation of what a distributed system is and why it is hard. The first video of the series below.",
  },
  "kleppmann-ds-series": {
    kind: "Playlist", title: "Distributed Systems lecture series", by: "Martin Kleppmann, University of Cambridge", url: "https://www.youtube.com/playlist?list=PLeKd45zvjcDFUEv_ohr_HdUFe97RItdiB",
    videos: 23, level: "Intermediate", access: "Free",
    note: "The best free structured course: clocks, broadcast, replication, quorums, Raft, two-phase commit and consistency, in videos of 8 to 39 minutes. Watch the parts you need.",
  },
  "brooker-try-again": {
    kind: "Video", title: "Try again: the tools and techniques behind resilient systems", by: "Marc Brooker, AWS re:Invent 2024", url: "https://www.youtube.com/watch?v=rvHd4Y76-fs",
    duration: "58:59", level: "Advanced", access: "Free",
    note: "How retries, backoff, timeouts and load shedding behave in real large-scale systems.",
  },
  "kleppmann-ds-notes": {
    kind: "Article", title: "Distributed Systems lecture notes (PDF)", by: "Martin Kleppmann, University of Cambridge", url: "https://www.cl.cam.ac.uk/teaching/2122/ConcDisSys/dist-sys-notes.pdf",
    access: "Free", note: "About 90 pages accompanying the lectures: clocks, broadcast, quorums, Raft, two-phase commit and consistency models.",
  },
  "hodges-young-bloods": {
    kind: "Article", title: "Notes on Distributed Systems for Young Bloods", by: "Jeff Hodges", url: "https://www.somethingsimilar.com/2013/01/14/notes-on-distributed-systems-for-young-bloods/",
    access: "Free", note: "Short, practical lessons about failure, backpressure and metrics. Written in 2013; the principles still hold.",
  },
  "aws-timeouts-retries": {
    kind: "Article", title: "Timeouts, retries and backoff with jitter", by: "Marc Brooker, Amazon Builders' Library", url: "https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter",
    access: "Free", note: "How a very large system handles transient failures, directly usable in design discussions.",
  },
  "gossip-glomers": {
    kind: "Exercise", title: "Gossip Glomers", by: "Fly.io, with Jepsen's Maelstrom", url: "https://fly.io/dist-sys/",
    access: "Free", note: "Six short challenges (unique IDs, broadcast, counters, a Kafka-style log, transactions) tested under network partitions. Any language.",
  },
  "mit-6-5840-labs": {
    kind: "Course", title: "MIT 6.5840 Distributed Systems labs", by: "MIT", url: "https://pdos.csail.mit.edu/6.824/",
    level: "Advanced", access: "Free", note: "Implement MapReduce, Raft and a fault-tolerant key-value store in Go. Weeks of work, and a strong portfolio project.",
  },

  // ----- Embeddings and RAG -----
  "3b1b-transformers": {
    kind: "Video", title: "Transformers, the tech behind LLMs (Deep Learning, Chapter 5)", by: "3Blue1Brown", url: "https://www.youtube.com/watch?v=wjZofJX0v4M",
    duration: "27:14", level: "Entry", access: "Free",
    note: "The clearest visual explanation of embeddings; the word embeddings chapter starts at 12:27.",
  },
  "langchain-rag-from-scratch": {
    kind: "Playlist", title: "RAG From Scratch", by: "LangChain", url: "https://www.youtube.com/playlist?list=PLfaIDFEXuae2LXbO1_PKyVJiQ23ZztA0x",
    videos: 15, level: "Intermediate", access: "Free",
    note: "Builds a RAG pipeline step by step in short videos: indexing, retrieval, query rewriting and routing. Uses LangChain, but the ideas apply to any stack.",
  },
  "anthropic-contextual-retrieval": {
    kind: "Article", title: "Introducing Contextual Retrieval", by: "Anthropic", url: "https://www.anthropic.com/research/contextual-retrieval",
    access: "Free", note: "Chunking, embeddings combined with BM25 keyword search, and reranking, with results from Anthropic's own evaluation.",
  },
  "hf-advanced-rag": {
    kind: "Article", title: "Advanced RAG on Hugging Face documentation", by: "Hugging Face Cookbook", url: "https://huggingface.co/learn/cookbook/en/advanced_rag",
    access: "Free", note: "Chunk size, top-k and reranking choices explained in runnable code.",
  },
  "hf-faiss-semantic-search": {
    kind: "Exercise", title: "Semantic search with FAISS", by: "Hugging Face LLM Course, chapter 5.6", url: "https://huggingface.co/learn/llm-course/chapter5/6",
    access: "Free", note: "Build and query an embedding index locally with open models; no paid API key needed.",
  },
  "claude-cookbook-rag": {
    kind: "Repo", title: "Retrieval-augmented generation notebook", by: "Claude Cookbooks, Anthropic", url: "https://github.com/anthropics/claude-cookbooks/tree/main/capabilities/retrieval_augmented_generation",
    access: "Free", note: "A working RAG pipeline with retrieval evaluation. The notebook is free; running it uses a paid API key.",
  },
  "huyen-ai-engineering": {
    kind: "Book", title: "AI Engineering", by: "Chip Huyen (O'Reilly)", url: "https://github.com/chiphuyen/aie-book",
    access: "Paid", note: "Chapter 6, RAG and Agents, covers retrieval in depth. The linked repository with the table of contents and chapter summaries is free.",
  },
};
