import type { Topic } from "../types";

const topic: Topic = {
  slug: "frontend-testing",
  title: "Frontend testing",
  summary: "Component tests with Testing Library, end-to-end tests with Playwright, and mocking.",
  why: "Teams expect frontend engineers to test their own work, and interviews ask what to test and how. Tests that follow user behaviour catch real bugs without breaking on every refactor.",
  know: [
    "What to test: user-visible behaviour, not implementation details",
    "Component tests with Testing Library on a runner such as Vitest or Jest",
    "Querying by role and label, simulating user events and waiting for async updates",
    "Mocking network calls at the network level instead of mocking your own modules",
    "End-to-end tests with Playwright: locators, auto-waiting and isolated tests",
    "Debugging flaky tests with traces",
    "Automated accessibility checks in tests, and their limits",
  ],
  watch: ["dodds-write-tests-talk", "playwright-get-started"],
  read: ["testing-library-principles", "dodds-rtl-mistakes", "playwright-best-practices"],
  practice: ["playwright-writing-tests", "full-stack-open", "msw-docs", "playwright-accessibility-testing"],
  practiceNote: "Add three tests to one of your projects: a component test for a form, an end-to-end test for the main user flow and one automated accessibility check.",
  start: { watch: "playwright-get-started", read: "testing-library-principles", practice: "playwright-writing-tests" },
  howToUse: "Testing Library's principles and Kent C. Dodds' article and talk cover what and how to test components; the Playwright video and docs cover end-to-end tests, traces and accessibility checks; MSW covers network mocking. For hands-on component tests on a runner, do Full Stack Open part 5 (Testing React apps), which uses Vitest and React Testing Library. Visual regression testing is optional; Playwright's docs include visual comparisons if a team uses them.",
  interview: [
    { title: "React: Testing & debugging", href: "/questions/react?group=Testing+%26+debugging", detail: "Testing Library, mocking, end-to-end tests and debugging." },
    { title: "Testing & Debugging: Testing", href: "/questions/testing-debugging?group=Testing", detail: "Test types, test design and what to test." },
  ],
  checked: "2026-11-28",
};

export default topic;
