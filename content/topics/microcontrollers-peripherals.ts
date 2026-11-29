import type { Topic } from "../types";

const topic: Topic = {
  slug: "microcontrollers-peripherals",
  title: "Microcontrollers and peripherals",
  summary: "How a microcontroller talks to hardware: memory-mapped registers, GPIO, timers, interrupts, UART, SPI, I2C and ADC.",
  why: "Writing and debugging drivers for a microcontroller's peripherals is the daily work of firmware engineers, and the most common subject of embedded interviews after C.",
  know: [
    "Microcontroller architecture, with Arm Cortex-M as the common example: core, flash, RAM, buses and peripherals",
    "Memory-mapped registers: finding them in the datasheet or reference manual, peripheral clock enables, and access through pointers",
    "GPIO input and output, pin modes and alternate functions",
    "Timers: periodic interrupts, PWM and measuring time",
    "Interrupts: the vector table, enabling and prioritising interrupts in the NVIC, and polling versus interrupts",
    "UART, SPI and I2C: wiring, framing, speed and when to choose each; CAN at a conceptual level (differential bus, arbitration, error handling) where postings ask for it",
    "ADC basics: resolution, reference voltage and converting a reading to a voltage",
    "Bare-metal register code versus a vendor HAL or library: what the library hides and when to drop below it",
  ],
  watch: ["qp-control-world", "qp-interrupts-cortex-m", "rs-understanding-spi", "rs-understanding-i2c"],
  read: ["interrupt-cortex-m-exceptions", "sparkfun-serial", "sparkfun-adc", "ti-can-intro"],
  practice: ["wokwi", "lowbyte-bare-metal"],
  practiceNote: "On a simulated or real board, read a button through a GPIO interrupt, blink an LED from a timer interrupt and print both events over the UART.",
  books: ["making-embedded-systems-2e", "embedded-rust-book"],
  start: { practice: "wokwi" },
  howToUse: "Quantum Leaps lessons 4 and 18 cover GPIO registers and Cortex-M interrupt entry, the Interrupt article the NVIC, the Rohde & Schwarz videos with the SparkFun serial page the three buses, and TI's application note classic CAN. Clock setup, timers and PWM with only a thin library (libopencm3, versus a vendor HAL) are in Low Byte episodes 1 to 3, which need an STM32F401RE board; Wokwi needs no hardware but does not replace it, and the Embedded Rust Book is optional.",
  interview: [
    { title: "Embedded: Microcontrollers & peripherals", href: "/questions/embedded?group=Microcontrollers+%26+peripherals", detail: "UART, SPI and I2C, pull-ups, debouncing and register access." },
    { title: "Embedded: Interrupts & real-time", href: "/questions/embedded?group=Interrupts+%26+real-time", detail: "Interrupt entry on Cortex-M, ISR rules and sharing data with an ISR." },
    { title: "Operating Systems: Performance & low latency", href: "/questions/operating-systems?group=Performance+%26+low+latency", detail: "Memory alignment, struct padding and cache effects." },
  ],
  checked: "2026-11-28",
};

export default topic;
