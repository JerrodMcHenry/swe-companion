# LP5 audit: frontend, AI, ML and data topics (2026-11-28)

Internal evidence record, not page copy. Scope: 34 topics whose resources live in `content/library/{frontend,ai,ml,data}.ts`. This is an automated review, not a human expert review. Every recommendation still needs qualified human review.

## Method

- **Reused:** the LP3 records (`lp3-frontend.md`, `lp3-ai.md`, `lp3-ml.md`, `lp3-data.md`) and `lp4-caption-pass.md`, all dated 2026-11-28. Each `know` item was compared with the coverage those records established. Where a record named a gap, I checked whether `howToUse` said so.
- **Re-checked today:** `ytmeta.py` on all 70 library videos and playlists in the four files. All are playable, every stored duration matches, and every playlist count it returned matches (StatQuest, A11ycasts and Karpathy counts come back empty from ytmeta and keep their earlier page-read values). I also curl-checked all 148 non-video URLs. 143 return 200. GreatFrontEnd (3 URLs) and the GitHub notebook page return 429, and the O'Reilly book page returns 403; all five behaved the same way in LP3.
- **New content checks:** curl and text extraction, WebFetch, the GitHub raw and API, and YouTube search-result scraping (`ys.py`) for the gap searches. I did not use a browser. No video was watched, and I sampled no captions: a direct `timedtext` fetch returned 0 bytes, as LP4 found. New videos are at level A/T only.

## Coverage by topic

A = Adequate, P = Partial, M = Material gap (fixed as stated). "Uncovered" lists the items the resources do not fully cover.

| Topic | Result | Uncovered / action |
|---|---|---|
| html-css | A | — |
| browser-dom | A | fetch and storage are in javascript.info Part 3, which howToUse names |
| react | A | React 19.2/19.3 are current per react.dev/versions (no 19.4 or 20); notes are accurate |
| state-data-fetching | P | Form validation detail: Managing State covers submission state but says nothing on validation (0 hits). Redux Toolkit is not taught; howToUse already says so |
| accessibility | A | — |
| frontend-testing | M → A | There was no hands-on component-test exercise on a runner. **Fix:** added the existing `full-stack-open` to practice and named part 5 "Testing React apps" (page check: vitest 16, userEvent 15, getByText 25 mentions) |
| web-performance | A | — |
| frontend-security | A | — |
| frontend-system-design | P | Design-system and component architecture are covered only by the GFE playbook chapters. Video gap resolved (below) |
| full-stack-apps | P | Logging and monitoring are thin: FSO part 11 has health checks and rollbacks only. Video gap resolved (below) |
| llm-fundamentals | A | — |
| prompting-structured-outputs | A | Refusals are confirmed in Claude's structured outputs page (refusal 7, stop_reason 5) |
| embeddings-rag | M → P | Index freshness and permissions are in no resource. **Fix:** howToUse now points to the RAG interview answer, which covers them (`ai-engineering.ts`, "How do you handle permissions and freshness…") |
| agents | A | — |
| ai-evals | A | — |
| ai-security | A | — |
| shipping-ai-apps | P | FastAPI streaming and timeouts are not on the linked tutorial page (StreamingResponse is in its advanced docs). Already disclosed |
| model-selection-fine-tuning | P | Batching strategies need the book (ch. 9). Already disclosed |
| ai-system-design | M → A | Only one source, a vendor-promoted mock. **Fix:** added an architecture talk and an engineering deep dive (below) |
| math-for-ml | A | Gradients come from the MML Vector Calculus chapter; howToUse names it |
| numpy-pandas, ml-fundamentals, deep-learning, mlops, ml-system-design | A | — |
| model-evaluation | P | Calibration is covered only by the scikit-learn reference. Disclosed |
| feature-engineering | P | Feature stores are covered in the MLOps topic. Disclosed |
| data-modeling, data-warehouses-dbt, streaming | A | — |
| data-pipelines-orchestration | P | Merge/upsert idempotency is not in the SDE articles (they cover delete-write only) |
| distributed-processing-spark | P | Salting is not covered in depth. Disclosed |
| data-quality | P | Quarantine patterns and cross-tool lineage. Disclosed |
| data-system-design | P | Cost, governance and personal data are covered only in the books. Disclosed |

Totals: 22 Adequate, 12 Partial, 0 remaining material gaps (3 found and fixed), 0 unable to verify at topic level.

## Gap resolutions

**Frontend system design video: added `meta-f8-new-facebook`, removed `noVideo`.**
- Searched YouTube for "frontend system design", "front end system design interview mock", "greatfrontend system design", "Yangshun Tay front end system design", "hello interview frontend system design", "frontend architecture conference talk" and "design system architecture talk React Conf".
- Interview-style results came only from small or course-selling channels: theSeniorDev, I Code It, Eric Tech, Shivam Bhalla, Akshay Saini (paid course), RoadsideCoder, Recro, Learnersbucket, WebForDevs and "Front-End Engineer" (2020). GreatFrontEnd and Hello Interview have no free frontend design videos. Exponent's typeahead mock is premium.
- Credible architecture talks I found:
  - **F8 2019 "Building the New Facebook.com with React, GraphQL and Relay"** (Meta Developers, WxPtYJRjLL0, 40:46, 2019-05-30, captions available).
  - virtual-scroller (Chrome Dev Summit 2018, 30:16). Not used: it covers a proposed HTML element that never shipped.
  - Airbnb design system (React Conf 2019, 33:32). Not used: it covers a single concern.
- F8 is at level A/T only: the description says how Facebook uses React, GraphQL, Relay and Suspense for facebook.com. Its likely content (code-splitting tiers, data-driven dependencies, Relay preloading, prefetch on hover) is corroborated only indirectly, by Meta's 2020 engineering post "Rebuilding our tech stack for the new Facebook.com" (Watkins and Hagigi). The library note therefore makes only the description-level claim, plus the "2019, Relay-specific, not an interview" caveat.
- **Needs a caption check** by the orchestrator. Not a start pick.

**Full-stack applications video: added `fcc-mern-2025`, removed `noVideo`.**
- Searched for "full stack open" (results were only reviews and unofficial walkthroughs, so there are no official FSO videos), freeCodeCamp full-stack courses, "react node postgres auth deploy 2025", Traversy MERN (2021 to 2022, Redux era) and frontend-backend explainers (mostly under 10 minutes, small channels).
- freeCodeCamp candidates:
  - **"MERN Stack Tutorial for Beginners with Deployment – 2025"** (Burak Orkmez, F9gB5b4jgOI, 3:34:55, 2025-06-10, 13 chapters). This is the one added.
  - PERN course (2020, 1:22:45). Dated, with no deployment.
  - "How to Deploy, Secure, and Automate Full-Stack Web Apps" (2026, 10:29:10, Vue/FastAPI on a VPS). VPS operations, not integration; too long.
- I checked the MERN course repo (burakorkmez/mern-thinkboard) and confirmed:
  - Express plus mongoose with `process.env.MONGO_URI` (dotenv)
  - CORS only outside production
  - Upstash rate limiting (`Redis.fromEnv()`)
  - Express serving the built React app in production
  - no auth and no tests
- The note discloses that it has no login, tests or CI, needs a MongoDB database and a free Upstash account, and that its description promotes the author's paid Udemy course.
- howToUse frames it as a watch-along alternative to FSO parts 2 and 3. Not a start pick: it is A/T only, and FSO remains the anchor.

**AI system design: added a talk and a deep dive.**
- Searched for "AI system design interview" (no results parsed), "LLM system design mock interview RAG" (DataInterview, sudoCODE, ShowOffer and others: coaching channels), Anthropic multi-agent research, OpenAI Build Hours, AI Engineer talks, and Eugene Yan and Chip Huyen talks.
- Added **`eugeneyan-llm-building-blocks-talk`** (AI Engineer Summit 2023, LzeC1AQ-U5o, 17:23). Its description lists the seven patterns, so it is the talk version of the start read; howToUse marks the two as alternatives.
- Added **`anthropic-multi-agent-research`** (Anthropic Engineering, 13 June 2025; /engineering/ URL redirects to /research/). Verified on the page:
  - headings: Architecture overview, Prompt engineering and evaluations, Effective evaluation of agents, Production reliability and engineering challenges
  - text on LLM-as-judge, resuming from where errors occurred plus checkpoints, and rainbow deployments
- Considered, not used:
  - Douwe Kiela, "RAG Agents in Prod: 10 Lessons" (AI Engineer 2025, 16:56). A Leadership Track talk; the official talk page lists five strategy chapters, not design.
  - "Lessons from building agents on the Claude Platform" (Claude, 2026-11-24). Product-specific.
  - OpenAI "Build Hour: Agentic Tool Calling" (55:14). Vendor API walkthrough.
  - "Lessons From A Year Building With LLMs" (AI Engineer 2024, 35:20). Duplicates the `applied-llms` article.
  - sudoCODE "System Design of ChatGPT" (26:15). A small channel.
- I found no free employer-official AI design interview video.

## Consolidation, currency and start picks

- **Removed `zhang-effective-agents-talk`** (used only by `agents`). It is A-only: its description is a speaker bio. It repeats the same "Building effective agents" material as the newer official `anthropic-more-effective-agents` (Oct 2025, chaptered).
- **New start:** `agents` now has `start.watch: anthropic-more-effective-agents`, the official and current video, whose chapters cover workflows versus agents, patterns and failure modes. Every other start pick is unchanged and still justified by the LP3 records.
- **Currency, material:** four Anthropic course repos call `claude-3-haiku-20240307`: `anthropic-api-fundamentals`, `anthropic-prompt-eng-tutorial` (MODEL_NAME), `anthropic-tool-use-course` and `anthropic-prompt-evaluations-course`. The Claude model deprecations page shows that model retired on 2026-04-20 (Haiku 3.5 retired 2026-02-19). The four notes now say to set a current model id. The Claude Cookbook notebooks (RAG, agent patterns, customer service) use current ids (`claude-sonnet-5-5`, `claude-haiku-5-5`, `claude-opus-5-5`), so their notes are unchanged.
- **Access and books:** no access label changed. The Partly free / Free with account labels match their notes. No book details changed: the O'Reilly page is still 403, and its details rest on the LP3 record.

## Contradictions with question sets (report only)

- `content/questions/ai-engineering.ts` line 129 cites "OWASP — LLM06:2025 Excessive Agency". The `ai-security` topic uses the 2026 list, in which Excessive Agency is LLM03. This was first flagged in LP3 and is still open.
- No other contradiction found. Spot checks found no FID-as-current claim in frontend-system-design.ts, consistent SCD type 2 and Kafka ordering answers in data-engineering.ts, and a temperature answer consistent with llm-fundamentals.

## Remaining limitations

- The three new videos are A/T only. The F8 talk's coverage beyond its description is unverified. Caption checks are needed for `meta-f8-new-facebook`, `fcc-mern-2025` and `eugeneyan-llm-building-blocks-talk`.
- The coverage classifications rely on the LP3 content checks. Apart from the pages named above, I did not re-read them today.
