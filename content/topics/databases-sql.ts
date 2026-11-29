import type { Topic } from "../types";

const topic: Topic = {
  slug: "databases-sql",
  title: "Databases and SQL",
  summary: "Relational modeling, SQL queries, indexes and transactions.",
  why: "Most backend, full-stack and data roles store data in a relational database, and SQL questions appear in many technical screens.",
  know: [
    "Tables, primary and foreign keys, constraints and normalization",
    "SELECT with WHERE, JOIN (inner and left), GROUP BY, HAVING and ORDER BY",
    "Aggregates, subqueries, common table expressions and window functions",
    "Indexes: what a B-tree index is, when a query can use one, and the cost on writes",
    "Transactions and ACID; isolation levels and the anomalies they prevent",
    "Reading a query plan (EXPLAIN) to find a slow query",
    "When a document or key-value store fits better than SQL, and why",
    "Using a database from code safely: parameterized queries, connection pools and migrations",
  ],
  watch: ["cs50-sql-querying", "cs50-sql-designing", "cs50-sql-optimizing", "kleppmann-transactions-talk"],
  read: ["postgres-tutorial", "use-the-index-luke", "postgres-isolation", "hello-interview-core-concepts"],
  practice: ["sqlbolt", "pg-exercises", "leetcode-sql-50"],
  practiceNote: "Then give one of your own projects a PostgreSQL schema with constraints, one index you can justify and one transaction.",
  books: ["cmu-15445", "ddia-2e"],
  start: { watch: "cs50-sql-querying", read: "postgres-tutorial", practice: "sqlbolt" },
  howToUse: "The CS50 lectures cover queries, schema design and indexes, and the PostgreSQL tutorial covers joins and window functions (section 3.5); isolation levels are covered by the Kleppmann talk and the PostgreSQL isolation page. Hello Interview's Data Modeling section covers SQL versus NoSQL, and the Security fundamentals, Database internals and Backend frameworks topics cover using a database from code. Practise in order: SQLBolt, PostgreSQL Exercises, LeetCode SQL 50.",
  interview: [
    { title: "SQL & Databases questions", href: "/questions/sql-databases", detail: "Questions with answers on SQL, database design, performance and transactions." },
    { title: "Performance & transactions", href: "/questions/sql-databases?group=Performance+%26+transactions", detail: "Indexes, isolation levels and locking." },
    { title: "SQL coding problems", href: "/problems?pattern=SQL", detail: "Interview-style SQL problems in preparation order." },
  ],
  checked: "2026-11-28",
};

export default topic;
