import type { Topic } from "../types";

const topic: Topic = {
  slug: "shipping-ai-apps",
  title: "Shipping AI applications",
  summary: "Serving an LLM feature: APIs, streaming, latency, cost, monitoring and a deployed project.",
  why: "Employers hire AI engineers to put features in front of users, not to run notebooks. Showing you can serve, monitor and pay for an LLM feature, ideally in a deployed project, sets candidates apart.",
  know: [
    "Wrapping a model call in a small, typed HTTP API with timeouts and error handling",
    "Streaming responses and measuring latency, including time to first token",
    "Controlling cost and latency: prompt caching, shorter prompts and outputs, and the smallest model that works",
    "Logging prompts, outputs and traces, and reviewing production samples regularly",
    "Pinning model versions and re-running evals before upgrading",
    "Monitoring quality in production with user feedback and online evals",
    "Deploying one small LLM application with a README and an eval suite as a portfolio project",
  ],
  watch: ["openai-prompt-caching-build-hour"],
  read: ["applied-llms", "claude-reduce-latency", "claude-prompt-caching"],
  practice: ["fastapi-tutorial"],
  books: ["huyen-ai-engineering"],
  start: { read: "applied-llms" },
  howToUse: "The Applied LLMs article covers logging and reviewing samples, pinning models, small models and caching; the Claude latency and caching pages and the OpenAI Build Hour cover streaming, latency and caching in detail. Monitoring with online evals is in the AI evaluation topic, and Chip Huyen's GenAI platform article, listed with the Production interview questions, covers routing and fallbacks.",
  practiceNote: "Deploy a small RAG or tool-using app behind a FastAPI endpoint with streaming, request logging and a ten-case eval suite, and document it in the README.",
  interview: [
    { title: "AI Engineering: Production, latency and cost", href: "/questions/ai-engineering?group=Production,+latency+%26+cost", detail: "Latency, cost, monitoring and structured output." },
    { title: "AI Engineering: Practical exercises", href: "/questions/ai-engineering?group=Practical+exercises", detail: "Representative build exercises." },
    { title: "Getting Hired: Engineering projects", href: "/getting-hired/engineering-projects", detail: "Choosing and presenting a portfolio project." },
  ],
  checked: "2026-11-28",
};

export default topic;
