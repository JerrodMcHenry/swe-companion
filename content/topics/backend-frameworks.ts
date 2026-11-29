import type { Topic } from "../types";

const topic: Topic = {
  slug: "backend-frameworks",
  title: "Backend frameworks",
  summary: "Building a web service with one mainstream framework for your language.",
  why: "Backend job postings name a framework, and take-home tasks and projects are built in one. Knowing one well matters more than knowing several superficially.",
  know: [
    "Creating a project, running it locally and the framework's project structure",
    "Routing: path and query parameters, request bodies and JSON responses",
    "Validating input and returning correct status codes and errors",
    "Connecting to a database through the framework's usual data layer, with migrations",
    "Configuration and secrets through environment variables",
    "Middleware or filters for logging, authentication and error handling",
    "Writing tests for endpoints",
  ],
  watch: ["vega-spring-boot-4-rest", "casal-aspnet-core-net10", "schafer-fastapi-series"],
  read: ["spring-rest-guide", "aspnet-core-minimal-api", "fastapi-tutorial", "go-gin-tutorial", "express-getting-started"],
  practice: ["roadmap-blogging-platform-api"],
  practiceNote: "Build the same small API from the http-apis topic in your framework, with a database, tests and a Dockerfile.",
  howToUse: "These are alternatives: pick the one framework for your language (Spring Boot for Java, ASP.NET Core for C#, FastAPI for Python, Gin or net/http for Go, Express for Node.js) and follow its official tutorial plus the matching video where there is one. Database access, middleware and testing go beyond the short tutorials; continue in that framework's own documentation.",
  interview: [
    { title: "Backend Engineering questions", href: "/questions/backend-engineering", detail: "Security, logging, configuration, async handlers and deployment." },
    { title: "Take-home assignments", href: "/questions/projects-take-homes?group=Take-home+assignments", detail: "How take-home API tasks are judged." },
    { title: "Engineering projects", href: "/getting-hired/engineering-projects", detail: "Turning a framework project into portfolio evidence." },
  ],
  checked: "2026-11-28",
};

export default topic;
