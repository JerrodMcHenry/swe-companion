import type { Topic } from "../types";

const topic: Topic = {
  slug: "ai-evals",
  title: "AI evaluation",
  summary: "Error analysis, test sets, graders and regression testing for LLM features.",
  why: "LLM output varies and fails in ways normal tests miss, so teams need evaluations to know whether a change helped. Engineers who can build them are in demand, and interviewers ask how you would test an AI feature.",
  know: [
    "Product evals versus public model benchmarks",
    "Error analysis: logging traces, reading them and categorizing failures before automating anything",
    "Defining success criteria and building a test set that includes edge cases",
    "Code-based graders (assertions, exact match) versus LLM-as-judge graders, and checking a judge against human labels",
    "Regression testing so prompt or model changes do not break what used to work",
    "Offline evaluation before release versus online evaluation (A/B tests, user feedback) in production",
    "Measuring a RAG system: retrieval quality and answer quality separately",
  ],
  watch: ["hamel-eval-concepts", "hamel-error-analysis"],
  read: ["hamel-ai-product-evals", "claude-develop-tests", "eugeneyan-task-evals"],
  practice: ["anthropic-prompt-evaluations-course", "claude-cookbook-rag"],
  books: ["huyen-ai-engineering"],
  start: { watch: "hamel-eval-concepts", read: "hamel-ai-product-evals", practice: "anthropic-prompt-evaluations-course" },
  howToUse: "Hamel Husain's video and article cover the whole list, including A/B testing and evaluating RAG; Anthropic's page adds a method for success criteria and choosing graders, and Eugene Yan's article covers metrics per task. The evaluations course builds code-graded, model-graded and regression suites, and the RAG notebook measures retrieval; chapters 3 and 4 of the book go deeper.",
  interview: [
    { title: "AI Engineering: Evaluation", href: "/questions/ai-engineering?group=Evaluation", detail: "Evaluating before shipping, LLM judges and regression testing." },
    { title: "AI Engineering: RAG", href: "/questions/ai-engineering?group=RAG", detail: "Includes how to evaluate a RAG system." },
  ],
  checked: "2026-11-28",
};

export default topic;
