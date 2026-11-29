import type { Topic } from "../types";

const topic: Topic = {
  slug: "typescript",
  title: "TypeScript",
  summary: "Static types for JavaScript: unions, narrowing, generics, utility types and strict mode.",
  why: "Most new frontend and Node.js codebases use TypeScript, and many frontend and full-stack postings ask for it alongside JavaScript.",
  know: [
    "Basic types, type inference, and type aliases versus interfaces",
    "Union and literal types, and narrowing them with typeof, in and discriminated unions",
    "Typing functions and objects, including optional and readonly properties",
    "Generics with constraints",
    "Common utility types: Partial, Pick, Omit, Record and ReturnType",
    "Strict mode (strictNullChecks, noImplicitAny) and why any and type assertions are risky",
    "Types are erased at runtime, so data from an API must be validated, not just typed",
  ],
  watch: ["bootdev-typescript", "pocock-generics"],
  read: ["ts-handbook", "ts-utility-types", "tsconfig-strict"],
  practice: ["exercism-typescript", "type-challenges"],
  practiceNote: "Then convert one small JavaScript project to TypeScript with strict mode on and no any.",
  start: { watch: "bootdev-typescript", read: "ts-handbook" },
  howToUse: "The Handbook and the Boot.dev course are alternatives that both cover types, unions, narrowing and generics; the utility types and strict pages are references. Runtime validation of API data is only mentioned in these resources and needs a validation library's own docs.",
  interview: [
    { title: "TypeScript questions", href: "/questions/typescript", detail: "Questions with answers on types, narrowing, generics and strictness." },
    { title: "JavaScript: Language", href: "/questions/javascript?group=Language", detail: "The JavaScript underneath TypeScript." },
  ],
  checked: "2026-11-28",
};

export default topic;
