import type { Topic } from "../types";

const topic: Topic = {
  slug: "ai-system-design",
  title: "AI system design",
  summary: "Designing an LLM application end to end, from requirements to cost.",
  why: "AI engineering and forward deployed interviews increasingly include a design round for an LLM product. It tests whether you can combine retrieval, tools, evaluation and safety into a system that works at scale.",
  know: [
    "Clarifying requirements: users, task, source of truth, risk and latency and cost budgets",
    "Choosing the simplest architecture that works: a single call, a workflow, RAG or an agent",
    "Retrieval and context design for the data the system needs",
    "Orchestration: tool calls, state and human approval for risky actions",
    "Evaluation plan: offline test sets before launch and online monitoring after",
    "Guardrails and security: prompt injection, permissions and sensitive data",
    "Scaling and cost: caching, model routing, rate limits and fallbacks",
  ],
  watch: ["aced-design-claude-code", "eugeneyan-llm-building-blocks-talk"],
  read: ["eugeneyan-llm-patterns", "anthropic-multi-agent-research", "applied-llms"],
  practice: ["claude-cookbook-customer-service-agent"],
  books: ["huyen-ai-engineering"],
  start: { read: "eugeneyan-llm-patterns" },
  howToUse: "Eugene Yan's patterns article (its talk covers four of the seven patterns, so treat it as a companion, not a replacement) and the Applied LLMs lessons give the building blocks; Anthropic's research-system write-up shows a real agent architecture with its evals and production reliability, the mock interview shows the pieces combined under interview conditions, and the customer service notebook is a small working system to extend. This topic assumes the RAG, agents, evaluation and AI security topics; chapter 10 of the book (AI Engineering Architecture and User Feedback) and Chip Huyen's GenAI platform article, listed with the Production interview questions, cover routing, fallbacks and scaling.",
  practiceNote: "Design the refund-issuing support agent from the interview questions in 45 minutes, then extend the customer service notebook with an approval step, an eval set and cost logging.",
  interview: [
    { title: "AI Engineering: AI system design", href: "/questions/ai-engineering?group=AI+system+design", detail: "Document assistant, support agent and extraction pipeline." },
    { title: "AI Engineering: Production, latency and cost", href: "/questions/ai-engineering?group=Production,+latency+%26+cost", detail: "Latency, cost and monitoring trade-offs." },
    { title: "System Design: Approach", href: "/questions/system-design?group=Approach", detail: "A general framework for running a design interview." },
  ],
  checked: "2026-11-28",
};

export default topic;
