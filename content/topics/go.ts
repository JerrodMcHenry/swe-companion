import type { Topic } from "../types";

const topic: Topic = {
  slug: "go",
  title: "Go",
  summary: "Go: types, slices and maps, structs and interfaces, errors, goroutines, modules and testing.",
  why: "Go is one of several backend languages and is especially common in infrastructure, platform and cloud tooling. Pick it if your target employers ask for it.",
  know: [
    "Basic types, zero values, and declaring variables and functions",
    "Slices and maps, and how a slice shares its underlying array",
    "Structs, methods, pointer versus value receivers",
    "Interfaces and implicit implementation",
    "Errors as values: returning, wrapping and checking them",
    "Goroutines, channels, select and sync.Mutex basics",
    "Modules and packages, and testing with go test",
  ],
  watch: ["fcc-go-course", "pike-go-concurrency"],
  read: ["tour-of-go", "how-to-write-go-code", "effective-go"],
  practice: ["learn-go-with-tests", "exercism-go"],
  practiceNote: "Then write a small HTTP service with the standard library that has one handler, one goroutine-safe counter and tests.",
  start: { watch: "fcc-go-course", read: "tour-of-go", practice: "learn-go-with-tests" },
  howToUse: "A Tour of Go and the freeCodeCamp course (first six hours) are alternatives that cover the language; modules and go test are covered by How to Write Go Code and Learn Go with Tests. Rob Pike's talk goes deeper on channels and select.",
  interview: [
    { title: "Operating Systems & Concurrency: Concurrency", href: "/questions/operating-systems?group=Concurrency", detail: "Threads, locks and race conditions behind goroutines." },
    { title: "Concurrency problems", href: "/problems?pattern=Concurrency", detail: "Coding problems on coordinating concurrent work." },
    { title: "Data Structures & Algorithms", href: "/questions/data-structures-algorithms", detail: "Coding rounds you can usually take in Go." },
  ],
  checked: "2026-11-28",
};

export default topic;
