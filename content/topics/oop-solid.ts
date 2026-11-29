import type { Topic } from "../types";

const topic: Topic = {
  slug: "oop-solid",
  title: "Object-oriented design and SOLID",
  summary: "Encapsulation, composition, interfaces, SOLID, common design patterns and low-level design.",
  why: "Most production code is organized into classes and interfaces, and low-level design interviews ask you to model a small system cleanly. Good design keeps code easy to test and change.",
  know: [
    "Encapsulation and abstraction: hiding state behind a small public interface",
    "Inheritance versus composition, and why composition is usually the safer default",
    "Polymorphism through interfaces or abstract classes",
    "The five SOLID principles, and the problem each one prevents",
    "Strategy, factory, observer, adapter and decorator: what each solves and when not to use it",
    "Low-level design approach: clarify requirements, find the entities, define classes and their relationships, then code the core flow",
  ],
  watch: ["mosh-oop-simplified", "codeaesthetic-inheritance", "arjancodes-solid", "okhravi-design-patterns"],
  read: ["hi-lld-oop-concepts", "hi-lld-design-principles", "hi-lld-patterns"],
  practice: ["hi-lld-elevator", "hi-lld-connect-four"],
  start: { watch: "arjancodes-solid", read: "hi-lld-oop-concepts" },
  howToUse: "Watch the two short videos for OOP and composition, ArjanCodes for SOLID, and only the Okhravi episodes for the five patterns listed. The Hello Interview pages cover the same ground in writing; the adapter pattern is covered only by Okhravi's episode 8. The worked problems show the low-level design approach end to end.",
  interview: [
    { title: "OOP & SOLID questions", href: "/questions/oop-solid", detail: "Questions with answers on classes, inheritance, SOLID and design patterns." },
    { title: "Design patterns", href: "/questions/oop-solid?group=Design+patterns", detail: "When to use strategy, factory, observer and other common patterns." },
    { title: "Low-Level Design questions", href: "/questions/low-level-design?group=Design+questions", detail: "Classic design-a-system-in-classes interview questions." },
    { title: "Design problems", href: "/problems?pattern=Design+problems", detail: "Coding problems that ask you to implement a small class or data structure." },
  ],
  checked: "2026-11-28",
};

export default topic;
