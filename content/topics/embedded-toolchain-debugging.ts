import type { Topic } from "../types";

const topic: Topic = {
  slug: "embedded-toolchain-debugging",
  title: "Embedded toolchains and debugging",
  summary: "Cross-compiling, startup code and linker scripts, flashing, on-chip debugging, tracing and testing firmware on the host.",
  why: "Firmware is built on one machine and runs on another with no screen, so knowing how the image is built, loaded and debugged is what lets you fix a board that does nothing.",
  know: [
    "Cross-compilation with GCC for Arm (arm-none-eabi): compiler, linker, binutils and the ELF, map and binary outputs",
    "Linker scripts at a conceptual level: flash and RAM regions, and where code, data, .bss and the stack go",
    "Startup code: the vector table, the reset handler and what happens before main",
    "Flashing and debugging through a probe over SWD or JTAG with GDB and OpenOCD: breakpoints, stepping and reading memory",
    "Tracing without stopping the CPU: printf over UART, semihosting, SWO, and toggling a pin for a logic analyser",
    "Diagnosing a HardFault from the fault status and stacked registers",
    "Unit testing firmware modules on the host computer with fakes for the hardware (Unity or CppUTest)",
  ],
  watch: ["qp-startup-code", "qp-printf-tracing", "qp-unit-testing"],
  read: ["interrupt-zero-to-main", "interrupt-linker-scripts", "interrupt-debug-interfaces", "interrupt-printf"],
  practice: ["renode-first-demo", "interrupt-hardfault-debug", "interrupt-unit-testing"],
  practiceNote: "Take one driver from your own firmware, put the register access behind a small interface, and unit test the logic on your computer with a fake.",
  books: ["tdd-embedded-c"],
  start: { read: "interrupt-zero-to-main" },
  howToUse: "The first three Interrupt articles cover the build, linker script and probe debugging in order, and the fourth compares printf, semihosting and SWO output; the Quantum Leaps lessons show startup, printf tracing and testing on a board. Renode lets you practise running and debugging firmware with GDB without a board, though a real probe and board teach things emulation cannot.",
  interview: [
    { title: "Embedded: Debugging & bring-up", href: "/questions/embedded?group=Debugging+%26+bring-up", detail: "Reset to main, HardFaults, tracing, watchdogs and host testing." },
    { title: "Testing & Debugging: Debugging", href: "/questions/testing-debugging?group=Debugging", detail: "General debugging method: reproduce, isolate, fix and verify." },
    { title: "Testing & Debugging: Testing", href: "/questions/testing-debugging?group=Testing", detail: "Unit and integration tests, fakes, stubs and mocks." },
  ],
  checked: "2026-11-28",
};

export default topic;
