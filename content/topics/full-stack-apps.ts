import type { Topic } from "../types";

const topic: Topic = {
  slug: "full-stack-apps",
  title: "Full-stack applications",
  summary: "Building and shipping a complete app: frontend, API, database, auth, deployment and monitoring.",
  why: "Many entry-level roles ask for one complete project, and full-stack interviews test whether a candidate can connect a frontend to an API, store data, handle login and ship it.",
  know: [
    "Connecting a frontend to an API: requests, CORS in development and handling errors",
    "Building a small REST API with a server framework such as Express",
    "Integrating a database and keeping its credentials out of the code",
    "Authentication across the stack: password hashing, sessions or tokens, and protecting routes",
    "Configuration and secrets in environment variables",
    "Deploying the frontend and backend, and building a CI pipeline that tests before deploying",
    "Monitoring basics: health checks, logs and rolling back a bad release",
  ],
  watch: [],
  noVideo: "No single credible free video covers building, securing and deploying a full-stack app at current versions; long framework-specific course videos were rejected. Full Stack Open and The Odin Project are the strong free routes.",
  read: ["full-stack-open", "twelve-factor-config"],
  practice: ["fso-ci-cd", "nextjs-learn-dashboard", "odin-full-stack-javascript"],
  practiceNote: "Build and deploy one complete app: a React frontend, an API, a database, login and a CI pipeline that runs tests before each deploy.",
  start: { read: "full-stack-open", practice: "fso-ci-cd" },
  howToUse: "Full Stack Open is the anchor: part 2 connects React to a server, part 3 builds an Express API, connects MongoDB with environment variables and deploys it, and part 4 adds token authentication; part 11 (CI/CD) adds pipelines, health checks and rollbacks. The Odin Project's Full Stack JavaScript path is a free project-based alternative, and the Next.js course is a single-framework option with Postgres and authentication.",
  interview: [
    { title: "APIs: API design", href: "/questions/apis?group=API+design", detail: "REST design, status codes and versioning." },
    { title: "APIs: Authentication & authorization", href: "/questions/apis?group=Authentication+%26+authorization", detail: "Sessions, tokens and access control." },
    { title: "Engineering projects", href: "/getting-hired/engineering-projects", detail: "Choosing and presenting a project for applications." },
  ],
  checked: "2026-11-28",
};

export default topic;
