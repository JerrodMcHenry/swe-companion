import type { Topic } from "../types";

const topic: Topic = {
  slug: "technical-ownership",
  title: "Technical ownership",
  summary: "Design docs, decision records, code review, estimation, launches and the work around the code.",
  why: "Moving from mid-level to senior usually depends less on new technology than on owning work end to end: proposing a design, getting agreement, shipping it safely and helping others. These resources describe the practices; only real projects build the skill.",
  know: [
    "Writing a design doc: context and scope, goals and non-goals, the design, alternatives considered and cross-cutting concerns",
    "Knowing when a design doc is not worth writing",
    "Recording a decision and its consequences briefly so later readers know why",
    "Code review as reviewer and author: approve changes that improve code health, and use comments to teach",
    "Estimating and scoping: breaking work down, stating uncertainty and re-estimating when it changes",
    "Leading a change to production: capacity, failure modes, monitoring, gradual rollout and rollback",
    "The work around the code: onboarding others, coordinating with product and making that work visible",
  ],
  watch: ["reilly-being-glue"],
  read: ["design-docs-at-google", "google-code-review-standard", "kaplan-moss-estimation"],
  practice: ["nygard-adr", "sre-launch-checklist"],
  practiceNote: "Before your next feature, write a one-page design doc with goals, non-goals and one rejected alternative, and ask a colleague to review it.",
  books: ["reilly-staff-engineers-path"],
  start: { read: "design-docs-at-google" },
  howToUse: "Each resource covers one practice: design docs, decision records, code review, estimation, launches, and (in the talk) the coordination work. Apply each one to your current project rather than reading them all at once.",
  interview: [
    { title: "Behavioral: Common questions", href: "/questions/behavioral?group=Common+questions", detail: "Ownership, conflict and failure stories." },
    { title: "Projects: Project deep dive", href: "/questions/projects-take-homes?group=Project+deep+dive", detail: "Explaining design decisions and trade-offs in your own projects." },
    { title: "Testing & Debugging: Code review", href: "/questions/testing-debugging?group=Code+review", detail: "Giving and receiving review feedback." },
  ],
  checked: "2026-11-28",
};

export default topic;
