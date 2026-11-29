import type { LearningResource } from "../types";

// Embedded and firmware engineering: C, electronics basics, microcontrollers and peripherals, toolchains and debugging, RTOS, firmware architecture.
const resources: Record<string, LearningResource> = {
  // ----- Shared across embedded topics -----
  wokwi: {
    kind: "Exercise", title: "Wokwi simulator", by: "Wokwi", url: "https://wokwi.com/",
    access: "Free", level: "Entry",
    note: "Browser simulator for STM32C031, Raspberry Pi Pico, ESP32 and Arduino boards with buttons, LEDs and sensors. Free for personal use; useful practice, not a substitute for real hardware.",
  },
  "making-embedded-systems-2e": {
    kind: "Book", title: "Making Embedded Systems, 2nd edition", by: "Elecia White (O'Reilly)", url: "https://github.com/eleciawhite/making-embedded-systems",
    level: "Intermediate", access: "Paid",
    note: "The standard practical book: architecture, bring-up, interrupts, peripherals, debugging, firmware updates and power. The linked companion repository with chapter notes is free.",
  },

  // ----- C for embedded -----
  "qp-stdint": {
    kind: "Video", title: "Lesson 11: Standard integers (stdint.h) and mixing integer types", by: "Miro Samek, Quantum Leaps", url: "https://www.youtube.com/watch?v=9uvj6eugbJE",
    duration: "28:34", level: "Entry", access: "Free",
    note: "Fixed-width integer types, endianness, integer promotion, and the surprises of mixing signed and unsigned types in expressions.",
  },
  "qp-bitwise": {
    kind: "Video", title: "Lesson 6: Bit-wise operators in C", by: "Miro Samek, Quantum Leaps", url: "https://www.youtube.com/watch?v=7Iru_LM3qY0",
    duration: "17:05", level: "Entry", access: "Free",
    note: "All six bitwise operators, used to set, clear, toggle and shift individual bits in a GPIO data register.",
  },
  "qp-volatile": {
    kind: "Video", title: "Lesson 5: Preprocessor and the volatile keyword in C", by: "Miro Samek, Quantum Leaps", url: "https://www.youtube.com/watch?v=5MzilJ2-MGY",
    duration: "14:29", level: "Entry", access: "Free",
    note: "Register-access macros with the preprocessor, and using volatile so hardware access works at any optimization level.",
  },
  "beej-c": {
    kind: "Book", title: "Beej's Guide to C Programming", by: "Brian \"Beej Jorgensen\" Hall", url: "https://beej.us/guide/bgc/html/split/",
    level: "Entry", access: "Free",
    note: "A friendly, complete C tutorial. Pointers (chapters 5, 11, 23), structs (8, 20), qualifiers (16), the preprocessor (19), bitwise operations (24) and fixed-width types (37).",
  },
  "regehr-ub-guide": {
    kind: "Article", title: "A Guide to Undefined Behavior in C and C++, Part 1", by: "John Regehr", url: "https://blog.regehr.org/archives/213",
    level: "Intermediate", access: "Free",
    note: "What undefined behaviour is, why compilers exploit it, and common cases such as signed overflow and out-of-range shifts.",
  },
  "modern-c-gustedt": {
    kind: "Book", title: "Modern C (C23 edition)", by: "Jens Gustedt", url: "https://gustedt.gitlabpages.inria.fr/modern-c/",
    level: "Intermediate", access: "Free",
    note: "A rigorous book on current C by a member of the C standards committee. The author's page links the free version; Manning sells the print edition.",
  },
  "exercism-c": {
    kind: "Exercise", title: "Exercism C track", by: "Exercism", url: "https://exercism.org/tracks/c",
    access: "Free with account",
    note: "C exercises with automated tests and optional mentoring, including a circular-buffer exercise.",
  },

  // ----- Electronics basics -----
  "digikey-read-datasheet": {
    kind: "Video", title: "How To Read A Datasheet", by: "Becky Stern, DigiKey", url: "https://www.youtube.com/watch?v=v2d5H5k_SAc",
    duration: "11:15", level: "Entry", access: "Free",
    note: "Absolute maximum ratings, recommended operating conditions and pinouts, with an LED, a sensor and a microcontroller board as examples.",
  },
  "digikey-multimeter": {
    kind: "Video", title: "How To Use a Multimeter", by: "Becky Stern, DigiKey", url: "https://www.youtube.com/watch?v=DLO1LMjQN34",
    duration: "5:13", level: "Entry", access: "Free",
    note: "Continuity, voltage, resistance and current measurements, and common mistakes. Practising needs a multimeter.",
  },
  "sparkfun-ohms-law": {
    kind: "Article", title: "Voltage, Current, Resistance, and Ohm's Law", by: "SparkFun Learn", url: "https://learn.sparkfun.com/tutorials/voltage-current-resistance-and-ohms-law/all",
    level: "Entry", access: "Free",
    note: "The three quantities and Ohm's law, ending with sizing a current-limiting resistor for an LED.",
  },
  "sparkfun-pull-up": {
    kind: "Article", title: "Pull-up Resistors", by: "SparkFun Learn", url: "https://learn.sparkfun.com/tutorials/pull-up-resistors/all",
    level: "Entry", access: "Free",
    note: "Why an unconnected input floats, how a pull-up gives it a defined level, and how to choose the resistor value.",
  },
  "sparkfun-logic-levels": {
    kind: "Article", title: "Logic Levels", by: "SparkFun Learn", url: "https://learn.sparkfun.com/tutorials/logic-levels/all",
    level: "Entry", access: "Free",
    note: "Input and output voltage thresholds for 5 V and 3.3 V parts, and when two devices need level shifting.",
  },
  "sparkfun-oscilloscope": {
    kind: "Article", title: "How to Use an Oscilloscope", by: "SparkFun Learn", url: "https://learn.sparkfun.com/tutorials/how-to-use-an-oscilloscope/all",
    level: "Entry", access: "Free",
    note: "Bandwidth and sample rate, vertical and horizontal controls, triggers and probes, then measuring voltage, frequency and ringing. Practising needs an oscilloscope and a low-voltage circuit.",
  },
  "nordic-physical-debugging": {
    kind: "Docs", title: "Physical debugging (nRF Connect SDK Intermediate, lesson 2)", by: "Nordic Semiconductor DevAcademy", url: "https://academy.nordicsemi.com/courses/nrf-connect-sdk-intermediate/lessons/lesson-2-debugging/topic/physical-debugging/",
    level: "Intermediate", access: "Free",
    note: "When to reach for a multimeter, logic analyser, oscilloscope or power profiler, after checking power and wiring, and toggling pins to trace code. Nordic examples; the methods are general.",
  },
  "sparkfun-schematic": {
    kind: "Article", title: "How to Read a Schematic", by: "SparkFun Learn", url: "https://learn.sparkfun.com/tutorials/how-to-read-a-schematic/all",
    level: "Entry", access: "Free",
    note: "Common symbols, net labels and reading a real board's schematic, enough to find which pin connects to what.",
  },
  "falstad-circuit": {
    kind: "Exercise", title: "Circuit Simulator", by: "Paul Falstad", url: "https://www.falstad.com/circuit/",
    level: "Entry", access: "Free",
    note: "Build and probe small circuits in the browser: voltage dividers, LED resistors and pull-ups, with animated current flow.",
  },
  "wokwi-logic-analyzer": {
    kind: "Docs", title: "Logic Analyzer Guide", by: "Wokwi docs", url: "https://docs.wokwi.com/guides/logic-analyzer",
    level: "Entry", access: "Free",
    note: "Capture UART, I2C or SPI signals from a simulated board and decode them in the free PulseView application, the same workflow as with a real analyser.",
  },

  // ----- Microcontrollers and peripherals -----
  "qp-control-world": {
    kind: "Video", title: "Lesson 4: How to control the world outside?", by: "Miro Samek, Quantum Leaps", url: "https://www.youtube.com/watch?v=1Kjh0CAgnl4",
    duration: "16:44", level: "Entry", access: "Free",
    note: "Blinking an LED by reading the board manual and datasheet, then writing memory-mapped GPIO registers in the debugger, including clock gating.",
  },
  "qp-interrupts-cortex-m": {
    kind: "Video", title: "Lesson 18: Interrupts Part 3, How interrupts work on ARM Cortex-M", by: "Miro Samek, Quantum Leaps", url: "https://www.youtube.com/watch?v=O0Z1D6p7J5A",
    duration: "15:27", level: "Intermediate", access: "Free",
    note: "How Cortex-M stacks registers on interrupt entry so handlers can be plain C functions. Parts 1 and 2 in the course cover interrupt basics.",
  },
  "rs-understanding-i2c": {
    kind: "Video", title: "Understanding I2C", by: "Rohde & Schwarz", url: "https://www.youtube.com/watch?v=CAvawEcxoPU",
    duration: "10:57", level: "Entry", access: "Free",
    note: "I2C frames bit by bit: start, address, read/write, acknowledge, data and stop, plus open-drain lines and pull-up values.",
  },
  "rs-understanding-spi": {
    kind: "Video", title: "Understanding SPI", by: "Rohde & Schwarz", url: "https://www.youtube.com/watch?v=0nVNwozXsIc",
    duration: "11:50", level: "Entry", access: "Free",
    note: "Chip select, clock, MOSI and MISO, clock polarity and phase (the four SPI modes) and multi-device wiring.",
  },
  "interrupt-cortex-m-exceptions": {
    kind: "Article", title: "A Practical guide to ARM Cortex-M Exception Handling", by: "Chris Coleman, Interrupt (Memfault)", url: "https://interrupt.memfault.com/blog/arm-cortex-m-exceptions-and-nvic",
    level: "Intermediate", access: "Free",
    note: "The NVIC, priority numbers, enabling and pending interrupts, PRIMASK and BASEPRI, tail-chaining and late arrival, with code examples.",
  },
  "sparkfun-serial": {
    kind: "Article", title: "Serial Communication", by: "SparkFun Learn", url: "https://learn.sparkfun.com/tutorials/serial-communication/all",
    level: "Entry", access: "Free",
    note: "Asynchronous serial and UARTs: baud rate, framing, start and stop bits, wiring TX to RX, and common mistakes.",
  },
  "sparkfun-adc": {
    kind: "Article", title: "Analog to Digital Conversion", by: "SparkFun Learn", url: "https://learn.sparkfun.com/tutorials/analog-to-digital-conversion/all",
    level: "Entry", access: "Free",
    note: "How an ADC turns a voltage into a number, and the ratiometric formula relating the reading, system voltage and resolution (Arduino examples).",
  },
  "ti-can-intro": {
    kind: "Article", title: "Introduction to the Controller Area Network (CAN) (PDF)", by: "Steve Corrigan, Texas Instruments (SLOA101B, 2016)", url: "https://www.ti.com/lit/an/sloa101b/sloa101b.pdf",
    level: "Intermediate", access: "Free",
    note: "Classic CAN: standard and extended frames, arbitration with dominant and recessive bits, message types, error checking and fault confinement, and bus wiring with transceivers. CAN FD is not covered.",
  },
  "lowbyte-bare-metal": {
    kind: "Playlist", title: "Blinky To Bootloader: Bare Metal Programming Series", by: "Low Byte Productions", url: "https://www.youtube.com/playlist?list=PLP29wDx6QmW7HaCrRydOnxcy8QmW0SNdQ",
    videos: 18, level: "Intermediate", access: "Free",
    note: "Builds Cortex-M4 firmware from scratch: blinky, memory-mapped I/O and interrupts, timers and PWM, then a bootloader. Following along needs an STM32F401RE board.",
  },
  "embedded-rust-book": {
    kind: "Book", title: "The Embedded Rust Book", by: "Rust Embedded Working Group", url: "https://docs.rust-embedded.org/book/",
    level: "Intermediate", access: "Free",
    note: "Rust on bare-metal Cortex-M: setup, peripherals, concurrency and mixing C with Rust. Optional, for employers that ask for Rust.",
  },

  // ----- Toolchain and debugging -----
  "qp-startup-code": {
    kind: "Video", title: "Lesson 13: Startup Code Part 1, How the CPU gets from reset to main", by: "Miro Samek, Quantum Leaps", url: "https://www.youtube.com/watch?v=zFAnW7Tzu4U",
    duration: "23:27", level: "Intermediate", access: "Free",
    note: "How startup code initialises the data sections, how they appear in the linker map file, and the vector table at reset.",
  },
  "qp-printf-tracing": {
    kind: "Video", title: "Lesson 45: Software Tracing with printf", by: "Miro Samek, Quantum Leaps", url: "https://www.youtube.com/watch?v=i8lYMDcyLAM",
    duration: "27:53", level: "Intermediate", access: "Free",
    note: "Implementing printf on two boards, and the shortcomings of debugging by printf.",
  },
  "qp-unit-testing": {
    kind: "Video", title: "Lesson 49: Embedded Unit Testing", by: "Miro Samek, Quantum Leaps", url: "https://www.youtube.com/watch?v=kcpHuuEt1xs",
    duration: "23:45", level: "Intermediate", access: "Free",
    note: "Why testing matters for firmware, with ways to test on the host computer and on the target, and how to get the tools.",
  },
  "interrupt-zero-to-main": {
    kind: "Article", title: "From Zero to main(): Bare metal C", by: "François Baldassari, Interrupt (Memfault)", url: "https://interrupt.memfault.com/blog/zero-to-main-1",
    level: "Intermediate", access: "Free",
    note: "What runs before main on a Cortex-M: the vector table, the reset handler, copying .data and zeroing .bss.",
  },
  "interrupt-linker-scripts": {
    kind: "Article", title: "From Zero to main(): Demystifying Firmware Linker Scripts", by: "François Baldassari, Interrupt (Memfault)", url: "https://interrupt.memfault.com/blog/how-to-write-linker-scripts-for-firmware",
    level: "Intermediate", access: "Free",
    note: "Memory regions, sections and symbols in a GNU linker script, and how to inspect the result with the binutils tools.",
  },
  "interrupt-debug-interfaces": {
    kind: "Article", title: "A Deep Dive into ARM Cortex-M Debug Interfaces", by: "Chris Coleman, Interrupt (Memfault)", url: "https://interrupt.memfault.com/blog/a-deep-dive-into-arm-cortex-m-debug-interfaces",
    level: "Intermediate", access: "Free",
    note: "How JTAG and SWD connect a debug probe to the chip, and how OpenOCD or a J-Link server lets GDB flash, halt and inspect it.",
  },
  "interrupt-hardfault-debug": {
    kind: "Article", title: "How to debug a HardFault on an ARM Cortex-M MCU", by: "Chris Coleman, Interrupt (Memfault)", url: "https://interrupt.memfault.com/blog/cortex-m-hardfault-debug",
    level: "Intermediate", access: "Free",
    note: "Worked examples of reading the fault status registers and the stacked registers to find the instruction that crashed.",
  },
  "interrupt-unit-testing": {
    kind: "Article", title: "Embedded C/C++ Unit Testing Basics", by: "Tyler Hoffman, Interrupt (Memfault)", url: "https://interrupt.memfault.com/blog/unit-testing-basics",
    level: "Intermediate", access: "Free",
    note: "A worked CppUTest setup that runs firmware modules on the host, with fakes, stubs and mocks replacing hardware.",
  },
  "interrupt-printf": {
    kind: "Article", title: "Exploring printf on Cortex-M", by: "Noah Pendleton, Interrupt (Memfault)", url: "https://interrupt.memfault.com/blog/printf-on-embedded",
    level: "Intermediate", access: "Free",
    note: "What printf costs on a microcontroller, and the output options: UART, semihosting and SWO.",
  },
  "renode-first-demo": {
    kind: "Exercise", title: "Renode: Running your first demo", by: "Renode documentation (Antmicro)", url: "https://renode.readthedocs.io/en/latest/introduction/demo.html",
    level: "Intermediate", access: "Free",
    note: "Run firmware for an emulated STM32F4 board on your computer. The same documentation covers attaching GDB. Emulation does not replace a real board.",
  },
  "tdd-embedded-c": {
    kind: "Book", title: "Test-Driven Development for Embedded C", by: "James W. Grenning (Pragmatic Bookshelf, 2011)", url: "https://pragprog.com/titles/jgade/test-driven-development-for-embedded-c/",
    level: "Intermediate", access: "Paid",
    note: "The standard book on test-driving C code that talks to hardware, using Unity and CppUTest. First edition, still in print.",
  },

  // ----- RTOS -----
  "digikey-intro-rtos": {
    kind: "Playlist", title: "Introduction to RTOS", by: "Shawn Hymel, DigiKey", url: "https://www.youtube.com/playlist?list=PLEBQazB0HUyQ4hAPU1cJED6t3DU0h34bz",
    videos: 12, level: "Intermediate", access: "Free",
    note: "Short FreeRTOS lessons on an ESP32: scheduling, memory, queues, mutexes, semaphores, timers, interrupts, deadlock, priority inversion and multicore.",
  },
  "qp-rtos-part-1": {
    kind: "Video", title: "Lesson 22: RTOS Part 1, What is a Real-Time Operating System?", by: "Miro Samek, Quantum Leaps", url: "https://www.youtube.com/watch?v=TEq3-p0GWGI",
    duration: "23:25", level: "Intermediate", access: "Free",
    note: "Extends the superloop so several background loops run seemingly at once, the core idea of an RTOS. Parts 2 to 7 cover context switching, scheduling and mutual exclusion.",
  },
  "qp-race-conditions": {
    kind: "Video", title: "Lesson 20: Race Conditions, What are they and how to avoid them?", by: "Miro Samek, Quantum Leaps", url: "https://www.youtube.com/watch?v=3ha72Y8pyD4",
    duration: "16:57", level: "Intermediate", access: "Free",
    note: "What race conditions are, why they are hard to find, and how to avoid them, shown on a microcontroller.",
  },
  "freertos-kernel-book": {
    kind: "Book", title: "Mastering the FreeRTOS Real Time Kernel", by: "FreeRTOS (official)", url: "https://github.com/FreeRTOS/FreeRTOS-Kernel-Book/blob/main/toc.md",
    level: "Intermediate", access: "Free",
    note: "The official FreeRTOS book: tasks, queues, timers, interrupt management (chapter 7), mutexes and priority inversion (chapter 8) and troubleshooting.",
  },
  "zephyr-kernel-services": {
    kind: "Docs", title: "Zephyr kernel services", by: "Zephyr Project documentation", url: "https://docs.zephyrproject.org/latest/kernel/services/index.html",
    level: "Intermediate", access: "Free",
    note: "The same concepts in Zephyr, the other widely used open-source RTOS: threads, scheduling, semaphores, mutexes with priority inheritance, queues and timers.",
  },
  "freertos-qemu-demo": {
    kind: "Repo", title: "FreeRTOS Cortex-M3 demo for QEMU (MPS2)", by: "FreeRTOS (official)", url: "https://github.com/FreeRTOS/FreeRTOS/tree/main/FreeRTOS/Demo/CORTEX_MPS2_QEMU_IAR_GCC",
    level: "Intermediate", access: "Free",
    note: "An official FreeRTOS demo that builds with arm-none-eabi-gcc and runs in QEMU with no board, including a simple blinky and a debugger setup.",
  },

  // ----- Firmware architecture -----
  "qp-superloop": {
    kind: "Video", title: "Lesson 21: Foreground-Background Architecture (Superloop)", by: "Miro Samek, Quantum Leaps", url: "https://www.youtube.com/watch?v=AoLLKbvEY8Q",
    duration: "18:36", level: "Intermediate", access: "Free",
    note: "The main loop plus interrupts design most small firmware uses, and where it stops scaling.",
  },
  "qp-state-machines": {
    kind: "Video", title: "Lesson 35: State Machines Part 1, What is a state machine?", by: "Miro Samek, Quantum Leaps", url: "https://www.youtube.com/watch?v=EBSxZKjgBXI",
    duration: "24:15", level: "Intermediate", access: "Free",
    note: "How improvised context handling in event-driven code turns into spaghetti, and how states and state diagrams fix it. Later lessons implement them in C.",
  },
  "qp-active-objects-rma": {
    kind: "Video", title: "Lesson 43: Active Objects in Real-Time Part 1, Run-to-Completion and RMS/RMA", by: "Miro Samek, Quantum Leaps", url: "https://www.youtube.com/watch?v=6VhvmJVvaKY",
    duration: "14:11", level: "Advanced", access: "Free",
    note: "Converts blocking threads to active objects and asks whether they can be hard real-time, using rate-monotonic scheduling and a logic analyser to check timing.",
  },
  "qp-low-power": {
    kind: "Video", title: "Lesson 52: Using low-power sleep modes in the superloop architecture", by: "Miro Samek, Quantum Leaps", url: "https://www.youtube.com/watch?v=Fe6HoMsrplw",
    duration: "30:00", level: "Advanced", access: "Free",
    note: "Adding low-power sleep modes to the superloop correctly, which the lesson says many developers get wrong.",
  },
  "embedded-fm-dma": {
    kind: "Article", title: "Introduction to DMA", by: "Elecia White, Embedded.fm (2024)", url: "https://embedded.fm/blog/2024/10/30/introduction-to-dma",
    level: "Intermediate", access: "Free",
    note: "What direct memory access does and why firmware uses it to move data between peripherals and memory without the CPU.",
  },
  "interrupt-watchdog": {
    kind: "Article", title: "A Guide to Watchdog Timers for Embedded Systems", by: "Chris Coleman, Interrupt (Memfault)", url: "https://interrupt.memfault.com/blog/firmware-watchdog-best-practices",
    level: "Intermediate", access: "Free",
    note: "Hardware and software watchdogs, where to feed them so they catch real hangs, and recording the reset reason.",
  },
  "interrupt-dfu-cookbook": {
    kind: "Article", title: "Device Firmware Update Cookbook", by: "François Baldassari, Interrupt (Memfault)", url: "https://interrupt.memfault.com/blog/device-firmware-update-cookbook",
    level: "Advanced", access: "Free",
    note: "Designing firmware updates that do not brick a device: a bootloader, the application and an updater image, and how they hand over.",
  },
  "interrupt-bootloader": {
    kind: "Article", title: "From Zero to main(): How to Write a Bootloader from Scratch", by: "François Baldassari, Interrupt (Memfault)", url: "https://interrupt.memfault.com/blog/how-to-write-a-bootloader-from-scratch",
    level: "Advanced", access: "Free",
    note: "A worked minimal bootloader for Cortex-M: splitting flash, linker scripts for two images and jumping to the application.",
  },
};

export default resources;
