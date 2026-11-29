import type { Topic } from "../types";

const topic: Topic = {
  slug: "state-data-fetching",
  title: "State and data fetching",
  summary: "Local, shared and server state; stores; fetching, caching and optimistic updates.",
  why: "Most frontend bugs and many interview discussions are about state: where it lives, how it stays in sync with the server and what the user sees while data loads or fails.",
  know: [
    "Local, shared and server state, and which belongs where",
    "Structuring state to avoid duplication, and lifting it to the nearest common parent",
    "Context for rarely changing shared values, and a store library (Zustand or Redux Toolkit) when many components update shared state",
    "Why server state needs caching, deduplication and invalidation, and what a library such as TanStack Query does",
    "Loading, error and empty states, and avoiding race conditions when requests overlap",
    "Optimistic updates and rolling back on failure",
    "Forms: controlled inputs, validation and submission state",
  ],
  watch: ["linsley-react-query-talk"],
  read: ["react-dev-managing-state", "tanstack-query-overview", "tanstack-optimistic-updates"],
  practice: ["fso-state-management"],
  practiceNote: "Add server data to one of your React projects with TanStack Query, including a loading state, an error state and one optimistic update.",
  start: { read: "react-dev-managing-state", practice: "fso-state-management" },
  howToUse: "react.dev Managing State covers local and shared state, reducers and context; the TanStack pages and Linsley's talk cover server state, caching and optimistic updates. Full Stack Open part 6 puts it together with Zustand, TanStack Query and context and ends with when to choose each; Redux Toolkit is a common alternative store that it does not teach.",
  interview: [
    { title: "React: Data & forms", href: "/questions/react?group=Data+%26+forms", detail: "Fetching, caching, forms and server state." },
    { title: "React: Components & state", href: "/questions/react?group=Components+%26+state", detail: "Where state lives and how it flows." },
  ],
  checked: "2026-11-28",
};

export default topic;
