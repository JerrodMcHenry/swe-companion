import type { Topic } from "../types";

const topic: Topic = {
  slug: "concurrency-async",
  title: "Concurrency and async programming",
  summary: "Threads and async I/O, race conditions, locks, deadlocks, thread pools and backpressure.",
  why: "Servers handle many requests at once, and concurrency bugs are some of the hardest to find. Interviewers ask how you would keep shared state correct and a service responsive.",
  know: [
    "Concurrency versus parallelism, and CPU-bound versus I/O-bound work",
    "Threads versus async I/O with an event loop, and the cost of blocking an event loop",
    "Race conditions and critical sections",
    "Locks and mutexes; atomic operations at the level of what they guarantee",
    "Deadlocks and how lock ordering prevents them",
    "Thread pools and executors, and why their size is bounded",
    "async/await in your language (Python asyncio, JavaScript promises, Java virtual threads as the blocking-style alternative)",
    "Backpressure: bounding queues and rejecting or slowing work when overloaded",
  ],
  watch: ["gopalan-concurrency-deadlocks", "roberts-event-loop", "schafer-asyncio"],
  read: ["ostep", "oracle-virtual-threads", "hodges-young-bloods"],
  practice: ["deadlock-empire", "go-tour-concurrency"],
  start: { watch: "gopalan-concurrency-deadlocks", practice: "deadlock-empire" },
  howToUse: "Gopalan's lecture and the OSTEP Concurrency part (threads, locks, condition variables, semaphores, concurrency bugs, event-based concurrency) cover the concepts. Then take the async model of your language: Roberts for JavaScript, Schafer for Python, the Oracle page for Java. Hodges covers backpressure briefly; atomics beyond the basics need deeper study.",
  interview: [
    { title: "Operating Systems & Concurrency: Concurrency", href: "/questions/operating-systems?group=Concurrency", detail: "Races, deadlocks, the GIL and asyncio." },
    { title: "Concurrency coding problems", href: "/problems?pattern=Concurrency", detail: "Interview-style concurrency problems." },
    { title: "Backend Engineering: Async", href: "/questions/backend-engineering?group=Async", detail: "Blocking calls inside async request handlers." },
    { title: "JavaScript: Async", href: "/questions/javascript?group=Async", detail: "Promises and the event loop." },
  ],
  checked: "2026-11-28",
};

export default topic;
