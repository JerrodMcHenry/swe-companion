import type { Topic } from "../types";

const topic: Topic = {
  slug: "html-css",
  title: "HTML and CSS",
  summary: "Semantic HTML, forms, the box model, flexbox, grid and responsive layout.",
  why: "Every web interface is built from HTML and CSS. Frontend interviews often ask candidates to build or fix a layout without a framework, and weak markup causes accessibility and maintenance problems later.",
  know: [
    "Semantic HTML: landmarks, headings, lists, buttons versus links",
    "Forms: labels, input types, built-in validation and submitting data",
    "The box model, box-sizing, margins and padding",
    "The cascade, specificity and inheritance, and how to keep selectors simple",
    "Flexbox for one-dimensional layout and grid for two-dimensional layout",
    "Responsive design: fluid sizes, relative units and media queries",
    "Modern CSS worth knowing: custom properties, container queries and nesting",
  ],
  watch: ["powell-flexbox-or-grid", "powell-css-specificity"],
  read: ["mdn-learn-core", "web-dev-learn-css"],
  practice: ["flexbox-froggy", "css-grid-garden", "frontend-mentor"],
  practiceNote: "Then rebuild one real page you use from scratch with semantic HTML and no framework, and make it work at phone width.",
  start: { read: "mdn-learn-core", practice: "flexbox-froggy" },
  howToUse: "MDN's Core modules cover the essentials in order (Structuring content with HTML, CSS styling basics, CSS layout); web.dev Learn CSS is the reference for the cascade and modern features such as container queries and nesting. The two Kevin Powell videos cover the layout decision and specificity, which are the most common sources of confusion.",
  interview: [
    { title: "HTML & CSS questions", href: "/questions/html-css-accessibility?group=HTML+%26+CSS", detail: "Semantics, the box model, specificity, flexbox, grid and responsive design." },
    { title: "HTML, CSS & Accessibility", href: "/questions/html-css-accessibility", detail: "The full question set, including accessibility." },
  ],
  checked: "2026-11-28",
};

export default topic;
