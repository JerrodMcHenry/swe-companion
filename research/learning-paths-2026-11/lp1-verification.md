# LP1 verification: transcript sampling, channel ownership, TIH trie page

Compiled 2026-11-28. Internal evidence only; nothing here is in the product. Metadata (title, channel, duration, upload date, playability) was verified earlier and is not repeated.

## Method

- **C (transcript sampling).** Used the method in `videos-foundations-backend.md` (C bullet). In a new Chrome tab (Claude in Chrome), each watch page was loaded, the player muted, English captions turned on through the player, and the player's own `timedtext` request (from `performance.getEntriesByType('resource')`) was re-fetched as `fmt=json3` in the page. Pre-roll ads were skipped or waited out. Only transcripts whose `v=` matched the video were kept (no ad transcript was captured). For each video I read the opening, one passage from the middle (plus the closing for the official videos) and counted topic terms over the whole transcript (case-insensitive substring counts, so `sort` also matches `sorted`, `set` also matches `subset`). **No video was watched in full.** C means the caption transcript supports the coverage claim; it is not expert review.
- Caption kinds: NeetCode 1–5 and Amazon 8–10 auto (ASR); Google 6–7 uploaded (manual) English captions.
- No row is human expert review.

## A. Transcript sampling

| # | Video | Level | Opening (paraphrase) | Middle passage | Term counts | Verdict |
|---|---|---|---|---|---|---|
| 1 | oobqoCJlHA0 NeetCode, Implement Trie (Prefix Tree), LC 208 | C | Introduces "implement try aka a prefix tree"; uses: autocomplete, spell checker; three functions to fill in. | Explains node reuse, then why `startsWith` is efficient compared with scanning a list of a million words. | trie/try/tree 40, insert 29, prefix 20, children 15, end of word 14, search 14 | Yes: exactly LC 208. |
| 2 | 44H3cEC2fFM NeetCode, Merge Intervals, LC 56 | C | "today let's solve merge intervals"; intervals have start/end; merge overlapping ones. | Number-line drawing; "we just sort and then we merge"; O(n log n) because of sorting. | interval 64, start 25, overlap 20, merge 17, sort 15, end 15 | Yes: exactly LC 56. |
| 3 | IlEsdxuD4lY NeetCode, Unique Paths, LC 62 | C | Unique paths as a DP problem; m×n grid, start top-left, move only right or down. | Fills the bottom row with 1s, then computes each row from the one below. | right 61, row 30, down 19, path 11, bottom 11, grid 7, dynamic programming 4 | Yes: exactly LC 62. |
| 4 | IsvocB5BJhw NeetCode, Partition Equal Subset Sum, LC 416 | C | Partition into two subsets with equal sum, i.e. find one subset equal to half the total. | Builds the set of every reachable sum and checks whether the target is in it. | sum 38, target 26, set 25 (incl. "subset"), subset 9, partition 8, dynamic programming 2 | Yes: exactly LC 416. Page title now reads "…- Dynamic Programming - Leetcode 416 - Python". |
| 5 | Ua0GhsJSlWM NeetCode, Longest Common Subsequence, LC 1143 | C | LCS as "one of the most popular dynamic programming problems"; two strings, return LCS length. | Initialises a 2D matrix with zeros for empty substrings; moves right/down taking the max. | character 45, common 23, subsequence 21, grid/matrix/table 16, diagonal 14, dynamic programming 14 | Yes: exactly LC 1143. |
| 6 | 21pmwl0hrME Life at Google, Mock Coding Interview (Google India) | C | Two Google SWEs introduce themselves; one gives the other a coding problem to solve aloud. | Problem: find a pair summing to a target. Sorted collection → two pointers; interviewer removes the sorted assumption → sort (O(n log n)) → hash set of complements (linear). | array/list 27, hash/map/set 27, sort 9, interviewer 9, test 6, hash 6 | Yes: a real mock coding interview (two-sum variant) with a closing recap: clarify, think aloud, start simple then improve, dry-run, test edge cases (empty collection). Problem shared in a Google Doc. |
| 7 | S1DvEdR0iUo Life at Google, Mock System Design Interview (Google India) | C | Candidate is an engineering manager (2+ years at Google); interviewer is a staff SWE with ~17 years in distributed systems/data engineering. | Problem: from a song-listen API, report top songs/albums by user, country, day/month/year. Discussion is a batch data pipeline on HDFS (enrichment with song/album metadata). | api 24, design 17, hdfs 11, event 11, batch 10, scale 10, requirement 3, pipeline 3 | Yes, it is a system design mock, but aimed at **experienced engineers** (EM candidate) and **data-engineering flavoured**. It says **nothing** about levels, new grads or whether system design is asked of new grads (0 hits for new grad/graduate/entry/junior/L3–L5). |
| 8 | UQrTMxouDUY Inside Amazon, STAR Method | C | Senior manager of talent acquisition at Amazon (≈9 years interviewing): Amazon asks behavioral, not hypothetical, questions. | Worked STAR example: action = three steps, e.g. a weekly customer-feedback mechanism, survey translated into 10 languages. | star 11, action 9, result 6, situation 5, task 5, behavioral 3, leadership 1 | Yes: explains STAR for Amazon behavioral questions; closes with "quantifiable data", notes allowed, link to the Interviewing at Amazon prep guide. Leadership Principles barely mentioned. |
| 9 | yKz2kPip4sg Inside Amazon, SDE Interview Coding Example | C | Amazon SDE (Kindle Direct Publishing) gives coding-interview tips through an example exercise. | **Guidance walkthrough, not a live candidate**: the SDE reads and solves a custom problem: a 2D 0/1 time series of robot positions; return whether it is valid (each robot moves at most one index per step). Covers clarifying questions, working solution first then optimise, complexity. | code 17, complexity 10, test 8, clarif 7, interviewer 3, candidate 0 | Yes as guidance. Problem is Amazon's own example, not a LeetCode problem. Mentions the "LiveCode" text editor (no compile/run, ~25 minutes); tool may have changed, so confirm with recruiter. |
| 10 | 8Myx-vy0csM Working at Microsoft, Technical Interviews (2020) | C | Microsoft SWE and university recruiter: what to expect in a technical interview, STAR, then a mock. | Mock: "given a string… determine if it is a palindrome"; clarifies empty string, writes code, optimises a repeated call. | star/situation/task/action/result 26, technical 9, code 9, palindrome 8, whiteboard 1, in person 1 | Yes: student/new-grad technical interview prep with a mock. **Outdated**: says interviews are "in person or over the phone", final round 2–5 × 45-min interviews in one day, "practice whiteboarding". Microsoft's current student-interviewing page states "All our interviews are virtual." |

## B. Channel ownership

| Channel (handle) | Verdict | Evidence URL | What it shows |
|---|---|---|---|
| Life at Google (@LifeatGoogle, channel UCWIzrKzN4KY6BPU8hsk880Q) | **Owned by Google** | https://www.google.com/about/careers/applications/ | Google Careers "Follow Life at Google on" links to youtube.com/lifeatgoogle, which resolves (canonical) to channel UCWIzrKzN4KY6BPU8hsk880Q; both mock videos' channelId matches. |
| Inside Amazon (@insideamazonvideos) | **Owned by Amazon** | https://www.amazon.jobs/content/en/how-we-hire/sde-ii-interview-prep (301 → https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/software-development-engineer-ii) | Amazon's official SDE II Interview Prep page links "Video: What is Amazon assessing?" in playlist PL9JNmYfQa0bjNaqTlDQwECjsu78k2FwKC, which is "by Inside Amazon". Channel About links only Amazon properties: amazon.jobs (tracked `cmpid=SM_YT…`), linkedin.com/showcase/amazon-careers, instagram.com/InsideAmazon (the same Instagram the amazon.jobs footer links). |
| Working at Microsoft (@WorkingAtMicrosoft) | **Owned by Microsoft** | https://careers.microsoft.com/v2/global/en/hiring-tips/student-interviewing | Microsoft Careers' student-interviewing page links 8Myx-vy0csM ("tips… from Daisy, Software Engineer, and Ellen, University Recruiter"). Channel About links only careers.microsoft.com (`WT.tsrc=YouTube`), Microsoft LinkedIn, instagram.com/microsoftlife, facebook.com/microsoftcareers. |

Notes: no verification badge was detected on the Microsoft channel (not decisive). careers.microsoft.com home and amazon.jobs home do not link YouTube in their footers; aboutamazon.com links a different channel (youtube.com/amazonnews).

## C. Tech Interview Handbook trie page

| URL | Exists | Coverage | Free? |
|---|---|---|---|
| https://www.techinterviewhandbook.org/algorithms/trie/ | Yes ("Trie cheatsheet for coding interviews") | Intro, learning resources, time complexity (O(m)), corner cases (empty trie, empty string), techniques (preprocess word list into a trie), essential question Implement Trie (Prefix Tree), recommended Add and Search Word, Word Break, Word Search II | Yes, readable without account or paywall. Its "Recommended courses" section promotes paid courses (AlgoMonster, Grokking, Udemy) with affiliate links. |

Quote: "Tries are special trees (prefix trees) that make searching and storing strings more efficient." (Tech Interview Handbook)

## Limitations

- Transcripts are auto or uploaded captions; ASR errors exist (e.g. "try" for trie, "town acquisition" for talent acquisition, "life code" for LiveCode). Only openings, one or two middle passages, closings and term counts were read.
- The TIH page was read through WebFetch (page-to-markdown summary), not in a browser.
- Interview processes change. Video 9's tooling and video 10's in-person/whiteboard format should be framed as possibly outdated; tell users to confirm with their recruiter.

## What was published in LP1 (2026-11-28)

- Problems added (LeetCode GraphQL, 2026-11-28: title, number, difficulty, `isPaidOnly: false`): Implement Trie (208, Medium, Important, new pattern "Tries"), Merge Intervals (56, Medium, Core), Unique Paths (62, Medium, Important), Partition Equal Subset Sum (416, Medium, Important), Longest Common Subsequence (1143, Medium, Optional). No employer selections were added (no employer evidence gathered). Total problems: 94.
- General priority raised to Core so every major pattern has one Core problem: Valid Parentheses (stack), Binary Search, Reverse Linked List, House Robber (DP). Employer-specific priorities unchanged. Core = transferable pattern to practise first, never a prediction of employer questions (stated on the page).
- Official videos added with the caveats above: Google mock coding and mock system design (labelled experienced-level), Amazon SDE coding example (labelled guidance) and STAR, Microsoft technical interviews (labelled outdated on format). Google mock coding and Amazon SDE coding example are also listed in Performing in Interviews (intentional cross-listing; Resource Library de-duplicates by URL).
- Not done: no free peer mock-interview platform was verified, so the unlinked "peer platform" wording was changed to "a friend or a peer".
