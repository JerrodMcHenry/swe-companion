import type { LearningResource } from "../types";

// Frontend engineering: HTML, CSS, the browser, React, accessibility, testing, performance, security, frontend system design.
const resources: Record<string, LearningResource> = {
  // ----- HTML and CSS -----
  "powell-flexbox-or-grid": {
    kind: "Video", title: "Flexbox or grid - How to decide?", by: "Kevin Powell", url: "https://www.youtube.com/watch?v=3elGSZSWTbM",
    duration: "18:51", level: "Entry", access: "Free",
    note: "When to reach for flexbox and when for grid, with examples. The description links his longer flexbox and grid walkthroughs.",
  },
  "powell-css-specificity": {
    kind: "Video", title: "CSS Specificity explained", by: "Kevin Powell", url: "https://www.youtube.com/watch?v=c0kfcP_nD9E",
    duration: "13:27", level: "Entry", access: "Free",
    note: "How specificity is calculated from tags, classes, IDs and inline styles, where !important fits, and how to avoid specificity wars.",
  },
  "mdn-learn-core": {
    kind: "Docs", title: "MDN Learn web development: Core modules", by: "MDN", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core",
    level: "Entry", access: "Free",
    note: "Structured modules on semantic HTML and forms, CSS styling basics (box model, cascade), CSS layout (flexbox, grid, media queries) and DOM scripting, with challenges.",
  },
  "web-dev-learn-css": {
    kind: "Course", title: "Learn CSS", by: "web.dev (Google Chrome team)", url: "https://web.dev/learn/css",
    level: "Entry", access: "Free",
    note: "Short modules on the cascade, specificity, box model, flexbox and grid, plus modern features such as container queries, nesting and logical properties.",
  },
  "flexbox-froggy": {
    kind: "Exercise", title: "Flexbox Froggy", by: "Codepip", url: "https://flexboxfroggy.com/",
    level: "Entry", access: "Free", note: "A short browser game that drills the flexbox alignment properties. No account.",
  },
  "css-grid-garden": {
    kind: "Exercise", title: "Grid Garden", by: "Codepip", url: "https://cssgridgarden.com/",
    level: "Entry", access: "Free", note: "A short browser game that drills grid placement: lines, spans and template columns. No account.",
  },
  "frontend-mentor": {
    kind: "Exercise", title: "Frontend Mentor challenges", by: "Frontend Mentor", url: "https://www.frontendmentor.io/challenges",
    level: "Entry", access: "Partly free",
    note: "Build real page designs to a spec, from newbie to advanced. Many challenges are free; premium challenges and design files need a paid plan.",
  },

  // ----- The browser and the DOM -----
  "archibald-in-the-loop": {
    kind: "Video", title: "In The Loop", by: "Jake Archibald, JSConf.Asia 2018", url: "https://www.youtube.com/watch?v=cCOL7MC4Pl0",
    duration: "35:12", level: "Intermediate", access: "Free",
    note: "How the browser schedules tasks, microtasks, requestAnimationFrame and rendering, from a former Chrome engineer. A deeper follow-up to Lydia Hallie's video.",
  },
  "chrome-inside-browser-renderer": {
    kind: "Article", title: "Inside look at modern web browser (part 3): the renderer process", by: "Mariko Kosaka, Chrome for Developers", url: "https://developer.chrome.com/blog/inside-browser-part3",
    level: "Intermediate", access: "Free",
    note: "An illustrated walk through parsing, style, layout, paint, compositing and rasterization, and why the main thread matters for smooth pages.",
  },
  "mdn-how-browsers-work": {
    kind: "Docs", title: "Populating the page: how browsers work", by: "MDN", url: "https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work",
    level: "Entry", access: "Free",
    note: "From DNS and the request to building the DOM and CSSOM, layout, paint and compositing, in one page.",
  },
  "javascript-info-browser": {
    kind: "Docs", title: "The Modern JavaScript Tutorial, Part 2: Browser: Document, Events, Interfaces", by: "Ilya Kantor (javascript.info)", url: "https://javascript.info/ui",
    level: "Entry", access: "Free",
    note: "The DOM, events, bubbling and capturing, delegation, forms and the event loop, with tasks. Part 3 of the same tutorial covers fetch and browser storage.",
  },
  "javascript-info-event-delegation": {
    kind: "Exercise", title: "Event delegation (lesson and tasks)", by: "Ilya Kantor (javascript.info)", url: "https://javascript.info/event-delegation",
    level: "Entry", access: "Free", note: "A short lesson followed by tasks with solutions: hide messages, a tree menu, a sortable table and tooltips, all with one listener.",
  },

  // ----- React -----
  "react-conf-react-19": {
    kind: "Video", title: "What's new in React 19", by: "Lydia Hallie, React Conf 2024", url: "https://www.youtube.com/watch?v=AJOGzVygGcY",
    duration: "20:03", level: "Intermediate", access: "Free",
    note: "A visual overview of the features React 19 added. Recorded at the release-candidate stage; React has since moved on to 19.x releases.",
  },
  "react-conf-react-unpacked": {
    kind: "Video", title: "React Unpacked: A Roadmap to React 19", by: "Sam Selikoff, React Conf 2024", url: "https://www.youtube.com/watch?v=R0B2HsSM78s",
    duration: "30:32", level: "Intermediate", access: "Free",
    note: "Builds a small UI step by step to show why transitions and Actions exist and what problems they solve.",
  },
  "react-conf-2025-keynote": {
    kind: "Video", title: "React Conf 2025 Keynote", by: "React team, React Conf 2025", url: "https://www.youtube.com/watch?v=bf3rxc26cC4",
    duration: "55:30", level: "Advanced", access: "Free",
    note: "Where React is now: React 19.2 (Activity, useEffectEvent), React Compiler 1.0 and the React Foundation. A keynote, not a tutorial.",
  },
  "react-dev-learn": {
    kind: "Docs", title: "React Learn (Quick Start and the Learn React chapters)", by: "React team", url: "https://react.dev/learn",
    level: "Entry", access: "Free",
    note: "The official, current guide: components, props, state, hooks, lists and keys, forms, effects and context, each with interactive challenges.",
  },
  "react-dev-thinking-in-react": {
    kind: "Docs", title: "Thinking in React", by: "React team", url: "https://react.dev/learn/thinking-in-react",
    level: "Entry", access: "Free",
    note: "How to break a UI into components, find the minimal state and decide where it lives. A common basis for UI coding interviews.",
  },
  "react-dev-no-effect": {
    kind: "Docs", title: "You Might Not Need an Effect", by: "React team", url: "https://react.dev/learn/you-might-not-need-an-effect",
    level: "Intermediate", access: "Free",
    note: "The most common useEffect mistakes (derived state, event logic in effects, fetch races) and what to write instead.",
  },
  "react-dev-tic-tac-toe": {
    kind: "Exercise", title: "Tutorial: Tic-Tac-Toe", by: "React team", url: "https://react.dev/learn/tutorial-tic-tac-toe",
    level: "Entry", access: "Free",
    note: "The official hands-on tutorial: build a game with props, state, lifting state up and immutable history, in the browser or locally.",
  },
  "full-stack-open": {
    kind: "Course", title: "Full Stack Open", by: "University of Helsinki", url: "https://fullstackopen.com/en/",
    level: "Entry", access: "Free",
    note: "A complete free course in React, Node.js, Express, MongoDB, testing, TypeScript and more, with graded exercises, a certificate and optional university credits.",
  },

  // ----- State and data fetching -----
  "linsley-react-query-talk": {
    kind: "Video", title: "React Query: It's Time to Break up with your \"Global State\"!", by: "Tanner Linsley, React Summit 2020", url: "https://www.youtube.com/watch?v=seU46c6Jz7E",
    duration: "29:01", level: "Intermediate", access: "Free",
    note: "Why server state (cached, shared, possibly stale) is different from client state, from the library's creator. Recorded in 2020 with an older API; the ideas still apply.",
  },
  "react-dev-managing-state": {
    kind: "Docs", title: "Managing State", by: "React team", url: "https://react.dev/learn/managing-state",
    level: "Entry", access: "Free",
    note: "Choosing state structure, lifting state up, preserving and resetting state, reducers and context, with challenges.",
  },
  "tanstack-query-overview": {
    kind: "Docs", title: "TanStack Query: Overview", by: "TanStack", url: "https://tanstack.com/query/latest/docs/framework/react/overview",
    level: "Intermediate", access: "Free",
    note: "What makes server state hard (caching, deduplication, background updates, staleness) and how a query library handles it.",
  },
  "tanstack-optimistic-updates": {
    kind: "Docs", title: "TanStack Query: Optimistic Updates", by: "TanStack", url: "https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates",
    level: "Intermediate", access: "Free",
    note: "Updating the UI before the server responds and rolling back on error, in two approaches with code.",
  },
  "fso-state-management": {
    kind: "Course", title: "Full Stack Open: State management (part 6)", by: "University of Helsinki", url: "https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-state-management",
    level: "Intermediate", access: "Free",
    note: "Zustand stores, TanStack Query for server data, the Context API and a closing section on which approach to choose, with exercises.",
  },

  // ----- Accessibility -----
  "a11ycasts-accessibility-check": {
    kind: "Video", title: "How I do an accessibility check (A11ycasts #11)", by: "Rob Dodson, Chrome for Developers", url: "https://www.youtube.com/watch?v=cOmehxAU_4s",
    duration: "12:17", level: "Entry", access: "Free",
    note: "A few minutes of quick checks that surface the biggest accessibility problems on a page. From 2017, so tool screens look different now.",
  },
  "a11ycasts-playlist": {
    kind: "Playlist", title: "A11ycasts with Rob Dodson", by: "Chrome for Developers", url: "https://www.youtube.com/playlist?list=PLNYkxOF6rcICWx0C9LVWWVqvHlYJyqw7g",
    videos: 30, level: "Entry", access: "Free",
    note: "Short episodes on focus, tabindex, screen reader basics, ARIA and accessible dialogs. Pick the episodes you need.",
  },
  "shaw-what-is-aria": {
    kind: "Video", title: "What the Heck is ARIA? A Beginner's Guide to ARIA for Accessibility", by: "Kat Shaw, A11yTalks 2024", url: "https://www.youtube.com/watch?v=Gvr27vkZCTE",
    duration: "53:44", level: "Entry", access: "Free",
    note: "What ARIA is, what it can and cannot do, and when native HTML is the better choice.",
  },
  "web-dev-learn-accessibility": {
    kind: "Course", title: "Learn Accessibility", by: "web.dev (Google Chrome team)", url: "https://web.dev/learn/accessibility",
    level: "Entry", access: "Free",
    note: "Short modules on structure, ARIA and HTML, focus, forms, colour contrast, JavaScript, and manual, automated and assistive-technology testing.",
  },
  "wai-apg-patterns": {
    kind: "Docs", title: "ARIA Authoring Practices Guide: Patterns", by: "W3C WAI", url: "https://www.w3.org/WAI/ARIA/apg/patterns/",
    level: "Intermediate", access: "Free",
    note: "Expected keyboard behaviour and roles for common widgets (dialog, tabs, combobox, menu), each with a working example.",
  },
  "wcag-22-quickref": {
    kind: "Docs", title: "How to Meet WCAG 2.2 (Quick Reference)", by: "W3C WAI", url: "https://www.w3.org/WAI/WCAG22/quickref/",
    level: "Intermediate", access: "Free",
    note: "Every WCAG 2.2 success criterion with techniques, filterable by level. Use it to look up a criterion, not to read end to end.",
  },
  "wai-easy-checks": {
    kind: "Exercise", title: "Easy Checks: A First Review of Web Accessibility", by: "W3C WAI", url: "https://www.w3.org/WAI/test-evaluate/easy-checks/",
    level: "Entry", access: "Free", note: "Step-by-step checks anyone can run on a page: titles, alt text, headings, contrast, keyboard access and forms.",
  },
  "accessibility-insights-web": {
    kind: "Exercise", title: "Accessibility Insights for Web", by: "Microsoft", url: "https://accessibilityinsights.io/docs/web/overview/",
    level: "Entry", access: "Free", note: "A free browser extension: FastPass runs automated checks and shows tab stops; Assessment guides a full manual review.",
  },

  // ----- Frontend testing -----
  "dodds-write-tests-talk": {
    kind: "Video", title: "Write tests. Not too many. Mostly integration.", by: "Kent C. Dodds, Assert(JS) 2018", url: "https://www.youtube.com/watch?v=Fha2bVoC8SE",
    duration: "17:25", level: "Entry", access: "Free",
    note: "Why automated tests are about confidence, and why integration tests usually give the best return for the effort.",
  },
  "playwright-get-started": {
    kind: "Video", title: "Get Started with Playwright and VS Code (2025 edition)", by: "Playwright (Microsoft)", url: "https://www.youtube.com/watch?v=WvsLGZnHmzw",
    duration: "19:45", level: "Entry", access: "Free",
    note: "Official and current: install, configure, run tests, use locators, generate tests and debug with the trace viewer.",
  },
  "testing-library-principles": {
    kind: "Docs", title: "Testing Library: Guiding Principles", by: "Testing Library", url: "https://testing-library.com/docs/guiding-principles",
    level: "Entry", access: "Free", note: "The short statement behind modern component testing: query the page the way a user would, not by implementation details.",
  },
  "dodds-rtl-mistakes": {
    kind: "Article", title: "Common mistakes with React Testing Library", by: "Kent C. Dodds", url: "https://kentcdodds.com/blog/common-mistakes-with-react-testing-library",
    level: "Intermediate", access: "Free",
    note: "Concrete do and don't advice: screen, getByRole, user-event, waitFor and act warnings, by the library's author. Written in 2020; the advice still applies.",
  },
  "playwright-best-practices": {
    kind: "Docs", title: "Playwright: Best Practices", by: "Playwright (Microsoft)", url: "https://playwright.dev/docs/best-practices",
    level: "Intermediate", access: "Free", note: "Test user-visible behaviour, keep tests isolated, prefer user-facing locators and mock third-party dependencies.",
  },
  "playwright-writing-tests": {
    kind: "Exercise", title: "Playwright: Writing tests", by: "Playwright (Microsoft)", url: "https://playwright.dev/docs/writing-tests",
    level: "Entry", access: "Free", note: "A first end-to-end test with actions, locators, auto-waiting and web-first assertions, to run against your own app.",
  },
  "msw-docs": {
    kind: "Docs", title: "Mock Service Worker: Introduction", by: "MSW", url: "https://mswjs.io/docs/",
    level: "Intermediate", access: "Free", note: "Mock network requests at the network level so the same mocks work in component tests, the browser and Node.",
  },
  "playwright-accessibility-testing": {
    kind: "Exercise", title: "Playwright: Accessibility testing", by: "Playwright (Microsoft)", url: "https://playwright.dev/docs/accessibility-testing",
    level: "Intermediate", access: "Free", note: "Add automated axe checks for WCAG issues to Playwright tests, and see what automated scans cannot catch.",
  },

  // ----- Web performance -----
  "chrome-optimizing-lcp": {
    kind: "Video", title: "A deep dive into optimizing LCP", by: "Chrome for Developers (2022)", url: "https://www.youtube.com/watch?v=fWoI9DXmpdk",
    duration: "29:15", level: "Intermediate", access: "Free",
    note: "Why Largest Contentful Paint is the hardest Core Web Vital to pass, and how to break it into simpler parts to find what to fix.",
  },
  "chrome-optimizing-inp": {
    kind: "Video", title: "Optimizing INP: A deep dive", by: "Chrome for Developers", url: "https://www.youtube.com/watch?v=cmtfM4emG5k",
    duration: "28:29", level: "Intermediate", access: "Free",
    note: "How to find and fix slow interactions for Interaction to Next Paint, the responsiveness metric that replaced FID in 2024.",
  },
  "chrome-devtools-perf-debugging": {
    kind: "Video", title: "Performance debugging in DevTools", by: "Chrome for Developers", url: "https://www.youtube.com/watch?v=BHqxD9qr6Gw",
    duration: "10:55", level: "Entry", access: "Free",
    note: "A short tour of the current DevTools Performance panel, including live Core Web Vitals. DevTools screens change often.",
  },
  "web-dev-vitals": {
    kind: "Article", title: "Web Vitals", by: "web.dev (Google Chrome team)", url: "https://web.dev/articles/vitals",
    level: "Entry", access: "Free", note: "The three Core Web Vitals (LCP, INP, CLS), their thresholds and why they are measured at the 75th percentile.",
  },
  "web-dev-learn-performance": {
    kind: "Course", title: "Learn Performance", by: "web.dev (Google Chrome team)", url: "https://web.dev/learn/performance",
    level: "Intermediate", access: "Free",
    note: "Modules on the critical rendering path, resource loading, images, fonts, code splitting, lazy loading, prefetching and service-worker precaching.",
  },
  "web-dev-rendering-on-the-web": {
    kind: "Article", title: "Rendering on the web", by: "web.dev (Google Chrome team)", url: "https://web.dev/articles/rendering-on-the-web",
    level: "Intermediate", access: "Free", note: "Client-side, server-side and static rendering, hydration and streaming, and the trade-offs between them.",
  },
  "devtools-runtime-performance": {
    kind: "Exercise", title: "Analyze runtime performance", by: "Chrome DevTools documentation", url: "https://developer.chrome.com/docs/devtools/performance",
    level: "Intermediate", access: "Free", note: "A hands-on tutorial with a demo page: throttle the CPU, record a profile, read the flame chart and find the bottleneck.",
  },

  // ----- Frontend security -----
  "pwnfunction-xss": {
    kind: "Video", title: "Cross-Site Scripting (XSS) Explained", by: "PwnFunction", url: "https://www.youtube.com/watch?v=EoaDgUgS6QA",
    duration: "11:27", level: "Entry", access: "Free",
    note: "An animated explanation of how XSS works and its reflected, stored and DOM-based forms. It says little about prevention.",
  },
  "chrome-cookie-recipes": {
    kind: "Video", title: "Cookie recipes - SameSite and beyond", by: "Chrome for Developers", url: "https://www.youtube.com/watch?v=Fet6-IiX69E",
    duration: "21:27", level: "Intermediate", access: "Free",
    note: "The cookie attributes, including SameSite, and naming conventions that make cookies safer, and how to choose them, from the Chrome team.",
  },
  "ndc-csp-talk": {
    kind: "Video", title: "Content Security Policy: From newbie to advanced", by: "Halvor Sakshaug, NDC Security 2025", url: "https://www.youtube.com/watch?v=eFbFMqaqSAk",
    duration: "59:57", level: "Intermediate", access: "Free",
    note: "Building a Content Security Policy from scratch: directives, nonces versus hashes, strict policies and report-only rollout.",
  },
  "owasp-xss-prevention": {
    kind: "Docs", title: "Cross Site Scripting Prevention Cheat Sheet", by: "OWASP", url: "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html",
    level: "Intermediate", access: "Free",
    note: "Output encoding by context, safe sinks, HTML sanitization, framework escape hatches and where CSP fits as defence in depth.",
  },
  "mdn-csp": {
    kind: "Docs", title: "Content Security Policy (CSP)", by: "MDN", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP",
    level: "Intermediate", access: "Free", note: "How CSP works, strict policies with nonces or hashes, and testing a policy with report-only mode.",
  },
  "owasp-html5-security": {
    kind: "Docs", title: "HTML5 Security Cheat Sheet", by: "OWASP", url: "https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html",
    level: "Intermediate", access: "Free",
    note: "Browser features with security consequences: postMessage, CORS, local storage (and why session tokens do not belong there), and sandboxed frames.",
  },
  "portswigger-xss": {
    kind: "Exercise", title: "Web Security Academy: Cross-site scripting", by: "PortSwigger", url: "https://portswigger.net/web-security/cross-site-scripting",
    level: "Intermediate", access: "Free with account",
    note: "A clear written guide to XSS types and prevention, followed by hands-on labs. Reading needs no account.",
  },
  "portswigger-csrf": {
    kind: "Exercise", title: "Web Security Academy: CSRF", by: "PortSwigger", url: "https://portswigger.net/web-security/csrf",
    level: "Intermediate", access: "Free with account",
    note: "How cross-site request forgery works, CSRF tokens and how SameSite cookies change the picture, with labs. Reading needs no account.",
  },
  "portswigger-cors": {
    kind: "Exercise", title: "Web Security Academy: CORS", by: "PortSwigger", url: "https://portswigger.net/web-security/cors",
    level: "Intermediate", access: "Free with account",
    note: "What CORS relaxes in the same-origin policy, common misconfigurations and why CORS is not a CSRF defence, with labs. Reading needs no account.",
  },

  // ----- Frontend system design -----
  "meta-f8-new-facebook": {
    kind: "Video", title: "F8 2019: Building the New Facebook.com with React, GraphQL and Relay", by: "Meta Developers", url: "https://www.youtube.com/watch?v=WxPtYJRjLL0",
    duration: "40:46", level: "Advanced", access: "Free",
    note: "Meta engineers on how the redesigned facebook.com uses React, GraphQL, Relay and Suspense to load a large app quickly. A 2019 architecture talk, not an interview walkthrough; Relay-specific.",
  },
  "gfe-fsd-playbook": {
    kind: "Article", title: "Front End System Design Playbook", by: "GreatFrontEnd", url: "https://www.greatfrontend.com/front-end-system-design-playbook",
    level: "Advanced", access: "Partly free",
    note: "The guide chapters, including the RADIO framework, are free; most practice questions are premium.",
  },
  "gfe-news-feed": {
    kind: "Article", title: "News Feed (e.g. Facebook): front end system design", by: "GreatFrontEnd", url: "https://www.greatfrontend.com/questions/system-design/news-feed-facebook",
    level: "Advanced", access: "Free",
    note: "A full worked answer: rendering choice, normalized store, cursor pagination, virtualized lists, optimistic updates, accessibility and internationalization.",
  },
  "feih-fsd": {
    kind: "Article", title: "Front End System Design Interview Overview", by: "Front End Interview Handbook (Yangshun Tay)", url: "https://www.frontendinterviewhandbook.com/front-end-system-design",
    level: "Advanced", access: "Free",
    note: "What the round covers, its two kinds of question (UI components and applications), and the RADIO framework for structuring an answer.",
  },
  "gfe-autocomplete": {
    kind: "Exercise", title: "Autocomplete: front end system design", by: "GreatFrontEnd", url: "https://www.greatfrontend.com/questions/system-design/autocomplete",
    level: "Advanced", access: "Free",
    note: "A worked component design: API, caching, debouncing, race conditions, keyboard support and combobox ARIA. Try your own design before reading.",
  },
  "apg-combobox-example": {
    kind: "Exercise", title: "Editable combobox with list autocomplete (example)", by: "W3C WAI", url: "https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-autocomplete-list/",
    level: "Intermediate", access: "Free", note: "A reference implementation of an accessible autocomplete with its keyboard behaviour and ARIA attributes documented.",
  },

  // ----- Full-stack applications -----
  "fcc-mern-2025": {
    kind: "Video", title: "MERN Stack Tutorial for Beginners with Deployment – 2025", by: "Burak Orkmez, freeCodeCamp.org", url: "https://www.youtube.com/watch?v=F9gB5b4jgOI",
    duration: "3:34:55", level: "Entry", access: "Free",
    note: "An Express REST API on MongoDB, a React frontend, CORS in development, environment variables, rate limiting and deployment. No login, tests or CI. Needs a MongoDB database and Upstash account; promotes a paid course.",
  },
  "twelve-factor-config": {
    kind: "Article", title: "The Twelve-Factor App: III. Config", by: "Adam Wiggins (12factor.net)", url: "https://12factor.net/config",
    level: "Entry", access: "Free", note: "Why configuration and secrets belong in the environment, not in code. One page.",
  },
  "nextjs-learn-dashboard": {
    kind: "Course", title: "Next.js Learn: App Router course", by: "Vercel", url: "https://nextjs.org/learn/dashboard-app",
    level: "Intermediate", access: "Free with account",
    note: "Build a dashboard app with a Postgres database, data fetching, error handling and authentication. Completing it needs GitHub and Vercel accounts.",
  },
  "odin-full-stack-javascript": {
    kind: "Course", title: "The Odin Project: Full Stack JavaScript", by: "The Odin Project", url: "https://www.theodinproject.com/paths/full-stack-javascript",
    level: "Entry", access: "Free",
    note: "A free project-based path: HTML and CSS, JavaScript, React, databases and Node.js, including authentication, environment variables and deployment lessons.",
  },
  "fso-ci-cd": {
    kind: "Course", title: "Full Stack Open: Continuous integration (part 11)", by: "University of Helsinki", url: "https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-continuous-integration",
    level: "Intermediate", access: "Free",
    note: "GitHub Actions pipelines that lint, test, build and deploy, with health checks, rollbacks, protected branches and notifications.",
  },
  "mdn-http-caching": {
    kind: "Docs", title: "HTTP caching", by: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching",
    level: "Intermediate", access: "Free",
    note: "How browsers and CDNs cache responses: Cache-Control, freshness, validation with ETags, and cache-busting for static assets.",
  },
  "owasp-third-party-js": {
    kind: "Docs", title: "Third Party JavaScript Management Cheat Sheet", by: "OWASP", url: "https://cheatsheetseries.owasp.org/cheatsheets/Third_Party_Javascript_Management_Cheat_Sheet.html",
    level: "Intermediate", access: "Free",
    note: "Risks of third-party scripts and how to contain them: Subresource Integrity, sandboxed iframes and limiting what tags can access.",
  },
};

export default resources;
