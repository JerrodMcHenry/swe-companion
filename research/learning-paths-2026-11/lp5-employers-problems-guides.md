# LP5 — Employers, coding problems and Getting Hired guides

Checked 2026-11-28 with curl (browser User-Agent), the LeetCode GraphQL API, `ytmeta.py`, WebSearch and WebFetch. No browser was used. Automated checks only; this is not a human expert review. Prior records reused: `research/expansion-2026-11/roles.md`, `research/learning-paths-2026-11/specialties-and-languages.md`, `research/phase-e/employer-review.md`, `research/phase-e/resource-problem-review.md` (transcript-level video checks, 2026-11-27).

## A. Employer evidence

### Google: Infrastructure & Reliability (SRE) role — **added**

| Evidence | Type | Checked | What it shows |
|---|---|---|---|
| https://sre.google/careers/ | Official | 2026-11-28 | Google SRE careers page; links to Google's job search for "site reliability engineering". No interview guidance on the page. |
| https://www.google.com/about/careers/applications/jobs/results/?q=%22Site%20Reliability%20Engineering%22 | Official | 2026-11-28 | First two result pages: about 20 SRE individual-contributor and manager postings, including five "Software Engineer III, Site Reliability Engineering" postings; most others Staff or Senior. No early-career SRE posting seen. |
| https://www.google.com/about/careers/applications/jobs/results/88030169712730822-software-engineer-iii-site-reliability-engineering (US) and 104407930131882694 (Warsaw) | Official | 2026-11-28 | Minimum: bachelor's or equivalent practical experience and 2 years of software development. Preferred: 2 years designing, analyzing and troubleshooting large-scale distributed systems. Job text: "coding, algorithms, complexity analysis and large-scale system design" (Warsaw); triage and debug system issues, design reviews (US). In-person interviews in most instances. |
| https://research.google/pubs/interviewing-for-systems-design-skills/ | Official (Google Research; SREcon18 Asia, 2018) | 2026-11-28 | "All candidates for SRE positions at Google participate in one NALSD interview"; it assesses scalability, reliability and robustness, provisioning estimates and change management. |
| https://sre.google/workbook/non-abstract-design/ | Official | 2026-11-28 | Worked NALSD method. Does not mention interviews. |
| WebSearch "Google site reliability engineer interview official preparation" | — | 2026-11-28 | No current official Google SRE interview guide found; only third-party and promotional guides (not used). |

Decision: hiring evidence (current official postings) and preparation relevance (official 2018 description of NALSD; postings' coding, troubleshooting and system design wording) both support the association. Changes in `content/companies/google.ts`:
- `roles` + `infrastructure-reliability-engineer`; tagline mentions site reliability.
- `roleCategories` for the role: infra-reliability, system-design, coding, infra-linux, networking, behavioral. Kubernetes, CI/CD/IaC and cloud categories omitted: no Google SRE evidence mentions them (Google runs internal infrastructure); the general role page still lists them.
- Notes: infra-reliability (NALSD, dated 2018, "confirm current rounds with your recruiter"); infra-linux (postings prefer troubleshooting experience). Neither key is used by other Google roles, so the notes do not leak.
- "Other roles" detail item (2 years minimum, no early-career SRE posting seen, NALSD dated, no current guide). Caveat scoped to early-career SWE and points SRE readers to Other roles.
- Three sources added. `checked` left at 2026-11-27 because only the SRE evidence was re-checked; the new item carries its own date.
- Not claimed: a troubleshooting round (third-party only), that NALSD is still universal today, any early-career SRE hiring.

### Re-checks of documented limitations (no page changes)

| Limitation | Result 2026-11-28 |
|---|---|
| Amazon AI-assisted assessment scope | https://www.amazon.jobs/content/en/how-we-hire/university/sde-oa still describes the coding assessment (about 70 min), Workstyles and Work Simulation, public documentation allowed, no AI assistant mentioned. https://www.aboutamazon.com/news/workplace/artificial-intelligence-resume-jobs-hiring-amazon (22 Jan 2026) still says technical assessments include an interactive AI assistant. Existing wording ("ask your recruiter which version") remains correct. |
| Meta front-end evidence | metacareers.com returns HTTP 400 to curl and 404 to WebFetch (JS-only); not re-verified. WebSearch shows metacareers pages titled "Software Engineer, Front End" and "Front End Engineer" without dates; whether they are open, and their minimums, could not be confirmed. The page's "minimums unverified" wording stays. A browser check could update it. |
| Solutions Engineer / FDE interview evidence | WebSearch found no new official OpenAI, Anthropic or Google guide for FDE or solutions roles; only third-party guides. Google "Customer Engineer" line ("no Google interview guidance specific to these roles") unchanged. |

## B. Coding problems (`content/problems.ts`, 94 problems)

- LeetCode GraphQL (`questionFrontendId title difficulty isPaidOnly`) for all 94 slugs: 94/94 resolve, titles match exactly, difficulties match, none paid-only. 0 defects.
- Explanation videos: 81 (68 NeetCode, 9 NeetCodeIO, 4 Frederik Müller). `ytmeta.py`: 81/81 playable; every title names the exact problem (one retry after an SSL timeout: Counting Bits). Transcript checks from 2026-11-27 reused, not redone. 0 defects.
- Patterns: reviewed; none changed (Best Time to Buy and Sell Stock as sliding window and Generate Parentheses as backtracking follow NeetCode's grouping).
- Core designations: 25 general Core problems, 7 of them in Arrays & hashing (several near-duplicates). That inflated the "interview tomorrow" Core set against the LP1 rule (one transferable problem per major pattern). General priority lowered from Core to Important for 5: Longest Consecutive Sequence, Majority Element, Longest Palindrome, Valid Anagram (Arrays & hashing keeps Two Sum, Group Anagrams and Product of Array Except Self) and Insert Interval (a Merge Intervals variant; Merge Intervals stays Core). Now 20 Core. Employer priorities (`employers`) unchanged, so employer-filtered ordering is unaffected. No problems added or removed.

## C. Getting Hired guides (7)

Audience coverage: new grads (application strategy, resume structure, examples), career switchers (resume, application strategy, gap analysis example), experienced and laid-off engineers (resume section, offers), short on time (Performing in Interviews). Adequate; no new sections.

External resources before this batch (16 entries, 15 unique URLs, two of them videos): all return 200 except Meta students (400 to curl; JS-only, not verified). Content checked by text: Amazon university, Apple students, Google how-we-hire and interview tips ("Accomplished [X]" X-Y-Z, STAR), Google build-your-future, SimplifyJobs New-Grad-Positions (2026 new grad list), Haseeb Qureshi rules, Levels.fyi, TIH resume (ATS, keywords), MIT CAPD and Harvard resume pages (examples, action verbs). Videos: Google mock (Life at Google, 15:29, 2023) and Amazon SDE coding example (Inside Amazon, 14:30, 2021) playable, titles match.

Defect fixed: the Performing in Interviews link to TIH "coding-interview-techniques" no longer matches its note (the page is now about finding and optimizing solutions); repointed to https://www.techinterviewhandbook.org/coding-interview-cheatsheet/ ("Best practices before, during and after", with a checklist).

Short-on-time block: kept to priorities; "several weeks" line now says to keep the company or role page as the priority list and use the Resource Library only for weak topics. No learning-path links.

Added (3, Performing in Interviews):
| Resource | Verified |
|---|---|
| TIH — Coding interview rubrics, https://www.techinterviewhandbook.org/coding-interview-rubrics/ | Communication, problem solving, technical competency and testing criteria, each with strong-hire to strong-no-hire descriptions. Free, no account. |
| interviewing.io — Mock interview replays, https://interviewing.io/mocks | Public replay library; a sampled replay page shows the problem, video/transcript and interviewer feedback scores including communication, no login. Live mocks are paid (noted). |
| Aced Practice (formerly Pramp), https://www.aced.io/practice | pramp.com states sessions moved to Aced Practice in July 2024 and are "still free"; the FAQ says the tool is free, free users get monthly credits, members get unlimited; sessions listed for the current week. Free with account (noted). |

Removed: none.

## For the orchestrator (outside my files)
- `content/questions.ts` line 54 (DSA set): the TIH "coding-interview-techniques" note says "how to clarify, communicate and test"; that content is now at `/coding-interview-cheatsheet/`. Repoint or reword.
- Meta front-end posting minimums need a browser check.

## LP6 Meta front-end check (2026-11-28)

Method: Claude in Chrome, signed out, own tab, page text only (no forms, no logins, PDFs not opened).

| Check | URL | Finding |
|---|---|---|
| FEE initial prep page | https://www.metacareers.com/FEE-prep-initial (redirects to trailing slash) | Live. "The initial interview is a 60-minute conversation with an engineer"; "designed to assess your technical and behavioral skills". Topics and tools only in the downloadable guide (not opened). Matches meta.ts. |
| FEE full-loop prep page | https://www.metacareers.com/FEE-prep-onsite | Live. "at least three conversations with our engineers". No round types or lengths. |
| ML initial prep page | https://www.metacareers.com/ML-prep-initial/ | Live. "a 45-minute conversation with an engineer"; "designed to assess your technical skills". Matches meta.ts. |
| ML full-loop prep page | https://www.metacareers.com/ML-prep-onsite/ | Live. "up to six 45-minute conversations with our engineers". Matches meta.ts. |
| Job search `front end` | https://www.metacareers.com/jobsearch/?q=front%20end | 148 items, fuzzy matching; first page has no front-end-titled role (Design Engineer, Facebook; Software Engineer (Technical Leadership); hardware roles). |
| Job search `"front end engineer"` | https://www.metacareers.com/jobsearch/?q=%22front%20end%20engineer%22 | 133 items, 14 pages; page 1 has no Front End Engineer title. |
| Job search `frontend` | https://www.metacareers.com/jobsearch/?q=frontend | 77 items; page 1 has no front-end title (Production Engineer, ASIC, etc.). |
| Job search `"software engineer, front end"` | https://www.metacareers.com/jobsearch/?q=%22software%20engineer%2C%20front%20end%22 | 70 items, 7 pages; page 1: Software Engineer (Technical Leadership), Systems, Product, Product Engineering, Backend Applied AI. No "Front End" title. |
| Closest web posting | https://www.metacareers.com/jobs/1411303244365622/ (Software Engineer, Product, Tel Aviv, Web Journeys) | Senior technical-leadership role building Facebook mobile web; minimums state experience and "developing web applications or backend services" but no years or degree. Not a front-end-titled or entry-level posting. |

Limits: only page 1 of each search was read (search ranking is fuzzy, so later pages were not exhaustively checked). The FEE and ML PDF guides were not opened.

Conclusion: the official FEE and ML prep pages and their claims in `content/companies/meta.ts` are confirmed as of 28 Nov 2026. No Front End Engineer or "Software Engineer, Front End" posting was found, so front-end posting minimums remain unverified. `content/companies/meta.ts` was not changed: nothing contradicted it and the limitation is still there. `checked` stays 2026-11-27 because the other facts were not re-checked.
