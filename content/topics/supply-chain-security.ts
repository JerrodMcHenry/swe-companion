import type { Topic } from "../types";

const topic: Topic = {
  slug: "supply-chain-security",
  title: "Software supply chain security",
  summary: "Dependencies, SCA, lockfiles, SBOMs, SLSA build provenance, Sigstore signing and secrets in repositories and CI.",
  why: "Most code an application runs comes from other people, and attacks on dependencies and build pipelines are a top risk (A03 in the OWASP Top 10:2025). Security and platform teams are expected to manage that risk.",
  know: [
    "Where supply chain attacks happen: vulnerable or malicious dependencies, dependency confusion, compromised maintainers, build systems and CI",
    "Software composition analysis (SCA) and handling a vulnerable dependency, including transitive ones",
    "Lockfiles, pinned versions and pinning third-party CI actions",
    "SBOMs: what a software bill of materials records, and that it lists components without proving they are safe",
    "SLSA build levels and build provenance",
    "Signing and verifying artifacts with Sigstore (Cosign, short-lived certificates and a transparency log)",
    "Secrets in repositories and CI: scanning, and rotating a leaked secret before cleaning history",
  ],
  watch: ["ndc-sghiouar-supply-chain"],
  read: ["owasp-supply-chain-cheat-sheet", "slsa-build-track", "sigstore-overview"],
  practice: ["github-skills-supply-chain", "openssf-scorecard"],
  start: { watch: "ndc-sghiouar-supply-chain", read: "owasp-supply-chain-cheat-sheet", practice: "github-skills-supply-chain" },
  howToUse: "The NDC talk explains the vocabulary and the OWASP cheat sheet covers threats, SCA, SBOMs, pinning and CI hardening; the SLSA and Sigstore pages are the references for provenance and signing. Secrets handling, including rotation, is covered by the OWASP secrets cheat sheet in Security fundamentals.",
  interview: [
    { title: "Application Security: API & supply chain", href: "/questions/application-security?group=API+%26+supply+chain", detail: "A vulnerable dependency, a leaked secret and SLSA." },
    { title: "Backend Engineering: Deployment & CI/CD", href: "/questions/backend-engineering?group=Deployment+%26+CI/CD", detail: "Pipelines and deployment basics." },
  ],
  checked: "2026-11-28",
};

export default topic;
