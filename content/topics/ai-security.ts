import type { Topic } from "../types";

const topic: Topic = {
  slug: "ai-security",
  title: "AI security",
  summary: "Prompt injection, data exfiltration, excessive agency and the OWASP LLM risks.",
  why: "LLM applications read untrusted text and increasingly act on it, which creates attacks that ordinary input validation does not stop. Employers expect AI engineers to design around them from the start.",
  know: [
    "Direct and indirect prompt injection, and why filtering alone cannot prevent it",
    "Data exfiltration: the combination of private data, untrusted content and a way to send data out",
    "Excessive agency: limiting tools, permissions and autonomy, and requiring human approval for risky actions",
    "Improper output handling: treating model output as untrusted before rendering, executing or querying with it",
    "Sensitive data and privacy: what goes into prompts, logs and vendor APIs",
    "The OWASP Top 10 for LLM Applications (2026 edition) as a checklist",
  ],
  watch: ["willison-prompt-injection-video", "karpathy-intro-llms"],
  read: ["owasp-llm-top-10-2026", "willison-lethal-trifecta"],
  practice: ["portswigger-llm-attacks"],
  start: { watch: "willison-prompt-injection-video", read: "owasp-llm-top-10-2026" },
  howToUse: "Simon Willison's talk and article explain prompt injection and exfiltration; for Karpathy's talk, watch only the security chapters (45:43 to 58:37). The OWASP list covers excessive agency, output handling and sensitive data with mitigations, and the PortSwigger labs let you exploit these flaws safely.",
  interview: [
    { title: "AI Engineering: Security and privacy", href: "/questions/ai-engineering?group=Security+%26+privacy", detail: "Prompt injection, agent risk and sensitive data." },
    { title: "AI Engineering: Agents and tool calling", href: "/questions/ai-engineering?group=Agents+%26+tool+calling", detail: "Includes when an agent should ask for human approval." },
  ],
  checked: "2026-11-28",
};

export default topic;
