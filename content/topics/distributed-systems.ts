import type { Topic } from "../types";

const topic: Topic = {
  slug: "distributed-systems",
  title: "Distributed systems",
  summary: "Failure, replication, consistency and consensus across machines.",
  why: "Most production backends run on many machines. Experienced engineers are expected to reason about what happens when parts of a system fail, slow down or disagree.",
  know: [
    "Partial failure and timeouts, and why a slow node looks like a dead one",
    "Retries with exponential backoff and jitter, and idempotency keys",
    "Replication: single-leader, multi-leader and leaderless (quorums)",
    "Partitioning (sharding) and rebalancing",
    "Consistency models: linearizability, causal and eventual consistency",
    "Clocks: why wall clocks drift; Lamport and vector clocks",
    "Consensus and leader election (Raft) at the level of what they guarantee",
    "Distributed transactions: two-phase commit, sagas and the outbox pattern",
    "CAP and PACELC trade-offs, stated precisely rather than as \"pick two\"",
  ],
  watch: ["kleppmann-ds-intro", "kleppmann-ds-series", "brooker-try-again"],
  read: ["kleppmann-ds-notes", "hodges-young-bloods", "aws-timeouts-retries"],
  practice: ["gossip-glomers", "mit-6-5840-labs"],
  books: ["ddia-2e"],
  start: { watch: "kleppmann-ds-intro", read: "hodges-young-bloods", practice: "gossip-glomers" },
  howToUse: "The Kleppmann videos and lecture notes are the same course in two formats: pick one. Brooker's talk and article cover retries and backoff in production, which the course treats briefly.",
  interview: [
    { title: "System Design: Scaling & reliability", href: "/questions/system-design?group=Scaling+%26+reliability", detail: "Scaling databases, latency and throughput, CAP and service boundaries." },
    { title: "System Design: Building blocks", href: "/questions/system-design?group=Building+blocks", detail: "Load balancers, caches, CDNs and message queues." },
    { title: "API Design & Integration", href: "/questions/apis?group=API+design", detail: "Includes handling failures when calling other services." },
  ],
  checked: "2026-11-28",
};

export default topic;
