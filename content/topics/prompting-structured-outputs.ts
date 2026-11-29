import type { Topic } from "../types";

const topic: Topic = {
  slug: "prompting-structured-outputs",
  title: "Prompting and structured outputs",
  summary: "Clear prompts, schema-constrained JSON and the tool calling loop.",
  why: "Most LLM features are a prompt plus code that depends on the answer. Writing prompts that behave predictably and getting output your code can parse are everyday AI engineering skills.",
  know: [
    "Writing clear, specific instructions and giving the model the context it needs",
    "Using examples (few-shot) and separating instructions from data",
    "System prompts and roles, and what belongs in each",
    "Structured outputs: asking for JSON that matches a schema, and what schema enforcement does and does not guarantee",
    "The tool (function) calling flow: define tools, receive a call, run it, return the result",
    "Validating outputs in code and handling refusals and malformed answers",
    "When prompting is the wrong fix: a different model, retrieval, better data or fine-tuning",
  ],
  watch: ["anthropic-prompt-engineering-video", "openai-structured-outputs-talk"],
  read: ["claude-prompt-engineering", "claude-structured-outputs", "claude-tool-use"],
  practice: ["anthropic-prompt-eng-tutorial", "anthropic-tool-use-course"],
  books: ["huyen-ai-engineering"],
  start: { read: "claude-prompt-engineering", practice: "anthropic-prompt-eng-tutorial" },
  howToUse: "The prompt engineering overview and its best-practices page cover the first three items and when prompting is the wrong fix; the structured outputs and tool use pages cover the rest, and the OpenAI talk shows the same ideas on a second provider. Do the interactive tutorial for prompting and the tool use course for tool calls; chapter 5 of the book covers prompt engineering in depth.",
  interview: [
    { title: "AI Engineering: Agents and tool calling", href: "/questions/ai-engineering?group=Agents+%26+tool+calling", detail: "How tool calling works." },
    { title: "AI Engineering: Production, latency and cost", href: "/questions/ai-engineering?group=Production,+latency+%26+cost", detail: "Includes getting reliable structured output." },
    { title: "AI Engineering: Practical exercises", href: "/questions/ai-engineering?group=Practical+exercises", detail: "Representative build exercises." },
  ],
  checked: "2026-11-28",
};

export default topic;
