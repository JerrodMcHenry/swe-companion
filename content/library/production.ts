import type { LearningResource } from "../types";

// Production engineering: observability, reliability, system design, cloud fundamentals, engineering practices.
const resources: Record<string, LearningResource> = {
  // ----- Observability and reliability -----
  "google-slis-slos-slas": {
    kind: "Video", title: "SLIs, SLOs, SLAs, oh my!", by: "Liz Fong-Jones and Seth Vargo, Google Cloud Tech", url: "https://www.youtube.com/watch?v=tEylFyxbDLE",
    duration: "8:05", level: "Entry", access: "Free",
    note: "Two Google engineers define indicators, objectives and agreements, with concrete latency and error-rate examples.",
  },
  "slack-incident-management": {
    kind: "Video", title: "Evolution of Incident Management at Slack", by: "D. Brent Chapman, SREcon21", url: "https://www.youtube.com/watch?v=FYYTglQoS3w",
    duration: "28:20", level: "Intermediate", access: "Free",
    note: "How a large company runs incidents: incident commanders, severity levels and on-call rotations, and how the process changed as the company grew.",
  },
  "fong-jones-error-budgets": {
    kind: "Video", title: "Improving reliability with error budgets and SRE", by: "Liz Fong-Jones, LeadDev New York 2018", url: "https://www.youtube.com/watch?v=9kphSZi69tg",
    duration: "29:49", level: "Intermediate", access: "Free",
    note: "How an error budget turns an SLO into decisions about when to ship features and when to work on reliability.",
  },
  "sre-monitoring-distributed-systems": {
    kind: "Docs", title: "Site Reliability Engineering, Chapter 6: Monitoring Distributed Systems", by: "Google", url: "https://sre.google/sre-book/monitoring-distributed-systems/",
    access: "Free", note: "Symptoms versus causes, the four golden signals, tail latency, and which conditions deserve a page rather than a dashboard.",
  },
  "sre-service-level-objectives": {
    kind: "Docs", title: "Site Reliability Engineering, Chapter 4: Service Level Objectives", by: "Google", url: "https://sre.google/sre-book/service-level-objectives/",
    access: "Free", note: "Choosing indicators users care about, aggregating them with percentiles, and setting targets.",
  },
  "otel-observability-primer": {
    kind: "Docs", title: "Observability primer", by: "OpenTelemetry", url: "https://opentelemetry.io/docs/concepts/observability-primer/",
    access: "Free", note: "Logs, metrics, spans and distributed traces defined in the vocabulary that current tools use.",
  },
  "otel-demo": {
    kind: "Exercise", title: "OpenTelemetry Demo", by: "OpenTelemetry", url: "https://opentelemetry.io/docs/demo/",
    access: "Free", note: "A multi-service shop that runs locally with Docker and emits traces, metrics and logs, with feature-flag scenarios that inject failures to investigate.",
  },
  "sre-example-postmortem": {
    kind: "Exercise", title: "Site Reliability Engineering, Appendix D: Example Postmortem", by: "Google", url: "https://sre.google/sre-book/example-postmortem/",
    access: "Free", note: "A complete sample postmortem: impact, root cause, lessons learned, action items and timeline. A template for your own.",
  },
  "sre-workbook-implementing-slos": {
    kind: "Exercise", title: "The Site Reliability Workbook, Chapter 2: Implementing SLOs", by: "Google", url: "https://sre.google/workbook/implementing-slos/",
    access: "Free", note: "A worked example of choosing SLIs, setting SLOs and writing an error budget policy for a real service.",
  },
  "google-sre-book": {
    kind: "Book", title: "Site Reliability Engineering", by: "Google (O'Reilly)", url: "https://sre.google/sre-book/table-of-contents/",
    access: "Free", note: "The whole book is free online. For this topic read chapters 11 (Being On-Call), 14 (Managing Incidents) and 15 (Postmortem Culture).",
  },

  // ----- System design -----
  "hello-interview-delivery-video": {
    kind: "Video", title: "How to Answer Any System Design Interview (The Delivery Framework)", by: "Hello Interview (Evan King)", url: "https://www.youtube.com/watch?v=FkLAEAcQXcc",
    duration: "14:22", level: "Intermediate", access: "Free",
    note: "A short, current structure for a design round, worked on Twitter: requirements, estimation, entities, API, high-level design and deep dives.",
  },
  "hello-interview-ticketmaster": {
    kind: "Video", title: "System Design Interview: Design Ticketmaster", by: "Hello Interview (Evan King)", url: "https://www.youtube.com/watch?v=fhdPyoO6aXI",
    duration: "58:39", level: "Intermediate", access: "Free",
    note: "A complete worked answer: requirements, entities and API, then deep dives on reserving seats under contention and scaling reads for popular events.",
  },
  "hello-interview-core-concepts": {
    kind: "Article", title: "System Design in a Hurry: Core Concepts", by: "Hello Interview", url: "https://www.hellointerview.com/learn/system-design/in-a-hurry/core-concepts",
    access: "Free", note: "One page on the building blocks: networking, API design, data modeling, indexing, caching, sharding, consistent hashing, CAP and numbers to know.",
  },
  "hello-interview-patterns": {
    kind: "Article", title: "System Design in a Hurry: Common Patterns", by: "Hello Interview", url: "https://www.hellointerview.com/learn/system-design/in-a-hurry/patterns",
    access: "Free", note: "Recurring problems mapped to standard solutions: scaling reads and writes, contention, large blobs, long-running tasks, real-time updates and multi-step processes.",
  },
  "hello-interview-bitly": {
    kind: "Exercise", title: "Design a URL Shortener Like Bitly", by: "Hello Interview", url: "https://www.hellointerview.com/learn/system-design/problem-breakdowns/bitly",
    access: "Free", note: "A full written breakdown of the most common first design question, with bad, good and great options for each deep dive. Attempt it before reading.",
  },
  "sdp-pastebin": {
    kind: "Exercise", title: "System Design Primer: Design Pastebin (or Bit.ly)", by: "Donne Martin", url: "https://github.com/donnemartin/system-design-primer/blob/master/solutions/system_design/pastebin/README.md",
    access: "Free", note: "A worked solution with use cases, constraints, rough numbers and a scaled design. Compare it with your own attempt.",
  },

  // ----- Technical ownership -----
  "reilly-being-glue": {
    kind: "Video", title: "Being Glue", by: "Tanya Reilly, LeadDev New York 2019", url: "https://www.youtube.com/watch?v=KClAPipnKqw",
    duration: "28:19", level: "Intermediate", access: "Free",
    note: "The coordination, onboarding and project work that makes teams ship, and how to make it visible so it counts toward your career.",
  },
  "design-docs-at-google": {
    kind: "Article", title: "Design Docs at Google", by: "Malte Ubl", url: "https://www.industrialempathy.com/posts/design-docs-at-google/",
    access: "Free", note: "What goes in a design doc (context, goals and non-goals, design, alternatives, cross-cutting concerns), how long it should be and when not to write one.",
  },
  "google-code-review-standard": {
    kind: "Docs", title: "The Standard of Code Review", by: "Google Engineering Practices", url: "https://google.github.io/eng-practices/review/reviewer/standard.html",
    access: "Free", note: "The principle behind approving a change: it improves overall code health, not perfection. Also covers mentoring through review comments and resolving disagreements.",
  },
  "kaplan-moss-estimation": {
    kind: "Article", title: "My Software Estimation Technique", by: "Jacob Kaplan-Moss", url: "https://jacobian.org/2021/may/25/my-estimation-technique/",
    access: "Free", note: "A simple, repeatable method: break work down, size each task, record uncertainty, compute expected and worst cases, and track your accuracy.",
  },
  "nygard-adr": {
    kind: "Exercise", title: "Documenting Architecture Decisions", by: "Michael Nygard", url: "https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions",
    access: "Free", note: "The original short format for decision records: context, decision, status and consequences. Write one for a decision on your current project.",
  },
  "sre-launch-checklist": {
    kind: "Exercise", title: "Site Reliability Engineering, Appendix E: Launch Coordination Checklist", by: "Google", url: "https://sre.google/sre-book/launch-checklist/",
    access: "Free", note: "Questions to answer before a launch: architecture, capacity, failure modes, monitoring, rollout and rollback. Apply it to your next release.",
  },
  "reilly-staff-engineers-path": {
    kind: "Book", title: "The Staff Engineer's Path", by: "Tanya Reilly (O'Reilly, 2022)", url: "https://www.oreilly.com/library/view/the-staff-engineers/9781098118723/",
    access: "Paid", note: "A practical guide for senior individual contributors: technical direction, leading large projects and raising the level of the people around you.",
  },

  // ----- Cloud fundamentals -----
  "bebetterdev-cloud-concepts": {
    kind: "Video", title: "Cloud Computing Explained: The Most Important Concepts To Know", by: "Be A Better Dev", url: "https://www.youtube.com/watch?v=ZaA0kNm18pE",
    duration: "45:31", level: "Entry", access: "Free",
    note: "Mostly provider-neutral, chaptered tour of scaling, load balancing, autoscaling, serverless, containers, storage, availability, durability, infrastructure as code and cloud networks.",
  },
  "fcc-aws-cloud-practitioner": {
    kind: "Video", title: "AWS Certified Cloud Practitioner Course 2026 (CLF-C02)", by: "Andrew Brown, freeCodeCamp.org", url: "https://www.youtube.com/watch?v=7HKot-brXFE",
    duration: "13:46:27", level: "Entry", access: "Free",
    note: "Optional deeper study, not required: an exam course. Use only the chapters you need: Cloud Concepts, Global Infrastructure, Shared Responsibility, Compute, Storage, Databases, Networking and Identity.",
  },
  "ms-learn-cloud-concepts": {
    kind: "Course", title: "Introduction to Cloud Infrastructure: Describe cloud concepts", by: "Microsoft Learn", url: "https://learn.microsoft.com/en-us/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/",
    level: "Entry", access: "Free",
    note: "Three short modules that are mostly provider-neutral: cloud and deployment models, shared responsibility, consumption-based pricing, and IaaS, PaaS and SaaS.",
  },
  "gcp-service-comparison": {
    kind: "Docs", title: "Compare AWS and Azure services to Google Cloud", by: "Google Cloud documentation", url: "https://cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison",
    access: "Free", note: "One table mapping equivalent services across the three providers (compute, containers, serverless, storage, databases, networking, identity), so concepts transfer.",
  },
  "aws-well-architected-pillars": {
    kind: "Docs", title: "AWS Well-Architected Framework: the six pillars", by: "AWS", url: "https://docs.aws.amazon.com/wellarchitected/latest/framework/workloads.html",
    access: "Free", note: "Operational excellence, security, reliability, performance efficiency, cost optimization and sustainability: shared vocabulary for cloud design trade-offs.",
  },
  "cloud-resume-challenge": {
    kind: "Exercise", title: "The Cloud Resume Challenge", by: "The Cloud Resume Challenge", url: "https://cloudresumechallenge.dev/docs/the-challenge/",
    access: "Free", note: "Build and deploy a résumé site with an API, database, infrastructure as code and CI/CD, in AWS, Azure or Google Cloud versions. The certification step is optional for learning.",
  },
};

export default resources;
