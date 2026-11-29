import type { Topic } from "../types";

const topic: Topic = {
  slug: "frontend-security",
  title: "Frontend security",
  summary: "XSS, Content Security Policy, CSRF and cookies, CORS, token storage and third-party code.",
  why: "The browser runs code from many sources, and a single injection flaw can expose every user's session. Frontend and full-stack interviews ask about XSS, CSRF, CORS and where to keep tokens.",
  know: [
    "Cross-site scripting: reflected, stored and DOM-based, and preventing it with context-aware output encoding and sanitization",
    "Framework escape hatches that bypass escaping (dangerouslySetInnerHTML, innerHTML)",
    "Content Security Policy: strict policies with nonces or hashes, and rolling out in report-only mode",
    "CSRF, CSRF tokens and SameSite, Secure and HttpOnly cookies",
    "CORS: what it relaxes in the same-origin policy, and why it is not an access-control or CSRF defence",
    "Token storage trade-offs: HttpOnly cookies versus localStorage",
    "Third-party scripts and dependencies as attack surface",
  ],
  watch: ["pwnfunction-xss", "chrome-cookie-recipes", "ndc-csp-talk"],
  read: ["owasp-xss-prevention", "mdn-csp", "owasp-html5-security", "owasp-third-party-js"],
  practice: ["portswigger-xss", "portswigger-csrf", "portswigger-cors"],
  start: { watch: "pwnfunction-xss", read: "owasp-xss-prevention", practice: "portswigger-xss" },
  howToUse: "PwnFunction explains what XSS is; the OWASP cheat sheet is the reference for preventing it. CSP is covered by MDN and the NDC talk, cookies and SameSite by the Chrome video and PortSwigger's CSRF guide, CORS by PortSwigger's CORS guide, and token storage by the OWASP HTML5 cheat sheet. Third-party scripts are covered by the OWASP third-party JavaScript cheat sheet; dependency risk is covered in the Security fundamentals topic.",
  interview: [
    { title: "Frontend security", href: "/questions/frontend-system-design?group=Frontend+security", detail: "Browser security questions." },
    { title: "Backend Engineering: Security", href: "/questions/backend-engineering?group=Security", detail: "Injection, XSS, CSRF and secrets from the server side." },
    { title: "APIs: Authentication & authorization", href: "/questions/apis?group=Authentication+%26+authorization", detail: "Sessions, tokens, cookies and OAuth." },
  ],
  checked: "2026-11-28",
};

export default topic;
