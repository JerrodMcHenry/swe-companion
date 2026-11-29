import type { Topic } from "../types";

const topic: Topic = {
  slug: "model-selection-fine-tuning",
  title: "Model selection and fine-tuning",
  summary: "Choosing models, deciding when to fine-tune, and how inference is made cheaper.",
  why: "Senior AI engineers are expected to justify which model a product uses and whether fine-tuning or self-hosting is worth it. These decisions often dominate quality, latency and cost.",
  know: [
    "Choosing a model on quality, latency and cost, using your own evals rather than leaderboards",
    "Hosted APIs versus open-weight models you run yourself, and what each costs to operate",
    "When to improve the prompt, add retrieval (RAG) or fine-tune, and how they combine",
    "Supervised fine-tuning at a high level: data, chat templates and what it can and cannot add",
    "Parameter-efficient fine-tuning (LoRA) and why it is cheaper than full fine-tuning",
    "Inference optimization at engineer level: quantization, batching and the KV cache",
  ],
  watch: ["openai-maximizing-llm-performance", "ai-coffee-break-lora", "moyou-llm-inference"],
  read: ["claude-choosing-a-model", "hf-peft-lora", "hf-optimize-llm"],
  practice: ["hf-llm-course-sft"],
  books: ["huyen-ai-engineering"],
  start: { watch: "openai-maximizing-llm-performance" },
  howToUse: "OpenAI's talk covers the prompt, RAG or fine-tune decision; the LoRA video and PEFT guide cover adapters, and the Hugging Face article and Moyou's talk cover quantization, the KV cache and serving costs. Distillation and batching strategies need deeper study: chapters 7 (Finetuning) and 9 (Inference Optimization) of the book cover them.",
  interview: [
    { title: "AI Engineering: LLM fundamentals", href: "/questions/ai-engineering?group=LLM+fundamentals", detail: "Includes when to use prompting, RAG or fine-tuning." },
    { title: "AI Engineering: Production, latency and cost", href: "/questions/ai-engineering?group=Production,+latency+%26+cost", detail: "Reducing latency and cost." },
    { title: "ML System Design: Serving", href: "/questions/ml-system-design?group=Serving", detail: "Serving models in production." },
  ],
  checked: "2026-11-28",
};

export default topic;
