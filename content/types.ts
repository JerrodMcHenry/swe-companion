// Shared content types. TypeScript checks every content file against these at build time.
// It does not check that URLs work or that content is accurate; that is editorial review.

export type Link = { title: string; url: string };

// An external resource: what to use it for, and any account, paywall or version caveat.
export type Resource = Link & { note: string };

// A concise answer, optional code when the code is the answer, follow-ups, and a source that supports the
// technical answer (never evidence that employers ask the question). Unsourced answers are editorial advice.
export type Question = {
  group: string;
  question: string;
  answer: string;
  code?: string;
  followUps?: string[];
  source?: Link;
};

export type QuestionSet = {
  slug: string; // /questions/<slug>
  title: string;
  description: string;
  questions: Question[];
  resources: Resource[]; // Interview-prep resources first; documentation as reference.
};

// `also` lists equivalent job titles, which global search matches.
export const roles = [
  { slug: "software-engineer", title: "Software Engineer" },
  { slug: "backend-engineer", title: "Backend Engineer" },
  { slug: "frontend-engineer", title: "Frontend Engineer", also: "Front End Engineer, UI Engineer, Web Engineer" },
  { slug: "full-stack-engineer", title: "Full-Stack Engineer" },
  { slug: "data-engineer", title: "Data Engineer", also: "Analytics Engineer, Data Platform Engineer, ETL Developer" },
  { slug: "machine-learning-engineer", title: "Machine Learning Engineer", also: "ML Engineer, Software Engineer (Machine Learning)" }, // not research roles
  { slug: "ai-engineer", title: "AI Engineer", also: "Applied AI Engineer, LLM Engineer" },
  { slug: "forward-deployed-engineer", title: "Forward Deployed Engineer", also: "Forward Deployed Software Engineer" },
  { slug: "solutions-engineer", title: "Solutions Engineer", also: "Solutions Architect, Sales Engineer, Solutions Consultant, Customer Engineer, Applied AI Architect" },
  { slug: "quant-developer", title: "Quantitative Developer", also: "Quant Developer, Algorithm Developer, C++ / Trading Systems / Low-Latency Engineer" },
  { slug: "infrastructure-reliability-engineer", title: "Infrastructure & Reliability Engineer", also: "DevOps Engineer, Platform Engineer, Site Reliability Engineer, SRE, Cloud Engineer, Infrastructure Engineer" },
  { slug: "application-security-engineer", title: "Application Security Engineer", also: "AppSec Engineer, Product Security Engineer, Software Security Engineer, Security Engineer (application)" },
  { slug: "mobile-engineer", title: "Mobile Engineer", also: "iOS Engineer, Android Engineer, Mobile Developer, iOS Developer, Android Developer, React Native Developer, Flutter Developer" },
  { slug: "embedded-firmware-engineer", title: "Embedded & Firmware Engineer", also: "Embedded Software Engineer, Firmware Engineer, Embedded Systems Engineer" },
] as const;

export type RoleSlug = (typeof roles)[number]["slug"];

export type Evidence = "Official" | "Candidate-reported" | "Third-party" | "Editorial" | "Varies";

// A preparation category on a company page. Each one links straight to questions, problems or a guide
// (the catalogue with titles and links is in content/companies.ts).
export const categoryKeys = [
  "coding", "dsa", "python", "oop", "lld", "system-design", "sql", "behavioral", "practical", "projects",
  "apis", "backend", "javascript", "typescript", "react", "html-css", "os", "networking", "ai", "job-description",
  // Targeted links into one group of a shared question set:
  "api-design", "auth", "debugging", "llm-basics", "rag", "agents", "ai-evals", "ai-production", "ai-security", "ai-system-design",
  "ai-practical", "customer-discovery", "customer-integration", "customer-communication",
  "cpp", "cpp-memory", "cpp-concurrency", "cpp-practical", "concurrency", "performance", "os-memory",
  "frontend-performance", "frontend-system-design", "frontend-practical",
  "solutions-demos", "solutions-integration", "solutions-objections", "customer-practical",
  "analytical-sql", "data-modeling", "data-pipelines", "data-processing", "data-quality", "data-system-design", "data-practical",
  "ml-fundamentals", "ml-features", "ml-evaluation", "ml-practical", "ml-system-design", "ml-serving", "ml-monitoring",
  "infra-linux", "infra-kubernetes", "infra-cicd", "infra-reliability", "infra-cloud",
  "appsec-web", "appsec-design", "appsec-review", "appsec-supply", "appsec-program",
  "mobile-platform", "mobile-ui", "mobile-data", "mobile-architecture", "mobile-release",
  "embedded-c", "embedded-mcu", "embedded-realtime", "embedded-debugging", "embedded-design",
] as const;
export type CategoryKey = (typeof categoryKeys)[number];

export type Company = {
  slug: string; // /companies/<slug>
  name: string;
  group: "Big Tech" | "AI Companies" | "Quantitative Trading" | "Types of Employer"; // homepage group
  roles?: RoleSlug[]; // roles with hiring evidence at this employer; default Software, Backend and Full-Stack Engineer
  levels?: string; // one line on who the reviewed postings target, shown when it affects eligibility
  icon?: string; // neutral icon name for employer types without a logo
  tagline: string; // one line under the name
  card: string; // short text on the homepage card
  categories: CategoryKey[]; // what to prepare for every role, most important first
  roleCategories?: Partial<Record<RoleSlug, CategoryKey[]>>; // replaces `categories` where the role changes the interview
  notes?: Partial<Record<CategoryKey, string>>; // employer-specific line under a category
  officialResources: Resource[]; // the employer's own preparation pages
  // Collapsed "Interview process, eligibility and sources" section:
  facts: { label: string; value: string; evidence: Evidence }[]; // at most four
  formats: { name: string; detail: string; evidence: Evidence }[];
  caveat: string;
  details: { heading: string; items: string[] }[];
  sources: Link[];
  checked: string; // date the evidence was last checked (not a human review of every claim)
};

export type Difficulty = "Easy" | "Medium" | "Hard";
export type ProblemPriority = "Core" | "Important" | "Optional";

export type Pattern = { name: string; resource: Resource }; // the best explanation of the pattern

export type Problem = {
  name: string;
  url: string; // the problem itself
  difficulty: Difficulty;
  pattern: string; // a Pattern name
  priority: ProblemPriority; // general, editorial
  explanation?: Link; // a walkthrough of this exact problem
  employers?: Record<string, ProblemPriority>; // company slug -> priority in that employer's selection
  role?: RoleSlug; // role practice (SQL for backend, JavaScript for full-stack) rather than general DSA
};

// A titled block of short items, used by career guides.
export type GuidanceBlock = { heading: string; items: string[] };

export type CareerGuide = {
  slug: string; // /getting-hired/<slug>
  title: string;
  description: string;
  guidance?: GuidanceBlock[];
  recommendations?: string[];
  interviewQuestions?: string[];
  mistakes?: string[];
  resources?: Resource[];
  relatedQuestions?: string[]; // question set slugs
  relatedGuides?: string[]; // paths such as "/getting-hired/resume"
};

// ---------- Learning Paths ----------

export type Access = "Free" | "Free with account" | "Partly free" | "Paid";

// A learning resource, defined once in content/library.ts and referenced by id from topics (and from question
// sets where the same resource serves both). It is a Resource, so question sets and the Resource Library use it as is.
export type LearningResource = Resource & {
  kind: "Video" | "Playlist" | "Course" | "Article" | "Docs" | "Repo" | "Book" | "Exercise";
  by: string; // educator, channel, author or organisation
  access: Access;
  duration?: string; // videos only, as verified on the video page (h:mm:ss or m:ss)
  videos?: number; // playlists only: number of videos (never an invented total runtime)
  level?: "Entry" | "Intermediate" | "Advanced";
};

// A shared learning topic (content/topics/<slug>.ts). Lists hold library ids, ordered by usefulness. `start` names the
// recommended starting point in a list only where one resource is clearly the best place to begin. A topic file
// exists only when the topic is complete and verified.
export type Topic = {
  slug: string; // /learn/topics/<slug>
  title: string;
  summary: string; // one line for lists and search
  why: string;
  know: string[];
  watch: string[];
  noVideo?: string; // why there is no credible free video (documented exception instead of a weak pick)
  read: string[];
  practice: string[];
  books?: string[]; // optional deeper study, including paid
  start?: { watch?: string; read?: string; practice?: string }; // intentional "Start here" picks
  howToUse?: string; // one or two sentences on how the resources relate (alternatives, complements, what covers what)
  practiceNote?: string; // one line for a suggested exercise that is not a link
  interview: { title: string; href: string; detail: string }[]; // links into question sets and problems
  checked: string; // date the resources were last verified (not a human expert review)
};

// A learning path: an ordered list of shared topics, each with why it matters for this career. A step can instead
// offer alternatives (`choose`, e.g. one backend language): the user picks one, never all of them.
export type PathStep = { topic: string; why: string } | { choose: string[]; title: string; why: string };
export type LearningPath = { steps: PathStep[]; draft?: boolean };

export type Career = {
  slug: string; // /learn/<slug>
  title: string;
  group: "Software engineering" | "Data and AI" | "Customer-facing engineering" | "Specialized engineering";
  also?: string; // equivalent job titles, matched by search
  description: string;
  role?: RoleSlug; // the existing interview preparation role, if there is one
  entry?: LearningPath;
  advanced?: LearningPath;
};
