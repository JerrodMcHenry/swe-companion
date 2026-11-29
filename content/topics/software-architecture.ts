import type { Topic } from "../types";

const topic: Topic = {
  slug: "software-architecture",
  title: "Software architecture",
  summary: "Modular monoliths and microservices, boundaries, layered and hexagonal architecture, and decision records.",
  why: "As engineers grow, they are expected to shape how a codebase is divided, not only to write features. Architecture questions test whether you can weigh trade-offs rather than follow fashion.",
  know: [
    "Coupling and cohesion, and why boundaries between modules matter",
    "Layered architecture and its limits; organising code by feature or component",
    "Modular monolith versus microservices, and the costs of distribution",
    "Hexagonal architecture (ports and adapters) for keeping business logic testable",
    "Domain modeling basics: bounded contexts and a shared language with the business",
    "Architecture decision records (ADRs) for writing down why a choice was made",
    "Design patterns as tools within this structure, used only when they remove a real problem",
  ],
  watch: ["brown-modular-monoliths", "fowler-microservices-talk", "cockburn-hexagonal-talk"],
  read: ["fowler-microservice-trade-offs", "fowler-bounded-context"],
  practice: ["nygard-adr", "architectural-katas"],
  start: { watch: "brown-modular-monoliths", read: "fowler-microservice-trade-offs", practice: "nygard-adr" },
  howToUse: "Brown and Fowler cover boundaries and the monolith versus microservices choice, Cockburn covers hexagonal architecture, and the bounded context article introduces domain modeling. Design patterns are covered by the OOP & SOLID interview set; domain-driven design beyond the basics needs deeper study.",
  interview: [
    { title: "OOP & SOLID: Design patterns", href: "/questions/oop-solid?group=Design+patterns", detail: "Common patterns and when to use one." },
    { title: "System Design: Scaling & reliability", href: "/questions/system-design?group=Scaling+%26+reliability", detail: "Includes whether to start with microservices." },
    { title: "Projects & Take-Homes: Project deep dive", href: "/questions/projects-take-homes?group=Project+deep+dive", detail: "Explaining the structure and trade-offs of your own project." },
  ],
  checked: "2026-11-28",
};

export default topic;
