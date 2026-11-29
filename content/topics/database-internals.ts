import type { Topic } from "../types";

const topic: Topic = {
  slug: "database-internals",
  title: "Database internals",
  summary: "Storage engines, indexes, query planning, MVCC, locking, replication and pooling.",
  why: "Senior backend and data engineers are expected to explain why a query is slow, why two transactions conflicted or why the database ran out of connections, which takes knowing how the database works inside.",
  know: [
    "Storage engines: B+trees that update pages in place versus LSM trees that write sorted files and compact them, and the read and write trade-offs of each",
    "How a B+tree index serves lookups and range scans, and what each extra index costs on writes",
    "How a cost-based planner chooses scans and joins from table statistics, and why bad estimates produce bad plans",
    "Reading EXPLAIN and EXPLAIN ANALYZE: scan and join nodes, estimated versus actual rows, and where the time goes",
    "MVCC: row versions, snapshots and cleanup of old versions (vacuum), and how isolation levels are built on them",
    "Locking: row and table locks, lock waits and deadlocks",
    "Replication basics: synchronous versus asynchronous replicas, replica lag and read-your-writes",
    "Connection pooling: why connections are expensive, and session versus transaction pooling",
  ],
  watch: ["cmu-15445-btree", "cmu-15445-lsm", "cmu-15445-optimizer", "cmu-15445-mvcc"],
  read: ["postgres-using-explain", "postgres-isolation", "pgbouncer-features"],
  practice: ["cmu-15445-assignments", "cstack-db-tutorial"],
  practiceNote: "Run EXPLAIN ANALYZE on the slowest query in one of your projects, add or change one index, and compare the plans.",
  books: ["cmu-15445", "ddia-2e", "petrov-database-internals"],
  start: { watch: "cmu-15445-mvcc", read: "postgres-using-explain", practice: "cmu-15445-assignments" },
  howToUse: "The four CMU lectures each cover one topic, so watch them in any order. Locking and replication are covered only in the full CMU course (lectures 18 and 23) and in DDIA, so use those for that depth.",
  interview: [
    { title: "Performance & transactions", href: "/questions/sql-databases?group=Performance+%26+transactions", detail: "Indexes, isolation levels and locking." },
    { title: "Database design", href: "/questions/sql-databases?group=Database+design", detail: "Schema and modeling questions with answers." },
    { title: "System Design: Scaling & reliability", href: "/questions/system-design?group=Scaling+%26+reliability", detail: "Scaling databases, replication and consistency trade-offs." },
  ],
  checked: "2026-11-28",
};

export default topic;
