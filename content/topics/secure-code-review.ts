import type { Topic } from "../types";

const topic: Topic = {
  slug: "secure-code-review",
  title: "Secure code review",
  summary: "Reviewing code for vulnerabilities: sources and sinks, dangerous patterns, static analysis and triage.",
  why: "Most application security work happens in pull requests and codebases, not in attacks on running systems. Spotting a vulnerability in code and explaining the fix is a core skill for security and senior engineering roles.",
  know: [
    "Source-to-sink thinking: where untrusted data enters, how it flows and where it becomes dangerous",
    "Baseline reviews of a whole codebase versus diff reviews of pull requests, and preparing with the threat model",
    "High-risk areas first: authentication and authorization checks, query building, file and path handling, deserialization, cryptography and business logic",
    "Dangerous patterns: SQL or shell commands built from strings, deserializing untrusted data, eval and innerHTML",
    "Static analysis (Semgrep or CodeQL as options): what a taint rule is and what tools cannot see",
    "Triaging findings: is the input attacker-controlled, is the code reachable, is there a sanitizer, and recording why something is a false positive",
    "Using OWASP ASVS requirements as a review checklist",
  ],
  watch: ["liveoverflow-sources-sinks", "greiler-owasp-code-review", "semgrep-rule-writing-101"],
  read: ["owasp-secure-code-review", "owasp-asvs", "semgrep-taint-mode"],
  practice: ["github-secure-code-game"],
  practiceNote: "Run Semgrep's free command-line scanner on one of your own projects and triage every finding as real, false positive (with the reason) or accepted risk.",
  start: { watch: "liveoverflow-sources-sinks", read: "owasp-secure-code-review", practice: "github-secure-code-game" },
  howToUse: "Start with the LiveOverflow video and the OWASP cheat sheet, which covers review types, high-risk areas, dangerous patterns and triage. Greiler's talk adds review practice; the Semgrep video and taint-mode docs are for writing your own rules. ASVS is a checklist to consult, not to read through.",
  interview: [
    { title: "Application Security: Code review", href: "/questions/application-security?group=Code+review", detail: "Spot the vulnerability, review approach and triaging a scanner finding." },
    { title: "Testing & Debugging: Code review", href: "/questions/testing-debugging?group=Code+review", detail: "General review questions, including a diff with a SQL injection." },
  ],
  checked: "2026-11-28",
};

export default topic;
