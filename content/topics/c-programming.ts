import type { Topic } from "../types";

const topic: Topic = {
  slug: "c-programming",
  title: "C for embedded systems",
  summary: "Fixed-width integers, pointers, memory layout, volatile, bit manipulation and undefined behaviour in C.",
  why: "C is still the main language of firmware, operating system kernels and drivers, and embedded interviews test it directly: pointers, memory, volatile and bit manipulation.",
  know: [
    "Fixed-width integer types (stdint.h), integer promotion and the traps of mixing signed and unsigned values",
    "Pointers, arrays and pointer arithmetic, including pointers to structs and to hardware addresses",
    "Where variables live: code, initialised data (.data), zeroed data (.bss), stack and heap, and what static means",
    "Structs, unions and bit fields, padding, and why bit-field layout is implementation-defined",
    "const and volatile: what each tells the compiler, and when volatile is required",
    "Bitwise operators and masks to set, clear, toggle and test bits in a register",
    "The preprocessor: macros, include guards, conditional compilation and macro pitfalls",
    "Undefined behaviour: signed overflow, out-of-range shifts, out-of-bounds access and uninitialised reads",
  ],
  watch: ["qp-stdint", "qp-bitwise", "qp-volatile"],
  read: ["beej-c", "interrupt-zero-to-main", "regehr-ub-guide"],
  practice: ["exercism-c"],
  practiceNote: "Write set, clear, toggle and test macros for a 32-bit register, test them on your computer, and build with -Wall -Wextra and -fsanitize=undefined to catch undefined behaviour.",
  books: ["modern-c-gustedt"],
  start: { read: "beej-c", practice: "exercism-c" },
  howToUse: "Beej's guide covers the language; the three Quantum Leaps lessons show integer types, bit manipulation and volatile on a real microcontroller. Memory sections are covered by the Interrupt article, and undefined behaviour by Regehr. Rust is asked for in some embedded postings; C remains the default to learn first.",
  interview: [
    { title: "Embedded: C & memory", href: "/questions/embedded?group=C+%26+memory", detail: "volatile, register access, bit manipulation, integer promotion and memory sections." },
    { title: "C++: Undefined behaviour", href: "/questions/cpp?group=Undefined+behaviour", detail: "Common undefined behaviour and the tools that find it." },
    { title: "C++: Memory & pointers", href: "/questions/cpp?group=Memory+%26+pointers", detail: "Pointers, stack versus heap and dangling pointers." },
    { title: "Bit manipulation problems", href: "/problems?pattern=Math+%26+bits", detail: "Coding problems that use masks and shifts." },
  ],
  checked: "2026-11-28",
};

export default topic;
