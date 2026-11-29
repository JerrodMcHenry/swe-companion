import type { Topic } from "../types";

const topic: Topic = {
  slug: "cloud-security-identity",
  title: "Cloud security and identity",
  summary: "IAM in depth, workload identity, network boundaries, secrets management, encryption with KMS, audit logs and common misconfigurations.",
  why: "Many cloud security incidents start with a misconfiguration or over-broad access rather than a clever exploit. Infrastructure and cloud engineers are expected to grant least privilege, keep credentials short-lived and know who did what.",
  know: [
    "IAM policies: principals, actions, resources and conditions, and how explicit denies and permission boundaries combine",
    "Roles and temporary credentials instead of long-lived access keys, and protecting the root or owner account with MFA",
    "Workload identity federation: CI pipelines, Kubernetes workloads and other clouds authenticating with short-lived tokens",
    "Least privilege in practice: start narrow, use access logs to refine, and remove unused access",
    "Network boundaries: private subnets, security groups (stateful) and network ACLs (stateless)",
    "Secrets management with a secret manager or Vault: no secrets in code, images or state files, and rotation",
    "Encryption at rest and in transit with a key management service, and envelope encryption",
    "Audit logging (such as CloudTrail) and common misconfigurations: public storage buckets, wildcard policies and leaked keys",
  ],
  watch: ["aws-iam-policy-master"],
  read: ["aws-iam-best-practices", "gcp-workload-identity-federation", "owasp-secrets-management"],
  practice: ["flaws-cloud", "flaws2-cloud"],
  practiceNote: "Replace a long-lived cloud key in one of your CI pipelines with OpenID Connect federation, scoped to a single role with only the permissions the deploy needs.",
  start: { read: "aws-iam-best-practices", practice: "flaws-cloud" },
  howToUse: "The IAM video and best-practices page use AWS, but roles, policies and federation work the same way on Azure and Google Cloud; Google's federation page is the provider-neutral explanation. The OWASP cheat sheet covers secret stores, rotation and envelope encryption. Network boundaries and audit logs are introduced in Cloud fundamentals and practised in flAWS; provider certifications are optional.",
  interview: [
    { title: "Infrastructure & Reliability: Cloud & networking", href: "/questions/infrastructure-reliability?group=Cloud+%26+networking", detail: "Least privilege, workload identity and network boundaries." },
    { title: "Backend Engineering: Security", href: "/questions/backend-engineering?group=Security", detail: "Secrets, hashing and encryption." },
    { title: "APIs: Authentication & authorization", href: "/questions/apis?group=Authentication+%26+authorization", detail: "Tokens, OAuth and access control." },
  ],
  checked: "2026-11-28",
};

export default topic;
