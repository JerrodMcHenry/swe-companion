import type { Topic } from "../types";

const topic: Topic = {
  slug: "firmware-architecture",
  title: "Firmware architecture and reliability",
  summary: "Structuring firmware that meets timing and power budgets, survives faults and updates safely in the field.",
  why: "Mid-level firmware roles expect you to design whole systems: how work is scheduled, how data moves, how the device sleeps, recovers from hangs and takes updates without being bricked.",
  know: [
    "Superloop, event-driven and RTOS-based designs, and the active object pattern",
    "State machines for device behaviour, including entry and exit actions",
    "DMA and double (ping-pong) buffering to move data without the CPU",
    "Timing budgets: interrupt latency, jitter and checking that deadlines are met",
    "Low-power modes and waking on interrupts without missing events",
    "Watchdogs, recording reset reasons, assertions and fault handling",
    "Bootloaders and firmware updates (including over the air) with a safe fallback image",
    "Hardware bring-up and awareness of safety standards (MISRA C, IEC 61508, ISO 26262) where employers require them",
  ],
  watch: ["qp-superloop", "qp-state-machines", "qp-active-objects-rma", "qp-low-power"],
  read: ["embedded-fm-dma", "interrupt-watchdog", "interrupt-dfu-cookbook"],
  practice: ["interrupt-bootloader"],
  practiceNote: "Design a battery-powered sensor node on paper: its state machine, a timing budget per event, sleep strategy, watchdog plan and how it updates firmware safely.",
  books: ["making-embedded-systems-2e"],
  start: { watch: "qp-superloop" },
  howToUse: "The Quantum Leaps lessons cover the superloop, state machines, real-time scheduling analysis for active objects and low power in that order; the three articles cover DMA, watchdogs and firmware updates. Bring-up is covered by Making Embedded Systems (chapter 3) and the physical debugging lesson in Electronics basics; for safety standards, knowing that MISRA C and functional-safety standards exist and that safety-critical employers follow them is enough at this level.",
  interview: [
    { title: "Embedded: Design", href: "/questions/embedded?group=Design", detail: "Designing a small device: architecture, state machines, power, watchdogs and updates." },
    { title: "Embedded: Interrupts & real-time", href: "/questions/embedded?group=Interrupts+%26+real-time", detail: "Real-time constraints, ISRs and RTOS choices." },
    { title: "Low-Level Design questions", href: "/questions/low-level-design", detail: "Designing classes and modules, including state machines." },
  ],
  checked: "2026-11-28",
};

export default topic;
