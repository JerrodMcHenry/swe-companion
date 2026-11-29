import type { Topic } from "../types";

const topic: Topic = {
  slug: "accessibility",
  title: "Accessibility",
  summary: "Semantic HTML, keyboard and focus, ARIA, contrast, screen readers and WCAG 2.2.",
  why: "Accessible interfaces work for everyone, including people using keyboards and screen readers, and many organizations must meet accessibility standards. Frontend interviews increasingly expect accessible components by default.",
  know: [
    "Semantic HTML first: native buttons, links, labels and headings do most of the work",
    "Keyboard access: tab order, visible focus and no keyboard traps",
    "Managing focus in dynamic UI such as dialogs, menus and route changes",
    "ARIA: roles, states and properties, and when not to use them",
    "Colour contrast, text alternatives and not relying on colour alone",
    "Screen reader basics: testing a page with VoiceOver or NVDA",
    "WCAG 2.2 levels A and AA at a practical level, and combining automated and manual testing",
  ],
  watch: ["a11ycasts-accessibility-check", "shaw-what-is-aria", "a11ycasts-playlist"],
  read: ["web-dev-learn-accessibility", "wai-apg-patterns", "wcag-22-quickref"],
  practice: ["wai-easy-checks", "accessibility-insights-web"],
  practiceNote: "Run Easy Checks and Accessibility Insights on one of your own projects, fix what they find, then complete one task using only the keyboard and a screen reader.",
  start: { read: "web-dev-learn-accessibility", practice: "wai-easy-checks" },
  howToUse: "web.dev Learn Accessibility covers the whole list, including focus, contrast and testing; the APG patterns show the expected keyboard behaviour for widgets, and the WCAG quick reference is for looking up a criterion. The A11ycasts videos date from 2016 to 2017 (focus, screen readers, dialogs), so use them for technique, not tool screens; Kat Shaw's 2024 talk covers ARIA.",
  interview: [
    { title: "Accessibility questions", href: "/questions/html-css-accessibility?group=Accessibility", detail: "Semantics, ARIA, keyboard access, focus and testing." },
    { title: "HTML, CSS & Accessibility", href: "/questions/html-css-accessibility", detail: "The full question set." },
  ],
  checked: "2026-11-28",
};

export default topic;
