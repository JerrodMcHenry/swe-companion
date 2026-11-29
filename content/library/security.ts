import type { LearningResource } from "../types";

// Application security: threat modeling, secure code review, security testing, API and supply-chain security, secure SDLC.
const resources: Record<string, LearningResource> = {
  // ----- Web security testing -----
  "rana-khalil-access-control": {
    kind: "Video", title: "Broken Access Control | Complete Guide", by: "Rana Khalil", url: "https://www.youtube.com/watch?v=_jz5qFWhLcg",
    duration: "39:32", level: "Intermediate", access: "Free",
    note: "What access control flaws are, how to find them from black-box and white-box views, how they are exploited and how to prevent them. Promotes her paid course.",
  },
  "rana-khalil-ssrf": {
    kind: "Video", title: "Server-Side Request Forgery (SSRF) | Complete Guide", by: "Rana Khalil", url: "https://www.youtube.com/watch?v=ih5R_c16bKc",
    duration: "47:03", level: "Intermediate", access: "Free",
    note: "SSRF from theory to finding, exploiting and preventing it, following the PortSwigger Web Security Academy material.",
  },
  "rana-khalil-sql-injection": {
    kind: "Video", title: "SQL Injection | Complete Guide", by: "Rana Khalil", url: "https://www.youtube.com/watch?v=1nJgupaUPEQ",
    duration: "1:11:52", level: "Intermediate", access: "Free",
    note: "SQL injection in depth: finding it in black-box and white-box testing, exploitation and prevention. Chapters let you skip to each part.",
  },
  "burp-getting-started": {
    kind: "Docs", title: "Getting started with Burp Suite", by: "PortSwigger documentation", url: "https://portswigger.net/burp/documentation/desktop/getting-started",
    level: "Entry", access: "Free",
    note: "The official walkthrough for the free Community Edition: proxying browser traffic, intercepting requests and replaying them in Repeater.",
  },
  "owasp-wstg": {
    kind: "Docs", title: "Web Security Testing Guide v4.2", by: "OWASP", url: "https://wstg.owasp.org/v4.2/",
    level: "Intermediate", access: "Free",
    note: "The standard testing reference, by category from information gathering to API testing, plus a Reporting section on writing findings. Use it as a checklist, not a read-through.",
  },
  "portswigger-deserialization": {
    kind: "Exercise", title: "Web Security Academy: Insecure deserialization", by: "PortSwigger", url: "https://portswigger.net/web-security/deserialization",
    level: "Advanced", access: "Free with account",
    note: "Why deserializing untrusted data is dangerous, with examples in PHP and Java and how to prevent it. Reading needs no account; labs do.",
  },
  "owasp-webgoat": {
    kind: "Exercise", title: "OWASP WebGoat", by: "OWASP", url: "https://owasp.org/projects/webgoat",
    level: "Intermediate", access: "Free",
    note: "A deliberately insecure application with lessons on flaws common in Java web applications, run locally (for example with Docker).",
  },

  // ----- Threat modeling -----
  "netsec-stride-beginners": {
    kind: "Video", title: "STRIDE Threat Modeling for Beginners - In 20 Minutes", by: "Netsec Explained", url: "https://www.youtube.com/watch?v=rEnJYNkUde0",
    duration: "21:49", level: "Entry", access: "Free",
    note: "Builds a threat model step by step with a data-flow diagram and STRIDE, and points to the OWASP threat modeling process for more depth.",
  },
  "douglen-value-driven-tm": {
    kind: "Video", title: "Value Driven Threat Modeling", by: "Avi Douglen, OWASP AppSecUSA 2018", url: "https://www.youtube.com/watch?v=3Fl_7FrM_gI",
    duration: "34:57", level: "Intermediate", access: "Free",
    note: "How development teams can threat model features lightly inside an agile process instead of one large up-front model.",
  },
  "owasp-threat-modeling-cheat-sheet": {
    kind: "Docs", title: "Threat Modeling Cheat Sheet", by: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html",
    level: "Entry", access: "Free",
    note: "The four questions, data-flow diagrams and trust boundaries, STRIDE, prioritising threats, response options and reviewing the model.",
  },
  "shostack-shortest-tm-course": {
    kind: "Playlist", title: "World's Shortest Threat Modeling Course", by: "Adam Shostack", url: "https://www.youtube.com/playlist?list=PLCVhBqLDKoOOZqKt74QI4pbDUnXSQo0nf",
    videos: 12, level: "Entry", access: "Free",
    note: "One- to two-minute videos from the author of the four-question framework: why threat model, each question in turn, sketching the system and checking the result.",
  },
  "threat-modeling-manifesto": {
    kind: "Article", title: "Threat Modeling Manifesto", by: "Threat Modeling Manifesto working group", url: "https://www.threatmodelingmanifesto.org/",
    level: "Entry", access: "Free",
    note: "One page of values and principles from practitioners, built on the four questions. Short enough to read before your first design review.",
  },
  "owasp-threat-dragon": {
    kind: "Exercise", title: "OWASP Threat Dragon", by: "OWASP", url: "https://owasp.org/projects/threat-dragon",
    level: "Entry", access: "Free",
    note: "A free, open-source threat modeling tool, desktop or self-hosted, that draws diagrams and suggests STRIDE threats per element. Includes a sample model.",
  },
  "owasp-cornucopia": {
    kind: "Exercise", title: "OWASP Cornucopia", by: "OWASP", url: "https://owasp.org/projects/cornucopia",
    level: "Entry", access: "Free",
    note: "A card game that helps a team find threats in a web or mobile application design; it can also be played online.",
  },
  "shostack-threat-modeling": {
    kind: "Book", title: "Threat Modeling: Designing for Security", by: "Adam Shostack (Wiley, 2014)", url: "https://www.wiley.com/en-us/Threat+Modeling%3A+Designing+for+Security-p-9781118809990",
    level: "Advanced", access: "Paid",
    note: "The standard book on threat modeling by the author of the four-question framework, for depth beyond feature-level design reviews. A second edition is announced for February 2027.",
  },

  // ----- Secure code review -----
  "liveoverflow-sources-sinks": {
    kind: "Video", title: "Sources and Sinks - Code Review Basics", by: "LiveOverflow", url: "https://www.youtube.com/watch?v=ZaOtY4i5w_U",
    duration: "7:52", level: "Entry", access: "Free",
    note: "The core habit of security code review: trace attacker-controlled input from source to dangerous sink, forwards or backwards.",
  },
  "greiler-owasp-code-review": {
    kind: "Video", title: "Finding Security Vulnerabilities through Code Review - The OWASP way", by: "Michaela Greiler, OWASP DevSlop (2021)", url: "https://www.youtube.com/watch?v=kpf3UkMc5Y4&t=611s",
    duration: "1:16:37", level: "Intermediate", access: "Free",
    note: "Security-focused code review practice from the OWASP code review guidance, by a code review researcher. The link starts where her talk begins.",
  },
  "semgrep-rule-writing-101": {
    kind: "Video", title: "Semgrep Rule Writing 101", by: "Semgrep (2025)", url: "https://www.youtube.com/watch?v=3_0dUUzQHvA",
    duration: "53:22", level: "Advanced", access: "Free",
    note: "Writing custom static analysis rules, including taint mode and autofix. Vendor channel; the open-source command-line tool is free.",
  },
  "owasp-secure-code-review": {
    kind: "Docs", title: "Secure Code Review Cheat Sheet", by: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org/cheatsheets/Secure_Code_Review_Cheat_Sheet.html",
    level: "Intermediate", access: "Free",
    note: "Baseline versus diff reviews, source-to-sink analysis, high-risk areas to check first, checklists and where automated tools fit.",
  },
  "owasp-asvs": {
    kind: "Docs", title: "Application Security Verification Standard (ASVS) 5.0", by: "OWASP", url: "https://asvs.owasp.org/",
    level: "Advanced", access: "Free",
    note: "Testable security requirements by area and level. Use it as a checklist for reviews and as a source of security requirements, not as reading.",
  },
  "semgrep-taint-mode": {
    kind: "Docs", title: "Taint analysis (taint mode overview)", by: "Semgrep documentation", url: "https://docs.semgrep.dev/writing-rules/data-flow/taint-mode/overview",
    level: "Advanced", access: "Free",
    note: "How static analysis models sources, sinks and sanitizers, with examples. The same ideas apply to CodeQL and other tools.",
  },
  "github-secure-code-game": {
    kind: "Exercise", title: "Secure Code Game", by: "GitHub Security Lab", url: "https://github.com/skills/secure-code-game",
    level: "Intermediate", access: "Free with account",
    note: "Find and fix vulnerable code in your browser. Season 1 uses Python and C; Season 2 adds GitHub Actions, Go, JavaScript and CodeQL. Runs in Codespaces.",
  },

  // ----- API security -----
  "fcc-owasp-api-top-10": {
    kind: "Video", title: "OWASP API Security Top 10 Course", by: "APIsec University and Corey Ball, freeCodeCamp (2023)", url: "https://www.youtube.com/watch?v=YYe0FdfdgDU",
    duration: "1:27:00", level: "Intermediate", access: "Free",
    note: "Each risk in the 2023 edition with examples and defences, plus important topics that did not make the list.",
  },
  "apisec-api-top-10-2023-changes": {
    kind: "Video", title: "OWASP API Security Top Ten 2023 Update: What has changed?", by: "Erik Wilde with Dan Barahona (APIsec University)", url: "https://www.youtube.com/watch?v=GOo387csZaU",
    duration: "11:08", level: "Entry", access: "Free",
    note: "A short overview of the 2023 list, a real BOLA case and why client-side enforcement fails.",
  },
  "owasp-api-security-project": {
    kind: "Docs", title: "OWASP API Security Project: API Security Top 10 2023", by: "OWASP", url: "https://owasp.org/projects/api-security-project",
    level: "Entry", access: "Free",
    note: "The current API Top 10 (2023) with a summary of each risk and links to the full entries, from broken object level authorization onwards.",
  },
  "owasp-rest-security": {
    kind: "Docs", title: "REST Security Cheat Sheet", by: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html",
    level: "Intermediate", access: "Free",
    note: "HTTPS, access control per endpoint, JWT and API key handling, input and content-type validation and security headers for REST APIs.",
  },
  "owasp-graphql": {
    kind: "Docs", title: "GraphQL Cheat Sheet", by: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org/cheatsheets/GraphQL_Cheat_Sheet.html",
    level: "Advanced", access: "Free",
    note: "GraphQL-specific risks: introspection, query depth and cost limits, batching attacks and authorization in resolvers.",
  },
  "portswigger-api-testing": {
    kind: "Exercise", title: "Web Security Academy: API testing", by: "PortSwigger", url: "https://portswigger.net/web-security/api-testing",
    level: "Intermediate", access: "Free with account",
    note: "Finding API endpoints and documentation, then testing hidden parameters and mass assignment, with labs. Reading needs no account.",
  },
  "portswigger-graphql": {
    kind: "Exercise", title: "Web Security Academy: GraphQL API vulnerabilities", by: "PortSwigger", url: "https://portswigger.net/web-security/graphql",
    level: "Advanced", access: "Free with account",
    note: "Introspection, bypassing rate limits with aliases and how to secure a GraphQL API, with labs. Reading needs no account.",
  },
  "owasp-crapi": {
    kind: "Repo", title: "crAPI (completely ridiculous API)", by: "OWASP", url: "https://github.com/OWASP/crAPI",
    level: "Intermediate", access: "Free",
    note: "A deliberately vulnerable API you run locally with Docker, built to practise the OWASP API Top 10 safely.",
  },

  // ----- Supply chain security -----
  "ndc-sghiouar-supply-chain": {
    kind: "Video", title: "SLSA, SigStore, SBOM & Software Supply Chain Security. What does it all mean?", by: "Abdel Sghiouar, NDC Copenhagen 2023", url: "https://www.youtube.com/watch?v=hF95PiItWtM",
    duration: "43:03", level: "Intermediate", access: "Free",
    note: "Explains the supply chain vocabulary (SBOM, SLSA, Sigstore) and the tools teams use to secure software from development to production.",
  },
  "owasp-supply-chain-cheat-sheet": {
    kind: "Docs", title: "Software Supply Chain Security Cheat Sheet", by: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org/cheatsheets/Software_Supply_Chain_Security_Cheat_Sheet.html",
    level: "Intermediate", access: "Free",
    note: "The threat landscape and mitigations: SCA, SBOMs, lockfiles and pinning, CI/CD hardening, provenance and SLSA.",
  },
  "slsa-build-track": {
    kind: "Docs", title: "SLSA v1.2: Build track basics", by: "SLSA (OpenSSF)", url: "https://slsa.dev/spec/v1.2/build-track-basics",
    level: "Advanced", access: "Free",
    note: "What each build level (L0 to L3) requires and how provenance shows where and how an artifact was built.",
  },
  "sigstore-overview": {
    kind: "Docs", title: "Sigstore overview", by: "Sigstore documentation", url: "https://docs.sigstore.dev/about/overview/",
    level: "Advanced", access: "Free",
    note: "How Cosign, the Fulcio certificate authority and the Rekor transparency log let you sign and verify artifacts without managing long-lived keys.",
  },
  "github-skills-supply-chain": {
    kind: "Exercise", title: "Secure your repository's supply chain", by: "GitHub Skills", url: "https://github.com/skills/secure-repository-supply-chain",
    level: "Entry", access: "Free with account",
    note: "A short hands-on exercise in your own repository: dependency graph, Dependabot alerts, security updates and version updates.",
  },
  "openssf-scorecard": {
    kind: "Exercise", title: "OpenSSF Scorecard", by: "OpenSSF", url: "https://scorecard.dev/",
    level: "Intermediate", access: "Free",
    note: "Automated checks of an open-source project's security practices. Run it on a dependency you rely on, or your own repository, and read why each check matters.",
  },

  // ----- AppSec program -----
  "owasp-devsecops-guideline": {
    kind: "Docs", title: "OWASP DevSecOps Guideline", by: "OWASP", url: "https://owasp.org/www-project-devsecops-guideline/",
    level: "Intermediate", access: "Free",
    note: "How to add security checks to a delivery pipeline: secret scanning, SAST, software composition analysis, DAST and infrastructure scanning.",
  },
  "owasp-champions-maturity-model": {
    kind: "Video", title: "Evolving Your Security Champions Program: Introducing the OWASP Security Champions Maturity Model", by: "Cheyenne Seur, OWASP Foundation (2025)", url: "https://www.youtube.com/watch?v=R8jKJ5I1LHA",
    duration: "48:11", level: "Advanced", access: "Free",
    note: "How security champions programs scale security through engineering teams, and how to assess and grow one, by the founder of the OWASP Security Champions Guide.",
  },
  "owasp-samm": {
    kind: "Docs", title: "OWASP SAMM v2: The model", by: "OWASP SAMM", url: "https://owaspsamm.org/model/",
    level: "Advanced", access: "Free",
    note: "A map of a secure development programme: governance, design, implementation, verification and operations, each with maturity levels.",
  },
  "first-cvss-v4-guide": {
    kind: "Docs", title: "CVSS v4.0 User Guide", by: "FIRST", url: "https://www.first.org/cvss/v4-0/user-guide",
    level: "Advanced", access: "Free",
    note: "What the Base, Threat and Environmental metrics capture, and why a Base score measures severity rather than risk.",
  },
  "first-epss-using": {
    kind: "Docs", title: "Using EPSS", by: "FIRST EPSS SIG", url: "https://www.first.org/epss/using-epss",
    level: "Intermediate", access: "Free",
    note: "Reading EPSS, the daily probability that a CVE is exploited in the next 30 days (model v5 since June 2026), with thresholds, CVSS, CISA KEV, asset context and common misuses.",
  },
  "github-code-scanning-merge-protection": {
    kind: "Docs", title: "Set code scanning merge protection", by: "GitHub Docs", url: "https://docs.github.com/en/code-security/how-tos/find-and-fix-code-vulnerabilities/manage-your-configuration/set-merge-protection",
    level: "Intermediate", access: "Partly free",
    note: "One concrete CI security gate: a ruleset that blocks pull requests with code scanning alerts above a chosen severity. Free on public repositories; private ones need paid GitHub Code Security.",
  },
  "owasp-vulnerability-disclosure": {
    kind: "Docs", title: "Vulnerability Disclosure Cheat Sheet", by: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org/cheatsheets/Vulnerability_Disclosure_Cheat_Sheet.html",
    level: "Advanced", access: "Free",
    note: "Running disclosure and bug bounty programmes from the organisation's side: security.txt, scope, safe harbor, triage capacity and handling reports.",
  },
  "owasp-samm-assessment": {
    kind: "Exercise", title: "OWASP SAMM assessment", by: "OWASP SAMM", url: "https://owaspsamm.org/assessment/",
    level: "Advanced", access: "Free",
    note: "The self-assessment questions and scorecard spreadsheet. Assess a team you know to see where its programme is weakest.",
  },
  "first-cvss-calculator": {
    kind: "Exercise", title: "CVSS v4.0 calculator", by: "FIRST", url: "https://www.first.org/cvss/calculator/4-0",
    level: "Intermediate", access: "Free",
    note: "Score a finding yourself, then add Threat and Environmental metrics and see how the score changes.",
  },
  "cisa-kev": {
    kind: "Exercise", title: "Known Exploited Vulnerabilities Catalog", by: "CISA", url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
    level: "Intermediate", access: "Free",
    note: "CISA's catalogue of vulnerabilities with confirmed exploitation in the wild, downloadable as CSV or JSON. Check whether the CVEs your dependency scanner reports appear in it.",
  },
  "janca-alice-bob": {
    kind: "Book", title: "Alice and Bob Learn Application Security", by: "Tanya Janca (Wiley, 2020)", url: "https://www.wiley.com/en-us/Alice+and+Bob+Learn+Application+Security-p-9781119687405",
    level: "Intermediate", access: "Paid",
    note: "A readable overview of application security for developers, from secure design and code to running an AppSec programme.",
  },
};

export default resources;
