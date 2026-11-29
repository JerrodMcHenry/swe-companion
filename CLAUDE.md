# SWE Companion

A curated engineering career reference. It helps engineers develop relevant technical competence, prepare for interviews and secure employment: it points them to the best existing videos, reading and practice for what they need to learn, and to the interview questions and answers, coding problems, company-specific preparation and free resources for their target employer and role, without searching dozens of sites.

Four sections: **Learning Paths** (optional suggested sequences of technical topics for each engineering career), **Interview Prep**, **Resource Library** and **Getting Hired**. Interview Prep stands on its own: someone with an interview tomorrow never needs Learning Paths.

**It is not a school, apprenticeship, bootcamp, course or learning management system.** Learning Paths suggest an order of topics; they are not mandatory curricula. There are no stages, locked content, prerequisites, progress tracking, completion percentages, quizzes, certificates, schedules or original lessons, and users can skip any topic. Success is measured by how quickly a user finds what they need, never by the number of pages, topics, questions, resources or features.

## Mission (permanent)

SWE Companion exists to help engineers get jobs and get paid. SWE Companion exists to help engineers get hired, earn a living and build better futures for themselves and their families. Much of what candidates need already exists across career pages, repositories, interview reports, articles, videos and practice platforms; our job is to consolidate, verify, prioritize and simplify it so engineers immediately understand which roles they can target, what they need to learn and where to learn it, what employers expect, which questions and problems to prepare, which resources are worth their time, and how to get interviews, perform well and secure employment. We curate the world's best existing engineering education and interview preparation; we do not recreate it or try to teach everything about engineering.

Permanent principles: **accuracy, relevance, accessibility and simplicity.** Prioritize accuracy over quantity, usefulness over features and employment outcomes over engagement. Never optimize for time spent in the app; the best outcome is a user who no longer needs it because they got the job. Never promise exact interview questions, interviews or employment, never claim that completing a learning path leads to a job or that the app improves employment outcomes without evidence, and never imply employer or educator affiliation or endorsement. Advanced learning complements professional experience; it never substitutes for it.

## Roles

- **Product owner (user):** final decision-maker; approves direction and every batch of work.
- **ChatGPT:** researcher, product architect, reviewer.
- **Claude:** senior engineer; implements approved work only. Never expand scope independently. Stop and ask when a substantial architectural decision or product ambiguity arises.

## Scope

Fourteen engineering careers and twenty employer targets (fourteen companies and six employer types). The ten original roles below, plus four approved specialties (each with Learning Paths and General preparation, no individual employer pages yet): Infrastructure & Reliability Engineer (shared foundations of DevOps, Platform, Site Reliability and Cloud engineering, with role-specific emphasis in one path, not four duplicated paths), Application Security Engineer (software and application security, not all of cybersecurity), Mobile Engineer (iOS, Android or cross-platform as alternatives) and Embedded & Firmware Engineer (C/C++, hardware, memory, real-time systems, debugging). QA/SDET stays within testing and automation topics; do not present that as dedicated SDET preparation. Do not add careers, individual companies, features or navigation sections without explicit approval. Add questions or resources only to fill a genuine, documented preparation gap. Employer types (startups, growth-stage, AI-focused, established tech, enterprise and regulated industries such as banks, fintech, insurers and healthcare, and General preparation for any employer including small and midsize businesses) may offer general preparation for representative roles; label it as general preparation, never as verified openings. Individual companies list only roles with hiring evidence.

## Simplicity requirements (permanent)

Think of the app as a modern, curated engineering reference: an interview cheat sheet plus suggested learning paths. Less is more.

- Every page gives immediate value: no introductions about preparing before the preparation, no objectives, prerequisites, mastery criteria, stages or long prose.
- Relevant interview material is reachable within two clicks of the homepage, and the user understands what to do without reading instructions.
- Every visible element serves a purpose. If something does not help the user prepare, remove it or move it into one expandable secondary section.
- One list per page where possible; no redundant sidebars, duplicate resource lists or intermediate pages.
- Select the strongest resources and eliminate redundant alternatives; do not grow the resource catalog or the question bank by default.

## Product

- Navigation: **Interview Prep** (homepage: search, companies and employer types, topics), **Learning Paths**, **Resource Library**, **Getting Hired**. The homepage stays interview-first, with one line pointing to Learning Paths.
- Learning Paths (`/learn`): careers with an Entry-level and an Advanced path. A path is an ordered list of shared topics, each with one line on why it matters for that career; the order is a suggestion. A career appears only when a path is published (not a draft, every topic written); drafts are visible in `npm run dev` only. Topic pages (`/learn/topics/<slug>`): why it matters, what you need to know, Watch, Read, Practice, optional Books and courses, and Interview preparation links into existing question groups and problems. A topic marks a "Start here" resource only where one is clearly the best place to begin (`start`), and says in `howToUse` how its resources relate to what you need to know; resources are alternatives, not assignments. A path step can offer alternatives (`choose`, such as one backend language): users pick one, never all. Empty optional sections are omitted.
- Employers, grouped on the homepage: Big Tech (Google, Amazon, Meta, Apple, Microsoft, Netflix), AI Companies (OpenAI, Anthropic, Perplexity), Quantitative Trading (Jane Street, Citadel Securities, Hudson River Trading, Jump Trading, Optiver) and Types of Employer (early-stage, AI-focused, growth-stage, established tech, enterprise, General preparation). Roles: Software Engineer, Backend Engineer, Frontend Engineer (incl. Front End, UI and Web Engineer), Full-Stack Engineer, Data Engineer (incl. Analytics and Data Platform Engineer), Machine Learning Engineer (incl. Software Engineer, Machine Learning; not research scientist), AI Engineer (incl. Applied AI Engineer), Forward Deployed Engineer (incl. Forward Deployed Software Engineer), Solutions Engineer (incl. Solutions Architect, Sales Engineer, Solutions Consultant, Customer Engineer and Applied AI Architect; responsibilities, not a universal pre-sales versus post-sales split, distinguish it from FDE) and Quantitative Developer (incl. Algorithm Developer where it is an engineering title, C++ / Trading Systems / Low-Latency Engineer; not quantitative trading or research). Specialties (General preparation and Learning Paths only): Infrastructure & Reliability Engineer (incl. DevOps, Platform, Site Reliability and Cloud Engineer), Application Security Engineer, Mobile Engineer (incl. iOS, Android, React Native and Flutter developers) and Embedded & Firmware Engineer. QA/SDET is not a separate role. Equivalent titles live in `roles` (`also`) so search finds them. Each employer lists only the roles with hiring evidence there (`Company.roles`); only those company–role pages are generated. Users can prepare by company, by role (homepage “Prepare by role”, which links to the General preparation page for that role) or by topic.
- Targeted preparation: a company–role page must tell the user what to focus on. Link categories to the specific group of a shared question set (`?group=`) rather than a whole generic bank; never copy questions per employer. Show a one-line eligibility note (`levels`) when reviewed postings materially limit who can apply, phrased by evidence ("of the postings reviewed…"), never as a categorical rule.
- Company pages: neutral monogram or icon, name, role selector, then only the preparation categories relevant to that company and role, each linking directly to a question set, the employer's problem selection or a guide, with an employer-specific line where evidence supports one. A company's own role list (`roleCategories`) applies where the role changes the interview; otherwise role skills are appended and marked. One compact line of official preparation links. Process, policies, timelines, eligibility, evidence and sources live in one collapsed section.
- Question pages: single column with the title, a compact list of the best external resources, then the questions with expandable answers, a filter and group chips, and expand/collapse all. Answers are concise, accurate and speakable (line breaks in an answer render as a short checklist, used sparingly); code and follow-ups only when they add value; the supporting source sits discreetly inside the expanded answer.
- Coding problems: select company, pattern and difficulty; problems appear in preparation-priority order with name, pattern, difficulty, a solve link and an explanation link only when it explains that exact problem. Selecting a pattern shows its best explanation. No other filters, labels or instructions.
- Resource Library: a plain directory by topic (interview topics, then learning topics), each resource listed once. Getting Hired: actionable steps, questions and mistakes; long worked examples are collapsed.
- Static only. No backend, database, accounts, progress tracking, gamification, AI features, coding environments, analytics, embedded video players, YouTube API, video hosting or extra dependencies. Videos are direct external links, never embedded, downloaded or autoplayed. The theme preference is the only thing stored in the browser.

## Evidence standards

- `research/` (R1–R6 and batch notes) is the internal evidence base; pages show conclusions, not research reports.
- Label claims Official, Candidate-reported, Third-party, Editorial or Varies. Never fabricate employer-specific questions, question frequency, formats, hiring requirements, verification dates or resource availability. Leave a field empty rather than guess.
- Problems are representative practice chosen by pattern unless a documented candidate report names the exact problem for that employer; say which clearly. Never suggest that a number of solved problems guarantees an offer.
- Postings establish eligibility and job expectations, not interview content. Absence of evidence is not proof a format is never used. Interview processes change: tell users to confirm with their recruiter.

## Content strategy: curator, not course creator (permanent)

- Interview Prep links the best existing free interview-prep resources (Tech Interview Handbook, NeetCode, Grind 75, Hello Interview free content, System Design Primer, Awesome Low-Level Design, Refactoring.Guru, DevInterview, official employer preparation pages, focused articles and videos) and stays focused: no comprehensive courses in employer or interview pages. Learning Paths may recommend courses, playlists, lectures and books, naming the relevant sections when the whole course is unnecessary.
- Free first: every learning topic must have a viable free route. Optional paid books, courses and platforms are allowed when they add real value, labelled Free, Free with account, Partly free or Paid. Never use affiliate or tracking links. Verify book titles, authors, editions and chapters before publishing; omit any detail that cannot be confirmed.
- Video curation is a permanent publication requirement: every learning topic has at least one credible, directly relevant free video, or a documented reason why none qualifies (`noVideo`). Prefer one to three exceptional videos over a long list; distinguish videos, playlists and courses; never select by popularity alone; never fabricate titles, durations, timestamps or coverage. Record what was verified (availability, topic relevance, captions sampled, content reviewed) in `research/`; none of it is human expert review.
- Do not write tutorials, lessons or long explanations; answers are as long as needed and no longer.
- Select questions for interview relevance; remove redundant, overly academic or unnecessarily advanced ones. No arbitrary counts.
- Link exact sections, problems and videos. Verify the linked content, not just the HTTP status, and disclose accounts, paid sections and version caveats.

## Architecture

Next.js (App Router) + TypeScript static export (`output: "export"`). Content is data; pages render it.

| Content | File(s) | Pages |
|---|---|---|
| Types | `content/types.ts` | — |
| Question sets | `content/questions.ts` (metadata, resources, checks) + `content/questions/<slug>.ts` | `/questions`, `/questions/[slug]` (`?group=`, `#q<n>`) |
| Problems and patterns | `content/problems.ts` | `/problems` (`?company= &pattern= &difficulty=`) |
| Employers | `content/companies.ts` (list, category catalogue, role additions, checks) + `content/companies/<slug>.ts` | `/companies/[slug]` (Software Engineer), `/companies/[slug]/[role]` |
| Featured resources | `content/resources.ts` | `/resources` (also lists every question set's resources, learning topic resources and official employer pages) |
| Learning resources | `content/library.ts` merging `content/library/<subject>.ts` (one record per video, article, exercise, book or course, referenced by id) | shown on topic pages, question pages that reference them, and `/resources` |
| Learning topics | `content/topics/<slug>.ts`, listed in `content/learning.ts` | `/learn/topics/[slug]` |
| Careers and paths | `content/learning.ts` (careers, Entry-level and Advanced paths, checks) | `/learn`, `/learn/<career>`, `/learn/<career>/advanced` (one optional catch-all route) |
| Getting Hired guides | `content/career-guides.ts` + `content/career-guides/<slug>.ts` | `/getting-hired`, `/getting-hired/[slug]` |
| Search index | `app/search-index.json/route.ts` | `/search-index.json` (built statically) |

Build-time checks (in the list files) reject duplicate questions or slugs, empty sets, unknown patterns, category links to missing question sets, groups or guides, notes for unused categories, problem selections for unknown employers, and more than four facts per employer. `content/learning.ts` also rejects duplicate topics or careers, unknown resource ids, unused library entries, library URLs copied elsewhere, videos without a verified duration, playlists without a video count, topics without a video (unless `noVideo` explains why), without a free route or missing a required section, interview links that do not resolve, tracking links, and published paths that are empty or use unwritten topics. Adding content should need no application code changes.

## Code rules

- Keep the codebase small and navigable: few files and dependencies, clear names, straightforward data flow; no speculative abstractions. Client components only where interaction requires it (header, search, question list, problem table).
- Reuse existing types and pages. A new field, file, dependency or abstraction needs a reason the existing structures cannot serve.
- `npm run build` (which type-checks and runs all content checks) must pass. Long code must never cause page-level horizontal overflow; check 390px mobile widths, light and dark themes and keyboard access for UI changes.

## Design

Match the approved prototype: a modern developer-tool aesthetic (Linear, Raycast, Vercel), neutral colours with one restrained accent, minimal borders, compact readable layouts, neutral monograms instead of company logos (no brand owner has licensed its logo for this use; see `research/phase-e/brand-review.md` before ever adding one), light and dark themes, responsive desktop and mobile layouts (bottom tab bar on mobile). Avoid educational-dashboard styling, excess cards, badges and decoration. Styles live in `app/globals.css`.

## Maintenance and review

Follow `research/phase-e/maintenance-policy.md`: AI-interview policies and AI-company details every 3 months, employer processes and resources every 6 months, stable technical answers every 12 months, links before every release. Learning resources follow the same policy: AI tooling and AI-company videos every 3 months, fast-moving technologies (frontend frameworks, cloud, Kubernetes, AI) every 6 months, stable computer science topics every 12 months; when a resource disappears or goes stale, replace it with a verified alternative or remove it (a topic may document `noVideo` rather than keep a weak video). Content review records live in `research/phase-e/` and `research/learning-paths-2026-11/`. Automated or AI review is never described as human expert review; every answer still needs qualified human review. Users must be told SWE Companion is independent and not affiliated with or endorsed by the employers or educators listed.

## Git

The product owner exclusively controls staging, commits and pushes. Only read-only git commands (`status`, `log`, `diff`, `show`, `branch`) are allowed. Never run `add`, `commit`, `push`, `reset`, `checkout`, `switch`, `stash`, `restore`, `rebase`, `merge` or `rm`, or rewrite history, without explicit authorization.

## Release status

Development complete (LP6, 2026-11-28). Restricted beta and public release depend on the checklists in `research/phase-e/beta-readiness.md`, `research/release/` and `research/human-review/`. Scope is frozen: only correct defects or narrowly scoped issues.

## Reporting

After each batch, report what changed, what was removed and retained, content and link verification, build and browser checks, remaining limitations, the file structure where relevant and a suggested commit message. Never claim checks that were not performed. Stop and wait for review.
