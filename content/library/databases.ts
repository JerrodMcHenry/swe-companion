import type { LearningResource } from "../types";

// Databases and SQL, database internals.
const resources: Record<string, LearningResource> = {
  // ----- Databases and SQL -----
  "cs50-sql-querying": {
    kind: "Video", title: "CS50 SQL, Lecture 0: Querying", by: "CS50, Harvard (Carter Zenke)", url: "https://www.youtube.com/watch?v=vHYeChEf2lA",
    duration: "1:19:13", level: "Entry", access: "Free",
    note: "A clear first SQL lecture with a real dataset: SELECT, filtering, sorting and aggregates. Lecture 1 continues with keys and joins.",
  },
  "cs50-sql-designing": {
    kind: "Video", title: "CS50 SQL, Lecture 2: Designing", by: "CS50, Harvard", url: "https://www.youtube.com/watch?v=QzRW6bfv3Fo",
    duration: "1:21:24", level: "Entry", access: "Free",
    note: "Designing a schema: normalization, CREATE TABLE, data types, primary and foreign key constraints, and altering tables. Uses SQLite.",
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
    access: "Free", note: "Interactive exercises on joins and aggregates (including window functions) in the browser, with no account.",
  },
  "leetcode-sql-50": {
    kind: "Exercise", title: "LeetCode — SQL 50", by: "LeetCode", url: "https://leetcode.com/studyplan/top-sql-50/",
    access: "Free with account", note: "Fifty SQL interview problems, mostly easy with some medium.",
  },
  "cmu-15445": {
    kind: "Course", title: "CMU 15-445 Intro to Database Systems (Fall 2025)", by: "Carnegie Mellon University", url: "https://15445.courses.cs.cmu.edu/fall2025/",
    level: "Advanced", access: "Free", note: "The best free course on how databases work inside: storage, indexes, query execution, concurrency control and recovery. Pick the lectures you need.",
  },
  "ddia-2e": {
    kind: "Book", title: "Designing Data-Intensive Applications, 2nd edition", by: "Martin Kleppmann and Chris Riccomini (O'Reilly, 2026)", url: "https://dataintensive.net/",
    access: "Paid", note: "The standard reference on data systems: data models, storage engines, transactions, replication, sharding and consistency. Read the chapters you need.",
  },

  // ----- Database internals -----
  "cmu-15445-btree": {
    kind: "Video", title: "CMU 15-445, Lecture 8: B+Trees", by: "Andy Pavlo, CMU Database Group (Fall 2025)", url: "https://www.youtube.com/watch?v=u7ii_Lvm9rM",
    duration: "1:24:42", level: "Advanced", access: "Free",
    note: "How a B+tree index is laid out and how inserts split and merge nodes, worked step by step.",
  },
  "cmu-15445-lsm": {
    kind: "Video", title: "CMU 15-445, Lecture 5: Log-Structured Database Storage", by: "Andy Pavlo, CMU Database Group (Fall 2025)", url: "https://www.youtube.com/watch?v=2_sTdS4h-bY",
    duration: "1:19:18", level: "Advanced", access: "Free",
    note: "LSM storage: in-memory tables, sorted files on disk and compaction, contrasted with update-in-place pages. Ends with a short industry talk.",
  },
  "cmu-15445-optimizer": {
    kind: "Video", title: "CMU 15-445, Lecture 15: Database Query Optimizers, Part 1", by: "Andy Pavlo, CMU Database Group (Fall 2025)", url: "https://www.youtube.com/watch?v=b53huOGcsZ8",
    duration: "1:19:39", level: "Advanced", access: "Free",
    note: "How a planner rewrites a query and picks a plan using costs and statistics. Part 2 (lecture 16) continues with cost estimation.",
  },
  "cmu-15445-mvcc": {
    kind: "Video", title: "CMU 15-445, Lecture 20: Multi-Version Concurrency Control", by: "Andy Pavlo, CMU Database Group (Fall 2025)", url: "https://www.youtube.com/watch?v=tUFha9-DuSk",
    duration: "1:23:20", level: "Advanced", access: "Free",
    note: "How MVCC stores row versions, gives each transaction a snapshot and cleans up old versions, with a live PostgreSQL demonstration.",
  },
  "postgres-using-explain": {
    kind: "Docs", title: "Using EXPLAIN (section 14.1)", by: "PostgreSQL documentation", url: "https://www.postgresql.org/docs/current/using-explain.html",
    access: "Free", note: "Reads real plans line by line: scan and join nodes, cost estimates, and EXPLAIN ANALYZE with actual rows and timings.",
  },
  "pgbouncer-features": {
    kind: "Docs", title: "PgBouncer features: pooling modes", by: "PgBouncer", url: "https://www.pgbouncer.org/features.html",
    access: "Free", note: "Session, transaction and statement pooling in one page, with a table of the PostgreSQL features each mode breaks.",
  },
  "cstack-db-tutorial": {
    kind: "Exercise", title: "Let's Build a Simple Database", by: "cstack", url: "https://cstack.github.io/db_tutorial/",
    access: "Free", note: "Build a small SQLite-style database in C, up to a working B-tree on disk. The series stops after the B-tree (no transactions).",
  },
  "cmu-15445-assignments": {
    kind: "Exercise", title: "CMU 15-445 homeworks and projects (Fall 2025)", by: "Carnegie Mellon University", url: "https://15445.courses.cs.cmu.edu/fall2025/assignments.html",
    level: "Advanced", access: "Free",
    note: "Written homeworks with posted solutions (storage, indexes, planning, transactions, recovery) and C++ projects building the BusTub database.",
  },
  "petrov-database-internals": {
    kind: "Book", title: "Database Internals", by: "Alex Petrov (O'Reilly)", url: "https://www.databass.dev/",
    access: "Paid", note: "Storage engines in depth (B-tree variants, log-structured storage) and the distributed-systems side: consistency models, leader election and consensus.",
  },
};

export default resources;
