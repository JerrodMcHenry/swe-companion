import type { LearningResource } from "../types";

// AI engineering: LLMs, prompting, RAG, agents, evaluation, AI security, shipping AI applications.
const resources: Record<string, LearningResource> = {
  // ----- Embeddings and RAG -----
  "3b1b-transformers": {
    kind: "Video", title: "Transformers, the tech behind LLMs (Deep Learning, Chapter 5)", by: "3Blue1Brown", url: "https://www.youtube.com/watch?v=wjZofJX0v4M",
    duration: "27:14", level: "Entry", access: "Free",
    note: "The clearest visual explanation of embeddings; the word embeddings chapter starts at 12:27.",
  },
  "langchain-rag-from-scratch": {
    kind: "Playlist", title: "RAG From Scratch", by: "LangChain", url: "https://www.youtube.com/playlist?list=PLfaIDFEXuae2LXbO1_PKyVJiQ23ZztA0x",
    videos: 15, level: "Intermediate", access: "Free",
    note: "Builds a RAG pipeline step by step in short videos: indexing, retrieval, query rewriting and routing. Uses LangChain, but the ideas apply to any stack.",
  },
  "anthropic-contextual-retrieval": {
    kind: "Article", title: "Introducing Contextual Retrieval", by: "Anthropic", url: "https://www.anthropic.com/research/contextual-retrieval",
    access: "Free", note: "Chunking, embeddings combined with BM25 keyword search, and reranking, with results from Anthropic's own evaluation.",
  },
  "hf-advanced-rag": {
    kind: "Article", title: "Advanced RAG on Hugging Face documentation", by: "Hugging Face Cookbook", url: "https://huggingface.co/learn/cookbook/en/advanced_rag",
    access: "Free", note: "Chunk size, top-k and reranking choices explained in runnable code.",
  },
  "hf-faiss-semantic-search": {
    kind: "Exercise", title: "Semantic search with FAISS", by: "Hugging Face LLM Course, chapter 5.6", url: "https://huggingface.co/learn/llm-course/chapter5/6",
    access: "Free", note: "Build and query an embedding index locally with open models; no paid API key needed.",
  },
  "claude-cookbook-rag": {
    kind: "Repo", title: "Retrieval-augmented generation notebook", by: "Claude Cookbooks, Anthropic", url: "https://github.com/anthropics/claude-cookbooks/tree/main/capabilities/retrieval_augmented_generation",
    access: "Free", note: "A working RAG pipeline with retrieval evaluation. The notebook is free; running it uses a paid API key.",
  },
  "huyen-ai-engineering": {
    kind: "Book", title: "AI Engineering", by: "Chip Huyen (O'Reilly)", url: "https://github.com/chiphuyen/aie-book",
    access: "Paid", note: "Chapter 6, RAG and Agents, covers retrieval in depth. The linked repository with the table of contents and chapter summaries is free.",
  },

  // ----- LLM fundamentals -----
  "3b1b-llms-briefly": {
    kind: "Video", title: "Large Language Models explained briefly", by: "3Blue1Brown", url: "https://www.youtube.com/watch?v=LPZh9BOjkQs",
    duration: "7:58", level: "Entry", access: "Free",
    note: "An eight-minute visual overview of next-token prediction, pretraining, transformers and chat fine-tuning.",
  },
  "karpathy-intro-llms": {
    kind: "Video", title: "[1hr Talk] Intro to Large Language Models", by: "Andrej Karpathy", url: "https://www.youtube.com/watch?v=zjkBMFhNj_g",
    duration: "59:48", level: "Entry", access: "Free",
    note: "Inference, pretraining, fine-tuning into an assistant and tool use; the security chapters (45:43 to 58:37) cover jailbreaks, prompt injection and data poisoning. Model examples date from 2023.",
  },
  "karpathy-deep-dive-llms": {
    kind: "Video", title: "Deep Dive into LLMs like ChatGPT", by: "Andrej Karpathy", url: "https://www.youtube.com/watch?v=7xTGNNLPyMI",
    duration: "3:31:23", level: "Intermediate", access: "Free",
    note: "Optional depth: tokenization (7:47), inference and sampling (26:01), post-training (59:23) and hallucinations (1:20:32).",
  },
  "hf-how-transformers-work": {
    kind: "Article", title: "How do Transformers work?", by: "Hugging Face LLM Course, chapter 1.4", url: "https://huggingface.co/learn/llm-course/chapter1/4",
    access: "Free", note: "Short written explanation of pretraining, transfer learning, fine-tuning and attention layers.",
  },
  "claude-context-windows": {
    kind: "Docs", title: "Context windows", by: "Anthropic (Claude Platform Docs)", url: "https://platform.claude.com/docs/en/build-with-claude/context-windows",
    access: "Free", note: "How the context window fills across turns and tool calls, and what happens when it runs out.",
  },
  "claude-choosing-a-model": {
    kind: "Docs", title: "Choosing the right model", by: "Anthropic (Claude Platform Docs)", url: "https://platform.claude.com/docs/en/about-claude/models/choosing-a-model",
    access: "Free", note: "Balancing capability, speed and cost: starting efficiency-first or capability-first, testing the choice and combining models. Claude-specific, but the method applies to any provider.",
  },
  "anthropic-api-fundamentals": {
    kind: "Course", title: "Anthropic API fundamentals", by: "Anthropic courses", url: "https://github.com/anthropics/courses/tree/master/anthropic_api_fundamentals",
    access: "Partly free", level: "Entry",
    note: "Six notebooks on messages, models, parameters (temperature, max_tokens, stop sequences) and streaming. Free to read; running them needs a paid API key. The notebooks call claude-3-haiku-20240307, retired in April 2026: change it to a current model id first.",
  },

  // ----- Prompting and structured outputs -----
  "anthropic-prompt-engineering-video": {
    kind: "Video", title: "AI prompt engineering: A deep dive", by: "Anthropic", url: "https://www.youtube.com/watch?v=T9aRN5JkmL8",
    duration: "1:16:42", level: "Entry", access: "Free",
    note: "Anthropic practitioners discuss refining prompts (12:17), model reasoning (37:12) and enterprise prompts (45:18). A roundtable, not a step-by-step tutorial.",
  },
  "openai-structured-outputs-talk": {
    kind: "Video", title: "Structured outputs for reliable applications (OpenAI DevDay 2024)", by: "OpenAI", url: "https://www.youtube.com/watch?v=kE4BkATIl9c",
    duration: "40:39", level: "Intermediate", access: "Free",
    note: "Why schema-constrained JSON makes LLM output reliable enough for application code. Uses OpenAI's API; the idea applies to other providers.",
  },
  "claude-prompt-engineering": {
    kind: "Docs", title: "Prompt engineering overview and prompting best practices", by: "Anthropic (Claude Platform Docs)", url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview",
    access: "Free", note: "When prompting is the right fix (and when a different model is), then clear instructions, examples, XML structure and system prompts on the linked best-practices page.",
  },
  "claude-structured-outputs": {
    kind: "Docs", title: "Structured outputs", by: "Anthropic (Claude Platform Docs)", url: "https://platform.claude.com/docs/en/build-with-claude/structured-outputs",
    access: "Free", note: "JSON schema outputs and strict tool inputs, with what is and is not guaranteed and what you still have to validate.",
  },
  "claude-tool-use": {
    kind: "Docs", title: "Tool use with Claude", by: "Anthropic (Claude Platform Docs)", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview",
    access: "Free", note: "The tool calling loop: defining tools, receiving tool_use requests, returning tool_result, and parallel calls.",
  },
  "anthropic-prompt-eng-tutorial": {
    kind: "Exercise", title: "Prompt Engineering Interactive Tutorial", by: "Anthropic", url: "https://github.com/anthropics/prompt-eng-interactive-tutorial",
    access: "Partly free", level: "Entry",
    note: "Nine chapters with exercises: clear instructions, roles, examples, output formatting and avoiding hallucinations. Free to read; exercises need a paid API key. Set MODEL_NAME to a current model: the default, Claude 3 Haiku, is retired.",
  },
  "anthropic-tool-use-course": {
    kind: "Course", title: "Tool use course", by: "Anthropic courses", url: "https://github.com/anthropics/courses/tree/master/tool_use",
    access: "Partly free", level: "Intermediate",
    note: "Six notebooks: a first tool, structured outputs through tools, the complete workflow, tool_choice and a multi-tool chatbot. Needs a paid API key and a current model id (the notebooks use a retired one).",
  },

  // ----- Agents -----
  "anthropic-more-effective-agents": {
    kind: "Video", title: "Building more effective AI agents", by: "Anthropic", url: "https://www.youtube.com/watch?v=uhJJgc-0iTQ",
    duration: "18:58", level: "Intermediate", access: "Free",
    note: "Workflows versus agents (6:40), simple architectures (8:30), multi-agent patterns (9:30) and common failure modes (14:15). Mentions Anthropic's own SDK.",
  },
  "anthropic-mcp-video": {
    kind: "Video", title: "The Model Context Protocol (MCP)", by: "Anthropic", url: "https://www.youtube.com/watch?v=CQywdSdi5iA",
    duration: "19:35", level: "Entry", access: "Free",
    note: "MCP's creators explain its core components (0:35), why it exists and how to get started (13:23).",
  },
  "anthropic-writing-tools": {
    kind: "Article", title: "Writing effective tools for AI agents", by: "Anthropic", url: "https://www.anthropic.com/engineering/writing-tools-for-agents",
    access: "Free", note: "Choosing tools, namespacing, returning meaningful and token-efficient results, writing tool descriptions, and evaluating tools.",
  },
  "huyen-agents": {
    kind: "Article", title: "Agents", by: "Chip Huyen", url: "https://huyenchip.com/2025/01/07/agents.html",
    access: "Free", note: "Tools and write actions, planning, reflection and error correction, and agent failure modes, including cost and latency trade-offs.",
  },
  "mcp-architecture": {
    kind: "Docs", title: "MCP architecture overview", by: "Model Context Protocol", url: "https://modelcontextprotocol.io/docs/learn/architecture",
    access: "Free", note: "Hosts, clients and servers, and the tools, resources and prompts that servers expose.",
  },
  "claude-cookbook-agent-patterns": {
    kind: "Repo", title: "Agent patterns notebooks", by: "Claude Cookbooks, Anthropic", url: "https://github.com/anthropics/claude-cookbooks/tree/main/patterns/agents",
    access: "Partly free", note: "Reference implementations of prompt chaining, routing, parallelization, orchestrator-workers and evaluator-optimizer. Free to read; running needs a paid API key.",
  },
  "hf-agents-course-unit1": {
    kind: "Course", title: "AI Agents Course, Unit 1", by: "Hugging Face", url: "https://huggingface.co/learn/agents-course/unit1/introduction",
    access: "Free", level: "Entry",
    note: "Agent basics: tools, the thought-action-observation loop, and building a first agent. Later units teach specific frameworks; take them only if needed.",
  },

  // ----- AI evaluation -----
  "hamel-eval-concepts": {
    kind: "Video", title: "AI Eval Concepts Explained in 15 Minutes", by: "Hamel Husain", url: "https://www.youtube.com/watch?v=3rlYBCDK0K4",
    duration: "14:23", level: "Entry", access: "Free",
    note: "Product evals versus benchmarks, traces, error analysis, automated evals and common traps. The description promotes a paid course.",
  },
  "hamel-error-analysis": {
    kind: "Video", title: "Error Analysis: The Highest ROI Technique In AI Engineering", by: "Hamel Husain", url: "https://www.youtube.com/watch?v=e2i6JbU2R-s",
    duration: "12:08", level: "Entry", access: "Free",
    note: "How to read traces and categorize failures before writing any automated eval.",
  },
  "hamel-ai-product-evals": {
    kind: "Article", title: "Your AI Product Needs Evals", by: "Hamel Husain", url: "https://hamel.dev/blog/posts/evals/",
    access: "Free", note: "Unit-test assertions, logging and reading traces, LLM graders, A/B testing in production and evaluating RAG, through one worked case study.",
  },
  "claude-develop-tests": {
    kind: "Docs", title: "Define success criteria and build evaluations", by: "Anthropic (Claude Platform Docs)", url: "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests",
    access: "Free", note: "Turning requirements into measurable criteria, building test cases with edge cases, and choosing code-based, human or LLM-based grading.",
  },
  "eugeneyan-task-evals": {
    kind: "Article", title: "Task-Specific LLM Evals that Do & Don't Work", by: "Eugene Yan", url: "https://eugeneyan.com/writing/evals/",
    access: "Free", note: "Which metrics work for classification, summarization, translation and other tasks, and where LLM graders help.",
  },
  "anthropic-prompt-evaluations-course": {
    kind: "Course", title: "Prompt evaluations course", by: "Anthropic courses", url: "https://github.com/anthropics/courses/tree/master/prompt_evaluations",
    access: "Partly free", level: "Intermediate",
    note: "Nine lessons building code-graded and model-graded evals, including regression suites with the open-source promptfoo tool. Needs a paid API key and a current model id (the notebooks use a retired one).",
  },

  // ----- AI security -----
  "willison-prompt-injection-video": {
    kind: "Video", title: "Prompt Injection, explained", by: "Simon Willison", url: "https://www.youtube.com/watch?v=FgxwCaL6UTA",
    duration: "12:16", level: "Entry", access: "Free",
    note: "From the person who named the attack: indirect injection through email and web content, why filters fail, and the dual-LLM pattern. From 2023; the argument still holds.",
  },
  "owasp-llm-top-10-2026": {
    kind: "Docs", title: "OWASP Top 10 for LLM Applications 2026", by: "OWASP Gen AI Security Project", url: "https://genai.owasp.org/top-10-for-llm-applications-2026/",
    access: "Free", note: "The current risk list: prompt injection, sensitive information disclosure, excessive agency, improper output handling and more, each with mitigations.",
  },
  "willison-lethal-trifecta": {
    kind: "Article", title: "The lethal trifecta for AI agents", by: "Simon Willison", url: "https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/",
    access: "Free", note: "Private data, untrusted content and external communication: the combination that turns prompt injection into data exfiltration.",
  },
  "portswigger-llm-attacks": {
    kind: "Exercise", title: "Web LLM attacks", by: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security/llm-attacks",
    access: "Free with account", level: "Intermediate",
    note: "Explanations and hands-on labs exploiting LLM APIs, indirect prompt injection and insecure output handling.",
  },

  // ----- Shipping AI applications -----
  "openai-prompt-caching-build-hour": {
    kind: "Video", title: "Build Hour: Prompt Caching", by: "OpenAI", url: "https://www.youtube.com/watch?v=tECAkJAI_Vk",
    duration: "56:03", level: "Intermediate", access: "Free",
    note: "How prompt caching works (2:37), designing prompts for cache hits, long-running compaction (26:02) and cache pricing (32:39). OpenAI-specific API; the ideas transfer.",
  },
  "applied-llms": {
    kind: "Article", title: "What We've Learned From A Year of Building with LLMs", by: "Yan, Bischof, Frye, Husain, Liu and Shankar (2024)", url: "https://applied-llms.org/",
    access: "Free", note: "Practitioners' lessons on structured output, caching, pinning model versions, choosing the smallest model, reviewing production samples and human-in-the-loop design.",
  },
  "claude-reduce-latency": {
    kind: "Docs", title: "Reducing latency", by: "Anthropic (Claude Platform Docs)", url: "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency",
    access: "Free", note: "Measuring latency (time to first token), then choosing a faster model, shortening prompts and outputs, and streaming responses.",
  },
  "claude-prompt-caching": {
    kind: "Docs", title: "Prompt caching", by: "Anthropic (Claude Platform Docs)", url: "https://platform.claude.com/docs/en/build-with-claude/prompt-caching",
    access: "Free", note: "How to structure prompts so repeated prefixes are cached, and the effect on cost and latency.",
  },
  "fastapi-tutorial": {
    kind: "Docs", title: "FastAPI Tutorial: User Guide", by: "FastAPI", url: "https://fastapi.tiangolo.com/tutorial/",
    access: "Free", level: "Entry",
    note: "The official tutorial for a typed Python web API: routes, validation, dependencies, errors and testing. Also a common choice for serving LLM features.",
  },

  // ----- Model selection and fine-tuning -----
  "openai-maximizing-llm-performance": {
    kind: "Video", title: "A Survey of Techniques for Maximizing LLM Performance", by: "OpenAI (DevDay 2023)", url: "https://www.youtube.com/watch?v=ahnGLM-RC1Y",
    duration: "45:32", level: "Intermediate", access: "Free",
    note: "When to use prompt engineering, RAG or fine-tuning, and how to combine them. Model names date from 2023; the decision framework still applies.",
  },
  "ai-coffee-break-lora": {
    kind: "Video", title: "What is LoRA? Low-Rank Adaptation for finetuning LLMs explained", by: "AI Coffee Break with Letitia", url: "https://www.youtube.com/watch?v=KEv-F5UkhxU",
    duration: "8:21", level: "Intermediate", access: "Free",
    note: "Why full fine-tuning is costly and how low-rank adapters avoid it, in eight minutes.",
  },
  "moyou-llm-inference": {
    kind: "Video", title: "Mastering LLM Inference Optimization: From Theory to Cost Effective Deployment", by: "Mark Moyou, AI Engineer", url: "https://www.youtube.com/watch?v=9tvJ_GYJA-o",
    duration: "33:39", level: "Advanced", access: "Free",
    note: "Sizing a self-hosted LLM deployment: hardware, quantization, parallelism, KV cache budgets and token lengths.",
  },
  "hf-peft-lora": {
    kind: "Docs", title: "LoRA conceptual guide", by: "Hugging Face PEFT", url: "https://huggingface.co/docs/peft/main/en/conceptual_guides/lora",
    access: "Free", note: "How LoRA adapters work, their main settings, and merging adapters into a model.",
  },
  "hf-optimize-llm": {
    kind: "Article", title: "Optimizing your LLM in production", by: "Hugging Face", url: "https://huggingface.co/blog/optimize-llm",
    access: "Free", note: "Lower precision and quantization, Flash Attention and the key-value cache, explained with memory numbers.",
  },
  "hf-llm-course-sft": {
    kind: "Course", title: "Supervised fine-tuning (LLM Course, chapter 11)", by: "Hugging Face", url: "https://huggingface.co/learn/llm-course/chapter11/1",
    access: "Free", level: "Advanced",
    note: "Chat templates, supervised fine-tuning and LoRA with runnable code on open models.",
  },

  // ----- AI system design -----
  "aced-design-claude-code": {
    kind: "Video", title: "AI System Design Mock Interview: Design Claude Code", by: "Aced (formerly Exponent)", url: "https://www.youtube.com/watch?v=20pf1nnpXnM",
    duration: "1:04:19", level: "Advanced", access: "Free",
    note: "Representative mock interview designing an AI coding agent: searching code, calling tools and asking approval before risky commands. Promotes a paid course; not an official employer format.",
  },
  "eugeneyan-llm-building-blocks-talk": {
    kind: "Video", title: "Building Blocks for LLM Systems & Products", by: "Eugene Yan, AI Engineer Summit 2023", url: "https://www.youtube.com/watch?v=LzeC1AQ-U5o",
    duration: "17:23", level: "Intermediate", access: "Free",
    note: "The talk version of his patterns article, covering four of its patterns: evals, retrieval-augmented generation, guardrails and collecting user feedback. Caching and defensive UX are only in the article.",
  },
  "anthropic-multi-agent-research": {
    kind: "Article", title: "How we built our multi-agent research system", by: "Anthropic Engineering (2025)", url: "https://www.anthropic.com/engineering/multi-agent-research-system",
    access: "Free", note: "A real production design: orchestrator and subagent architecture, prompting, evaluating agents (including LLM judges) and production reliability such as resuming from checkpoints and gradual deploys.",
  },
  "claude-cookbook-customer-service-agent": {
    kind: "Repo", title: "Customer service agent notebook", by: "Claude Cookbooks, Anthropic", url: "https://github.com/anthropics/claude-cookbooks/blob/main/tool_use/customer_service_agent.ipynb",
    access: "Partly free", level: "Intermediate",
    note: "A small support agent with customer lookup, order lookup and cancellation tools: a concrete base for a design discussion. Free to read; running needs a paid API key.",
  },
  "eugeneyan-llm-patterns": {
    kind: "Article", title: "Patterns for Building LLM-based Systems & Products", by: "Eugene Yan", url: "https://eugeneyan.com/writing/llm-patterns/",
    access: "Free", note: "Seven patterns, with when and how to apply each: evals, RAG, fine-tuning, caching, guardrails, defensive UX and collecting user feedback.",
  },
};

export default resources;
