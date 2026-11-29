# LP3 verification record: AI engineering group (2026-11-28)

Topics written: `llm-fundamentals`, `prompting-structured-outputs`, `agents`, `ai-evals`, `ai-security`, `shipping-ai-apps`, `model-selection-fine-tuning`, `ai-system-design` (content/topics/<slug>.ts). Resources added to `content/library/ai.ts` after the existing RAG entries (existing entries unchanged). Existing ids reused: `huyen-ai-engineering`, `claude-cookbook-rag`.

**Method.** Every video was checked with `research/learning-paths-2026-11/ytmeta.py` on 2026-11-28 (title, channel, duration, upload date, playable, captions, description chapters). Durations are copied from that output. Candidates came first from `videos-ai-quant-interviews-career.md` and `written-books-practice.md` (priority 3). Gaps were searched with WebSearch and YouTube search-result pages. Web pages were fetched with curl (browser User-Agent), and their headings and key passages were extracted to confirm the content, not just HTTP 200. GitHub course folders were listed through the GitHub contents API, and notebooks were read raw.

**Levels.** A = metadata verified. T = topic verified from description or chapters. C = English captions sampled through Claude in Chrome in a tab of my own: video loaded muted, captions on, the player's timedtext request re-read as json3, ad transcripts discarded by checking `v=`. **Web:** Content = promised material read on the page. Partial = main claim confirmed. Status = reachable only.

Nothing was watched in full. Captions sampled are not a technical accuracy review. No human expert review has happened.

**Duplicate check.** No URL added here appears in `content/questions.ts`, `content/problems.ts`, `content/resources.ts`, company official resources or another library file. These were deliberately not added because questions.ts already has them: Anthropic "Building effective agents", Hamel's Evals FAQ and Chip Huyen's "Building a GenAI platform". Topics point to them through the interview links instead. Five added URLs also appear as answer *sources* inside `content/questions/ai-engineering.ts`; those are supporting citations, not set resources, so the build's "elsewhere" check does not cover them:
- huyenchip.com/2025/01/07/agents.html
- hamel.dev/blog/posts/evals/
- simonwillison.net/2025/Jun/16/the-lethal-trifecta/
- applied-llms.org
- eugeneyan.com/writing/llm-patterns/

## Caption samples (level C)

| Video | Track | Opening (captions) | Mid passage | Term counts |
|---|---|---|---|---|
| Hamel Husain, AI Eval Concepts Explained in 15 Minutes (`3rlYBCDK0K4`) | en, auto (asr), ~3,070 words. The first read was an ad transcript (`v=v4bN5oobguI`), discarded; re-read with `v=3rlYBCDK0K4`. | "…we talk a lot about evals, but I realize a lot of people don't know what evals are… a very gentle introduction…" | ~7:00: grading traces "offline or you can stream production data through an Eval", code assertions on a trace | trace 25, eval 52, benchmark 5, judge 3, binary 3, error analysis 1, offline 1 |
| Simon Willison, Prompt Injection, explained (`FgxwCaL6UTA`) | en, asr, ~2,510 words | "I'm Simon Willison… I've been thinking about and writing about prompt injection for six months…" | ~6:00: "if you're 99% secure they're going to keep on picking away at it until they find that 1%", contrasted with SQL injection | prompt injection 14, email 11, quarantined 2, privileged 2, dual 1 |
| Chip Huyen, AI Engineering Anti-patterns (`PKtR41eEVDU`), sampled as a shipping candidate, **not used** | en, asr, ~8,170 words | Host introduction | ~21:40: a chatbot that tested well internally but users didn't adopt it (privacy) | eval 24; latency 0, cost 0, monitor 0, cach 1. Product and eval anti-patterns, not serving, so rejected for shipping-ai-apps. |
| Chip Huyen, Building LLM Applications for Production (`spamOhG7BOA`, 2023), **not used** | en, asr | Conference host chatter | Q&A about on-device fine-tuning | latency 2, cost 3, eval 1. Too thin and dated for shipping-ai-apps; rejected. |

## 1. llm-fundamentals

| id | URL | Verified | Level |
|---|---|---|---|
| 3b1b-llms-briefly | https://www.youtube.com/watch?v=LPZh9BOjkQs | 7:58, 2024-11-20. Description: pretraining, transformers, chatbots | T |
| karpathy-intro-llms | https://www.youtube.com/watch?v=zjkBMFhNj_g | 59:48, 2023-11-22. 21 chapters, incl. inference 0:20, fine-tuning into an assistant 14:14, security 45:43–58:37 | T |
| karpathy-deep-dive-llms | https://www.youtube.com/watch?v=7xTGNNLPyMI | 3:31:23, 2025-02-05. Chapters: tokenization 7:47, inference 26:01, post-training 59:23, hallucinations 1:20:32 | T |
| hf-how-transformers-work | https://huggingface.co/learn/llm-course/chapter1/4 | Headings: transfer learning, attention layers, architecture; pretraining and fine-tuning text | Content |
| claude-context-windows | https://platform.claude.com/docs/en/build-with-claude/context-windows | Page on context window size and growth across turns and tools | Content |
| claude-choosing-a-model | https://platform.claude.com/docs/en/about-claude/models/choosing-a-model | "balancing capabilities, speed, and cost"; efficiency-first and capability-first options; combine models | Content |
| anthropic-api-fundamentals | https://github.com/anthropics/courses/tree/master/anthropic_api_fundamentals | Notebooks 01–06 listed. 04_parameters covers temperature, max_tokens, stop_sequences. 05 is streaming. Uses Claude 3 model ids (older) | Content |

Start: watch `3b1b-llms-briefly` (8 minutes, accurate, entry level). No clear best read.

## 2. prompting-structured-outputs

| id | URL | Verified | Level |
|---|---|---|---|
| anthropic-prompt-engineering-video | https://www.youtube.com/watch?v=T9aRN5JkmL8 | 1:16:42, 2024-09-05, official @anthropic-ai. Chapters: refining prompts 12:17, reasoning 37:12, enterprise prompts 45:18 | T |
| openai-structured-outputs-talk | https://www.youtube.com/watch?v=kE4BkATIl9c | 40:39, 2024-12-17, official OpenAI. One-line description (JSON schema adherence), no chapters | A |
| claude-prompt-engineering | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview | "Not every success criterion or failing eval is best solved by prompt engineering… choosing a different model". Best-practices page (linked) has examples, XML and system prompt material | Content |
| claude-structured-outputs | https://platform.claude.com/docs/en/build-with-claude/structured-outputs | JSON schema, strict, validation content | Content |
| claude-tool-use | https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview | tool_use / tool_result flow, parallel tool use | Content |
| anthropic-prompt-eng-tutorial | https://github.com/anthropics/prompt-eng-interactive-tutorial | README: 9 chapters with exercises (roles, separating data, formatting output, examples, avoiding hallucinations) | Content |
| anthropic-tool-use-course | https://github.com/anthropics/courses/tree/master/tool_use | Notebooks 01–06: overview, first tool, structured outputs, complete workflow, tool_choice, multi-tool chatbot | Content |

Start: read `claude-prompt-engineering` (official, current, includes when not to prompt). Practice: `anthropic-prompt-eng-tutorial` (structured exercises). No clear best video: both are talks.

## 3. agents

| id | URL | Verified | Level |
|---|---|---|---|
| zhang-effective-agents-talk | https://www.youtube.com/watch?v=D7_ipDqhtwk | 15:09, 2025-04-04, AI Engineer Summit 2025. Description only gives speaker bio (Anthropic Applied AI). Note limited to that | A |
| anthropic-more-effective-agents | https://www.youtube.com/watch?v=uhJJgc-0iTQ | 18:58, 2025-10-17, official. Chapters: workflows of agents 6:40, simple architectures 8:30, multi-agent 9:30, failure modes 14:15 | T |
| anthropic-mcp-video | https://www.youtube.com/watch?v=CQywdSdi5iA | 19:35, 2025-06-16, official. Chapters: core components 0:35, getting started 13:23 | T |
| anthropic-writing-tools | https://www.anthropic.com/engineering/writing-tools-for-agents | Redirects to /research/…. Headings: choosing tools, namespacing, meaningful context, token efficiency, tool descriptions, evaluation | Content |
| huyen-agents | https://huyenchip.com/2025/01/07/agents.html | Headings: tools, write actions, planning, reflection and error correction, failure modes, efficiency; cost/latency trade-off passages | Content |
| mcp-architecture | https://modelcontextprotocol.io/docs/learn/architecture | Resolves to the 2026-07-28 versioned docs. Participants and primitives (tools, resources, prompts) | Content |
| claude-cookbook-agent-patterns | https://github.com/anthropics/claude-cookbooks/tree/main/patterns/agents | Orchestrator-workers and evaluator-optimizer notebooks present | Partial |
| hf-agents-course-unit1 | https://huggingface.co/learn/agents-course/unit1/introduction | Unit 1 intro: agents, tools, thought/action/observation | Partial |

No start picks: "Building effective agents" (in questions.ts) is the best first read and is referenced in `howToUse` and through the Agents interview link.

## 4. ai-evals

| id | URL | Verified | Level |
|---|---|---|---|
| hamel-eval-concepts | https://www.youtube.com/watch?v=3rlYBCDK0K4 | 14:23, 2026-11-10. Chapters: product evals vs benchmarks, traces, error analysis, automated evals, traps. Captions sampled (above). Description promotes a paid Maven cohort | **C** |
| hamel-error-analysis | https://www.youtube.com/watch?v=e2i6JbU2R-s | 12:08, 2025-03-24. Description: error analysis, with the field-guide companion post | A |
| hamel-ai-product-evals | https://hamel.dev/blog/posts/evals/ | Headings: unit tests, logging traces, automated evaluation with LLMs, Level 3 A/B testing, evaluating RAG | Content |
| claude-develop-tests | https://platform.claude.com/docs/en/test-and-evaluate/develop-tests | Success criteria, edge cases, code-based / human / LLM-based grading passages | Content |
| eugeneyan-task-evals | https://eugeneyan.com/writing/evals/ | Classification and summarization metrics sections present | Partial |
| anthropic-prompt-evaluations-course | https://github.com/anthropics/courses/tree/master/prompt_evaluations | Lessons 01–09: code-graded, promptfoo code-graded, custom graders, model-graded | Content |
| claude-cookbook-rag (existing) | — | Reused for measuring RAG retrieval | (LP2) |

Start: watch `hamel-eval-concepts` (short, current, covers the whole list; C). Read: `hamel-ai-product-evals` (end-to-end worked case). Practice: `anthropic-prompt-evaluations-course` (builds real graders and regression suites).

## 5. ai-security

| id | URL | Verified | Level |
|---|---|---|---|
| willison-prompt-injection-video | https://www.youtube.com/watch?v=FgxwCaL6UTA | 12:16, 2023-05-03. Captions sampled (above). The earlier research also checked it against the author's published transcript | **C** |
| karpathy-intro-llms (shared with topic 1) | — | Security chapters 45:43–58:37 | T |
| owasp-llm-top-10-2026 | https://genai.owasp.org/top-10-for-llm-applications-2026/ | **2026 edition confirmed current**: LLM01 Prompt Injection, LLM02 Sensitive Information Disclosure, LLM03 Excessive Agency, …, LLM10 Improper Output Handling | Content |
| willison-lethal-trifecta | https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/ | Private data, untrusted content, external communication; exfiltration | Content |
| portswigger-llm-attacks | https://portswigger.net/web-security/llm-attacks | Indirect prompt injection, insecure output handling, labs (free account needed for labs) | Partial |

Start: watch `willison-prompt-injection-video` (author of the term; C). Read: `owasp-llm-top-10-2026` (current authoritative checklist). The OWASP 2026 numbering differs from 2025: Excessive Agency is LLM03 in 2026 and was LLM06 in 2025. The existing answer source in ai-engineering.ts links the 2025 LLM06 page; that is outside my files, so flag it for review.

## 6. shipping-ai-apps

| id | URL | Verified | Level |
|---|---|---|---|
| openai-prompt-caching-build-hour | https://www.youtube.com/watch?v=tECAkJAI_Vk | 56:03, 2026-02-18, official OpenAI. Chapters: mechanics 2:37, compaction 26:02, pricing 32:39 | T |
| applied-llms | https://applied-llms.org/ | Headings: structured output, caching is underrated, look at samples daily, version and pin models, smallest model, human-in-the-loop UX | Content |
| claude-reduce-latency | https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency | Headings: measure latency, choose the right model, optimize prompt and output length, stream responses | Content |
| claude-prompt-caching | https://platform.claude.com/docs/en/build-with-claude/prompt-caching | cache_control, cost and latency content | Content |
| fastapi-tutorial | https://fastapi.tiangolo.com/tutorial/ | Tutorial index (First Steps, Path Parameters…). StreamingResponse is documented at /advanced/custom-response/ (not linked) | Content |

Start: read `applied-llms`. No watch start: no general, current, neutral video on serving LLM features was found. The Build Hour is vendor-specific and covers caching only. Two Chip Huyen talks were caption-sampled and rejected (above). "Production infrastructure" is consequential, but there is no watch start, so no C was required. The single video is T.

## 7. model-selection-fine-tuning

| id | URL | Verified | Level |
|---|---|---|---|
| openai-maximizing-llm-performance | https://www.youtube.com/watch?v=ahnGLM-RC1Y | 45:32, 2023-11-13, official. Description: prompt engineering, RAG, fine-tuning. No chapters | A |
| ai-coffee-break-lora | https://www.youtube.com/watch?v=KEv-F5UkhxU | 8:21, 2023-09-18. Chapters: why fine-tuning is costly, how LoRA works, LoRA vs other approaches | T |
| moyou-llm-inference | https://www.youtube.com/watch?v=9tvJ_GYJA-o | 33:39, 2025-01-01, AI Engineer. Description: hardware, quantization, parallelization, KV cache budgets, token lengths | T |
| claude-choosing-a-model (shared with topic 1) | — | — | Content |
| hf-peft-lora | https://huggingface.co/docs/peft/main/en/conceptual_guides/lora | LoRA conceptual guide, adapters, merge | Content |
| hf-optimize-llm | https://huggingface.co/blog/optimize-llm | Quantization, Flash Attention, key-value cache | Content |
| hf-llm-course-sft | https://huggingface.co/learn/llm-course/chapter11/1 | Supervised fine-tuning chapter: chat templates, SFT, LoRA | Partial |
| huyen-ai-engineering (existing) | — | Chapter titles confirmed from the repo's chapter-summaries.md: 7 Finetuning, 9 Inference Optimization | Content |

Start: watch `openai-maximizing-llm-performance`. It is the clearest decision framework for prompt vs RAG vs fine-tune; the 2023 model names are dated. Distillation and batching strategies are not covered in depth by the free resources, and `howToUse` says so.

## 8. ai-system-design

| id | URL | Verified | Level |
|---|---|---|---|
| aced-design-claude-code | https://www.youtube.com/watch?v=20pf1nnpXnM | 1:04:19, 2026-11-12. Description: codebase search, tool calls, approval before risky commands. Promotes a paid course. Representative, not an employer format | T |
| eugeneyan-llm-patterns | https://eugeneyan.com/writing/llm-patterns/ | Headings: evals, RAG, fine-tuning, caching, guardrails (plus defensive UX and user feedback) | Content |
| applied-llms (shared) | — | — | Content |
| claude-cookbook-customer-service-agent | https://github.com/anthropics/claude-cookbooks/blob/main/tool_use/customer_service_agent.ipynb | Raw notebook read: get_customer_info, get_order_details, cancel_order tools; uses a current model id. The GitHub HTML page returned 429 (rate limit) to curl; the file exists in the API listing | Content (raw) |

Start: read `eugeneyan-llm-patterns`.

## Gaps and limitations

- **No neutral, free video on serving LLM features** (streaming, observability, fallbacks). Shipping relies on reading.
- **Fallbacks, routing and rate limits** are covered best by Chip Huyen's GenAI platform post. It is already in questions.ts, so it is not duplicated; `howToUse` points to the Production interview set.
- **Guardrails and human approval for agents**: no single dedicated free page beyond "Building effective agents" (questions.ts) and the OWASP list. The agents topic points to the AI security topic.
- **AI system design**: there are no strong free written worked examples. The only video is a vendor-promoted mock interview (T).
- **Index freshness and permissions** (from embeddings-rag) are still uncovered.
- **Fine-tuning**: distillation and batching need the paid book (ch. 7, 9).
- **Captions not sampled:** Zhang (A), OpenAI structured outputs (A) and the OpenAI survey (A) are metadata only. Their notes avoid claims beyond the description.
- **Older model names:** the Anthropic courses and tutorial use Claude 3 model ids. Notes say so; the code needs a current model id.
- **Vendor material** (Anthropic, OpenAI) ages quickly. Recheck every 3 months, per the maintenance policy.
- **Not registered:** the topics are not yet in `content/learning.ts` (not my file). Until they are, the build's "resource not used by any topic" check will fail for the new ai.ts entries. `npx tsc --noEmit` passes.
