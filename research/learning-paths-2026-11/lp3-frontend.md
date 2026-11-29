# LP3 verification record: frontend topics

Date: 2026-11-28. Internal evidence record, not page copy. Group: frontend. Library file: `content/library/frontend.ts`. Topics: `content/topics/{html-css, browser-dom, react, state-data-fetching, accessibility, frontend-testing, web-performance, frontend-security, frontend-system-design, full-stack-apps}.ts`.

No human expert review has happened. Every recommendation still needs qualified human review before release.

## Method

- **Videos and playlists:** `ytmeta.py` was run on every video and playlist (title, channel, duration, upload date, playable, captions, description, chapters). Durations were copied from it. Levels: **A** = metadata verified; **T** = topic verified from the description or chapters (or, for React Conf, the official react.dev recap cited in `videos-systems-infra-frontend-data.md`); **C** = captions sampled.
- **C method:** Claude in Chrome, in a new tab of my own (closed afterwards; other tabs were not touched). The video was loaded muted, the player's English caption button was turned on, the player's own `timedtext` request was re-read as json3 in the page, and `v=` was checked against the video. One ad was playing on the CSP talk; the transcript was read only after the ad ended and `v=` matched. I recorded the opening, a passage from the middle and term counts. No video was watched in full. C means the auto-caption transcript supports the coverage claim, not that the content is technically accurate.
- **Web pages:** curl with a browser User-Agent and text extraction, counting the promised terms in the page text (**Content**). JS-only pages (courses.mooc.fi, greatfrontend.com, which returns 429 to curl) were read in the Chrome tab, signed out. WebFetch was used for the Full Stack Open home page, part 0 general info, The Odin Project path page and Next.js Learn.
- **YouTube search:** for gaps I scraped YouTube search result pages (titles and channels only) and ran ytmeta on the plausible candidates.
- **Reuse:** `hallie-event-loop` (defined in `languages.ts`) is reused by id. These URLs already appear in `content/questions.ts`, `content/questions/*.ts` or `content/resources.ts` and are reused as library records (the Resource Library de-duplicates by URL): MDN How browsers work, javascript.info Event delegation, react.dev You Might Not Need an Effect, WAI APG Patterns, WAI Easy Checks, Testing Library Guiding Principles, Playwright Best Practices, web.dev Web Vitals, DevTools Analyze runtime performance, OWASP XSS Prevention, GreatFrontEnd playbook, GreatFrontEnd News Feed and 12factor Config. No URL is defined twice in `content/library/`.
- **Shared id:** `full-stack-open` is defined here (owner: frontend).

## 1. html-css

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| powell-flexbox-or-grid | https://www.youtube.com/watch?v=3elGSZSWTbM | 18:51, 2022-01-18, Kevin Powell, 5 chapters (comparing behaviours, when to use each, mixing). Description links his grid and flexbox videos | A, T |
| powell-css-specificity | https://www.youtube.com/watch?v=c0kfcP_nD9E | 13:27, 2018-01-11. Description: calculation from tags, classes, IDs, inline styles, !important | A, T. Old but stable CSS |
| mdn-learn-core | https://developer.mozilla.org/en-US/docs/Learn_web_development/Core | Modules: Structuring content, Styling basics, CSS layout, Scripting, Accessibility and others. Terms present: forms, box model, flexbox, grid, media queries, cascade | Content |
| web-dev-learn-css | https://web.dev/learn/css | Module slugs include the-cascade, specificity, box-model, flexbox, grid, container-queries, nesting, logical-properties | Content |
| flexbox-froggy | https://flexboxfroggy.com/ | Game loads, no account | Content (short page) |
| css-grid-garden | https://cssgridgarden.com/ | Game loads, no account | Content (short page) |
| frontend-mentor | https://www.frontendmentor.io/challenges | 134 projects; free and premium labels both present | Content. Partly free |

Start: read `mdn-learn-core` (structured, official, covers the whole list in order); practice `flexbox-froggy` (fastest hands-on layout drill). No watch start: the two videos cover different items.

## 2. browser-dom

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| hallie-event-loop (existing, languages.ts) | https://www.youtube.com/watch?v=eiC58R16hb8 | 12:34, 2024-04-04, 12 chapters | A, T (re-run) |
| archibald-in-the-loop | https://www.youtube.com/watch?v=cCOL7MC4Pl0 | 35:12, 2018-02-09, JSConf; title names event loop, microtasks, requestAnimationFrame | A, T |
| mdn-how-browsers-work | https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work | parsing, DOM, CSSOM, layout, paint, compositing all present | Content |
| chrome-inside-browser-renderer | https://developer.chrome.com/blog/inside-browser-part3 | Author Mariko Kosaka; parsing, layout, paint, compositing, raster, main thread | Content (2018 article; pipeline concepts stable) |
| javascript-info-browser | https://javascript.info/ui | Part 2 TOC: DOM tree, walking the DOM, introduction to events, bubbling and capturing, event delegation, forms, focus, event loop. Home page shows Part 3 Network requests (Fetch) and Storing data in the browser (cookies, localStorage, IndexedDB) | Content |
| javascript-info-event-delegation | https://javascript.info/event-delegation | Tasks: hide messages, tree menu, sortable table, tooltip behaviour | Content |

Start: watch Hallie (short, clear, the most asked concept); read MDN (single page covering the pipeline); practice the delegation tasks. Rendering-pipeline video: "Life of a pixel" (Chrome University 2019, m-J-tbAlFic, 36:42, A) was considered but it traces Chromium source classes, too internal for this topic.

## 3. react

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| react-conf-react-19 | https://www.youtube.com/watch?v=AJOGzVygGcY | 20:03, 2024-07-25, React Conf; description: deep dive overview of React 19's new features | A, T. Note says RC stage |
| react-conf-react-unpacked | https://www.youtube.com/watch?v=R0B2HsSM78s | 30:32, 2024-07-25; description: step-by-step UI to motivate React's newest primitives | A, T |
| react-conf-2025-keynote | https://www.youtube.com/watch?v=bf3rxc26cC4 | 55:30, 2026-01-07; speakers in description; coverage per react.dev React Conf 2025 recap (earlier record) | A, T |
| react-dev-learn | https://react.dev/learn | Quick Start: components, props, state, useState, lists, keys, hooks. react.dev/versions lists React 19.2 and 19.3 | Content |
| react-dev-thinking-in-react | https://react.dev/learn/thinking-in-react | hierarchy, static version, minimal state | Content |
| react-dev-no-effect | https://react.dev/learn/you-might-not-need-an-effect | effect pitfalls, fetching | Content (existing URL) |
| react-dev-tic-tac-toe | https://react.dev/learn/tutorial-tic-tac-toe | useState, props, lifting state, history | Content |
| full-stack-open | https://fullstackopen.com/en/ | Parts 0 to 13 listed; part 0 general info: "totally free of charge", certificate from the submission system, optional free ECTS via Open University; submitting needs GitHub | Content |

Also checked: https://react.dev/learn/creating-a-react-app (Next.js, React Router, Expo, Vite) and https://react.dev/blog/2024/12/05/react-19 (Actions, useActionState, useOptimistic). Not added as separate records; the first is reachable from react.dev Learn's Installation section. Start: read `react-dev-learn` (official and current); practice `react-dev-tic-tac-toe`. No watch start: no current beginner video met the bar (Mosh 2023 already rejected as pre-React 19).

## 4. state-data-fetching

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| linsley-react-query-talk | https://www.youtube.com/watch?v=seU46c6Jz7E | 29:01, 2020-05-18, React Conferences by GitNation; React Summit Remote 2020 per description | A, T (title/description). Older API, noted |
| react-dev-managing-state | https://react.dev/learn/managing-state | lifting, context, reducer, preserving state | Content |
| tanstack-query-overview | https://tanstack.com/query/latest/docs/framework/react/overview | server state (10), caching, background | Content |
| tanstack-optimistic-updates | https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates | optimistic, onMutate, rollback | Content |
| fso-state-management | https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-state-management | Chrome, signed out: chapters "Flux-architecture and Zustand", "Complex state, fetch, testing", "React Query, Context API"; chapter 4 text readable signed out with sections on TanStack Query, Context API and "Which state management solution to choose?" | Content (JS-only page) |

Finding: Full Stack Open moved parts 6, 7 and 11 to courses.mooc.fi. The new part 6 teaches Zustand, TanStack Query and Context, not Redux Toolkit (the archived GitHub copy at commit 9960db5 still has a Redux Toolkit section, 6d). `howToUse` says Redux Toolkit is not taught. TkDodo's "Practical React Query" (2020, older API) was checked and not used in favour of the current TanStack docs. Start: read `react-dev-managing-state`; practice `fso-state-management`. No watch start (one video, older API).

## 5. accessibility

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| a11ycasts-accessibility-check | https://www.youtube.com/watch?v=cOmehxAU_4s | 12:17, 2017-01-13; description: a set of quick checks to highlight big problem areas | A, T. 2017 UIs |
| a11ycasts-playlist | https://www.youtube.com/playlist?list=PLNYkxOF6rcICWx0C9LVWWVqvHlYJyqw7g | Title "A11ycasts with Rob Dodson"; page shows 30 videos; episodes include What is Focus (2016), tabindex, Screen Reader Basics: VoiceOver, Accessible Modal Dialogs (2017) | A (count from playlist page) |
| shaw-what-is-aria | https://www.youtube.com/watch?v=Gvr27vkZCTE | 53:44, 2024-08-29, Accessibility Talks (A11yTalks Aug 2024); description: what ARIA is, when to use it and when native HTML is better | A, T |
| web-dev-learn-accessibility | https://web.dev/learn/accessibility | Modules include structure, aria-html, focus, forms, color-contrast, javascript, test-manual, test-automated, test-assistive-technology | Content |
| wai-apg-patterns | https://www.w3.org/WAI/ARIA/apg/patterns/ | combobox, dialog, tabs, menu | Content (existing URL) |
| wcag-22-quickref | https://www.w3.org/WAI/WCAG22/quickref/ | 2.4.11 focus, target size present | Content |
| wai-easy-checks | https://www.w3.org/WAI/test-evaluate/easy-checks/ | contrast, keyboard, headings, alt. Page title still says [Draft] | Content (existing URL) |
| accessibility-insights-web | https://accessibilityinsights.io/docs/web/overview/ | FastPass, Assessment, tab stops | Content |

Start: read web.dev Learn Accessibility (current, covers every know item); practice Easy Checks. No watch start: the A11ycasts material is old and Kat Shaw's talk is ARIA-only. Considered: "Accessibility with Marcy Sutton - The State of the Web" (uNuCy9wkszM, 18:08, 2020, A; an interview, not instruction).

## 6. frontend-testing

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| dodds-write-tests-talk | https://www.youtube.com/watch?v=Fha2bVoC8SE | 17:25, 2018-03-05; channel "Paul Dowman's tech events and interviews"; description links assertjs.com and describes the talk | A, T. Channel is not the speaker's; provenance from the description only |
| playwright-get-started | https://www.youtube.com/watch?v=WvsLGZnHmzw | 19:45, 2025-08-04, Playwright; 12 chapters incl. trace viewer, pick locator, codegen | A, T |
| testing-library-principles | https://testing-library.com/docs/guiding-principles | "The more your tests resemble the way your software is used…" | Content (existing URL) |
| dodds-rtl-mistakes | https://kentcdodds.com/blog/common-mistakes-with-react-testing-library | screen, getByRole, waitFor, act; dated May 4th, 2020 | Content |
| playwright-best-practices | https://playwright.dev/docs/best-practices | locators, isolation, mocking | Content (existing URL) |
| playwright-writing-tests | https://playwright.dev/docs/writing-tests | locators, expect, auto-wait | Content |
| msw-docs | https://mswjs.io/docs/ | intercept, mock, network | Content |
| playwright-accessibility-testing | https://playwright.dev/docs/accessibility-testing | axe, AxeBuilder, WCAG | Content |

Also checked: https://playwright.dev/docs/test-snapshots (visual comparisons, toHaveScreenshot), mentioned in `howToUse` but not added; https://vitest.dev/guide/ (Content), not added. Start: watch the Playwright video (official, current); read Testing Library principles (shortest statement of what to test); practice Playwright Writing tests.

## 7. web-performance

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| chrome-optimizing-lcp | https://www.youtube.com/watch?v=fWoI9DXmpdk | 29:15, 2022-05-12, Chrome for Developers; description: why LCP is hardest, break it into simple parts | A, T. Speaker not named in metadata, so not credited |
| chrome-optimizing-inp | https://www.youtube.com/watch?v=cmtfM4emG5k | 28:29, 2024-04-26; description: measuring INP in DevTools, untangling causes, deferring code | A, T |
| chrome-devtools-perf-debugging | https://www.youtube.com/watch?v=BHqxD9qr6Gw | 10:55, 2025-05-21; description: new Performance panel, live Core Web Vitals, insights | A, T |
| web-dev-vitals | https://web.dev/articles/vitals | LCP, INP, CLS, 75th percentile | Content (existing URL) |
| web-dev-learn-performance | https://web.dev/learn/performance | Modules: critical path, optimize resource loading, image performance, optimize web fonts, code-split JavaScript, lazy loading, prefetching and precaching | Content |
| web-dev-rendering-on-the-web | https://web.dev/articles/rendering-on-the-web | SSR, static rendering, hydration, streaming, CSR | Content |
| devtools-runtime-performance | https://developer.chrome.com/docs/devtools/performance | throttling, recording, demo, flame chart | Content (existing URL) |

Gap: HTTP cache headers. Learn Performance has 0 mentions of Cache-Control; MDN HTTP caching (https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching, Content) would cover it but would make a fourth Read item, so `howToUse` says it needs separate study. Rejected: "Understanding performance with Core Web Vitals" (2021, presents FID). Start: read Web Vitals; practice the DevTools tutorial. No watch start (three videos on different metrics).

## 8. frontend-security

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| pwnfunction-xss | https://www.youtube.com/watch?v=EoaDgUgS6QA | 11:27, 2020-03-22, PwnFunction | A, T, **C**. Transcript (asr, v=EoaDgUgS6QA, 8,708 chars). Opens with a "Bobby tables" joke and then "let's talk about xss … cross-site scripting". Middle: "types of xss the first one is reflected xss … the second one is stored … the input is persisted". Counts: xss/cross-site scripting 21, script 27, reflected 4, stored 5, dom 6, sanitize/escape/encode 1, CSP 0. **Prevention is barely covered**, so the note says so and OWASP is the prevention reference |
| chrome-cookie-recipes | https://www.youtube.com/watch?v=Fet6-IiX69E | 21:27, 2020-07-16, Chrome for Developers; description: cookie attributes and naming conventions beyond SameSite | A, T |
| ndc-csp-talk | https://www.youtube.com/watch?v=eFbFMqaqSAk | 59:57, 2025-03-26, NDC Conferences | A, **C**. Transcript (v matched, read after the ad ended, 44,247 chars). Opening: "welcome to content security policy from newb to advanced … all the way to advanced in just one hour". Middle discusses nonces ("nons", one per page load, caching trouble) versus hashes (one per distinct script). Counts: csp 64, hash 19, strict 20, report 39, unsafe-inline 3, xss 5, trusted types 1 ("nonce" is transcribed as "nons") |
| owasp-xss-prevention | https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html | output encoding 44, sanitize 21, DOMPurify, framework escape hatches incl. dangerouslySetInnerHTML and bypassSecurityTrust, CSP | Content (existing URL) |
| mdn-csp | https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP | nonce 45, strict, script-src, report | Content |
| owasp-html5-security | https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html | Local Storage section: "Do not store session identifiers in local storage as the data is always accessible by JavaScript. Cookies can mitigate this risk using the httpOnly flag." Also postMessage and CORS | Content |
| portswigger-xss | https://portswigger.net/web-security/cross-site-scripting | reflected, stored, DOM-based, labs | Content. Labs need a free account (earlier records) |
| portswigger-csrf | https://portswigger.net/web-security/csrf | SameSite 10, token 15, labs | Content |
| portswigger-cors | https://portswigger.net/web-security/cors | Access-Control-Allow-Origin, same-origin, labs | Content |

Gap: third-party scripts and dependency risk. Checked and available but not added (Read is capped at three): OWASP Top 10:2025 A03 Software Supply Chain Failures (https://top10.owasp.org/2025/A03_2025-Software_Supply_Chain_Failures/, Content), OWASP Third Party JavaScript Management Cheat Sheet (Content: SRI, tag managers, sandboxing), MDN Subresource Integrity (Content), npm audit docs (Content). `howToUse` says this needs separate study; the product owner may prefer swapping one of these in. Considered CORS videos (Fireship, Rana Khalil and others): not chosen; PortSwigger's written guide is stronger. Start: watch PwnFunction (C-verified, short), read the OWASP XSS cheat sheet, practise PortSwigger XSS.

## 9. frontend-system-design

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| feih-fsd | https://www.frontendinterviewhandbook.com/front-end-system-design | "The two main kinds of front end system design interviews are UI components and applications"; RADIO framework section; says performance, accessibility and i18n distinguish senior candidates | Content |
| gfe-fsd-playbook | https://www.greatfrontend.com/front-end-system-design-playbook | Chrome, signed out: page loads, mentions design systems, accessibility, performance; guide chapters free per the 2026-11-27 phase-d record (practice questions: 2 free, 18 premium) | Content. Partly free (existing URL) |
| gfe-news-feed | https://www.greatfrontend.com/questions/system-design/news-feed-facebook | Chrome, signed out: virtualization 46, pagination 101, i18n/internationalization 21, accessibility 56 mentions | Content (existing URL) |
| gfe-autocomplete | https://www.greatfrontend.com/questions/system-design/autocomplete | Chrome, signed out: full article visible; cache 102, debounce 20, race condition 4, combobox 19, aria 31 | Content. Free |
| apg-combobox-example | https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-autocomplete-list/ | aria-activedescendant, listbox, keyboard | Content |

**noVideo.** Searched YouTube for "frontend system design interview", "front end system design interview news feed", "GreatFrontEnd" and design-system talks. Candidates: "[Front End System Design] - Facebook News Feed" (channel Front-End Engineer, 5vyKhm2NTfw, 47:51, 2020; the author calls it "just my thoughts and it's not a guide"), I Code It, theSeniorDev, Eric Tech, Shivam Bhalla, Akshay Saini (Namaste Frontend System Design, promotes a paid course), Recro. None has established credibility, and several promote paid platforms. GreatFrontEnd's own channel has only a product demo. Kathleen McMahon's "Design Systems are a Carnival!" (React Miami 2023, 9-uV3PLI7ME, 29:55, A, T) is credible but covers one accessible design-system component only. The free GreatFrontEnd worked answers cover the need. Start: read FEIH (short orientation), practise the Autocomplete design.

## 10. full-stack-apps

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| full-stack-open | https://fullstackopen.com/en/ | See React. Sections checked by curl: part 2 "Getting data from server" (axios, effect hooks); part 3 "Deploying app to internet" (headings: Same origin policy and CORS, Frontend production build, The whole app to the internet; Render and Fly.io) and "Saving data to MongoDB" (environment variables with dotenv, error handling); part 4 "Token authentication" (token 112, bcrypt 11) | Content |
| twelve-factor-config | https://12factor.net/config | environment, config | Content (existing URL) |
| fso-ci-cd | https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-continuous-integration | Chrome, signed out: "Build CI/CD pipelines with GitHub", "adding health checks and deployment strategies to prevent broken releases and enable rollbacks", notifications and scheduled health checks; chapters Introduction to CI/CD, GitHub Actions, Deployment, Keeping green, Expanding further. Archived source (11c, 11e) has health check and rollback sections | Content (JS-only page; course page read, chapter text not opened) |
| nextjs-learn-dashboard | https://nextjs.org/learn/dashboard-app | WebFetch: free; Postgres on Vercel, NextAuth.js authentication, error handling; sign-in optional for progress; GitHub and Vercel accounts needed to complete. Deployment not stated on the overview, so not claimed | Content. Free with account |
| odin-full-stack-javascript | https://www.theodinproject.com/paths/full-stack-javascript | Courses: Intermediate HTML and CSS, JavaScript, Advanced HTML and CSS, React, Databases, NodeJS, Getting Hired; "Start learning for free now!". Lessons readable signed out: Deployment (PaaS, Railway, Render), Environment Variables, Project: Members Only | Content |

**noVideo.** No single credible free video covers building, securing and deploying a full-stack app at current versions. The search returned long, framework-specific course videos (freeCodeCamp 11-hour builds, small-channel bootcamps, AI-builder tutorials). Full Stack Open and The Odin Project are written and project-based. Start: read `full-stack-open` (anchor, free, maintained); practise `fso-ci-cd` (deployment, health checks and rollback, which the other routes cover least).

## Limitations

- C-level captions were sampled for two videos only (PwnFunction XSS as the security start, and the NDC CSP talk). Every other video is A/T.
- Full Stack Open parts 6 and 11 now live on courses.mooc.fi, a JS-only site. Chapter 4 of part 6 was read signed out; for part 11 only the course page was read. The University of Helsinki may move material again.
- The GreatFrontEnd playbook's free and premium split comes from the 2026-11-27 Chrome check; today's check confirmed the pages load signed out and that the Autocomplete and News Feed articles are fully visible.
- The Kent C. Dodds talk is on a third-party channel whose description links the conference. It is not on the speaker's own channel.
- React 19 feature claims in the know list rest on the React Conf descriptions, the official recap and the react.dev React 19 release post, not on transcripts.
- Books: none added. No exceptional free frontend book was needed beyond the courses, and no paid book was verified.
