import type { Topic } from "../types";

const topic: Topic = {
  slug: "testing",
  title: "Testing",
  summary: "Unit, integration and end-to-end tests, test design, test doubles, TDD, flaky tests and CI.",
  why: "Teams expect engineers to ship code with tests, and good tests are what make changing code safe. Interviewers ask how you would test your solution and often judge take-home projects by their tests.",
  know: [
    "Unit, integration and end-to-end tests: what each catches and what each costs",
    "The test pyramid and the testing trophy as two ways to balance them",
    "Choosing test cases: boundaries, empty and invalid inputs, and one test per behaviour",
    "Testing behaviour through public interfaces rather than implementation details",
    "Test doubles: fakes, stubs and mocks, and the cost of overusing mocks",
    "Test-driven development as one option: red, green, refactor",
    "Flaky tests: common causes and how to fix them",
    "Running tests in continuous integration on every change",
  ],
  watch: ["missing-semester-code-quality", "cooper-tdd"],
  read: ["swe-google-testing-overview", "swe-google-test-doubles", "dodds-testing-trophy"],
  practice: ["gilded-rose-kata"],
  practiceNote: "Write tests for a function you already have: one per behaviour, plus the boundary values and invalid inputs.",
  books: ["aniche-effective-testing"],
  start: { watch: "missing-semester-code-quality", read: "swe-google-testing-overview" },
  howToUse: "The Google chapters cover test types, flaky tests and test doubles, and the Kent C. Dodds article adds the trophy view. Ian Cooper covers TDD and testing behaviour; Missing Semester covers CI. Systematic boundary and equivalence-class test design is covered in depth only by Aniche's book.",
  interview: [
    { title: "Testing questions", href: "/questions/testing-debugging?group=Testing", detail: "Questions with answers on test types, mocks and test design." },
    { title: "Testing & debugging in React", href: "/questions/react?group=Testing+%26+debugging", detail: "For frontend roles: testing components and user flows." },
    { title: "Take-home assignments", href: "/questions/projects-take-homes?group=Take-home+assignments", detail: "How tests affect how a take-home project is judged." },
  ],
  checked: "2026-11-28",
};

export default topic;
