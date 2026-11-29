import type { Topic } from "../types";

const topic: Topic = {
  slug: "computer-architecture",
  title: "Computer architecture for programmers",
  summary: "Caches, memory layout, branch prediction and SIMD: why the same algorithm runs at very different speeds.",
  why: "At low latency, how code uses the CPU and memory often matters more than its algorithmic complexity. Quantitative developer postings and interviews ask about caches, memory layout and processor performance.",
  know: [
    "The memory hierarchy: registers, L1/L2/L3 caches and main memory, and their rough latencies",
    "Cache lines, spatial and temporal locality, and hardware prefetching",
    "False sharing between cores and how padding or layout avoids it",
    "Pipelines and branch prediction: what a misprediction costs and when branchless code helps",
    "SIMD at a high level: one instruction on several values, and code shapes compilers can vectorize",
    "NUMA: why memory attached to another socket is slower and how thread and memory placement matter",
    "Data layout: contiguous containers, arrays of structs versus structs of arrays, and fewer pointer chases",
  ],
  watch: ["meyers-cpu-caches", "carruth-data-structures"],
  read: ["drepper-memory", "algorithmica-branching", "algorithmica-simd"],
  practice: ["igoro-cache-effects"],
  practiceNote: "Benchmark summing one field over an array of structs and a struct of arrays at several sizes, and explain the results in terms of cache lines.",
  books: ["csapp-3e"],
  start: { watch: "meyers-cpu-caches", practice: "igoro-cache-effects" },
  howToUse: "Meyers and Carruth cover caches and data layout; Algorithmica covers branching and SIMD. NUMA is covered only by Drepper's paper, which is long and deep: read its cache and \"What Programmers Can Do\" sections first.",
  interview: [
    { title: "Operating Systems: Performance & low latency", href: "/questions/operating-systems?group=Performance+%26+low+latency", detail: "Cache locality, false sharing, alignment and padding." },
    { title: "Operating Systems: Processes & memory", href: "/questions/operating-systems?group=Processes+%26+memory", detail: "Processes and threads, stack and heap, virtual memory." },
    { title: "C++: Memory & pointers", href: "/questions/cpp?group=Memory+%26+pointers", detail: "Pointers, references, and stack versus heap allocation." },
  ],
  checked: "2026-11-28",
};

export default topic;
