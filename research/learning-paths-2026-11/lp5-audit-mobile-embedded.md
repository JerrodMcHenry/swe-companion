# LP5 audit — mobile and embedded interview answers (automated reviewer, not human expert review)

Scope: `content/questions/mobile.ts` (24) and `content/questions/embedded.ts` (24), written in LP4. Date 2026-11-28. Group names unchanged; no questions added or removed.

Execution: C snippets in the scratchpad (`lp5-audit-b/`) compiled with Apple clang 14 `-std=c11 -Wall -Wextra -Wconversion -Wsign-compare -fsanitize=undefined,address` and run on the host with stubbed registers: promotion example prints `44 1 0 4294836225` and UBSan reports `signed integer overflow: 65535 * 65535` on the `bad` line (as the answer says); bit-ops results correct; debounce gives exactly one edge per press and release on a bouncy sequence; ring buffer holds 63 of 64 slots (one empty slot), counts drops, no sanitizer findings. Register code cross-compiled for `thumbv7em-none-eabi -mcpu=cortex-m4 -O2`: the volatile status loop re-reads the register each iteration; the non-volatile version reads once (as a byte) and branches to an infinite loop; a non-volatile `while (!data_ready) {}` was removed entirely. Note: clang `-Wconversion` did not warn on `uint8_t sum = a + b` (GCC does); `-Wsign-compare` warned as claimed. Swift: only Swift 5.8 (Command Line Tools, macOS SDK) is available, so `@Observable`, two-parameter `onChange` and Swift 6 mode could not be compiled; the timer snippet in a `@MainActor` class produced "call to main actor-isolated instance method 'reload()' in a synchronous nonisolated context; this is an error in Swift 6". Kotlin not compiled (no toolchain), checked by reading against Android docs.

Sources: LP4 (`lp4-mobile.md`, `lp4-embedded.md`) content-checked every source earlier today; those checks were reused. Re-fetched here for new or disputed claims: Android Network security configuration (backup pin; "setting an expiration time on pins may enable attackers to bypass"), Swift book Concurrency JSON (one task at a time; "can be interrupted only in places where await marks a suspension point"), Apple Managing model data JSON (create the source of truth with a private @State variable), Thinking in Compose (fast, idempotent, side-effect free, "may be skipped", "re-executed as often as every frame"), Compose lifecycle (does not contain "any order"), Android Save UI states (user-initiated dismissal: swiping from Recents etc. clears state), Apple App Store Connect phased release ("can be manually downloaded from the App Store by anyone at any time"), FreeRTOS book ch07 (logical vs numeric priority, configMAX_SYSCALL_INTERRUPT_PRIORITY / configMAX_API_CALL_INTERRUPT_PRIORITY, xHigherPriorityTaskWoken) and anchors in ch01/03/07/08, Interrupt HardFault article ("fault status registers ... present on all Cortex-M MCUs except the Cortex-M0"), Interrupt printf article (semihosting "prohibitively slow, interrupts target"; SWO; RTT).

## Mobile (24)

| Q | Verdict | Change | Source | Not verified |
|---|---|---|---|---|
| 1 Activity lifecycle | OK | — | activity lifecycle | — |
| 2 Process death | Incomplete | Saved state restored only after a system-initiated kill; user dismissal (back, swipe from Recents) clears it | Save UI states (fetched) | — |
| 3 SwiftUI scenePhase | OK | — | ScenePhase | Two-parameter onChange (iOS 17+) not compiled |
| 4 Main thread | OK | — | Apple responsiveness; Android ANRs (LP4) | — |
| 5 Coroutines/ViewModel | OK (catches IOException, not CancellationException) | — | Kotlin coroutines on Android | Not compiled |
| 6 Swift concurrency | Missing key caveat | Actor reentrancy at await; re-check state | Swift book (fetched) | Swift 6 "errors" wording from migration-guide knowledge; book says "most data races produce a compile-time error" |
| 7 Native vs cross-platform | OK | — | Flutter overview (React Native part from docs knowledge) | — |
| 8 Declarative UI | Unsupported claim | "run often and in any order" → "as often as every frame or be skipped entirely"; source Lifecycle → Thinking in Compose | Thinking in Compose (fetched) | SwiftUI half from docs knowledge |
| 9 remember/rememberSaveable/ViewModel | OK | — | Compose state | — |
| 10 @State/@Binding/@Observable | Missing common pitfall | A view that creates a model stores it in @State | Managing model data (fetched) | Not compiled (Swift 5.8 only) |
| 11 UDF | OK | — | UI layer | — |
| 12 Lazy list keys | OK | — | Lazy lists | — |
| 13 Offline | Misleading simplification | LWW by timestamp: device clocks drift; prefer server timestamps or versions | Offline-first (editorial caveat) | — |
| 14 Storage choices | OK | — | Data storage overview | — |
| 15 Poor networks | OK | — | Read network state | — |
| 16 Push | OK | — | APNs registration | — |
| 17 Feature architecture | OK | — | Guide to app architecture | — |
| 18 Startup | OK | — | App startup time | — |
| 19 Timer retain cycle | Incomplete; snippet fails in Swift 6 mode | Run loop retains the timer until invalidated; Swift 6 isolation error and Task-loop alternative | Swift book ARC; swiftc 5.8 diagnostic | UIKit Timer block @Sendable annotation in the current iOS SDK not checked by compiler |
| 20 Feed system design | OK | — | weeeBox | — |
| 21 Secrets | Detail | Keychain accessibility class example | Keystore (LP4) | Accessibility constant from docs knowledge |
| 22 Pinning | Platform gap; weak security wording | iOS NSPinnedDomains; expiry means pinning "no longer enforced" (docs: may enable bypass); pinning does not stop analysis on rooted/jailbroken devices | Network security config (fetched) | NSPinnedDomains from Apple docs knowledge (not fetched) |
| 23 Testing | OK | — | Testing fundamentals | — |
| 24 Release | Misleading simplification | Phased release limits only automatic updates; manual download possible | App Store Connect phased release (fetched; source field remains the Play page) | — |

## Embedded (24)

| Q | Verdict | Change | Source | Not verified |
|---|---|---|---|---|
| 1 volatile | Incomplete | Adds: no memory barrier, no ordering between cores or against DMA | cppreference volatile; codegen run | — |
| 2 Register struct | OK | — | cppreference bit-fields; codegen showed byte-width narrowing without volatile | — |
| 3 Bit ops | OK (run) | — | cppreference operators | — |
| 4 Integer promotion | OK (run, UBSan confirms) | — | cppreference conversion | — |
| 5 Memory sections | OK | — | Interrupt zero-to-main | — |
| 6 Avoid malloc | OK | — | FreeRTOS 3.1.3 (anchor confirmed) | — |
| 7 UART/SPI/I2C | OK | — | SparkFun I2C | — |
| 8 I2C pull-ups | OK | — | SparkFun pull-ups | — |
| 9 Debounce | OK (run) | — | Hackaday | — |
| 10 Polling/IRQ/DMA | OK | — | Embedded.fm | — |
| 11 Cortex-M entry | Imprecise | Adds masking (PRIMASK/BASEPRI) condition; follow-up "must" softened | Interrupt exceptions article | — |
| 12 ISR rules | Ambiguous | "at or below" now explicitly logical priority vs configMAX_SYSCALL_INTERRUPT_PRIORITY, numerically ≥ on Cortex-M; xHigherPriorityTaskWoken / portYIELD_FROM_ISR | FreeRTOS ch07 (fetched) | — |
| 13 Spot the bugs | Missed bug | Blink starved by blocking wait; compiler may delete the wait (verified with clang) | cppreference volatile; codegen | — |
| 14 Ring buffer | OK (run) | — | Embedded Artistry | Not run on hardware or under real interrupts |
| 15 Mutex vs semaphore | OK | — | FreeRTOS 8.3.3 | Zephyr inheritance from docs knowledge |
| 16 Priority inversion | OK | — | FreeRTOS 8.3.2 | — |
| 17 Real-time/RTOS | OK | — | FreeRTOS 1.1.4 | — |
| 18 Reset to main | OK | — | Interrupt zero-to-main | — |
| 19 HardFault | Hardware assumption | CFSR exists on Cortex-M3 and later, not M0/M0+ | Interrupt HardFault (fetched) | — |
| 20 Timing debug | Gap | M0/M0+ lack SWO; adds SEGGER RTT | Interrupt printf (fetched) | — |
| 21 I2C sensor bring-up | OK | — | SparkFun I2C | — |
| 22 Watchdog | OK | — | Interrupt watchdog | — |
| 23 Firmware update | OK | — | Interrupt DFU cookbook | — |
| 24 Battery sensor design | OK | — | Making Embedded Systems repo (weak, general source) | — |

Counts: 48 reviewed, 15 corrected (mobile 9: Q2, 6, 8, 10, 13, 19, 21, 22, 24; embedded 6: Q1, 11, 12, 13, 19, 20), 33 unchanged. One source replaced (mobile Q8). Removals: none. `npx tsc --noEmit` passes.

## Topic-side issues (not edited)
- `electronics-basics.ts` and `microcontrollers-peripherals.ts`: link details promise "ADC readings" / "ADC", but the Microcontrollers & peripherals group has no ADC question.
- `embedded-toolchain-debugging.ts`: detail mentions "host testing"; no Debugging & bring-up question covers host testing.
- `mobile-performance-security.ts`: detail "Startup, scrolling and memory leaks"; no scrolling question in Architecture & performance (list keys are in UI & state).
- No contradictions found between topic `know` lists and the answers.

## Human-review priorities
1. Mobile Q19 (Swift 6 isolation claim about the Timer snippet; only a 5.8 compiler was available) and Q6 (Swift 6 strictness wording).
2. Embedded Q12 (FreeRTOS priority wording) and Q14 (ring buffer correctness on target hardware, volatile vs C11 atomics).
3. Mobile Q22 (pinning recommendation and iOS NSPinnedDomains) and Q21 (Keychain accessibility choice for tokens refreshed in the background).
4. Embedded Q1/Q13 (volatile semantics and compiler behaviour; verified on one clang version only).
All answers still need qualified human review in principle.
