import type { Topic } from "../types";

const topic: Topic = {
  slug: "cpp",
  title: "Modern C++",
  summary: "Modern C++ (C++17 and 20): RAII, value semantics, smart pointers, move semantics, STL and undefined behaviour.",
  why: "C++ is the main language for quantitative trading systems, game engines, embedded and other performance-critical software, and those interviews test the language in depth.",
  know: [
    "References versus pointers, and stack versus heap",
    "Object lifetime, constructors and destructors, and RAII",
    "Value semantics, copying, and the rule of zero and rule of five",
    "Smart pointers: unique_ptr, shared_ptr and weak_ptr",
    "Move semantics, rvalue references and std::move",
    "STL containers (vector, unordered_map, map) and algorithms, and iterator invalidation",
    "Function and class templates, at a basic level",
    "Undefined behaviour: common causes and why it matters",
  ],
  watch: ["cppcon-back-to-basics-2022", "cppcon-undefined-behavior"],
  read: ["learncpp", "cppreference-iterator-invalidation", "cpp-core-guidelines"],
  practice: ["exercism-cpp"],
  practiceNote: "Then implement a small RAII class that owns a buffer, give it correct copy and move operations, and test it with AddressSanitizer on.",
  books: ["tour-of-cpp-3e"],
  start: { read: "learncpp", practice: "exercism-cpp" },
  howToUse: "Learn C++ covers every item in order (chapter 12 references and pointers, chapter 22 move semantics and smart pointers). From the CppCon 2022 playlist, watch the RAII, Value Semantics, Smart Pointers, Move Semantics, Containers and Templates talks; use the cppreference table for iterator invalidation, and the Core Guidelines as a reference, not a read-through.",
  interview: [
    { title: "C++ questions", href: "/questions/cpp", detail: "Questions with answers on memory, lifetime, templates and concurrency." },
    { title: "C++: Object lifetime & RAII", href: "/questions/cpp?group=Object+lifetime+%26+RAII", detail: "Constructors, destructors and resource ownership." },
    { title: "C++: Copy & move", href: "/questions/cpp?group=Copy+%26+move", detail: "Move semantics and the rule of five." },
    { title: "C++: Undefined behaviour", href: "/questions/cpp?group=Undefined+behaviour", detail: "Common causes and how to avoid them." },
  ],
  checked: "2026-11-28",
};

export default topic;
