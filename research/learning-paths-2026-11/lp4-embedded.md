# LP4 verification record: Embedded & Firmware Engineer

Checked: 2026-11-28. Group: embedded. Files: `content/topics/{c-programming,electronics-basics,microcontrollers-peripherals,embedded-toolchain-debugging,rtos,firmware-architecture}.ts`, `content/library/embedded.ts` (51 records), `content/questions/embedded.ts` (24 questions, 5 groups; not registered in `content/questions.ts`, which the orchestrator owns).

## Method

- **Videos and playlists.** Every one was run through `ytmeta.py` on 2026-11-28. Durations and playlist counts are copied from its output. **A** = metadata verified (title, channel, duration, upload date, playable). **T** = topic verified from the description, its chapter list or, for the Quantum Leaps lessons, the lesson list on the official companion page (state-machine.com/video-course). **No captions were sampled** (LP4 addendum: the orchestrator does the C pass). No video was watched.
- **Web pages.** Fetched with curl (browser User-Agent) and checked for the promised material by term counts and extracted passages. **Content** = promised material confirmed on the page; **Partial** = some confirmed; **Status** = HTTP 200 and title only. FreeRTOS.org pages are JavaScript-rendered, so the official FreeRTOS book was verified from its GitHub source (`FreeRTOS/FreeRTOS-Kernel-Book`, raw Markdown).
- Reuse: candidates from `videos-systems-infra-frontend-data.md` §19 (DigiKey RTOS, Low Byte) and `written-books-practice.md` (Interrupt blog, Wokwi, Embedded Rust Book, Making Embedded Systems) were re-checked, not trusted.
- No library ids from other groups are referenced; no other files were edited. No human expert review has happened.

## Evidence for scope (specialties-and-languages.md, 2026-11-28)

132 embedded/firmware/flight-software titles at 16 employers, concentrated at Anduril (38), SpaceX (23) and Verkada (21); 37 of 100 postings stating years ask for 2 or fewer; median minimum 5 years. Description terms: C++ 62%, C 55%, Linux 52%, Python 42%, microcontroller/ARM 41%, I2C/SPI/UART/CAN 40%, RTOS 36%, **Rust 33%**, oscilloscope/JTAG/logic analyser 25%. The sample is tech-heavy, US-weighted and dominated by defence, aerospace and robotics employers; banks, automotive suppliers and consumer-electronics firms were not sampled. The topics therefore do not assume an electrical engineering degree, and electronics is limited to what firmware work needs.

**Rust.** 33% is a regex count of postings mentioning "Rust" and may include language lists. It supports mentioning Rust as optional, not a separate topic. Done: The Embedded Rust Book (verified Content: Cortex-M, peripherals, concurrency and interoperability chapters) is an optional book in `microcontrollers-peripherals`, and `c-programming` says C remains the default.

**Hardware.** Every resource that needs physical hardware says so in its note (multimeter video, Low Byte series: STM32F401RE). Simulators (Wokwi, Falstad, Renode, the FreeRTOS QEMU demo) are presented as practice that does not replace hardware. No prices are given. Optional boards named in research: STM32 Nucleo (NUCLEO-C031C6 is named on the Quantum Leaps companion page; Wokwi supports the STM32C031 chip), Raspberry Pi Pico (RP2040/RP2350) and ESP32 (both supported by Wokwi; ESP32 used by the DigiKey series).

## 1. c-programming

| Resource (id) | URL | Verified | Level |
|---|---|---|---|
| Quantum Leaps lesson 11, stdint (`qp-stdint`) | youtube.com/watch?v=9uvj6eugbJE | 28:34, 2014-01-29, playable. Description: fixed-width types, endianness, integer promotion, mixing types | A, T |
| Lesson 6, bitwise operators (`qp-bitwise`) | youtube.com/watch?v=7Iru_LM3qY0 | 17:05, 2013-03-07. Description: set, clear, toggle, shift; all six operators; GPIOF DATA register | A, T |
| Lesson 5, preprocessor and volatile (`qp-volatile`) | youtube.com/watch?v=5MzilJ2-MGY | 14:29, 2013-02-18. Description: macros for registers; volatile "to write programs that run correctly at any level of optimization" | A, T |
| Beej's Guide to C (`beej-c`) | beej.us/guide/bgc/html/split/ | Content: chapter list read (5 Pointers, 8 Structs, 11 Pointers II, 16 Qualifiers, 19 Preprocessor, 20 structs II, 23 Pointers III, 24 Bitwise Operations, 37 Fixed Width Integer Types); single-page version: volatile 21, bit-field 17, undefined behavior 49. Author marks it beta quality | Content |
| Interrupt, From Zero to main() (`interrupt-zero-to-main`) | interrupt.memfault.com/blog/zero-to-main-1 | Content: François Baldassari, 2019-05-14; bss 18, Reset_Handler 13, vector table | Content |
| Regehr, Guide to UB Part 1 (`regehr-ub-guide`) | blog.regehr.org/archives/213 | Content: title; "undefined behavior" 46, signed 13 | Content |
| Modern C, C23 edition (`modern-c-gustedt`, book) | gustedt.gitlabpages.inria.fr/modern-c/ | Content: author page says "The free version of this edition is available at hal.inria.fr/hal-02383654"; C23 coverage. The HAL page itself is behind an anti-bot challenge and was not opened. Manning sells the third edition in print | Partial |
| Exercism C track (`exercism-c`) | exercism.org/tracks/c | Content: track page; exercise list includes circular-buffer. Exercise count not verified, so omitted | Content |

Start: read `beej-c` (covers most items in one free source); practice `exercism-c` (only practice). No watch start: the three lessons are complementary.

## 2. electronics-basics

| Resource | URL | Verified | Level |
|---|---|---|---|
| DigiKey, How To Read A Datasheet (`digikey-read-datasheet`) | youtube.com/watch?v=v2d5H5k_SAc | 11:15, 2025-10-28. Chapters: absolute maximum ratings, recommended operating conditions, pinout, LED, PIR sensor, Arduino Nano ESP32 examples | A, T |
| DigiKey, How To Use a Multimeter (`digikey-multimeter`) | youtube.com/watch?v=DLO1LMjQN34 | 5:13, 2025-05-27. Chapters: continuity, voltage, resistance, current, troubleshooting | A, T |
| SparkFun, Voltage, Current, Resistance and Ohm's Law (`sparkfun-ohms-law`) | learn.sparkfun.com/tutorials/voltage-current-resistance-and-ohms-law/all | Content: ohm 37, current 60, LED 33, "current limiting" 5 | Content |
| SparkFun, Logic Levels (`sparkfun-logic-levels`) | learn.sparkfun.com/tutorials/logic-levels/all | Content: 3.3V and 5V thresholds, "level shift" 5 | Content |
| SparkFun, Pull-up Resistors (`sparkfun-pull-up`) | learn.sparkfun.com/tutorials/pull-up-resistors/all | Content: pull-up 34, value/calculation sections | Content |
| SparkFun, How to Read a Schematic (`sparkfun-schematic`) | learn.sparkfun.com/tutorials/how-to-read-a-schematic/all | Content: symbol 48, net 14, label 10 | Content |
| Falstad Circuit Simulator (`falstad-circuit`) | falstad.com/circuit/ | Status: title "Circuit Simulator Applet"; the app is JavaScript; note describes standard behaviour | Status |
| Wokwi Logic Analyzer Guide (`wokwi-logic-analyzer`) | docs.wokwi.com/guides/logic-analyzer | Content: logic analyzer 20, PulseView 13, VCD 19 | Content |

Start: watch `digikey-read-datasheet`, read `sparkfun-ohms-law` (first concept in order), practice `falstad-circuit` (no account, no hardware). Read has four items because each covers a distinct `know` item with no overlap. A SparkFun "Ohm's Law" video (8jB6hDUqN0Y, 6:16, 2016-10-25, A) was checked and not added: the page is more complete. The oscilloscope is awareness only; no free oscilloscope video was verified this pass (gap).

## 3. microcontrollers-peripherals

| Resource | URL | Verified | Level |
|---|---|---|---|
| Lesson 4, How to control the world outside? (`qp-control-world`) | youtube.com/watch?v=1Kjh0CAgnl4 | 16:44, 2013-01-28. Description: board user manual, memory map, datasheet, GPIO registers in the debugger, clock gating | A, T |
| Lesson 18, Interrupts Part 3, Cortex-M (`qp-interrupts-cortex-m`) | youtube.com/watch?v=O0Z1D6p7J5A | 15:27, 2015-10-10. Description: why handlers can be C functions; saving registers | A, T |
| Rohde & Schwarz, Understanding SPI (`rs-understanding-spi`) | youtube.com/watch?v=0nVNwozXsIc | 11:50, 2023-04-12. Chapters: CS, SCLK, MOSI, MISO, CPOL, CPHA, SPI modes, multi-slave | A, T |
| Rohde & Schwarz, Understanding I2C (`rs-understanding-i2c`) | youtube.com/watch?v=CAvawEcxoPU | 10:57, 2023-04-18. Chapters: start, address, R/W, ACK, stop, open drain, pull-up values, speeds | A, T |
| Interrupt, Cortex-M exception handling (`interrupt-cortex-m-exceptions`) | interrupt.memfault.com/blog/arm-cortex-m-exceptions-and-nvic | Content: Chris Coleman, 2019-09-04; NVIC 60, priority 55, tail-chaining, late arrival, PRIMASK, BASEPRI; "the lower the priority number, the higher the precedence" | Content |
| SparkFun, Serial Communication (`sparkfun-serial`) | learn.sparkfun.com/tutorials/serial-communication/all | Content: UART 21, baud 16, common pitfalls | Content |
| SparkFun, Analog to Digital Conversion (`sparkfun-adc`) | learn.sparkfun.com/tutorials/analog-to-digital-conversion/all | Content: ratiometric formula with 10-bit Arduino examples | Content |
| Wokwi (`wokwi`) | wokwi.com | Content: docs say "free for personal use"; pricing page: free Community plan (unlimited simulations, public projects). Supported-hardware page: STM32C031, STM32L031, STM32F103C8, RP2040, RP2350, ESP32 family, AVR. Account need for saving not verified | Content |
| Low Byte, Blinky To Bootloader (`lowbyte-bare-metal`) | youtube.com/playlist?list=PLP29wDx6QmW7HaCrRydOnxcy8QmW0SNdQ | 18 videos. Ep 0 (25:05, 2023-03-12): STM32F401RE, hardware to follow along; ep 1 (38:33): libopencm3, system clock, GPIO; ep 2 (1:17:24): memory-mapped I/O and interrupts; ep 3 (1:11:24): PWM and timers; ep 4 (1:08:02): bootloader | A, T (episodes 0–4) |
| Making Embedded Systems 2e (`making-embedded-systems-2e`, book) | github.com/eleciawhite/making-embedded-systems | Content: repository title "companion to Making Embedded Systems, 2nd edition"; 14 chapter summaries read (3 hardware bring-up, 4 I/O and timers, 5 interrupts, 6 flow/state machines, 7 peripherals, 9 debugging, 10 connected devices/updates, 13 power). Publisher O'Reilly per README links; O'Reilly page returns 403; publication date not stated | Partial |
| The Embedded Rust Book (`embedded-rust-book`, book, optional) | docs.rust-embedded.org/book/ | Content: intro (Cortex-M examples); Peripherals, Concurrency and Interoperability chapters exist | Content |

Start: practice `wokwi` only (no hardware, broad board support). No watch or read start: the items cover different peripherals. Timers and PWM are covered only by Low Byte episode 3 and Making Embedded Systems chapter 4 (both need a board or a purchase); this is stated in `howToUse`.

## 4. embedded-toolchain-debugging

| Resource | URL | Verified | Level |
|---|---|---|---|
| Lesson 13, Startup Code Part 1 (`qp-startup-code`) | youtube.com/watch?v=zFAnW7Tzu4U | 23:27, 2014-08-09. Description: startup code (IAR library), data sections, linker map, vector table | A, T |
| Lesson 45, Software Tracing with printf (`qp-printf-tracing`) | youtube.com/watch?v=i8lYMDcyLAM | 27:53, 2022-09-16. Description: printf on TivaC and NUCLEO-L152, shortcomings | A, T |
| Lesson 49, Embedded Unit Testing (`qp-unit-testing`) | youtube.com/watch?v=kcpHuuEt1xs | 23:45, 2024-01-01. Description: testing on host and target, obtaining tools | A, T |
| Interrupt, Zero to main (`interrupt-zero-to-main`) | (above) | (above) | Content |
| Interrupt, Linker Scripts (`interrupt-linker-scripts`) | interrupt.memfault.com/blog/how-to-write-linker-scripts-for-firmware | Content: 2019-06-25; MEMORY 30, SECTIONS 21, bss 23, arm-none-eabi 7, objdump 5 | Content |
| Interrupt, Cortex-M Debug Interfaces (`interrupt-debug-interfaces`) | interrupt.memfault.com/blog/a-deep-dive-into-arm-cortex-m-debug-interfaces | Content: 2019-08-06; SWD 69, JTAG 10, GDB 41, OpenOCD 7, J-Link 6, CMSIS-DAP 7 | Content |
| Interrupt, printf on Cortex-M (`interrupt-printf`) | interrupt.memfault.com/blog/printf-on-embedded | Content: Noah Pendleton, 2023-09-20; semihosting 21, SWO 6, UART 17 | Content |
| Renode, Running your first demo (`renode-first-demo`) | renode.readthedocs.io/en/latest/introduction/demo.html | Content: STM32F4 Discovery demo script; docs navigation includes "Debugging with GDB" | Content |
| Interrupt, HardFault debugging (`interrupt-hardfault-debug`) | interrupt.memfault.com/blog/cortex-m-hardfault-debug | Content: 2019-11-20; CFSR 29, BFAR 10, examples 27 | Content |
| Interrupt, Unit Testing Basics (`interrupt-unit-testing`) | interrupt.memfault.com/blog/unit-testing-basics | Content: Tyler Hoffman, 2019-10-08; CppUTest 24, fake 51, stub 25, mock 24 | Content |
| Test-Driven Development for Embedded C (`tdd-embedded-c`, paid book) | pragprog.com/titles/jgade/test-driven-development-for-embedded-c/ | Content: James W. Grenning, published April 2011, edition 1, in print (third printing 2014) | Content |

Start: read `interrupt-zero-to-main` (first step of the build-to-debug sequence). Rejected: Quantum Leaps lesson 19 "GNU-ARM Toolchain and Eclipse IDE" (2016, Eclipse-based setup now dated). The 2019–2020 Interrupt articles describe stable Cortex-M mechanisms; tool versions in them may be older. Renode is current (official docs); the 2020 Interrupt Renode article was not used. Arm's toolchain download page returned 403 to scripts, so it is not linked.

## 5. rtos

| Resource | URL | Verified | Level |
|---|---|---|---|
| DigiKey, Introduction to RTOS (`digikey-intro-rtos`) | youtube.com/playlist?list=PLEBQazB0HUyQ4hAPU1cJED6t3DU0h34bz | 12 videos, all 12 run through ytmeta: Part 1 11:34 (2021-01-04) … Part 12 16:26 (2021-04-05); titles: FreeRTOS, scheduling, memory, queue, mutex, semaphore, software timer, hardware interrupts, deadlock and starvation, priority inversion, multicore. Part 7 description confirms ESP32 | A, T |
| Lesson 20, Race Conditions (`qp-race-conditions`) | youtube.com/watch?v=3ha72Y8pyD4 | 16:57, 2016-05-27 | A, T |
| Lesson 22, RTOS Part 1 (`qp-rtos-part-1`) | youtube.com/watch?v=TEq3-p0GWGI | 23:25, 2018-01-28; parts 2–7 listed on companion page | A, T |
| Mastering the FreeRTOS Real Time Kernel (`freertos-kernel-book`) | github.com/FreeRTOS/FreeRTOS-Kernel-Book/blob/main/toc.md | Content: toc and chapters 1, 3, 7, 8, 13 read: 1.1 hard/soft real-time, 1.1.4 why use an RTOS, 3.1.3 static vs dynamic, 7.2 interrupt-safe API, 7.3 deferred processing, 8.3.2 priority inversion, 8.3.3 priority inheritance ("mutexes must not be used from interrupt service routines"), 13.2 interrupt priorities, 13.3 stack overflow. Book examples target the Win32 simulator | Content |
| Zephyr kernel services (`zephyr-kernel-services`) | docs.zephyrproject.org/latest/kernel/services/index.html | Content: threads, scheduling, semaphores, mutexes, queues, timers; mutex page: priority inheritance 5 | Content |
| FreeRTOS QEMU MPS2 demo (`freertos-qemu-demo`) | github.com/FreeRTOS/FreeRTOS/tree/main/FreeRTOS/Demo/CORTEX_MPS2_QEMU_IAR_GCC | Content: README: arm-none-eabi-gcc, make, VS Code launch "Launch QEMU RTOSDemo", simple blinky option, GDB | Content |
| Wokwi (`wokwi`) | (above) | ESP32 supported, matching the DigiKey series | Content |

Start: watch `digikey-intro-rtos` (covers every `know` item in short parts), read `freertos-kernel-book` (official reference). **Consequential topic (embedded concurrency/RTOS): the start video needs the orchestrator's caption check.** Suggested: Part 1 (F321087yYy4) and, because it carries the riskiest concepts, Part 11 Priority Inversion (C2xKhxROmhA).

## 6. firmware-architecture

| Resource | URL | Verified | Level |
|---|---|---|---|
| Lesson 21, Superloop (`qp-superloop`) | youtube.com/watch?v=AoLLKbvEY8Q | 18:36, 2017-12-30 | A, T |
| Lesson 35, State Machines Part 1 (`qp-state-machines`) | youtube.com/watch?v=EBSxZKjgBXI | 24:15, 2020-11-22 | A, T |
| Lesson 43, Active Objects in Real-Time Part 1 (`qp-active-objects-rma`) | youtube.com/watch?v=6VhvmJVvaKY | 14:11, 2022-02-08. Chapters: RMS of traditional threads, can active objects be hard real-time, logic analyser view | A, T |
| Lesson 52, Low-power sleep modes (`qp-low-power`) | youtube.com/watch?v=Fe6HoMsrplw | 30:00, 2024-11-21 | A, T |
| Embedded.fm, Introduction to DMA (`embedded-fm-dma`) | embedded.fm/blog/2024/10/30/introduction-to-dma | Content: Elecia White, 2024-10-30; DMA 22, ADC/SPI/USB example system | Content |
| Interrupt, Watchdog guide (`interrupt-watchdog`) | interrupt.memfault.com/blog/firmware-watchdog-best-practices | Content: Chris Coleman, 2020-02-18; watchdog 206, feed 22, reset reason 4 | Content |
| Interrupt, DFU Cookbook (`interrupt-dfu-cookbook`) | interrupt.memfault.com/blog/device-firmware-update-cookbook | Content: 2020-06-23; DFU 48, loader 56, updater 17, brick 4 | Content |
| Interrupt, Bootloader from Scratch (`interrupt-bootloader`) | interrupt.memfault.com/blog/how-to-write-a-bootloader-from-scratch | Content: 2019-08-13; bootloader 62 | Content |
| Making Embedded Systems 2e | (above) | (above) | Partial |

Start: watch `qp-superloop` (the base every other architecture lesson builds on). Checked and not used: Lesson 34 Event-Driven Part 2 (l69ghMpsp6w, 39:11, 2020-07-11, A, T), replaced by lesson 43 because it covers timing analysis. Safety standards (MISRA C, IEC 61508, ISO 26262) are awareness only and have no linked resource: the MISRA site (Status) is a publisher home page and the ISO page returned a bot challenge. Timing budgets are covered only by lesson 43 at an introductory level.

## Interview question set `embedded` (content/questions/embedded.ts)

24 questions: C & memory (6), Microcontrollers & peripherals (4), Interrupts & real-time (7), Debugging & bring-up (5), Design (2). Duplicate check against `content/questions/*.ts`: the C++ set has "std::atomic … is volatile a substitute?" and a generic circular buffer; the embedded questions instead cover volatile for registers and ISRs and an ISR-to-main ring buffer, so they are not duplicates. Struct padding and deadlock (Operating Systems set) were not repeated.

Sources (all Content-verified above or here): cppreference C pages for volatile, bit-fields, arithmetic operators and implicit conversions (Content; note the site now serves `en.cppreference.com/c/language/...`); FreeRTOS kernel book anchors (toc anchors confirmed); Interrupt articles; SparkFun I2C (Content: "Why Use I2C?" comparison of UART, SPI and I2C) and pull-ups; Hackaday "Embed With Elliot: Debounce Your Noisy Buttons, Part I" (Content: bounce lasts "a couple of milliseconds"); Embedded Artistry circular buffer (Content: single producer and consumer without a lock, interrupts section); Embedded.fm DMA; Making Embedded Systems companion repository. Ganssle's debouncing guide redirects automated clients to the home page and was not used. Register addresses in code are labelled illustrative (STM32F4 USART1 layout). No question claims any employer asks it.

## Gaps and limitations

- No captions sampled (addendum). No video watched in full.
- Quantum Leaps lessons from 2013–2016 use a TivaC board and IAR tools; concepts are stable but tool screens are dated. Lesson 0 (hnj-7XwTYRI, 11:53, 2023-10-20) describes the updated toolsets.
- No verified free video for oscilloscopes, CAN bus or linker scripts specifically. CAN (in 40% of postings with I2C/SPI/UART) is not covered by a resource; a gap to fill if the path is approved.
- Modern C free PDF host (HAL) not opened (bot challenge); the author page's statement was relied on.
- Wokwi account requirements for saving projects not verified.
- No verified interview-specific embedded resource (for example an embedded interview guide) was found; the set's resource list should use reference material.
