import type { Question } from "../types";

const CPPREF_C = "https://en.cppreference.com/c/language";
const FREERTOS_BOOK = "https://github.com/FreeRTOS/FreeRTOS-Kernel-Book/blob/main";
const INTERRUPT = "https://interrupt.memfault.com/blog";

const questions: Question[] = [
  {
    group: "C & memory",
    question: "What does volatile do in C, and when do you need it in firmware?",
    answer:
      "volatile tells the compiler that every read and write of the object is an observable side effect: each access in the source must really happen, in order relative to other volatile accesses, and the value cannot be cached in a register. You need it for memory-mapped hardware registers (a status bit changes without your code writing it) and for variables shared between an interrupt handler and the main loop. Without it, an optimizing compiler may read a status register once and spin forever, or delete a write it thinks is unused. volatile does not make an access atomic, does not order ordinary (non-volatile) memory accesses, emits no memory barrier (so it gives no ordering guarantee between cores or against DMA) and is not a lock: a read-modify-write such as count++ can still be interrupted halfway.",
    code: `#define UART_SR   (*(volatile uint32_t *)0x40011000u)   // address from the reference manual
#define UART_TXE  (1u << 7)

while ((UART_SR & UART_TXE) == 0) { }   // re-reads the register every time
// Without volatile, the compiler may read UART_SR once and loop forever.`,
    followUps: ["Why is volatile not enough to make a shared counter safe?", "What does const volatile mean on a read-only status register?"],
    source: { title: "cppreference — volatile type qualifier (C)", url: `${CPPREF_C}/volatile` },
  },
  {
    group: "C & memory",
    question: "How do you access a memory-mapped peripheral register in C?",
    answer:
      "Take the peripheral's base address and register offsets from the reference manual, then access them through a pointer to volatile of the register's width, usually uint32_t. Vendor headers (for Arm, CMSIS-style headers) overlay a struct of volatile members on the base address so each field is one register. Use const volatile for registers you must only read. Prefer masks and shifts over C bit fields for register layouts: bit-field ordering, padding and access width are implementation-defined, so the compiler may not generate the single 32-bit access the hardware expects. Remember to enable the peripheral's clock first, or writes are ignored on many microcontrollers.",
    code: `typedef struct {
    volatile uint32_t SR;     // offset 0x00: status
    volatile uint32_t DR;     // offset 0x04: data
} Uart;

#define UART1 ((Uart *)0x40011000u)   // illustrative base address

void uart_put(uint8_t byte) {
    while ((UART1->SR & (1u << 7)) == 0) { }   // wait until transmit register is empty
    UART1->DR = byte;
}`,
    followUps: ["Why does the order of struct members matter here?"],
    source: { title: "cppreference — Bit-fields (C): implementation-defined layout", url: `${CPPREF_C}/bit_field` },
  },
  {
    group: "C & memory",
    question: "Write code to set, clear, toggle and test a bit, and to update a multi-bit field in a register.",
    answer:
      "Build masks from an unsigned 1 shifted into place, and combine them with OR to set, AND with the inverted mask to clear, XOR to toggle and AND to test. To write a field, clear it with its mask, then OR in the new value shifted into position. Use unsigned constants (1u): shifting a signed 1 into the sign bit, or shifting by the type's width or more, is undefined behaviour. Note that reg |= mask is a read-modify-write, not one atomic operation: if an interrupt changes the same register in between, an update is lost. Many microcontrollers provide separate set and clear registers for this reason.",
    code: `#define BIT(n)            (1u << (n))
reg |=  BIT(5);                     // set bit 5
reg &= ~BIT(5);                     // clear bit 5
reg ^=  BIT(5);                     // toggle bit 5
bool on = (reg & BIT(5)) != 0;      // test bit 5

// 3-bit field at bits 4..6
#define MODE_POS  4u
#define MODE_MASK (0x7u << MODE_POS)
uint32_t mode = (reg & MODE_MASK) >> MODE_POS;           // read field
reg = (reg & ~MODE_MASK) | ((3u << MODE_POS) & MODE_MASK); // write 3`,
    followUps: ["How would you count the set bits in a 32-bit value?", "How can an interrupt corrupt reg |= mask?"],
    source: { title: "cppreference — Arithmetic operators (C): bitwise and shift operators", url: `${CPPREF_C}/operator_arithmetic` },
  },
  {
    group: "C & memory",
    question: "What do these lines produce? Explain integer promotion and signed/unsigned conversion.",
    answer:
      "Before arithmetic, C promotes types narrower than int (such as uint8_t and uint16_t) to int, so a + b is computed as an int (300) and only truncated when stored back into a uint8_t (44). When a signed and an unsigned int meet, the signed value is converted to unsigned, so -1 becomes UINT_MAX and the comparison is false. On a 32-bit int platform, two uint16_t values are multiplied as signed ints, and 65535 × 65535 overflows int, which is undefined behaviour; cast one operand to uint32_t first. Use fixed-width types, keep arithmetic in one signedness and turn on -Wconversion and -Wsign-compare.",
    code: `uint8_t a = 200, b = 100;
uint8_t sum = a + b;          // 44: computed as int 300, truncated on assignment
bool big = (a + b > 255);     // true: the comparison uses int 300

int x = -1; unsigned int y = 1;
bool less = (x < y);          // false: x converts to UINT_MAX

uint16_t m = 65535;
uint32_t bad  = m * m;              // undefined: int overflow with 32-bit int
uint32_t good = (uint32_t)m * m;    // 4294836225`,
    source: { title: "cppreference — Implicit conversions (C): integer promotions", url: `${CPPREF_C}/conversion` },
  },
  {
    group: "C & memory",
    question: "Where does each variable live in memory on a microcontroller?",
    answer:
      "Code and, usually, const data sit in flash (.text and .rodata). Globals and statics with a non-zero initial value go in .data: the values are stored in flash and the startup code copies them to RAM before main. Zero-initialised or uninitialised globals and statics go in .bss, which the startup code zeroes. A static local has static storage, so it lives in .data or .bss, not on the stack. Ordinary locals live on the stack (or in registers), which on Cortex-M grows downward from the top of RAM, and malloc uses the heap, if the project has one. The linker script decides the addresses; the map file shows them.",
    code: `int counter;                     // .bss: zeroed at startup
int limit = 10;                  // .data: initial value copied from flash
const int table[4] = {1, 2, 3, 4}; // usually .rodata in flash

void f(void) {
    static int calls;            // .bss: static storage, keeps its value
    int local = 0;               // stack or a register
    char *p = malloc(32);        // heap (often avoided in firmware)
}`,
    followUps: ["What happens if the stack grows into .bss?"],
    source: { title: "Interrupt — From Zero to main(): Bare metal C", url: `${INTERRUPT}/zero-to-main-1` },
  },
  {
    group: "C & memory",
    question: "Why do many firmware projects avoid malloc after startup?",
    answer:
      "General-purpose allocators are not deterministic (an allocation can take a variable amount of time), the heap can fragment until a request fails even though enough total memory is free, and every allocation needs a failure path that is hard to test on a device with no user to report to. With little RAM, these failures may appear only after days of uptime. Common alternatives are static allocation decided at compile time (so the linker reports when memory runs out), fixed-size block pools, or allocating everything once during initialisation and never freeing.",
    followUps: ["How would you design a fixed-size block pool?"],
    source: { title: "Mastering the FreeRTOS Kernel — 3.1.3 Static and dynamic memory allocation", url: `${FREERTOS_BOOK}/ch03.md#313-switching-between-static-and-dynamic-memory-allocation` },
  },
  {
    group: "Microcontrollers & peripherals",
    question: "Compare UART, SPI and I2C. When would you choose each?",
    answer:
      "UART is asynchronous and point to point: TX, RX and ground, with both sides agreeing on a baud rate in advance; start and stop bits add overhead (10 bits per byte for 8N1). It suits debug consoles and modules such as GPS or modems. SPI is synchronous: the controller drives the clock, data moves full duplex on two lines, and each device needs its own chip-select line. It is simple and fast (often several MHz or more) but has no addressing or acknowledgement, so it suits displays, flash memory and fast ADCs. I2C uses two open-drain lines with pull-ups, addresses each device and acknowledges each byte, so many devices share two wires. It is slower (commonly 100 kHz or 400 kHz) and half duplex, which suits sensors and configuration chips.",
    followUps: ["What are the four SPI modes?", "What happens on an I2C bus when a device does not acknowledge?"],
    source: { title: "SparkFun — I2C: Why use I2C?", url: "https://learn.sparkfun.com/tutorials/i2c/all" },
  },
  {
    group: "Microcontrollers & peripherals",
    question: "Why does I2C need pull-up resistors, and how do you choose their value?",
    answer:
      "I2C lines are open drain: devices can only pull a line low or release it, so a resistor to the supply pulls it high when nobody drives it. This lets several devices share a line without short circuits and makes acknowledgement and clock stretching possible. The value is a trade-off: too large and the bus capacitance makes edges rise too slowly for the chosen speed; too small and devices must sink more current than they are specified for, wasting power. A few kilohms is a common starting point, with lower values for faster buses or longer wiring; check the rise time with an oscilloscope. A general input pin left unconnected floats the same way, which is why buttons also need a pull-up or pull-down, internal or external.",
    followUps: ["What would you see on a scope if the pull-ups were missing?"],
    source: { title: "SparkFun — Pull-up Resistors", url: "https://learn.sparkfun.com/tutorials/pull-up-resistors/all" },
  },
  {
    group: "Microcontrollers & peripherals",
    question: "Representative exercise: debounce a push button in firmware.",
    answer:
      "Mechanical contacts bounce, opening and closing many times for a few milliseconds when pressed or released, so reading the pin once can count one press as several. A robust approach is to sample the pin at a fixed rate from a timer tick and accept a new state only after it has been stable for several consecutive samples. Avoid long delays inside an interrupt; if you use a pin-change interrupt, use it only to start the timer-based check. Wire the button with a pull-up so the pin reads a defined level when not pressed, and measure the bounce of your actual switch.",
    code: `// Called every 5 ms from a timer tick. Pin reads 0 when pressed (pull-up wiring).
#define STABLE_SAMPLES 4u        // 4 x 5 ms = 20 ms
static bool pressed = false;
static uint8_t count = 0;

void button_tick(void) {
    bool raw = (read_button_pin() == 0);
    if (raw == pressed) { count = 0; return; }   // no change, or a glitch
    if (++count >= STABLE_SAMPLES) {
        pressed = raw;
        count = 0;
        on_button_change(pressed);               // report one clean edge
    }
}`,
    followUps: ["How would you detect a long press?"],
    source: { title: "Hackaday — Embed With Elliot: Debounce Your Noisy Buttons, Part I", url: "https://hackaday.com/2015/12/09/embed-with-elliot-debounce-your-noisy-buttons-part-i/" },
  },
  {
    group: "Microcontrollers & peripherals",
    question: "When would you use polling, interrupts or DMA to handle a peripheral?",
    answer:
      "Polling (checking a status flag in a loop) is simplest and fine when the CPU has nothing else to do or events are rare and not urgent, but it wastes cycles and latency depends on the loop. Interrupts respond quickly to individual events without busy-waiting, but each one costs entry and exit time, so a high event rate (for example a byte at a time from a fast UART) can swamp the CPU. DMA lets a controller move blocks of data between a peripheral and memory without the CPU, interrupting only when a block is half or fully done; it suits continuous ADC sampling, UART receive streams and SPI displays. With DMA, be clear about who owns each buffer at any moment (double buffering helps), and on cores with a data cache, keep the cache coherent with the buffer.",
    followUps: ["How does a ping-pong buffer work with DMA?"],
    source: { title: "Embedded.fm — Introduction to DMA (Elecia White)", url: "https://embedded.fm/blog/2024/10/30/introduction-to-dma" },
  },
  {
    group: "Interrupts & real-time",
    question: "What happens when an interrupt fires on an Arm Cortex-M?",
    answer:
      "The peripheral sets the interrupt pending in the NVIC. If it is enabled, not masked (PRIMASK, BASEPRI) and its priority is higher than what is running (a lower priority number means higher priority), the core saves R0 to R3, R12, LR, PC and xPSR on the current stack (plus floating-point registers if they are in use), loads the handler address from the vector table and puts a special EXC_RETURN value in LR. Because the hardware saves the caller-saved registers, a handler can be an ordinary C function. When it returns, the hardware restores the registers. If another interrupt is pending at that point, tail-chaining runs it without restoring and re-saving, and a higher-priority interrupt that arrives during entry is taken first (late arrival).",
    followUps: ["What do PRIMASK and BASEPRI do?", "Why set an interrupt's priority before enabling it?"],
    source: { title: "Interrupt — A Practical guide to ARM Cortex-M Exception Handling", url: `${INTERRUPT}/arm-cortex-m-exceptions-and-nvic` },
  },
  {
    group: "Interrupts & real-time",
    question: "What rules do you follow when writing an interrupt service routine?",
    answer:
      "Keep it short: record what happened, clear the interrupt source so it does not fire again immediately, and hand the rest of the work to the main loop or a task (deferred processing). Never block: no delays, no waiting on a mutex or a peripheral. Avoid slow or non-reentrant calls such as printf and malloc. Share data with the rest of the program through volatile variables that are read and written atomically, a lock-free buffer or a short critical section. Under an RTOS, call only the interrupt-safe API (in FreeRTOS, the functions ending in FromISR, passing xHigherPriorityTaskWoken and calling portYIELD_FROM_ISR at the end), and give interrupts that call it a logical priority at or below configMAX_SYSCALL_INTERRUPT_PRIORITY; on Cortex-M that means a numerically equal or larger value.",
    followUps: ["How do you measure how long an ISR takes?"],
    source: { title: "Mastering the FreeRTOS Kernel — 7.3 Deferred Interrupt Processing", url: `${FREERTOS_BOOK}/ch07.md#73-deferred-interrupt-processing` },
  },
  {
    group: "Interrupts & real-time",
    question: "Representative exercise: spot the bugs in this interrupt code.",
    answer:
      "First, data_ready, rx_byte and ticks are shared with interrupts but not volatile, so the compiler may read data_ready once and spin forever, or delete the wait altogether. Second, printf inside the UART ISR is slow and may block or not be reentrant; at a high baud rate the next byte arrives while it is still printing. Third, a single-byte variable loses data if a second byte arrives before main processes the first, and clearing data_ready after the wait can erase a flag set in between; use a ring buffer. Fourth, the timer ISR does not clear its interrupt flag, which on many parts makes it re-enter immediately. Fifth, the blink check sits after the blocking wait, so the LED stops blinking whenever no UART data arrives. Finally, reading a 32-bit ticks is a single access on a 32-bit Cortex-M, but on an 8-bit microcontroller it takes several instructions and can tear, so disable interrupts briefly around the read.",
    code: `uint32_t ticks;        // incremented by the timer interrupt
bool data_ready;       // set by the UART interrupt
uint8_t rx_byte;

void TIM2_IRQHandler(void) {
    ticks++;
}

void USART1_IRQHandler(void) {
    rx_byte = USART1->DR;
    printf("got %c\\n", rx_byte);
    data_ready = true;
}

int main(void) {
    init();
    uint32_t last = 0;
    while (1) {
        while (!data_ready) { }
        data_ready = false;
        process(rx_byte);
        if (ticks - last >= 1000) { last = ticks; blink(); }
    }
}`,
    source: { title: "cppreference — volatile type qualifier (C)", url: `${CPPREF_C}/volatile` },
  },
  {
    group: "Interrupts & real-time",
    question: "Representative exercise: pass bytes from a UART interrupt to the main loop with a ring buffer.",
    answer:
      "Use a fixed array with a power-of-two size, a head index written only by the ISR (producer) and a tail index written only by the main loop (consumer). Leaving one slot empty distinguishes full (next head equals tail) from empty (head equals tail) without a shared count, so no lock is needed on a single-core microcontroller where index reads and writes are single, aligned accesses. Write the data before updating head, and make the buffer and indices volatile (or use C11 atomics with release and acquire) so the compiler cannot move the data write after the index update. Decide what happens when full (here: drop and count), and size the buffer for the longest time main can be busy.",
    code: `#define RB_SIZE 64u                      // power of two
static volatile uint8_t  rb[RB_SIZE];
static volatile uint32_t head;            // written only by the ISR
static volatile uint32_t tail;            // written only by main
static volatile uint32_t dropped;

void USART1_IRQHandler(void) {            // producer
    uint8_t byte = USART1->DR;            // on many parts, reading DR clears the flag
    uint32_t next = (head + 1u) & (RB_SIZE - 1u);
    if (next == tail) { dropped++; return; }   // full: drop and count
    rb[head] = byte;
    head = next;                          // publish after the data is written
}

bool rb_get(uint8_t *out) {               // consumer, called from main
    if (tail == head) return false;       // empty
    *out = rb[tail];
    tail = (tail + 1u) & (RB_SIZE - 1u);
    return true;
}`,
    followUps: ["What changes on an 8-bit microcontroller with 16-bit indices?", "What changes if producer and consumer run on different cores?"],
    source: { title: "Embedded Artistry — Creating a Circular Buffer in C and C++", url: "https://embeddedartistry.com/blog/2017/05/17/creating-a-circular-buffer-in-c-and-c/" },
  },
  {
    group: "Interrupts & real-time",
    question: "What is the difference between a mutex and a binary semaphore in an RTOS?",
    answer:
      "A mutex is for mutual exclusion: the task that takes it owns it and must be the one to give it back, and in FreeRTOS (and Zephyr) mutexes use priority inheritance to limit priority inversion. Mutexes must not be used from interrupts. A binary semaphore is for signalling: there is no owner, so an ISR can give it and a task can take it to wake up and process the event. A counting semaphore counts events or available resources. In FreeRTOS, direct task notifications are a lighter and faster alternative for signalling a single task.",
    followUps: ["What is a recursive mutex, and when is it a sign of a design problem?"],
    source: { title: "Mastering the FreeRTOS Kernel — 8.3.3 Priority Inheritance", url: `${FREERTOS_BOOK}/ch08.md#833-priority-inheritance` },
  },
  {
    group: "Interrupts & real-time",
    question: "What is priority inversion, and how do you prevent it?",
    answer:
      "Priority inversion is a high-priority task waiting for a lower-priority task that holds a resource it needs. It becomes unbounded when a medium-priority task, which does not need the resource, preempts the low-priority holder, so the high-priority task waits for as long as the medium one runs. Priority inheritance temporarily raises the holder to the waiting task's priority, which bounds the delay but does not remove it and complicates timing analysis. Better still, design it away: keep critical sections short, avoid sharing resources between tasks of very different priorities, or give the resource to one owner task that others send requests to through a queue.",
    followUps: ["What is the priority ceiling protocol?"],
    source: { title: "Mastering the FreeRTOS Kernel — 8.3.2 Priority Inversion", url: `${FREERTOS_BOOK}/ch08.md#832-priority-inversion` },
  },
  {
    group: "Interrupts & real-time",
    question: "What does real-time mean, and when would you use an RTOS instead of a superloop?",
    answer:
      "Real-time means responses must meet deadlines predictably, not that they are fast. Missing a hard deadline is a failure (an airbag that fires late); missing a soft deadline degrades the product (a slow keypad). A superloop with interrupts is simple, small and enough when there are few activities with loose timing. An RTOS helps when several independent activities have different deadlines, some wait on slow I/O, or the code grows across a team: preemptive priorities let urgent work run on time, and blocking calls replace hand-written state flags. The costs are RAM for each task's stack, a kernel to configure and new bugs (races, deadlocks, priority inversion). Event-driven designs with state machines are a middle ground.",
    source: { title: "Mastering the FreeRTOS Kernel — 1.1.4 Why Use an RTOS?", url: `${FREERTOS_BOOK}/ch01.md#114-why-use-an-rtos` },
  },
  {
    group: "Debugging & bring-up",
    question: "How does a Cortex-M microcontroller get from reset to main?",
    answer:
      "At reset the core reads the first two words of the vector table: the initial stack pointer and the address of the reset handler. The reset handler (startup code, usually from the vendor or toolchain) may set up clocks and the floating-point unit, then copies the .data section's initial values from flash to RAM, zeroes .bss, runs any C library or C++ static initialisation and calls main. The linker script defines the memory regions and the symbols the startup code uses to find these sections. Knowing this explains symptoms such as globals with wrong initial values or a crash before main.",
    followUps: ["What should happen if main returns?"],
    source: { title: "Interrupt — From Zero to main(): Bare metal C", url: `${INTERRUPT}/zero-to-main-1` },
  },
  {
    group: "Debugging & bring-up",
    question: "Your device keeps ending up in the HardFault handler. How do you find the cause?",
    answer:
      "Halt it in the handler with a debugger and read the fault status registers: on Cortex-M3 and later (Cortex-M0 and M0+ have none), the configurable fault status register (CFSR) says whether it was a usage, bus or memory-management fault and why (for example an invalid instruction, an imprecise bus error or a divide by zero if trapping is enabled), and the fault address registers give the bad address when valid. Then find the stacked exception frame (on the main or process stack, as bit 2 of EXC_RETURN in LR tells you) and read the stacked PC and LR to locate the faulting instruction and its caller in the disassembly or with addr2line. Common causes are null or corrupted pointers, stack overflow, invalid function pointers and unaligned or out-of-range accesses. In the field, have the fault handler save these registers to memory that survives a reset.",
    followUps: ["How would you detect a stack overflow before it corrupts memory?"],
    source: { title: "Interrupt — How to debug a HardFault on an ARM Cortex-M MCU", url: `${INTERRUPT}/cortex-m-hardfault-debug` },
  },
  {
    group: "Debugging & bring-up",
    question: "How do you debug timing problems when you cannot halt the CPU?",
    answer:
      "Halting at a breakpoint stops the firmware but not the outside world: motors keep turning, communication peers time out and watchdogs fire. Instead, toggle spare GPIO pins at points of interest and watch them on a logic analyser or oscilloscope, which shows timing to the microsecond with almost no overhead. printf over a UART is convenient but slow and changes timing, so do not call it from interrupts; log compact records to a RAM buffer and print them later. Semihosting sends output through the debugger but halts the core for each call, so it is very slow. SWO trace output is fast but needs a probe that supports it and is not available on every core (Cortex-M0 and M0+ lack it). SEGGER RTT writes to a RAM buffer that the probe reads in the background, without a spare pin.",
    source: { title: "Interrupt — Exploring printf on Cortex-M", url: `${INTERRUPT}/printf-on-embedded` },
  },
  {
    group: "Debugging & bring-up",
    question: "Scenario: a new I2C sensor on your board does not respond. How do you narrow it down?",
    answer:
      "Work from the hardware up. Check the sensor's supply voltage with a multimeter and that its logic levels match the microcontroller's. Compare the schematic with both datasheets: SDA and SCL not swapped, the pins configured for their I2C alternate function, and pull-up resistors fitted once per bus (breakout modules often add their own). Confirm the address: datasheets differ on whether they give the 7-bit address or the 8-bit value including the read/write bit, and address pins may change it. Then look at the bus with a logic analyser: is a start condition and the address being sent, and does the sensor acknowledge? Finally read a known identification register before anything else, at the slowest standard speed.",
    followUps: ["What would you suspect if the address is acknowledged but data reads back as 0xFF?"],
    source: { title: "SparkFun — I2C", url: "https://learn.sparkfun.com/tutorials/i2c/all" },
  },
  {
    group: "Debugging & bring-up",
    question: "How should firmware use a watchdog timer?",
    answer:
      "A watchdog resets the device if software stops feeding it within a timeout, so it recovers from hangs. Feed it only from a place that proves the system is healthy, typically the main loop or a monitor task after every critical task has checked in recently. Never feed it from a timer interrupt, which keeps running while the rest of the firmware is stuck. Set the timeout above the worst-case time between feeds, record the reset reason at startup so watchdog resets are visible, and save some context before the reset if the hardware gives you an early-warning interrupt.",
    followUps: ["What is a windowed watchdog?"],
    source: { title: "Interrupt — A Guide to Watchdog Timers for Embedded Systems", url: `${INTERRUPT}/firmware-watchdog-best-practices` },
  },
  {
    group: "Design",
    question: "How would you design safe firmware updates for a device in the field?",
    answer:
      "Keep a small bootloader that is rarely or never updated, and never erase the only working image. Download the new image into a separate slot (or to an updater) while the current firmware keeps running, then verify its integrity with a hash or CRC and its authenticity with a signature before marking it to boot. After reboot, run the new image on trial: it confirms itself only after it has started correctly, and if it crashes, fails a health check or trips the watchdog repeatedly, the bootloader falls back to the previous image. Assume power can fail at any step, version images so old firmware cannot be reinstalled by mistake, and test the update path itself, including interrupted updates.",
    followUps: ["What trade-offs come with two full application slots on a small flash?"],
    source: { title: "Interrupt — Device Firmware Update Cookbook", url: `${INTERRUPT}/device-firmware-update-cookbook` },
  },
  {
    group: "Design",
    question: "Design question: firmware for a battery-powered sensor that measures every second and reports every minute.",
    answer:
      "Start with requirements: measurement and reporting rates, acceptable latency, target battery life and what must happen on errors. Structure it as event-driven: a low-power timer wakes the device, a state machine moves through sleep, measure, process, transmit and error states, and the CPU sleeps in the deepest mode that keeps the timer and needed RAM. Power the sensor and radio only when needed, batch readings so the radio, usually the largest consumer, transmits once a minute, and use DMA for bulk transfers. Make a power budget (current × time per state) to estimate battery life. Add reliability: a watchdog, brown-out handling, configuration stored with a checksum, a safe update path and a few counters (resets, failed transmissions) sent with the data.",
    followUps: ["How would you test the battery-life estimate?", "What changes if a reading must trigger an alarm immediately?"],
    source: { title: "Making Embedded Systems, 2nd edition: companion repository (Elecia White)", url: "https://github.com/eleciawhite/making-embedded-systems" },
  },
];

export default questions;
