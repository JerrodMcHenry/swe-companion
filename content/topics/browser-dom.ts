import type { Topic } from "../types";

const topic: Topic = {
  slug: "browser-dom",
  title: "The browser and the DOM",
  summary: "How browsers render pages, the DOM, events, fetch, storage and the event loop.",
  why: "Frontend work runs inside the browser, and interviews often test how it works: what happens between a URL and pixels, how events propagate and why a busy main thread freezes the page.",
  know: [
    "From HTML to pixels: parsing, the DOM and CSSOM, style, layout, paint and compositing",
    "What triggers layout or paint again, and why it matters for smooth pages",
    "Selecting and changing DOM elements without a framework",
    "Events: bubbling and capturing, preventDefault and event delegation",
    "The event loop in the browser: tasks, microtasks and rendering",
    "Making requests with fetch and handling errors and JSON",
    "Browser storage: cookies, localStorage, sessionStorage and IndexedDB, and what each is for",
  ],
  watch: ["hallie-event-loop", "archibald-in-the-loop"],
  read: ["mdn-how-browsers-work", "chrome-inside-browser-renderer", "javascript-info-browser"],
  practice: ["javascript-info-event-delegation"],
  practiceNote: "Build a small to-do list in plain JavaScript that uses one delegated click listener, loads data with fetch and remembers state in localStorage.",
  start: { watch: "hallie-event-loop", read: "mdn-how-browsers-work", practice: "javascript-info-event-delegation" },
  howToUse: "MDN and the Chrome article explain the rendering pipeline at two depths: MDN first, Chrome for more detail. javascript.info Part 2 covers the DOM, events and delegation; fetch and storage are in Part 3 (Network requests, Storing data in the browser) of the same tutorial. Watch Hallie for the event loop, then Archibald for how rendering fits into it.",
  interview: [
    { title: "JavaScript: The browser", href: "/questions/javascript?group=The+browser", detail: "The DOM, events, delegation, storage and how pages render." },
    { title: "JavaScript: Async", href: "/questions/javascript?group=Async", detail: "The event loop, promises and async/await." },
    { title: "JavaScript coding problems", href: "/problems?pattern=JavaScript", detail: "Utility functions such as debounce and an event emitter." },
  ],
  checked: "2026-11-28",
};

export default topic;
