import type { Topic } from "../types";

const topic: Topic = {
  slug: "customer-communication",
  title: "Customer communication",
  summary: "Writing, troubleshooting, escalating and managing expectations with customers.",
  why: "In customer-facing roles, how clearly you explain a problem, a delay or a trade-off decides whether the customer trusts the technical work. Interviewers test it through scenarios and behavioural questions.",
  know: [
    "Clear technical writing: the point first, short sentences, defined terms and a known audience",
    "Customer-facing design documents and status updates: goals, non-goals, decisions, risks and next steps",
    "Troubleshooting with a customer: exact symptoms, error messages, reproduction steps and one change at a time",
    "Incident and outage communication: acknowledge early, update on a set cadence and say what is known and unknown",
    "Escalating internally with evidence: impact, urgency, what has been tried and a specific ask",
    "Managing expectations and stakeholders: agreeing scope, flagging risk early and keeping promises small and kept",
    "Saying no or pushing back using technical facts and alternatives, not opinion",
  ],
  watch: ["aced-complex-customer-problem"],
  read: ["design-docs-at-google", "tatham-bug-reports", "gitlab-support-get-help", "atlassian-incident-communication"],
  practice: ["google-tech-writing-one"],
  practiceNote: "Write a one-page status update for a delayed customer project: what happened, impact, options with trade-offs, your recommendation and the next update time.",
  start: { practice: "google-tech-writing-one" },
  howToUse: "Google's course covers writing, and Design Docs at Google covers presenting a decision with its alternatives and trade-offs. Tatham covers what to ask a customer when troubleshooting, GitLab's support handbook covers escalating with evidence and a clear ask, and Atlassian covers incident updates. No strong free resource covers saying no or objection handling grounded in technical facts (state the constraint, the evidence and an alternative); the interview scenarios and the Aced example are the closest practice.",
  interview: [
    { title: "Customer Scenarios: Communication & ownership", href: "/questions/customer-scenarios?group=Communication+%26+ownership", detail: "Explaining trade-offs and responding to requests you disagree with." },
    { title: "Customer Scenarios: Objections & business value", href: "/questions/customer-scenarios?group=Objections+%26+business+value", detail: "Unsupported requests, objections and competing stakeholders." },
    { title: "Behavioral: Common questions", href: "/questions/behavioral?group=Common+questions", detail: "Conflict, failure and critical feedback." },
  ],
  checked: "2026-11-28",
};

export default topic;
