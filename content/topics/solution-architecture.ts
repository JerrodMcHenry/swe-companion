import type { Topic } from "../types";

const topic: Topic = {
  slug: "solution-architecture",
  title: "Solution architecture",
  summary: "Designing solutions that fit a customer's architecture, and reviewing them against well-architected principles.",
  why: "Senior solutions architects and forward deployed engineers design systems inside customers' constraints and defend the trade-offs. Architecture discussions are a common part of experienced customer-facing interviews.",
  know: [
    "Starting from requirements and constraints: users, data, scale, compliance, existing systems and the team that will run it",
    "Well-architected pillars: reliability, security, cost, operational excellence and performance, and the trade-offs between them",
    "Running a well-architected review of a customer workload and turning findings into prioritized recommendations",
    "Multi-tenant designs: shared versus dedicated deployments, tenant isolation and noisy neighbours",
    "Deploying into customer environments: their cloud account or network, private connectivity, secrets and who operates what",
    "Presenting a design with a diagram, alternatives considered and the reasons for the choice",
    "AI solutions: where the model, the grounding data, evaluation and cost per request fit into the architecture",
  ],
  watch: ["savill-well-architected", "aws-multitenant-integrations"],
  read: ["azure-waf-pillars", "azure-tenancy-models", "azure-waf-ai"],
  practice: ["architecture-katas", "azure-well-architected-review"],
  books: ["fundamentals-software-architecture"],
  start: { watch: "savill-well-architected", read: "azure-waf-pillars", practice: "architecture-katas" },
  howToUse: "Savill's video and the pillars page are the same framework in two formats; the tenancy page and the re:Invent talk cover multi-tenancy; the AI page applies the pillars to AI workloads. Deploying into customer-managed environments is not covered in depth by any of these resources.",
  interview: [
    { title: "Customer Scenarios: Integration, security & architecture", href: "/questions/customer-scenarios?group=Integration,+security+%26+architecture", detail: "Explaining OAuth, answering security concerns and fitting a customer's cloud." },
    { title: "System Design: Approach", href: "/questions/system-design?group=Approach", detail: "Structuring a design discussion." },
    { title: "System Design: Scaling & reliability", href: "/questions/system-design?group=Scaling+%26+reliability", detail: "Scaling databases, latency versus throughput, CAP and microservices." },
    { title: "AI Engineering: AI system design", href: "/questions/ai-engineering?group=AI+system+design", detail: "Designing LLM-based systems end to end." },
  ],
  checked: "2026-11-28",
};

export default topic;
