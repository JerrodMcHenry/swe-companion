import type { LearningResource } from "../types";

// Systems and low-latency engineering: computer architecture, performance, low-latency C++, trading systems.
const resources: Record<string, LearningResource> = {
  // ----- Computer architecture -----
  "meyers-cpu-caches": {
    kind: "Video", title: "CPU Caches and Why You Care", by: "Scott Meyers, code::dive 2014", url: "https://www.youtube.com/watch?v=WDIkqP4JbkE",
    duration: "1:16:57", level: "Intermediate", access: "Free",
    note: "The classic explanation of why caches dominate performance: cache hierarchy, prefetching, false sharing and what to change in your code.",
  },
  "carruth-data-structures": {
    kind: "Video", title: "Efficiency with Algorithms, Performance with Data Structures", by: "Chandler Carruth, CppCon 2014", url: "https://www.youtube.com/watch?v=fHNmRkzxHWs",
    duration: "1:13:41", level: "Intermediate", access: "Free",
    note: "Why contiguous data structures usually beat linked ones on real hardware, and how to choose containers with the memory system in mind.",
  },
  "drepper-memory": {
    kind: "Article", title: "What Every Programmer Should Know About Memory (PDF)", by: "Ulrich Drepper, Red Hat, 2007", url: "https://www.akkadia.org/drepper/cpumemory.pdf",
    level: "Advanced", access: "Free",
    note: "The standard deep reference on caches, cache lines, NUMA and what programs can do about them. Long; read the cache and \"What Programmers Can Do\" sections first.",
  },
  "algorithmica-branching": {
    kind: "Article", title: "The Cost of Branching", by: "Sergey Slotin, Algorithms for Modern Hardware", url: "https://en.algorithmica.org/hpc/pipelining/branching/",
    access: "Free", note: "Measures what a mispredicted branch costs in a pipelined CPU and how branch prediction behaves on predictable and random data.",
  },
  "algorithmica-simd": {
    kind: "Article", title: "SIMD Parallelism", by: "Sergey Slotin, Algorithms for Modern Hardware", url: "https://en.algorithmica.org/hpc/simd/",
    access: "Free", note: "What vector instructions are and how one instruction processes several values at once. The introduction is enough for a high-level understanding.",
  },
  "igoro-cache-effects": {
    kind: "Exercise", title: "Gallery of Processor Cache Effects", by: "Igor Ostrovsky", url: "https://igoro.com/archive/gallery-of-processor-cache-effects/",
    access: "Free", note: "Short experiments showing cache lines, cache sizes, associativity and instruction-level parallelism. Rewrite and time them on your own machine.",
  },
  "csapp-3e": {
    kind: "Book", title: "Computer Systems: A Programmer's Perspective, 3rd edition", by: "Randal Bryant and David O'Hallaron", url: "https://csapp.cs.cmu.edu/",
    access: "Paid", note: "The standard textbook on how programs run on real hardware, written for programmers rather than chip designers.",
  },

  // ----- Low-latency performance -----
  "gross-cppcon-2024": {
    kind: "Video", title: "When Nanoseconds Matter: Ultrafast Trading Systems in C++", by: "David Gross, CppCon 2024", url: "https://www.youtube.com/watch?v=sX2nF1fW7kI",
    duration: "1:28:51", level: "Advanced", access: "Free",
    note: "A trading-firm engineer on designing for low latency from the start: order book data structures, queues, shared memory, concurrency cost and measurement.",
  },
  "tene-measuring-latency": {
    kind: "Video", title: "How NOT to Measure Latency", by: "Gil Tene, Strange Loop 2015", url: "https://www.youtube.com/watch?v=lJ8ydIuPFeU",
    duration: "42:59", level: "Intermediate", access: "Free",
    note: "Why averages and naive percentiles mislead, what coordinated omission is, and how to measure and report latency honestly.",
  },
  "pikus-atomics": {
    kind: "Video", title: "C++ atomics, from basic to advanced. What do they really do?", by: "Fedor Pikus, CppCon 2017", url: "https://www.youtube.com/watch?v=ZQFzMfHIxng",
    duration: "1:14:22", level: "Advanced", access: "Free",
    note: "What C++ atomic operations and memory orderings express to readers, and what they actually make the compiler and hardware do.",
  },
  "rigtorp-low-latency-guide": {
    kind: "Article", title: "Low Latency Tuning Guide", by: "Erik Rigtorp", url: "https://rigtorp.se/low-latency-guide/",
    access: "Free", note: "Practical Linux tuning for latency-sensitive systems: CPU isolation, interrupt affinity, huge pages, power management and avoiding interference on dedicated cores.",
  },
  "gregg-perf-examples": {
    kind: "Docs", title: "Linux perf Examples", by: "Brendan Gregg", url: "https://www.brendangregg.com/perf.html",
    access: "Free", note: "The practical reference for perf: counting events, sampling CPU profiles, tracing and generating flame graphs, with copy-paste commands.",
  },
  "preshing-lock-free": {
    kind: "Article", title: "An Introduction to Lock-Free Programming", by: "Jeff Preshing", url: "https://preshing.com/20120612/an-introduction-to-lock-free-programming/",
    access: "Free", note: "A clear map of lock-free techniques: atomic read-modify-write, compare-and-swap loops, the ABA problem and memory ordering.",
  },
  "perf-ninja": {
    kind: "Exercise", title: "Performance Ninja", by: "Denis Bakhvalov", url: "https://github.com/dendibakh/perf-ninja",
    level: "Advanced", access: "Free", note: "Hands-on labs: profile a slow C++ program, find the bottleneck (cache misses, branch mispredictions, vectorization) and fix it. Each lab has a video.",
  },
  "cpp-concurrency-in-action-2e": {
    kind: "Book", title: "C++ Concurrency in Action, Second Edition", by: "Anthony Williams", url: "https://www.manning.com/books/c-plus-plus-concurrency-in-action-second-edition",
    access: "Paid", note: "The standard book on C++ threads, the memory model, atomics and lock-free data structures, by a member of the standards committee.",
  },

  // ----- Trading systems -----
  "jane-street-build-exchange": {
    kind: "Video", title: "How to Build an Exchange", by: "Jane Street Tech Talk, 2017", url: "https://www.youtube.com/watch?v=b1e4t2k2KJY",
    duration: "38:17", level: "Intermediate", access: "Free",
    note: "The limit order book, matching engine, message sequencing, market data multicast and replicated matching engines, explained through a real crossing engine.",
  },
  "jane-street-production-engineering": {
    kind: "Video", title: "Production Engineering When Trading Billions of Dollars a Day", by: "Mark Doss, Jane Street, 2026", url: "https://www.youtube.com/watch?v=zR9PpXWsKFQ",
    duration: "1:08:22", level: "Intermediate", access: "Free",
    note: "How a trading firm operates its software: features of the production environment, alerting, incident response and a worked sample incident.",
  },
  "optiver-fpga": {
    kind: "Video", title: "FPGAs and low latency trading", by: "Williston Hayes, Optiver, FPL 2020", url: "https://www.youtube.com/watch?v=RCb8PsdipHI",
    duration: "19:56", level: "Intermediate", access: "Free",
    note: "The building blocks of a simple trading system and where hardware acceleration fits. Context, not a requirement for software roles.",
  },
  "databento-microstructure": {
    kind: "Docs", title: "Market microstructure guide", by: "Databento", url: "https://databento.com/microstructure",
    access: "Free", note: "Short definitions of the vocabulary trading engineers use: L1/L2/L3 and market-by-order data, tick-to-trade latency, self-match prevention and the Market Access Rule.",
  },
  "nasdaq-itch-spec": {
    kind: "Docs", title: "Nasdaq TotalView-ITCH 5.0 specification (PDF)", by: "Nasdaq", url: "https://www.nasdaqtrader.com/content/technicalsupport/specifications/dataproducts/NQTVITCHspecification.pdf",
    level: "Advanced", access: "Free", note: "A real market data protocol: binary message formats for adding, executing, cancelling, deleting and replacing orders. Writing a parser that rebuilds the book is a strong project.",
  },
  "fix-protocol-overview": {
    kind: "Docs", title: "The FIX Protocol", by: "FIX Trading Community", url: "https://fixtrading.org/standards/fix-protocol/",
    level: "Intermediate", access: "Free", note: "The standards body's introduction: tagged fields, components and messages for orders and executions, FIX Latest versus legacy 4.2 and 4.4, and the specification documents to download.",
  },
  "onixs-fixt-session": {
    kind: "Docs", title: "FIXT 1.1: Session Protocol", by: "OnixS FIX Dictionary (reproduces the FIX specification)", url: "https://www.onixs.biz/fix-dictionary/fixt1.1/section_session_protocol.html",
    level: "Advanced", access: "Free", note: "The session layer under order entry: logon, continuous sequence numbers, gap detection with resend requests, sequence resets and logout.",
  },
  "nautilus-backtest-execution-flow": {
    kind: "Docs", title: "Backtest Execution Flow", by: "NautilusTrader documentation", url: "https://nautilustrader.io/docs/latest/concepts/backtesting/execution-flow/",
    level: "Advanced", access: "Free", note: "How an open-source event-driven engine orders market data, simulated matching, strategy callbacks and latency within each timestamp. Read it for the design, not the framework's API.",
  },
};

export default resources;
