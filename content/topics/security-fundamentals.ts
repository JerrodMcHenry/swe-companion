import type { Topic } from "../types";

const topic: Topic = {
  slug: "security-fundamentals",
  title: "Security fundamentals",
  summary: "Secure coding basics: the OWASP Top 10, injection, XSS, CSRF, secrets and dependencies.",
  why: "Every engineer ships code that attackers can reach. Employers expect you to avoid the common vulnerabilities and to explain how you prevent them.",
  know: [
    "The OWASP Top 10 (2025 edition) and which categories everyday code most often gets wrong",
    "Injection (SQL, command) and why parameterized queries prevent it",
    "Cross-site scripting (XSS) and output encoding",
    "Cross-site request forgery (CSRF), anti-CSRF tokens and SameSite cookies",
    "Server-side input validation with allowlists, and its limits",
    "Secrets handling: never in code, logs or the repository; use a secret store and rotate",
    "Dependency and supply chain risk: lockfiles, updates and vulnerability scanning",
    "Least privilege for services, database users and tokens",
  ],
  watch: ["appsecengineer-owasp-2025", "computerphile-sql-injection", "computerphile-xss"],
  read: ["owasp-top-10-2025", "owasp-input-validation", "owasp-secrets-management"],
  practice: ["portswigger-learning-paths", "owasp-juice-shop"],
  start: { watch: "appsecengineer-owasp-2025", read: "owasp-top-10-2025", practice: "portswigger-learning-paths" },
  howToUse: "Use the OWASP Top 10 pages for the overview, including supply chain risk (A03), and the Computerphile videos for injection and XSS. CSRF is best learned in the PortSwigger CSRF path; the secrets cheat sheet covers least privilege.",
  interview: [
    { title: "Backend Engineering: Security", href: "/questions/backend-engineering?group=Security", detail: "Hashing, SQL injection, XSS, CSRF and secrets." },
    { title: "Frontend security", href: "/questions/frontend-system-design?group=Frontend+security", detail: "Security from the browser side." },
  ],
  checked: "2026-11-28",
};

export default topic;
