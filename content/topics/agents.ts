import type { Topic } from "../types";

const topic: Topic = {
  slug: "agents",
  title: "AI agents",
  summary: "Workflows versus agents, tool design, MCP, guardrails and when not to build one.",
  why: "Many AI engineering and forward deployed roles now build systems where a model calls tools in a loop. Interviewers look for engineers who can make them reliable, and who know when a simpler workflow is better.",
  know: [
    "Workflows (fixed code paths) versus agents (the model decides the next step), and when not to build an agent",
    "Common patterns: prompt chaining, routing, parallelization, orchestrator-workers and evaluator-optimizer",
    "Designing tools: clear names and descriptions, focused scope and token-efficient results",
    "The agent loop: planning, acting, observing results and recovering from errors",
    "MCP at a conceptual level: hosts, clients, servers and the tools and resources they expose",
    "Guardrails and human approval before risky or irreversible actions",
    "Cost, latency and failure modes of multi-step and multi-agent systems",
  ],
  watch: ["anthropic-more-effective-agents", "anthropic-mcp-video"],
  read: ["anthropic-writing-tools", "huyen-agents", "mcp-architecture"],
  practice: ["claude-cookbook-agent-patterns", "hf-agents-course-unit1"],
  books: ["huyen-ai-engineering"],
  start: { watch: "anthropic-more-effective-agents" },
  howToUse: "Read Anthropic's \"Building effective agents\", listed with the Agents interview questions, first: it covers workflows versus agents and the patterns, which the cookbook implements. Tool design is in Anthropic's tools article, planning and failure modes in Chip Huyen's post, and MCP in the video and architecture page. Huyen's post covers the risk of write actions; guardrails and approval are covered in more depth in the AI security topic.",
  interview: [
    { title: "AI Engineering: Agents and tool calling", href: "/questions/ai-engineering?group=Agents+%26+tool+calling", detail: "Tool calling, workflows versus agents, reliability, human approval and memory." },
    { title: "AI Engineering: Security and privacy", href: "/questions/ai-engineering?group=Security+%26+privacy", detail: "Prompt injection and limiting what an agent can do." },
    { title: "AI Engineering: AI system design", href: "/questions/ai-engineering?group=AI+system+design", detail: "Designing an agent end to end." },
  ],
  checked: "2026-11-28",
};

export default topic;
