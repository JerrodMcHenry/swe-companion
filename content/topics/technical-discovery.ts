import type { Topic } from "../types";

const topic: Topic = {
  slug: "technical-discovery",
  title: "Technical discovery",
  summary: "Finding out what a customer needs, what they run today and what success means, before building.",
  why: "Customer-facing engineers are judged on whether what they build solves the customer's real problem. Discovery is how you find that problem. Solutions interviews often include a discovery or presentation round, though formats vary by employer.",
  know: [
    "The goal of discovery: the customer's problem and desired outcome before any solution or product feature",
    "Mapping the current state: systems, data sources and volumes, integrations, identity provider, hosting and who owns each",
    "Constraints that change the design: security and compliance, data residency, timelines, budget and the team's skills",
    "Asking open, specific questions about past behaviour and real examples, and following up rather than pitching",
    "Identifying stakeholders: decision maker, technical owner, end users and the security reviewer",
    "Agreeing measurable success criteria and an explicit scope, including what is out of scope",
    "Writing up findings: a short summary of goals, non-goals, current architecture, risks, open questions and next steps",
  ],
  watch: ["aced-mock-discovery-call", "bai-fde-101"],
  read: ["ms-caf-assess-workloads", "aced-sa-discovery", "design-docs-at-google"],
  practice: ["architecture-katas"],
  practiceNote: "Ask a friend to play a customer with a vague request, run a 20-minute discovery call, then send a one-page summary with success criteria and open questions.",
  books: ["mom-test"],
  start: { read: "ms-caf-assess-workloads", practice: "architecture-katas" },
  howToUse: "The mock call and the Aced article show the conversation; the Microsoft checklist covers what to learn about the customer's systems; Design Docs at Google shows how to write findings up as goals and non-goals. The mock call does not model agreeing success criteria, so practise that with the katas.",
  interview: [
    { title: "Customer Scenarios: Discovery & scoping", href: "/questions/customer-scenarios?group=Discovery+%26+scoping", detail: "Running a discovery call, turning vague requests into requirements and defining success criteria." },
    { title: "Customer Scenarios: Building in customer environments", href: "/questions/customer-scenarios?group=Building+in+customer+environments", detail: "Integrating with and debugging inside a customer's environment." },
    { title: "Customer Scenarios: Representative exercises", href: "/questions/customer-scenarios?group=Representative+exercises", detail: "Includes a 30-minute discovery role-play." },
  ],
  checked: "2026-11-28",
};

export default topic;
