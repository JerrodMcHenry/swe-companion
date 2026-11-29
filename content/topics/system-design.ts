import type { Topic } from "../types";

const topic: Topic = {
  slug: "system-design",
  title: "System design",
  summary: "Requirements, estimation, APIs, data models, scaling, queues, consistency and failure handling.",
  why: "System design interviews are standard for mid-level and senior roles, and the same reasoning decides how real systems are built: which trade-offs to make and why.",
  know: [
    "Clarifying functional and non-functional requirements, and scoping the problem to the time available",
    "Back-of-the-envelope estimates of requests per second, storage and bandwidth, done only when they change a decision",
    "Core entities, the API and the data model, including the choice of database",
    "Scaling reads with caches, read replicas and CDNs; scaling writes with sharding and a good partition key",
    "Load balancing across stateless services",
    "Queues and asynchronous workers for slow work, retries and traffic spikes",
    "Consistency trade-offs: strong versus eventual consistency, CAP, and handling contention such as double booking",
    "Failure handling: timeouts, retries with backoff, idempotency and redundancy",
    "Explaining trade-offs out loud and going deep on the parts that matter most",
  ],
  watch: ["hello-interview-delivery-video", "hello-interview-ticketmaster"],
  read: ["hello-interview-core-concepts", "hello-interview-patterns", "aws-timeouts-retries"],
  practice: ["hello-interview-bitly", "sdp-pastebin"],
  practiceNote: "Design one system out loud in 45 minutes with a friend acting as the interviewer, then compare your design with a written breakdown.",
  books: ["ddia-2e"],
  start: { watch: "hello-interview-delivery-video", read: "hello-interview-core-concepts", practice: "hello-interview-bitly" },
  howToUse: "The delivery-framework video gives the structure, and the Ticketmaster video shows it applied end to end. The Core Concepts and Patterns pages cover scaling, queues and consistency, and Brooker's article covers failure handling. The two practice items are the same problem solved by different authors, so attempt it first and then compare.",
  interview: [
    { title: "System Design questions", href: "/questions/system-design", detail: "The approach, building blocks and scaling, with answers." },
    { title: "System Design: Approach", href: "/questions/system-design?group=Approach", detail: "How to structure a design interview." },
    { title: "System Design: Building blocks", href: "/questions/system-design?group=Building+blocks", detail: "Load balancers, caches, CDNs and message queues." },
    { title: "System Design: Scaling & reliability", href: "/questions/system-design?group=Scaling+%26+reliability", detail: "Scaling databases, latency and throughput, CAP and service boundaries." },
  ],
  checked: "2026-11-28",
};

export default topic;
