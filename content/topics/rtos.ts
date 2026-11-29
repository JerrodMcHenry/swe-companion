import type { Topic } from "../types";

const topic: Topic = {
  slug: "rtos",
  title: "Real-time operating systems (RTOS)",
  summary: "Hard and soft deadlines, tasks and priority scheduling, queues, semaphores and mutexes, and interrupts in an RTOS.",
  why: "Many firmware postings ask for RTOS experience, and RTOS concurrency bugs (races, deadlocks, priority inversion, stack overflows) are a standard embedded interview topic.",
  know: [
    "Hard versus soft real-time deadlines, and what makes behaviour deterministic",
    "When a superloop is enough and when an RTOS helps",
    "Tasks, task states and per-task stacks; preemptive, priority-based scheduling and the tick",
    "Queues, binary and counting semaphores, mutexes and task notifications, and which to use for what",
    "Interrupts in an RTOS: interrupt-safe API calls, deferring work from an ISR to a task, and interrupt priorities",
    "Race conditions, deadlock, starvation, and priority inversion with priority inheritance",
    "Static versus dynamic allocation, sizing task stacks and detecting stack overflow",
    "FreeRTOS and Zephyr as the two common open-source choices, with the same core concepts",
  ],
  watch: ["digikey-intro-rtos", "qp-race-conditions", "qp-rtos-part-1"],
  read: ["freertos-kernel-book", "zephyr-kernel-services"],
  practice: ["freertos-qemu-demo", "wokwi"],
  practiceNote: "Write a producer task fed by a timer interrupt and a consumer task joined by a queue; then share a resource through a mutex and make priority inversion happen on purpose.",
  start: { watch: "digikey-intro-rtos", read: "freertos-kernel-book" },
  howToUse: "The DigiKey playlist covers every item in short FreeRTOS lessons on an ESP32, which Wokwi can simulate; the FreeRTOS book is the reference, with chapter 7 for interrupts, chapter 8 for mutexes and priority inversion and chapter 13 for stack overflow. The Quantum Leaps lessons explain races and what an RTOS does underneath, and the Zephyr docs map the same concepts if a target employer uses Zephyr.",
  interview: [
    { title: "Embedded: Interrupts & real-time", href: "/questions/embedded?group=Interrupts+%26+real-time", detail: "ISR rules, priority inversion, mutexes versus semaphores and RTOS versus superloop." },
    { title: "Operating Systems: Concurrency", href: "/questions/operating-systems?group=Concurrency", detail: "Race conditions, deadlocks and synchronization in general." },
    { title: "Concurrency problems", href: "/problems?pattern=Concurrency", detail: "Coding problems on threads and synchronization." },
  ],
  checked: "2026-11-28",
};

export default topic;
