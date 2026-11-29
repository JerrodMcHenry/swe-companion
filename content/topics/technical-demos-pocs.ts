import type { Topic } from "../types";

const topic: Topic = {
  slug: "technical-demos-pocs",
  title: "Technical demos and proofs of concept",
  summary: "Designing demonstrations and proofs of concept that answer a customer's real questions.",
  why: "Solutions engineers and many forward deployed engineers demonstrate and prototype in front of customers, and interview loops for these roles often include a presentation or demo round.",
  know: [
    "Building a demo around the customer's problem and success criteria, not a tour of features",
    "Structuring a presentation: the point first, a few concrete examples, and a clear ending with next steps",
    "Explaining the same system to a technical and a non-technical audience",
    "Handling questions live: clarifying the question, saying \"I don't know, I'll follow up\" and never faking an answer",
    "Preparing for failure: a rehearsed path, seeded test data, a backup recording and no surprises in the environment",
    "Scoping a proof of concept: objectives, measurable success criteria, owners, prerequisites, timeline and how it closes",
    "Prototype-quality code that is honest about what is mocked and what production would need",
  ],
  watch: ["winston-how-to-speak", "aced-mock-demo"],
  read: ["naase-poc-checklist", "gitlab-pov"],
  practice: ["claude-quickstarts", "atlassian-premortem"],
  practiceNote: "Build a ten-minute demo for a fictional customer problem with any public API, then present it twice: once to an engineer and once to someone non-technical.",
  start: { watch: "winston-how-to-speak", read: "naase-poc-checklist" },
  howToUse: "Winston covers presentation craft and the Aced mock shows a full customer demo with questions; the two articles cover scoping a proof of concept and are complementary (a one-page plan, then one vendor's full process). The pre-mortem exercise surfaces what could make a demo or proof of concept fail; rehearsing a fallback path and recording a backup remain practice you do yourself.",
  interview: [
    { title: "Customer Scenarios: Demos & proofs of concept", href: "/questions/customer-scenarios?group=Demos+%26+proofs+of+concept", detail: "Demonstrating to skeptical engineers, designing a proof of concept and presenting to mixed audiences." },
    { title: "Customer Scenarios: Objections & business value", href: "/questions/customer-scenarios?group=Objections+%26+business+value", detail: "Unsupported requests, objections and competing stakeholders." },
    { title: "Customer Scenarios: Representative exercises", href: "/questions/customer-scenarios?group=Representative+exercises", detail: "Includes designing and presenting an AI solution to executives and engineers." },
  ],
  checked: "2026-11-28",
};

export default topic;
