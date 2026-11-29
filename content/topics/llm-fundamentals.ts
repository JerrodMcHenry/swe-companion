import type { Topic } from "../types";

const topic: Topic = {
  slug: "llm-fundamentals",
  title: "LLM fundamentals",
  summary: "How large language models work, what they get wrong, and how to choose one.",
  why: "Every AI engineering decision, from prompt design to cost control, depends on knowing what a model actually does with your input. Interviewers check this before anything else.",
  know: [
    "Tokens and tokenization, and why cost and limits are counted in tokens",
    "Embeddings and attention at the level of intuition, not maths",
    "Pretraining versus instruction tuning and preference training (how a base model becomes an assistant)",
    "Context windows: what fits, what happens when they fill, and why long context is not free",
    "Sampling: temperature and why the same prompt can give different answers",
    "Hallucination: why models produce confident wrong answers, and the main mitigations",
    "Model families and sizes, and trading capability against latency and cost",
  ],
  watch: ["3b1b-llms-briefly", "karpathy-intro-llms", "karpathy-deep-dive-llms"],
  read: ["hf-how-transformers-work", "claude-context-windows", "claude-choosing-a-model"],
  practice: ["anthropic-api-fundamentals"],
  books: ["huyen-ai-engineering"],
  start: { watch: "3b1b-llms-briefly" },
  howToUse: "Start with the 3Blue1Brown overview, then Karpathy's one-hour talk; his three-hour deep dive is optional and is the most detailed source on tokenization, sampling and hallucinations. The two Claude pages cover context windows and model choice, and the API notebooks let you try temperature and token limits yourself.",
  practiceNote: "Send the same prompt ten times at temperature 0 and at 1, and count tokens for a long document before and after summarizing it.",
  interview: [
    { title: "AI Engineering: LLM fundamentals", href: "/questions/ai-engineering?group=LLM+fundamentals", detail: "Tokens, embeddings, context windows and sampling." },
    { title: "AI Engineering: Production, latency and cost", href: "/questions/ai-engineering?group=Production,+latency+%26+cost", detail: "Choosing models and controlling cost." },
  ],
  checked: "2026-11-28",
};

export default topic;
