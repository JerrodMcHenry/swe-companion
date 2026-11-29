import type { Topic } from "../types";

const topic: Topic = {
  slug: "ci-cd",
  title: "CI/CD and release engineering",
  summary: "Pipelines, deployment strategies, canaries and rollbacks, GitOps, pipeline security and DORA metrics.",
  why: "Shipping changes safely and often is a core infrastructure responsibility. DevOps and platform roles tend to own the pipelines, while SREs are often judged on how releases affect reliability.",
  know: [
    "Pipeline stages: build, test, produce a versioned artifact once, then promote the same artifact through environments",
    "Deployment strategies: rolling, blue-green and canary, and what each costs",
    "Canary analysis: comparing the new version's error rate and latency with the old one before continuing",
    "Fast rollback, and why database changes must stay compatible with both versions during a release",
    "GitOps: the desired state lives in Git and a controller such as Argo CD or Flux pulls it into the cluster",
    "Secrets in CI: short-lived credentials through OpenID Connect rather than long-lived cloud keys, and least-privilege tokens",
    "Supply-chain basics: pin third-party actions and dependencies, and know where your artifacts come from",
    "DORA's delivery metrics: change lead time, deployment frequency, failed deployment recovery time, change fail rate and deployment rework rate",
  ],
  watch: ["bytebytego-deployment-strategies", "nana-gitops-explained", "nana-argocd-tutorial"],
  read: ["sre-workbook-canarying", "github-actions-secure-use", "dora-metrics"],
  practice: ["argo-cd-getting-started"],
  practiceNote: "Extend your project's CI to build one tagged image, deploy it to a local kind cluster through Argo CD, then roll back by reverting the commit.",
  start: { read: "sre-workbook-canarying" },
  howToUse: "This builds on the CI basics in Docker and deployment. The ByteByteGo video covers strategies and the canary chapter covers analysis and rollback; Nana's GitOps video explains the model and her Argo CD tutorial demonstrates it. GitHub's secure use page covers secrets, OIDC and pinning; deeper supply-chain security is a security topic.",
  interview: [
    { title: "Infrastructure & Reliability: CI/CD & infrastructure as code", href: "/questions/infrastructure-reliability?group=CI/CD+%26+infrastructure+as+code", detail: "Canary versus blue-green, pipeline design and GitOps." },
    { title: "Backend Engineering: Deployment & CI/CD", href: "/questions/backend-engineering?group=Deployment+%26+CI/CD", detail: "Continuous delivery versus deployment, and a deployment that breaks production." },
  ],
  checked: "2026-11-28",
};

export default topic;
