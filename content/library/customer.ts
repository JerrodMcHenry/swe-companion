import type { LearningResource } from "../types";

// Customer-facing engineering: discovery, demonstrations, integrations, communication, solution architecture, cloud.
const resources: Record<string, LearningResource> = {
  // ----- Technical discovery -----
  "aced-mock-discovery-call": {
    kind: "Video", title: "Solutions Architect Interview: Mock Discovery Call for Customer Needs", by: "Aced (formerly Exponent)", url: "https://www.youtube.com/watch?v=5iaFb5A6Hug",
    duration: "22:22", level: "Entry", access: "Free",
    note: "A solutions architect runs a full mock discovery call about a customer's data warehouse and security needs, then reviews it. A representative example, not an employer's format.",
  },
  "bai-fde-101": {
    kind: "Video", title: "Forward Deployed Engineering 101", by: "Kevin Bai (Anthropic, ex-Palantir), AI Engineer 2026", url: "https://www.youtube.com/watch?v=KwhgfwOSToQ",
    duration: "17:48", level: "Entry", access: "Free",
    note: "Why forward deployed engineering exists, why it sells a solution rather than a product or a service, and two questions to ask when starting out.",
  },
  "ms-caf-assess-workloads": {
    kind: "Docs", title: "Assess your workloads for cloud migration", by: "Microsoft Cloud Adoption Framework", url: "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/plan/assess-workloads-for-cloud-migration",
    access: "Free", note: "A practical checklist for inventorying a customer's systems: architecture, usage metrics, configuration, security, dependencies and databases. Written for Azure migrations; the questions apply anywhere.",
  },
  "aced-sa-discovery": {
    kind: "Article", title: "How a Salesforce Solutions Architect Conducts Discovery Calls", by: "Aced (formerly Exponent)", url: "https://www.aced.io/blog/solutions-architect-discovery-process",
    access: "Free", note: "A solutions architect on preparing for a discovery call, starting with business context before technical detail, and agreeing next steps.",
  },
  "architecture-katas": {
    kind: "Exercise", title: "Architectural Katas", by: "Neal Ford and Mark Richards, after Ted Neward", url: "https://fundamentalsofsoftwarearchitecture.com/katas/",
    access: "Free", note: "Short project briefs with missing requirements: question the \"customer\", sketch a solution, present it and defend it against hard questions.",
  },
  "mom-test": {
    kind: "Book", title: "The Mom Test", by: "Rob Fitzpatrick", url: "https://www.momtestbook.com/",
    access: "Paid", note: "A short book on asking questions that reveal what people actually do and need, rather than what they think you want to hear.",
  },

  // ----- Technical demos and proofs of concept -----
  "winston-how-to-speak": {
    kind: "Video", title: "How to Speak", by: "Patrick Winston, MIT OpenCourseWare", url: "https://www.youtube.com/watch?v=Unzc731iCUY",
    duration: "1:03:42", level: "Entry", access: "Free",
    note: "Practical rules for any technical presentation: how to start, using slides and boards, informing versus persuading, and how to finish.",
  },
  "aced-mock-demo": {
    kind: "Video", title: "Solutions Architect Mock Customer Demo", by: "Aced (formerly Exponent)", url: "https://www.youtube.com/watch?v=JnmpeY540Ig",
    duration: "28:26", level: "Entry", access: "Free",
    note: "A solutions architect restates requirements, demonstrates a data platform, handles security and follow-up questions, then reviews the demo. A representative example.",
  },
  "naase-poc-checklist": {
    kind: "Article", title: "Prudent Steps for your Proof of Concept", by: "Tony Matos, NAASE", url: "https://sales-engineering.org/aspiring-se-tip-2-prudent-steps-for-your-proof-of-concept/",
    access: "Free", note: "A one-page proof of concept plan (current state, objectives, success criteria, scope, owners, closure) with a worked example of measurable criteria.",
  },
  "atlassian-premortem": {
    kind: "Exercise", title: "Pre-mortem", by: "Atlassian Team Playbook", url: "https://www.atlassian.com/team-playbook/plays/pre-mortem",
    access: "Free", note: "A one-hour team exercise: imagine the project has failed, list the reasons, then turn the biggest risks into actions with owners. Run it before a proof of concept or rollout.",
  },
  "gitlab-pov": {
    kind: "Docs", title: "Proof of Value (POV)", by: "GitLab Handbook, Solutions Architects", url: "https://handbook.gitlab.com/handbook/solutions-architects/playbooks/pov/",
    access: "Free", note: "How one vendor runs customer evaluations: named participants, scope, measurable success criteria, owner, decision date and readout. Sections 1 and 2 are the general part.",
  },
  "claude-quickstarts": {
    kind: "Repo", title: "Claude Quickstarts", by: "Anthropic", url: "https://github.com/anthropics/claude-quickstarts",
    access: "Partly free", note: "Small deployable example apps (customer support agent, data analyst and others) to adapt into a customer demo. The code is free; running it needs API credits.",
  },

  // ----- Enterprise integrations -----
  "okta-saml-dev-guide": {
    kind: "Video", title: "A Developer's Guide to SAML", by: "OktaDev", url: "https://www.youtube.com/watch?v=l-6QSEqDJPo",
    duration: "27:46", level: "Intermediate", access: "Free",
    note: "SAML from the application's side: identity and service providers, assertions, the sign-in flow, provisioning and implementation practices.",
  },
  "stripe-webhooks-at-scale": {
    kind: "Video", title: "Webhooks at scale: best practices and lessons learned", by: "Stripe Developers (talk by Hookdeck's co-founder)", url: "https://www.youtube.com/watch?v=u2O-QS-A7jo",
    duration: "31:25", level: "Intermediate", access: "Free",
    note: "Duplicate and out-of-order events, idempotency, bursts and back pressure, failures and reconciliation when receiving webhooks.",
  },
  "stripe-webhooks-docs": {
    kind: "Docs", title: "Receive Stripe events in your webhook endpoint", by: "Stripe", url: "https://docs.stripe.com/webhooks",
    access: "Free", note: "A complete, real webhook integration guide: signature verification, retries, duplicate events, quick acknowledgement, and testing in a sandbox with the CLI.",
  },
  "github-rest-best-practices": {
    kind: "Docs", title: "Best practices for using the REST API", by: "GitHub Docs", url: "https://docs.github.com/en/rest/using-the-rest-api/best-practices-for-using-the-rest-api",
    access: "Free", note: "How to be a good API client: avoid polling, use webhooks and conditional requests, respect rate limits, and handle errors and pagination.",
  },
  "okta-scim-concepts": {
    kind: "Docs", title: "Understanding SCIM", by: "Okta Developer", url: "https://developer.okta.com/docs/concepts/scim/",
    access: "Free", note: "How identity providers create, update and deactivate users in an application through SCIM, with the actual requests involved.",
  },
  "mock-saml": {
    kind: "Exercise", title: "Mock SAML", by: "BoxyHQ", url: "https://mocksaml.com/",
    access: "Free", note: "A free test SAML identity provider: connect it to an app you build to practise a complete SSO integration without a corporate directory.",
  },
  "csa-caiq": {
    kind: "Exercise", title: "STAR Level 1 Security Questionnaire (CAIQ v4.1)", by: "Cloud Security Alliance", url: "https://cloudsecurityalliance.org/artifacts/star-level-1-security-questionnaire-caiq-v4-1",
    access: "Free", note: "A widely used security questionnaire for cloud services. Answering a few sections for a project you built shows what enterprise security reviews ask.",
  },

  // ----- Customer communication -----
  "aced-complex-customer-problem": {
    kind: "Video", title: "Solutions Architect Interview: \"Solve a Complex Problem for a Customer\"", by: "Aced (formerly Exponent)", url: "https://www.youtube.com/watch?v=Z9S9oxvYUvk",
    duration: "14:39", level: "Entry", access: "Free",
    note: "A solutions architect's answer about a difficult customer engagement: internal and external stakeholders, customer hesitations and what he would change. Followed by analysis.",
  },
  "google-tech-writing-one": {
    kind: "Course", title: "Technical Writing One", by: "Google for Developers", url: "https://developers.google.com/tech-writing/one",
    access: "Free", note: "A short self-paced course with exercises: clear sentences, active voice, lists, paragraphs and writing for a defined audience.",
  },
  "atlassian-incident-communication": {
    kind: "Article", title: "Incident communication best practices", by: "Atlassian", url: "https://www.atlassian.com/incident-management/incident-communication",
    access: "Free", note: "How to tell customers about a problem: when to post, what to say, update cadence and channels such as status pages.",
  },
  "tatham-bug-reports": {
    kind: "Article", title: "How to Report Bugs Effectively", by: "Simon Tatham", url: "https://www.chiark.greenend.org.uk/~sgtatham/bugs.html",
    access: "Free", note: "Why exact symptoms, error messages and reproduction steps matter. Read it from the other side to learn what to ask a customer when troubleshooting.",
  },
  "gitlab-support-get-help": {
    kind: "Docs", title: "How to Get Help", by: "GitLab Handbook, Support", url: "https://handbook.gitlab.com/handbook/support/workflows/how-to-get-help/",
    access: "Free", note: "How one support team escalates a stuck customer problem: a question with a summary, links, exact errors and a clear ask, then routes to peers, developers and managers.",
  },

  // ----- Solution architecture -----
  "savill-well-architected": {
    kind: "Video", title: "Using the Well-Architected Framework", by: "John Savill's Technical Training", url: "https://www.youtube.com/watch?v=vTjasx3ahjM",
    duration: "34:39", level: "Intermediate", access: "Free",
    note: "How a well-architected review works in practice: pillars, design principles, checklists, trade-offs between pillars and assessments. Azure examples; the method applies to any cloud.",
  },
  "aws-multitenant-integrations": {
    kind: "Video", title: "Integration patterns for multi-tenant systems (SAS312)", by: "AWS re:Invent 2025", url: "https://www.youtube.com/watch?v=LrqD96AtYkY",
    duration: "52:25", level: "Advanced", access: "Free",
    note: "Design trade-offs when a multi-tenant product exposes APIs, publishes events and calls third parties, while keeping tenants' data and performance isolated on shared resources.",
  },
  "azure-waf-pillars": {
    kind: "Docs", title: "Azure Well-Architected Framework pillars", by: "Microsoft Learn", url: "https://learn.microsoft.com/en-us/azure/well-architected/pillars",
    access: "Free", note: "Reliability, security, cost optimization, operational excellence and performance efficiency, each linked to its design principles and trade-offs.",
  },
  "azure-tenancy-models": {
    kind: "Docs", title: "Tenancy models for a multitenant solution", by: "Azure Architecture Center", url: "https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/considerations/tenancy-models",
    access: "Free", note: "Single-tenant, fully multitenant and partitioned deployment models compared on isolation, cost, noisy neighbours and operational complexity.",
  },
  "azure-waf-ai": {
    kind: "Docs", title: "AI workloads on Azure", by: "Microsoft Azure Well-Architected Framework", url: "https://learn.microsoft.com/en-us/azure/well-architected/ai/",
    access: "Free", note: "The well-architected approach applied to AI workloads: application design, data, operations and responsible AI considerations.",
  },
  "azure-well-architected-review": {
    kind: "Exercise", title: "Azure Well-Architected Review", by: "Microsoft Learn", url: "https://learn.microsoft.com/en-us/assessments/azure-architecture-review/",
    access: "Free", note: "The question set architects use in a well-architected review. Run it against a project or a kata design to find gaps.",
  },
  "fundamentals-software-architecture": {
    kind: "Book", title: "Fundamentals of Software Architecture", by: "Mark Richards and Neal Ford", url: "https://fundamentalsofsoftwarearchitecture.com/",
    access: "Paid", note: "Architecture characteristics, styles and trade-offs, plus presenting and negotiating designs. The katas come from the same authors.",
  },
};

export default resources;
