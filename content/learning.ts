import type { Career, LearningPath, LearningResource, Resource, Topic } from "./types";
import { roles } from "./types";
import { library } from "./library";
import { getQuestionSet, questionSets } from "./questions";
import { patterns } from "./problems";
import { careerGuides, getCareerGuide } from "./career-guides";
import { companies } from "./companies";
import { featuredResources } from "./resources";
import databasesSql from "./topics/databases-sql";
import distributedSystems from "./topics/distributed-systems";
import embeddingsRag from "./topics/embeddings-rag";

// Learning Paths: optional suggested topic orders for each engineering career. Shared topics live in content/topics,
// resources in content/library.ts. A path is published only when it is not a draft and every topic in it exists;
// drafts are visible in `npm run dev` only, so work in progress never reaches the static site.

// Every written topic. Add a topic by creating content/topics/<slug>.ts and listing it here.
export const topics: Topic[] = [databasesSql, distributedSystems, embeddingsRag];

const step = (topic: string, why: string) => ({ topic, why });

// The 14 approved careers. Paths are filled in batch by batch; a career appears on the site once a path is published.
export const careers: Career[] = [
  { slug: "software-engineer", group: "Software engineering", title: "Software Engineer", role: "software-engineer", description: "General software roles: writing, testing and shipping features in a team." },
  {
    slug: "backend-engineer", group: "Software engineering", title: "Backend Engineer", role: "backend-engineer", description: "APIs, databases and the services behind products.",
    // Draft from the approved prototype; most topics are not written yet (LP3).
    entry: { draft: true, steps: [
      step("programming-language", "Pick one: Java, C#, Python, Go or TypeScript. They are alternatives; choose the one your target jobs ask for."),
      step("data-structures-algorithms", "Enough to pass coding screens: arrays, hashing, trees, graphs and Big-O."),
      step("oop-solid", "Classes, interfaces, composition and the few patterns you will use."),
      step("git-command-line", "Branches, pull requests and getting around a Linux shell."),
      step("os-networking", "Processes, threads, TCP, DNS and what happens when you load a URL."),
      step("databases-sql", "Schemas, joins, indexes and transactions: the core of most backend work."),
      step("http-apis", "Methods, status codes, REST resources, pagination and errors."),
      step("backend-framework", "Spring Boot, ASP.NET Core, FastAPI, Go's net/http or Express: the one for your language."),
      step("auth-security", "Sessions, tokens, OAuth and the OWASP Top 10."),
      step("testing-debugging", "Unit and integration tests, and debugging code you didn't write."),
      step("docker-deployment", "Containers, configuration and a simple CI pipeline."),
      step("backend-project", "One small deployed API with tests that you can explain in an interview."),
    ] },
    advanced: { draft: true, steps: [
      step("runtime-performance", "Memory, garbage collection, profiling and the cost of common operations."),
      step("software-architecture", "Boundaries, modular monoliths versus services, and design patterns in context."),
      step("concurrency-async", "Threads, locks, async I/O and the race conditions they cause."),
      step("database-internals", "How indexes, query plans and isolation levels really work."),
      step("caching-messaging", "Cache invalidation, queues, streams and delivery guarantees."),
      step("distributed-systems", "Failure, replication, consistency and consensus between services."),
      step("observability-reliability", "Logs, metrics, traces, SLOs and incident response."),
      step("production-security", "Secrets, least privilege, dependency risk and secure design reviews."),
      step("system-design", "Designing for scale, in interviews and at work."),
      step("technical-ownership", "Design documents, code review and leading a project to production."),
    ] },
  },
  { slug: "frontend-engineer", group: "Software engineering", title: "Frontend Engineer", role: "frontend-engineer", also: "Front End Engineer, UI Engineer, Web Engineer", description: "Interfaces in the browser: HTML, CSS, JavaScript and React." },
  { slug: "full-stack-engineer", group: "Software engineering", title: "Full-Stack Engineer", role: "full-stack-engineer", description: "A product feature end to end, from database to interface." },
  { slug: "data-engineer", group: "Data and AI", title: "Data Engineer", role: "data-engineer", also: "Analytics Engineer, Data Platform Engineer, ETL Developer", description: "Pipelines, warehouses and data models for analytics and products." },
  { slug: "machine-learning-engineer", group: "Data and AI", title: "Machine Learning Engineer", role: "machine-learning-engineer", also: "ML Engineer, Software Engineer (Machine Learning)", description: "Training, evaluating and serving ML models in production." },
  {
    slug: "ai-engineer", group: "Data and AI", title: "AI Engineer", role: "ai-engineer", also: "Applied AI Engineer, LLM Engineer", description: "Applications built on large language models: RAG, agents and evaluation.",
    // Draft from the approved prototype (LP3).
    entry: { draft: true, steps: [
      step("python", "Typed Python, virtual environments, async and calling HTTP APIs."),
      step("git-command-line", "Version control and the shell; most AI tooling assumes both."),
      step("http-apis", "You will call model APIs and expose your own."),
      step("llm-fundamentals", "Tokens, context windows, sampling and why models hallucinate."),
      step("prompting-structured-outputs", "Clear prompts, examples, JSON schemas and tool calls."),
      step("embeddings-rag", "Connecting a model to your own data: the most common AI engineering task."),
      step("agents", "When a workflow is enough, when to use an agent, and how to keep it safe."),
      step("ai-evals", "Error analysis, test sets, graders and regression checks."),
      step("ai-security", "Prompt injection, data leakage and excessive agency."),
      step("shipping-ai-apps", "Latency, cost, streaming, logging and a small deployed project."),
    ] },
  },
  { slug: "forward-deployed-engineer", group: "Customer-facing engineering", title: "Forward Deployed Engineer", role: "forward-deployed-engineer", also: "Forward Deployed Software Engineer", description: "Building with customers on their own systems and data." },
  { slug: "solutions-engineer", group: "Customer-facing engineering", title: "Solutions Engineer", role: "solutions-engineer", also: "Solutions Architect, Sales Engineer, Solutions Consultant, Customer Engineer", description: "Technical discovery, demonstrations and integration design." },
  { slug: "quant-developer", group: "Specialized engineering", title: "Quantitative Developer", role: "quant-developer", also: "Quant Developer, C++ / Trading Systems / Low-Latency Engineer", description: "Low-latency C++ and trading systems." },
  { slug: "infrastructure-reliability-engineer", group: "Specialized engineering", title: "Infrastructure & Reliability Engineer", also: "DevOps Engineer, Platform Engineer, Site Reliability Engineer, SRE, Cloud Engineer", description: "The shared foundations of DevOps, platform, site reliability and cloud engineering." },
  { slug: "application-security-engineer", group: "Specialized engineering", title: "Application Security Engineer", also: "AppSec Engineer, Product Security Engineer, Software Security Engineer", description: "Securing software: secure design, code review and threat modeling." },
  { slug: "mobile-engineer", group: "Specialized engineering", title: "Mobile Engineer", also: "iOS Engineer, Android Engineer, Mobile Developer", description: "Apps for iOS, Android or both, with one platform as the usual starting point." },
  { slug: "embedded-firmware-engineer", group: "Specialized engineering", title: "Embedded & Firmware Engineer", also: "Embedded Software Engineer, Firmware Engineer", description: "C and C++ on microcontrollers: hardware, memory, real-time systems and debugging." },
];

export const getTopic = (slug: string) => topics.find((t) => t.slug === slug);
export const getCareer = (slug: string) => careers.find((c) => c.slug === slug);

// Drafts show in development only, so a batch can be reviewed before it is published.
const preview = process.env.NODE_ENV === "development";
const isPublished = (path?: LearningPath): path is LearningPath => !!path && path.steps.length > 0 && !path.draft && path.steps.every((s) => getTopic(s.topic));
export const visiblePath = (path?: LearningPath): path is LearningPath => !!path && path.steps.length > 0 && (preview || isPublished(path));
export const visibleCareers = careers.filter((c) => visiblePath(c.entry) || visiblePath(c.advanced));

// The careers whose published paths use a topic, for "In the paths for" on topic pages.
export const careersUsing = (slug: string) => visibleCareers.filter((c) => [c.entry, c.advanced].some((p) => visiblePath(p) && p.steps.some((s) => s.topic === slug)));

// Interview preparation for a career's role: the General preparation page for that role.
export const interviewHref = (c: Career) => (!c.role ? undefined : c.role === "software-engineer" ? "/companies/other" : `/companies/other/${c.role}`);

export const resourcesOf = (t: Topic): LearningResource[] => [...t.watch, ...t.read, ...t.practice, ...(t.books ?? [])].map((id) => library[id]);

// ---------- Build-time checks ----------

// An internal link must resolve to a question set (and group), a problem pattern or a guide.
function checkLink(href: string, where: string) {
  const url = new URL(href, "https://x.invalid");
  const [, section, slug] = url.pathname.split("/");
  const group = url.searchParams.get("group");
  const pattern = url.searchParams.get("pattern");
  const ok =
    section === "questions" ? !!getQuestionSet(slug) && (!group || getQuestionSet(slug)!.questions.some((q) => q.group === group))
    : section === "problems" ? !pattern || patterns.some((p) => p.name === pattern)
    : section === "getting-hired" ? !!getCareerGuide(slug)
    : false;
  if (!ok) throw new Error(`${where} links to missing interview preparation: ${href}`);
}

const used = new Set<string>();
for (const t of topics) {
  if (topics.filter((o) => o.slug === t.slug).length > 1) throw new Error(`Duplicate topic ${t.slug}`);
  if (careers.some((c) => c.slug === t.slug) || t.slug === "topics") throw new Error(`Topic slug ${t.slug} clashes with a route`);
  for (const id of [...t.watch, ...t.read, ...t.practice, ...(t.books ?? [])]) {
    if (!library[id]) throw new Error(`${t.slug} uses unknown resource ${id}`);
    used.add(id);
  }
  if (t.watch.some((id) => !["Video", "Playlist", "Course"].includes(library[id].kind))) throw new Error(`${t.slug}: Watch holds only videos, playlists and video courses`);
  if (t.watch.length === 0 && !t.noVideo) throw new Error(`${t.slug} has no video: add one or document why in noVideo`);
  if (t.read.length === 0 || t.practice.length === 0 || t.know.length === 0 || t.interview.length === 0) throw new Error(`${t.slug} is missing a required section`);
  if (![...t.watch, ...t.read].some((id) => library[id].access !== "Paid")) throw new Error(`${t.slug} needs a free way to learn it`);
  for (const link of t.interview) checkLink(link.href, t.slug);
}
for (const [id, r] of Object.entries(library)) {
  if (!used.has(id)) throw new Error(`Library resource ${id} is not used by any topic`);
  if (r.kind === "Video" && !r.duration) throw new Error(`Video ${id} needs its verified duration`);
  if (r.kind === "Playlist" && !r.videos) throw new Error(`Playlist ${id} needs its video count`);
  if (r.url.includes("utm_") || /[?&](tag|ref|aff|affiliate)=/.test(r.url)) throw new Error(`${id} looks like a tracking or affiliate link`);
}
if (new Set(Object.values(library).map((r) => r.url)).size !== Object.keys(library).length) throw new Error("Duplicate URL in the library");
// A library URL must not be copied elsewhere: reference the library entry instead.
const libraryEntries = new Set<Resource>(Object.values(library));
const elsewhere: Resource[] = [
  ...questionSets.flatMap((s) => s.resources), ...patterns.map((p) => p.resource), ...featuredResources,
  ...companies.flatMap((c) => c.officialResources), ...careerGuides.flatMap((g) => g.resources ?? []),
];
for (const r of elsewhere) if (!libraryEntries.has(r) && Object.values(library).some((l) => l.url === r.url)) throw new Error(`${r.url} is defined in the library; reference it instead of copying it`);
for (const c of careers) {
  if (careers.filter((o) => o.slug === c.slug).length > 1) throw new Error(`Duplicate career ${c.slug}`);
  if (c.role && !roles.some((r) => r.slug === c.role)) throw new Error(`${c.slug} has unknown role ${c.role}`);
  for (const path of [c.entry, c.advanced]) {
    if (!path) continue;
    if (!path.draft && !isPublished(path)) throw new Error(`${c.slug} has a non-draft path that is empty or uses unwritten topics`);
    if (new Set(path.steps.map((s) => s.topic)).size !== path.steps.length) throw new Error(`${c.slug} lists a topic twice`);
  }
}
