# LP6 final product verification (2026-11-28)

Internal. Simulated checks in a desktop browser and headless Chrome; not real-user validation and not physical-device testing.

## Content corrections
- **Core problems:** Valid Anagram (frequency counting, the basic hashing technique) and Longest Consecutive Sequence (hash-set O(n) sequence detection, distinct from other Core problems) restored to Core. Majority Element (Boyer–Moore is niche; counting already taught), Longest Palindrome (same counting technique as Valid Anagram) and Insert Interval (Merge Intervals is the Core interval technique) stay Important. Core: 21. Employer priorities unchanged.
- **DevSecOps reconciliation:** `nana-devsecops` (nrhxNNH5lt0) was removed in LP4 and replaced by the OWASP DevSecOps Guideline; it is not in any content file. The LP5 caption pass re-sampled it from the LP4 record list, which caused the apparent inconsistency. The appsec-program topic's only video is the OWASP Security Champions talk; CI/CD security gates are covered in writing (OWASP DevSecOps Guideline, GitHub merge protection) and the topic states that no captioned video on CI gates was found.

## Defects found and fixed
1. Search had no ranking (first 12 matches in index order), so learning topics were often hidden ("Java" showed JavaScript questions; "Go" showed Google; "Distributed systems" showed Data Engineering). Fixed with a stable relevance sort (exact title, whole-word title, word-start title, then the rest) in `app/header.tsx`; placeholder now mentions topics.
2. Resource Library jump navigation had about 130 chips after LP3/LP4 (one per learning topic). Learning-topic chips replaced by one "Learning topics" chip; all sections kept.
3. Not-found page did not mention Learning Paths; link added.

## Search regression (real dialog, 33 queries)
All return relevant published pages, labelled by kind (Company, Role, Learning path, Learning topic, Questions, Problem, Getting Hired, Resource). Top result examples: Java → Java (Learning topic); C# → C# and .NET; Go → Go; Distributed systems → Distributed systems; Platform Engineer → Platform engineering; DevOps/SRE/Cloud Engineer → Infrastructure & Reliability role and path; AppSec → Application Security role; Firmware / Embedded Software Engineer → Embedded & Firmware role and path; Merge Intervals → the problem; Resume → Resume Preparation; Negotiation → Offers & Negotiation. iOS and Android lead with mobile questions, with the Mobile Engineer role in the results. No drafts or internal research indexed.

## Functional and accessibility checks
- Keyboard: 13 page types (home, Learning Paths, entry and advanced paths, topic, employer role, general role, question set, problems, Resource Library, Getting Hired, guide, 404): every Tab stop showed a visible outline.
- One h1 per page and an accessible name on every link, button, input and select across all 307 pages.
- Level switch links Entry-level ↔ Advanced with aria-current; choose-one alternatives render as links; question accordion toggles; question filter works; problems filter by pattern and difficulty updates rows and the URL; company filter works (Google: 28 rows); theme persists across navigation.
- Contrast pairs unchanged since LP4 (all ≥ 4.5:1 for text). Touch targets as measured in V1/LP2 (primary controls about 44 px). Not a WCAG conformance claim.

## Simulated user journeys (21)
Starting pages: homepage, Learning Paths, or search. "Steps" counts meaningful navigation actions.

| # | Scenario | Path through the site | Steps | Finding |
|---|---|---|---|---|
| 1 | New grad, general SWE | Learning Paths → Software Engineer (entry) → topic | 2 | Clear; language choice is one step |
| 2 | Career switcher → backend | Learning Paths → Backend (entry); Prepare by role → Backend | 2 | Clear; Getting Hired covers switchers |
| 3 | Java → financial services | Backend path → choose Java → Java topic; Types of employer → Enterprise & regulated | 2–3 | Java topic notes banks; Java self-test resource; no Java question set (by plan) |
| 4 | C# → enterprise | Backend path → C# and .NET; Enterprise page | 2–3 | As above |
| 5 | Frontend, React interview | Prepare by role → Frontend → React questions | 2 | Clear |
| 6 | Google SWE | Home → Google → categories, problems, official videos | 1–2 | Clear; evidence caveats visible |
| 7 | AI engineer, RAG and agents | Learning Paths → AI Engineer → Embeddings and RAG / Agents | 2 | Clear |
| 8 | Experienced, ML system design | Search "ML system design" → questions; ML advanced path → ML system design | 1–2 | Clear |
| 9 | FDE technical assessment | Prepare by role → FDE (general or OpenAI/Anthropic page) | 1–2 | Clear; experience expectations stated |
| 10 | Solutions demo | Solutions role → Demos group; topic Technical demos and POCs | 2 | Demo videos are representative, labelled |
| 11 | Quant dev, C++ | HRT/Jane Street page → C++ categories; C++ topic | 1–2 | Clear |
| 12 | Data engineer, SQL and pipelines | Data role → SQL; Data path → pipelines topic | 2 | Clear |
| 13 | DevOps, Kubernetes | Search "DevOps" → Infrastructure path → Kubernetes | 2 | Clear; cloud providers alternatives |
| 14 | AppSec, secure code review | Search "AppSec" → role → Code review group; topic | 2 | Clear; authorized-labs rule visible |
| 15 | Mobile, iOS vs Android | Learning Paths → Mobile → choose ecosystem | 2 | Clear |
| 16 | Embedded, C and RTOS | Learning Paths → Embedded → C programming / RTOS | 2 | Clear; hardware needs labelled |
| 17 | Video learner | Any topic → Watch first, Start here marked | 2 | Every topic has video |
| 18 | Reader | Any topic → Read, written start marked where clear | 2 | Every topic has written resources |
| 19 | No budget | Free labels on every resource; paid only optional books | — | Free route on every topic |
| 20 | Interview tomorrow | Home → company/role page → Core problems; Getting Hired → Short on time | 1–2 | Short-on-time block prioritises; doesn't push courses |
| 21 | Recently laid off | Getting Hired → Application strategy, Resume, Short on time | 1–2 | Adequate |

No material usability defect found beyond those fixed above. Simulated journeys are not user validation.

## External links (916 unique URLs)
870 reachable; 22 redirected to the intended page (Anthropic /engineering → /research, OWASP project pages, Google Cloud docs domain, Swift book "latest", MCP docs version path, fastprep slug changes, cppreference anchor dropped by redirect); 24 blocked to scripts (Meta ×7, LeetCode ×3, Citadel Securities ×2, HRT ×3, GreatFrontEnd ×3, O'Reilly ×2, CISA, Cloudflare, Nordic, Perplexity), previously checked in a browser or with WebFetch; 0 removed. Link availability is not technical accuracy.

## Employer evidence closeout
- Meta front end: FEE prep pages confirmed live (2026-11-28, browser); no front-end-titled postings found on page 1 of four searches; "minimums unverified" stays.
- Google SRE: role evidence (current postings) is separate from the dated 2018 NALSD guidance; notes say to confirm with the recruiter; no early-career claim.
- Amazon AI-assisted assessment scope, Solutions/FDE limitations: caveats unchanged.
