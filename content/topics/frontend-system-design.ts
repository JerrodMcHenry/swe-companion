import type { Topic } from "../types";

const topic: Topic = {
  slug: "frontend-system-design",
  title: "Frontend system design",
  summary: "Designing frontend applications and components: architecture, data, performance and accessibility.",
  why: "Mid-level and senior frontend interviews often include a system design round about the client side, such as a news feed or an autocomplete. Some employers include it for all frontend loops.",
  know: [
    "A structure for the answer: requirements, architecture, data model, interface (API) and optimizations",
    "Component architecture and design systems: reusable, accessible components with clear props",
    "State architecture: what lives on the server, in a client store and in components; normalizing data",
    "API and data-layer design: pagination (cursor versus offset), caching, retries and real-time updates",
    "Performance at scale: rendering strategy, code splitting, virtualized lists and image loading",
    "Accessibility and internationalization designed in from the start",
    "Working through a classic question: a news feed or an autocomplete",
  ],
  watch: [],
  noVideo: "No credible free video walking through a frontend system design interview was found; the candidates were small channels promoting paid platforms. The free GreatFrontEnd worked answers cover the need.",
  read: ["feih-fsd", "gfe-fsd-playbook", "gfe-news-feed"],
  practice: ["gfe-autocomplete", "apg-combobox-example"],
  practiceNote: "Design a photo gallery or chat app on paper using the RADIO structure, then compare it with a worked answer.",
  start: { read: "feih-fsd", practice: "gfe-autocomplete" },
  howToUse: "Read the Front End Interview Handbook overview first, then the free guide chapters of the GreatFrontEnd playbook for the RADIO framework. The News Feed and Autocomplete worked answers cover application and component questions, including pagination, virtualization, accessibility and internationalization; the APG combobox example shows the accessible behaviour an autocomplete needs.",
  interview: [
    { title: "Frontend system design", href: "/questions/frontend-system-design?group=Frontend+system+design", detail: "Design questions with answers." },
    { title: "Frontend system design: Practical exercises", href: "/questions/frontend-system-design?group=Practical+exercises", detail: "Representative build and design exercises." },
    { title: "Performance & Core Web Vitals", href: "/questions/frontend-system-design?group=Performance+%26+Core+Web+Vitals", detail: "The performance part of a design answer." },
  ],
  checked: "2026-11-28",
};

export default topic;
