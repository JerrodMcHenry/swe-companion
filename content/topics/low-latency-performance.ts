import type { Topic } from "../types";

const topic: Topic = {
  slug: "low-latency-performance",
  title: "Low-latency performance",
  summary: "Measuring and removing latency on the hot path: profiling, cache-friendly C++, lock-free queues and system tuning.",
  why: "Trading systems and other latency-critical software are judged on tail latency, not averages. Experienced quantitative developer and low-latency postings ask for profiling, concurrency and systems-performance skills.",
  know: [
    "Measuring latency: percentiles and tails, histograms, and coordinated omission",
    "Profiling with perf, hardware counters and flame graphs before changing code",
    "Cache-friendly C++: contiguous data, avoiding pointer chasing, and keeping hot data small",
    "Keeping the hot path predictable: no allocation, system calls, locks or logging in the critical loop",
    "Atomics and memory ordering (relaxed, acquire, release, sequentially consistent) and what they cost",
    "Lock-free single-producer single-consumer queues and when a lock is simpler and fast enough",
    "System tuning: CPU isolation and pinning, interrupts, huge pages and power states",
    "Network latency at a conceptual level: kernel bypass, user-space networking and shared memory between processes",
  ],
  watch: ["gross-cppcon-2024", "tene-measuring-latency", "pikus-atomics"],
  read: ["gregg-perf-examples", "preshing-lock-free", "rigtorp-low-latency-guide"],
  practice: ["perf-ninja"],
  practiceNote: "Implement a single-producer single-consumer ring buffer, measure its latency distribution with a histogram, and explain the p99 before and after one optimization.",
  books: ["cpp-concurrency-in-action-2e"],
  start: { watch: "gross-cppcon-2024", practice: "perf-ninja" },
  howToUse: "Gross's talk is the overview; Tene covers measurement, Pikus and Preshing cover atomics and lock-free code, Gregg covers profiling and Rigtorp covers system tuning. Kernel bypass is covered only conceptually, by Gross and Rigtorp.",
  interview: [
    { title: "Operating Systems: Performance & low latency", href: "/questions/operating-systems?group=Performance+%26+low+latency", detail: "Atomics, tail latency, profiling, context switches and allocation on the hot path." },
    { title: "C++: Concurrency", href: "/questions/cpp?group=Concurrency+in+C%2B%2B", detail: "Data races, std::atomic and condition variables." },
    { title: "Operating Systems: Concurrency", href: "/questions/operating-systems?group=Concurrency", detail: "Race conditions, deadlocks and asynchronous code." },
    { title: "Concurrency problems", href: "/problems?pattern=Concurrency", detail: "Coding problems on threads and synchronization." },
  ],
  checked: "2026-11-28",
};

export default topic;
