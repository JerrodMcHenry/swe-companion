import type { Topic } from "../types";

const topic: Topic = {
  slug: "javascript",
  title: "JavaScript",
  summary: "The modern JavaScript language: types, scope, closures, this, prototypes, async and modules.",
  why: "JavaScript runs every web frontend and many Node.js backends, and frontend and full-stack interviews test the language itself, not just frameworks.",
  know: [
    "Primitive and object types, equality (== versus ===) and type coercion",
    "let, const and var, block scope and hoisting",
    "Closures and what they are used for",
    "How this is set: method calls, arrow functions, bind, call and apply",
    "Prototypes and how classes are built on them",
    "Promises, async/await and error handling in asynchronous code",
    "The event loop: call stack, task queue and microtask queue",
    "ES modules: import and export",
  ],
  watch: ["ardman-modern-javascript", "hallie-closures", "hallie-event-loop"],
  read: ["javascript-info"],
  practice: ["exercism-javascript"],
  practiceNote: "Then write a small Node.js script that fetches two URLs in parallel with Promise.all and handles one failing.",
  books: ["eloquent-javascript"],
  start: { read: "javascript-info", practice: "exercism-javascript" },
  howToUse: "javascript.info Part 1 covers every item; the sections on this, prototypes, promises and modules are the ones the videos do not cover. The Ardman course covers types, scope and coercion, and Lydia Hallie's two videos explain closures and the event loop.",
  interview: [
    { title: "JavaScript: Language", href: "/questions/javascript?group=Language", detail: "Coercion, scope, closures, this and prototypes." },
    { title: "JavaScript: Async", href: "/questions/javascript?group=Async", detail: "Promises, async/await and the event loop." },
    { title: "JavaScript coding problems", href: "/problems?pattern=JavaScript", detail: "Implement-it-yourself problems such as debounce and promise utilities." },
  ],
  checked: "2026-11-28",
};

export default topic;
