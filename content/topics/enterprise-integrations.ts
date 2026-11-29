import type { Topic } from "../types";

const topic: Topic = {
  slug: "enterprise-integrations",
  title: "Enterprise integrations",
  summary: "Connecting a product to customer systems: APIs, webhooks, SSO, SCIM, data sync and security reviews.",
  why: "Enterprise customers adopt a product only when it fits their identity provider, systems and security rules. Engineers who can design and debug these integrations are central to forward deployed and solutions roles.",
  know: [
    "Being a good API client: authentication, pagination, rate limits (429 and Retry-After), retries with backoff and clear error handling",
    "Receiving webhooks: verifying signatures, acknowledging quickly and processing asynchronously, and handling retries, duplicates and out-of-order events",
    "Idempotency and reconciliation: making repeated deliveries safe and periodically checking your data against the source",
    "SAML single sign-on from the application's side: identity and service providers, assertions, metadata and certificates",
    "SCIM provisioning: how a customer's directory creates, updates and deactivates users in your product",
    "Moving data between systems: one-off imports, incremental sync with cursors or timestamps, and event-driven updates",
    "Sandbox versus production: separate credentials, endpoints and test data, and promoting an integration safely",
    "Security reviews and questionnaires: data flows, encryption, access control, logging and compliance reports",
  ],
  watch: ["okta-saml-dev-guide", "stripe-webhooks-at-scale"],
  read: ["github-rest-best-practices", "stripe-webhooks-docs", "okta-scim-concepts"],
  practice: ["mock-saml", "csa-caiq"],
  practiceNote: "Build a small app that signs users in through Mock SAML and receives sandbox webhooks from a payment or Git provider, storing each event exactly once.",
  start: { watch: "okta-saml-dev-guide", read: "stripe-webhooks-docs", practice: "mock-saml" },
  howToUse: "The SAML talk and SCIM page cover identity; the webhooks talk and Stripe guide cover receiving events, and GitHub's guide covers calling APIs well. OIDC is mentioned only in passing, and bulk data sync needs deeper study elsewhere; the questionnaire shows what security reviews ask.",
  interview: [
    { title: "Customer Scenarios: Integration, security & architecture", href: "/questions/customer-scenarios?group=Integration,+security+%26+architecture", detail: "API troubleshooting, explaining OAuth, security concerns and fitting a customer's cloud." },
    { title: "APIs: Authentication & authorization", href: "/questions/apis?group=Authentication+%26+authorization", detail: "Sessions, tokens, JWTs, roles, and OAuth 2.0 versus OpenID Connect." },
    { title: "APIs: API design", href: "/questions/apis?group=API+design", detail: "Pagination and handling failures when calling third-party APIs." },
  ],
  checked: "2026-11-28",
};

export default topic;
