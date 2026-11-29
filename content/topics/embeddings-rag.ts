import type { Topic } from "../types";

const topic: Topic = {
  slug: "embeddings-rag",
  title: "Embeddings and RAG",
  summary: "Retrieval-augmented generation: embeddings, chunking, search and grounding.",
  why: "Much AI engineering work connects a model to an organization's own data. Retrieval-augmented generation (RAG) is the most common way to do it, and a frequent interview topic.",
  know: [
    "What an embedding is and how similarity search works",
    "Chunking documents, and choosing chunk size and overlap",
    "Vector, keyword (BM25) and hybrid search, and reranking",
    "Putting retrieved context into a prompt and asking for citations",
    "When RAG is the wrong tool: long context, fine-tuning or plain search",
    "Measuring retrieval quality and answer quality separately",
    "Keeping indexes fresh and respecting document permissions",
  ],
  watch: ["3b1b-transformers", "langchain-rag-from-scratch"],
  read: ["anthropic-contextual-retrieval", "hf-advanced-rag"],
  practice: ["hf-faiss-semantic-search", "claude-cookbook-rag"],
  books: ["huyen-ai-engineering"],
  start: { watch: "3b1b-transformers", read: "anthropic-contextual-retrieval", practice: "hf-faiss-semantic-search" },
  howToUse: "3Blue1Brown explains what embeddings are; the RAG From Scratch playlist and both articles cover retrieval pipelines. Retrieval evaluation is covered by the Claude notebook; index freshness and document permissions are not covered in depth by any of these resources; the RAG interview questions give the expected answer (permission metadata on each chunk, filtering before retrieval, incremental re-indexing).",
  interview: [
    { title: "AI Engineering: RAG", href: "/questions/ai-engineering?group=RAG", detail: "Chunking, hybrid search, reranking, grounding and evaluation." },
    { title: "AI Engineering: LLM fundamentals", href: "/questions/ai-engineering?group=LLM+fundamentals", detail: "Tokens, embeddings, context windows and sampling." },
    { title: "AI Engineering: Practical exercises", href: "/questions/ai-engineering?group=Practical+exercises", detail: "Representative build exercises." },
  ],
  checked: "2026-11-28",
};

export default topic;
