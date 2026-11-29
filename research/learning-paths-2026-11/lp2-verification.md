# LP2 verification: representative learning topics (2026-11-28)

Internal. Published topics: Databases and SQL, Distributed systems, Embeddings and RAG. All resources live once in `content/library.ts`.

## Videos (all free; metadata re-checked with `ytmeta.py` on 2026-11-28)

| Topic | Video | Channel | Duration / size | Uploaded | Level reached |
|---|---|---|---|---|---|
| Databases and SQL | CS50 SQL, Lecture 0: Querying | CS50 | 1:19:13 | 2023-10-01 | C (captions sampled; videos-foundations-backend.md) |
| Databases and SQL | CS50 SQL, Lecture 5: Optimizing | CS50 | 1:28:52 | 2023-10-01 | C |
| Databases and SQL | Transactions: myths, surprises and opportunities | Strange Loop Conference | 41:08 | 2015-09-27 | C |
| Distributed systems | Distributed Systems 1.1: Introduction | Martin Kleppmann | 14:35 | 2020-10-28 | C |
| Distributed systems | Distributed Systems lecture series | Martin Kleppmann | 23 videos | 2020–2021 | A + T (all 23 titles) |
| Distributed systems | Try again (re:Invent 2024, ARC403) | AWS Events | 58:59 | 2024-12-06 | A + T |
| Embeddings and RAG | Transformers, the tech behind LLMs (chapter "Word embeddings" at 12:27 in the description) | 3Blue1Brown | 27:14 | 2024-04-01 | A + T |
| Embeddings and RAG | RAG From Scratch | LangChain | 15 videos | 2024 | A + T |

A = availability and metadata; T = topic from description or chapters; C = auto-caption transcript sampled (opening, a middle passage, topic-term counts). No video was watched in full. None of this is human expert review.

## Written, practice and books (fetched 2026-11-28; promised content found on the page)

All returned HTTP 200 with the expected content, except LeetCode SQL 50 (403 to scripts; verified in a browser in Phase E). DDIA 2nd edition: Martin Kleppmann's site states the 2nd edition, co-authored with Chris Riccomini, appeared in 2026; chapter numbers are not published on the page and are omitted. AI Engineering (Chip Huyen): chapter 6 "RAG and Agents" confirmed in the book repository's ToC.md. *Understanding Distributed Systems* was dropped (edition not confirmed).

## Video coverage

Every published topic has 2–3 credible free videos; no `noVideo` exceptions yet. Gaps recorded during research (no credible free video found) are listed in the three `videos-*.md` records and must be rechecked when those topics are written in LP3.

## Interface checks

Build-time checks pass (see `content/learning.ts`). Keyboard: every Tab stop on `/learn` and the three topic pages showed a visible outline. No horizontal overflow on 171 pages at 320, 390, 768 and 1024 px.
