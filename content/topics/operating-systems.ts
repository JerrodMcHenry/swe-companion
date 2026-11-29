import type { Topic } from "../types";

const topic: Topic = {
  slug: "operating-systems",
  title: "Operating systems",
  summary: "Processes and threads, scheduling, virtual memory, system calls, files and concurrency.",
  why: "Every program runs on an operating system, and performance, memory and concurrency bugs make sense only once you know what it does underneath. Backend, systems and quantitative roles ask these questions directly.",
  know: [
    "Processes versus threads: what each owns and what threads share",
    "System calls, user mode and kernel mode, and the cost of crossing between them",
    "CPU scheduling and context switches at a conceptual level",
    "Virtual memory: address spaces, paging, the TLB and page faults",
    "Files and directories: file descriptors and the basic file API",
    "Race conditions and critical sections, and how locks provide mutual exclusion",
    "Condition variables and semaphores for making threads wait for each other",
    "Common concurrency bugs: deadlock and atomicity violations",
  ],
  watch: ["remzi-cs537-lectures", "remzi-threads-intro", "crashcourse-os"],
  read: ["ostep"],
  practice: ["ostep-homework"],
  start: { watch: "remzi-cs537-lectures", read: "ostep" },
  howToUse: "OSTEP and the CS 537 lectures are the same course in two formats, from the same author: use either, or both together. The relevant OSTEP chapters are 4 to 7 (processes, system calls, scheduling), 13 to 19 (virtual memory), 26 to 32 (concurrency) and 39 (files and directories).",
  interview: [
    { title: "Operating Systems & Concurrency questions", href: "/questions/operating-systems", detail: "Questions with answers on processes, memory, concurrency and performance." },
    { title: "Concurrency", href: "/questions/operating-systems?group=Concurrency", detail: "Threads, locks, deadlock and synchronization." },
    { title: "Concurrency problems", href: "/problems?pattern=Concurrency", detail: "Coding problems on coordinating threads." },
  ],
  checked: "2026-11-28",
};

export default topic;
