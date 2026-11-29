import type { Topic } from "../types";

const topic: Topic = {
  slug: "appsec-program",
  title: "Application security programmes",
  summary: "Secure SDLC, security automation in CI/CD, vulnerability management, disclosure and bug bounty, and security champions.",
  why: "Senior application security engineers are judged on whether a whole engineering organisation ships fewer vulnerabilities, not on individual findings. This is advanced, specialist work usually reached after hands-on security or engineering experience.",
  know: [
    "A secure development lifecycle: requirements, design, implementation, verification and operations, using OWASP SAMM as a map",
    "Security automation in CI/CD: secret scanning, SCA, SAST and DAST, and which findings should block a merge",
    "Vulnerability management: CVSS Base scores measure severity, not risk; add exploit evidence and business context to prioritise",
    "Vulnerability disclosure and bug bounty programmes from the defender's side: security.txt, scope, safe harbor, triage and fixing",
    "Security champions: scaling security through engineering teams",
    "Measuring a programme with a maturity model rather than by counting findings",
  ],
  watch: ["owasp-champions-maturity-model"],
  read: ["owasp-samm", "owasp-devsecops-guideline", "first-cvss-v4-guide", "owasp-vulnerability-disclosure"],
  practice: ["owasp-samm-assessment", "first-cvss-calculator"],
  practiceNote: "Add secret scanning, dependency scanning and a SAST tool to one of your own repositories' CI, and decide which findings should fail the build.",
  books: ["janca-alice-bob"],
  start: { read: "owasp-samm" },
  howToUse: "SAMM is the map of the whole programme and its assessment shows where a team is weakest; the OWASP DevSecOps Guideline covers pipeline automation (secret scanning, SAST, SCA, DAST) and the OWASP talk covers security champions. No credible free video on CI security gates with usable English captions was found. The CVSS guide and calculator cover severity scoring and the disclosure cheat sheet covers bug bounty and disclosure. Janca's book is an optional overview.",
  interview: [
    { title: "Application Security: AppSec program", href: "/questions/application-security?group=AppSec+program", detail: "Pipeline gates, CVSS and prioritisation, bug bounty and working with engineering teams." },
    { title: "Backend Engineering: Deployment & CI/CD", href: "/questions/backend-engineering?group=Deployment+%26+CI/CD", detail: "CI/CD basics the security checks plug into." },
  ],
  checked: "2026-11-28",
};

export default topic;
