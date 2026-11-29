import type { Topic } from "../types";

const topic: Topic = {
  slug: "web-security-testing",
  title: "Web security testing",
  summary: "Finding, verifying and reporting vulnerabilities in web applications you are authorized to test.",
  why: "Security engineers confirm that a weakness is real and exploitable before asking a team to fix it, then explain it clearly. Testing only systems you own or have written permission to test is a legal and professional requirement.",
  know: [
    "Authorization first: test only your own applications, labs built for practice, or systems with written permission and an agreed scope",
    "A testing method: map the application, its inputs and roles, then work through each area (the OWASP Web Security Testing Guide categories)",
    "Using an intercepting proxy (Burp Suite Community Edition) to observe, modify and replay requests",
    "Access control flaws in depth: IDOR, horizontal and vertical privilege escalation, and testing with two accounts",
    "SQL injection beyond the basics: finding it, confirming it and showing why parameterized queries fix it",
    "Server-side request forgery (SSRF): reaching internal services and cloud metadata, and allowlist-based fixes",
    "Insecure deserialization at a conceptual level: why deserializing untrusted data can lead to code execution",
    "Writing a finding engineers can act on: description, steps to reproduce, impact, severity and the fix",
  ],
  watch: ["rana-khalil-access-control", "rana-khalil-ssrf", "rana-khalil-sql-injection"],
  read: ["burp-getting-started", "owasp-wstg", "portswigger-deserialization"],
  practice: ["portswigger-learning-paths", "owasp-juice-shop", "owasp-webgoat"],
  practiceNote: "Write up one lab you solved as a finding for the team that owns the code: what is wrong, how to reproduce it, its impact and the code-level fix.",
  start: { watch: "rana-khalil-access-control", read: "burp-getting-started", practice: "portswigger-learning-paths" },
  howToUse: "Each Rana Khalil guide covers one vulnerability class from theory to finding, exploiting and preventing it; pair it with the matching PortSwigger topic and its labs. Set up Burp with the getting-started docs, use the WSTG as a method checklist and its Reporting section for writing findings, and read PortSwigger's deserialization page for that class. Practise only in these labs or apps you run yourself.",
  interview: [
    { title: "Application Security: Web vulnerabilities", href: "/questions/application-security?group=Web+vulnerabilities", detail: "SSRF, command injection, path traversal, deserialization and reporting a finding." },
    { title: "APIs: Authentication & authorization", href: "/questions/apis?group=Authentication+%26+authorization", detail: "IDOR, roles and token handling." },
    { title: "Backend Engineering: Security", href: "/questions/backend-engineering?group=Security", detail: "SQL injection, XSS and CSRF basics." },
  ],
  checked: "2026-11-28",
};

export default topic;
