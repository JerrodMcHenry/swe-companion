import type { Topic } from "../types";

const topic: Topic = {
  slug: "electronics-basics",
  title: "Electronics for firmware engineers",
  summary: "Just enough electronics to write and debug firmware: Ohm's law, logic levels, pull-ups, schematics, datasheets and test tools.",
  why: "Firmware runs on circuits, so you need to read a schematic and a datasheet, understand why a pin reads what it reads, and measure signals when software and hardware disagree. Most firmware roles do not require an electrical engineering degree.",
  know: [
    "Voltage, current, resistance and power, Ohm's law, and sizing an LED's current-limiting resistor",
    "Digital logic levels: input and output thresholds for 3.3 V and 5 V parts, and when level shifting is needed",
    "Floating inputs, pull-up and pull-down resistors, and internal pull-ups on microcontroller pins",
    "Reading a schematic: common symbols, nets and finding which microcontroller pin connects to which part",
    "Reading a datasheet: absolute maximum ratings, recommended operating conditions, pinout and electrical characteristics",
    "Using a multimeter for continuity, voltage and current (needs a meter and a circuit)",
    "What a logic analyser and an oscilloscope show, and when to reach for each",
  ],
  watch: ["digikey-read-datasheet", "digikey-multimeter"],
  read: ["sparkfun-ohms-law", "sparkfun-logic-levels", "sparkfun-pull-up", "sparkfun-schematic", "sparkfun-oscilloscope", "nordic-physical-debugging"],
  practice: ["falstad-circuit", "wokwi-logic-analyzer"],
  practiceNote: "In the circuit simulator, build a button with a pull-up resistor and measure the input voltage pressed and released; then size the resistor for an LED on a 3.3 V pin.",
  books: ["making-embedded-systems-2e"],
  start: { watch: "digikey-read-datasheet", read: "sparkfun-ohms-law", practice: "falstad-circuit" },
  howToUse: "The four SparkFun pages cover the circuit concepts in order and complement each other; the DigiKey videos cover datasheets and the multimeter. SparkFun's oscilloscope tutorial covers the instrument and Nordic's physical debugging lesson covers when to use each tool; Making Embedded Systems (chapter 3) covers bring-up. The simulators cover circuits and decoding signals without hardware, but multimeter, oscilloscope and logic analyser skills need physical equipment: practise only on low-voltage boards.",
  interview: [
    { title: "Embedded: Microcontrollers & peripherals", href: "/questions/embedded?group=Microcontrollers+%26+peripherals", detail: "Pull-ups, open-drain buses and debouncing." },
    { title: "Embedded: Debugging & bring-up", href: "/questions/embedded?group=Debugging+%26+bring-up", detail: "Bringing up a new board and debugging with a logic analyser." },
  ],
  checked: "2026-11-28",
};

export default topic;
