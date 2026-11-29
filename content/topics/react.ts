import type { Topic } from "../types";

const topic: Topic = {
  slug: "react",
  title: "React",
  summary: "Components, props, state, hooks, effects and current React 19 features.",
  why: "React is the most common frontend framework in job postings, and many frontend and full-stack interviews include building a small React component. Angular and Vue are alternatives; the core ideas transfer.",
  know: [
    "Components and JSX, props and composition",
    "State with useState, state as a snapshot, and updating objects and arrays immutably",
    "Rendering lists with stable keys, and conditional rendering",
    "Controlled form inputs and handling events",
    "useEffect for synchronizing with outside systems, and the common mistakes (derived state, missing cleanup, fetch races)",
    "Lifting state up and sharing data with context",
    "Thinking in React: breaking a UI into components and finding the minimal state",
    "What React 19 added, such as Actions for forms and async updates, and when a framework such as Next.js or React Router helps",
  ],
  watch: ["react-conf-react-19", "react-conf-react-unpacked", "react-conf-2025-keynote"],
  read: ["react-dev-learn", "react-dev-thinking-in-react", "react-dev-no-effect"],
  practice: ["react-dev-tic-tac-toe", "full-stack-open"],
  practiceNote: "Then build a filterable list with a search box, a loading state and an empty state, without looking at a tutorial.",
  start: { read: "react-dev-learn", practice: "react-dev-tic-tac-toe" },
  howToUse: "Start with the official react.dev Learn chapters; they are current and include challenges, and their Installation section explains when to start with a framework. The React Conf talks are for React 19 and later features once the basics are solid; there is no strong current beginner video, so the docs are the start. Full Stack Open parts 1 and 2 are a longer guided alternative with exercises.",
  interview: [
    { title: "React questions", href: "/questions/react", detail: "Components, state, effects, rendering, data and testing." },
    { title: "React: Components & state", href: "/questions/react?group=Components+%26+state", detail: "Props, state, keys and lifting state up." },
    { title: "React: Effects", href: "/questions/react?group=Effects", detail: "When to use useEffect and when not to." },
    { title: "React: Rendering & performance", href: "/questions/react?group=Rendering+%26+performance", detail: "Re-renders, memoization and lazy loading." },
  ],
  checked: "2026-11-28",
};

export default topic;
