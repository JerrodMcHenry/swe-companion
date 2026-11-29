import type { Topic } from "../types";

const topic: Topic = {
  slug: "java",
  title: "Java",
  summary: "Modern Java (17 and 21): OOP, collections, generics, streams, records, build tools and the JVM.",
  why: "Java is one of several backend languages; pick it if your target employers ask for it. It is widely used in tech companies and is especially common at banks and other large enterprises.",
  know: [
    "Syntax, primitive and reference types, and String",
    "Classes, interfaces, inheritance and encapsulation",
    "Collections (List, Map, Set) and equals and hashCode",
    "Generics",
    "Exceptions: checked versus unchecked, and try-with-resources",
    "Lambdas and the Streams API",
    "Records, sealed types and pattern matching in switch (Java 17 to 21)",
    "Building with Maven or Gradle, and how the JVM runs bytecode and collects garbage, at a high level",
  ],
  watch: ["fcc-java-17", "cwj-java-generics", "cwj-java-lambdas", "cwj-java-checked-unchecked", "java-21-pattern-matching"],
  read: ["dev-java-learn", "maven-in-5-minutes"],
  practice: ["exercism-java", "devinterview-java"],
  practiceNote: "Then build a small command-line app with Maven that uses records, a stream pipeline and one unit test.",
  start: { watch: "fcc-java-17", read: "dev-java-learn", practice: "exercism-java" },
  howToUse: "Start with the freeCodeCamp course (syntax, collections, OOP), then the three short Coding with John videos for generics, lambdas and checked exceptions, and the Road to 21 video for records and pattern matching; these videos complement each other. Streams, try-with-resources and garbage collection are covered only in writing, by Dev.java Learn.",
  interview: [
    { title: "OOP & SOLID: Classes & objects", href: "/questions/oop-solid?group=Classes+%26+objects", detail: "Object-oriented questions often asked in Java interviews." },
    { title: "Data Structures & Algorithms", href: "/questions/data-structures-algorithms", detail: "Coding rounds you can usually take in Java." },
    { title: "Operating Systems & Concurrency: Concurrency", href: "/questions/operating-systems?group=Concurrency", detail: "Threads, locks and race conditions." },
  ],
  checked: "2026-11-28",
};

export default topic;
