import type { Career, LearningPath, LearningResource, PathStep, Resource, Topic } from "./types";
import { roles } from "./types";
import { library } from "./library";
import { getQuestionSet, questionSets } from "./questions";
import { patterns } from "./problems";
import { careerGuides, getCareerGuide } from "./career-guides";
import { companies } from "./companies";
import { featuredResources } from "./resources";
import t_accessibility from "./topics/accessibility";
import t_agents from "./topics/agents";
import t_ai_evals from "./topics/ai-evals";
import t_ai_security from "./topics/ai-security";
import t_ai_system_design from "./topics/ai-system-design";
import t_android_kotlin from "./topics/android-kotlin";
import t_api_security from "./topics/api-security";
import t_appsec_program from "./topics/appsec-program";
import t_auth from "./topics/auth";
import t_backend_frameworks from "./topics/backend-frameworks";
import t_browser_dom from "./topics/browser-dom";
import t_c_programming from "./topics/c-programming";
import t_caching_messaging from "./topics/caching-messaging";
import t_ci_cd from "./topics/ci-cd";
import t_cloud_fundamentals from "./topics/cloud-fundamentals";
import t_cloud_security_identity from "./topics/cloud-security-identity";
import t_computer_architecture from "./topics/computer-architecture";
import t_concurrency_async from "./topics/concurrency-async";
import t_cpp from "./topics/cpp";
import t_csharp_dotnet from "./topics/csharp-dotnet";
import t_customer_communication from "./topics/customer-communication";
import t_data_modeling from "./topics/data-modeling";
import t_data_pipelines_orchestration from "./topics/data-pipelines-orchestration";
import t_data_quality from "./topics/data-quality";
import t_data_structures_algorithms from "./topics/data-structures-algorithms";
import t_data_system_design from "./topics/data-system-design";
import t_data_warehouses_dbt from "./topics/data-warehouses-dbt";
import t_database_internals from "./topics/database-internals";
import t_databases_sql from "./topics/databases-sql";
import t_debugging from "./topics/debugging";
import t_deep_learning from "./topics/deep-learning";
import t_distributed_processing_spark from "./topics/distributed-processing-spark";
import t_distributed_systems from "./topics/distributed-systems";
import t_docker_deployment from "./topics/docker-deployment";
import t_electronics_basics from "./topics/electronics-basics";
import t_embedded_toolchain_debugging from "./topics/embedded-toolchain-debugging";
import t_embeddings_rag from "./topics/embeddings-rag";
import t_enterprise_integrations from "./topics/enterprise-integrations";
import t_feature_engineering from "./topics/feature-engineering";
import t_firmware_architecture from "./topics/firmware-architecture";
import t_flutter from "./topics/flutter";
import t_frontend_security from "./topics/frontend-security";
import t_frontend_system_design from "./topics/frontend-system-design";
import t_frontend_testing from "./topics/frontend-testing";
import t_full_stack_apps from "./topics/full-stack-apps";
import t_git_version_control from "./topics/git-version-control";
import t_go from "./topics/go";
import t_html_css from "./topics/html-css";
import t_http_apis from "./topics/http-apis";
import t_infrastructure_as_code from "./topics/infrastructure-as-code";
import t_ios_swift from "./topics/ios-swift";
import t_java from "./topics/java";
import t_javascript from "./topics/javascript";
import t_kubernetes from "./topics/kubernetes";
import t_kubernetes_operations from "./topics/kubernetes-operations";
import t_linux_command_line from "./topics/linux-command-line";
import t_linux_troubleshooting from "./topics/linux-troubleshooting";
import t_llm_fundamentals from "./topics/llm-fundamentals";
import t_low_latency_performance from "./topics/low-latency-performance";
import t_math_for_ml from "./topics/math-for-ml";
import t_microcontrollers_peripherals from "./topics/microcontrollers-peripherals";
import t_ml_fundamentals from "./topics/ml-fundamentals";
import t_ml_system_design from "./topics/ml-system-design";
import t_mlops from "./topics/mlops";
import t_mobile_architecture from "./topics/mobile-architecture";
import t_mobile_data_networking from "./topics/mobile-data-networking";
import t_mobile_performance_security from "./topics/mobile-performance-security";
import t_mobile_testing_release from "./topics/mobile-testing-release";
import t_model_evaluation from "./topics/model-evaluation";
import t_model_selection_fine_tuning from "./topics/model-selection-fine-tuning";
import t_networking from "./topics/networking";
import t_numpy_pandas from "./topics/numpy-pandas";
import t_observability_reliability from "./topics/observability-reliability";
import t_oop_solid from "./topics/oop-solid";
import t_operating_systems from "./topics/operating-systems";
import t_platform_engineering from "./topics/platform-engineering";
import t_programming_fundamentals from "./topics/programming-fundamentals";
import t_prompting_structured_outputs from "./topics/prompting-structured-outputs";
import t_python from "./topics/python";
import t_react from "./topics/react";
import t_react_native from "./topics/react-native";
import t_reliability_architecture from "./topics/reliability-architecture";
import t_rtos from "./topics/rtos";
import t_secure_code_review from "./topics/secure-code-review";
import t_security_fundamentals from "./topics/security-fundamentals";
import t_shipping_ai_apps from "./topics/shipping-ai-apps";
import t_software_architecture from "./topics/software-architecture";
import t_solution_architecture from "./topics/solution-architecture";
import t_state_data_fetching from "./topics/state-data-fetching";
import t_streaming from "./topics/streaming";
import t_supply_chain_security from "./topics/supply-chain-security";
import t_system_design from "./topics/system-design";
import t_technical_demos_pocs from "./topics/technical-demos-pocs";
import t_technical_discovery from "./topics/technical-discovery";
import t_technical_ownership from "./topics/technical-ownership";
import t_testing from "./topics/testing";
import t_threat_modeling from "./topics/threat-modeling";
import t_trading_systems from "./topics/trading-systems";
import t_typescript from "./topics/typescript";
import t_web_performance from "./topics/web-performance";
import t_web_security_testing from "./topics/web-security-testing";

// Learning Paths: optional suggested topic orders for each engineering career. Shared topics live in content/topics,
// resources in content/library.ts. A path is published only when it is not a draft and every topic in it exists;
// drafts are visible in `npm run dev` only, so work in progress never reaches the static site.

// Every written topic. Add a topic by creating content/topics/<slug>.ts and listing it here.
export const topics: Topic[] = [
  t_accessibility, t_agents, t_ai_evals, t_ai_security, t_ai_system_design, t_android_kotlin, t_api_security, t_appsec_program, t_auth, t_backend_frameworks, t_browser_dom, t_c_programming, t_caching_messaging, t_ci_cd, t_cloud_fundamentals, t_cloud_security_identity, t_computer_architecture, t_concurrency_async, t_cpp, t_csharp_dotnet, t_customer_communication, t_data_modeling, t_data_pipelines_orchestration, t_data_quality, t_data_structures_algorithms, t_data_system_design, t_data_warehouses_dbt, t_database_internals, t_databases_sql, t_debugging, t_deep_learning, t_distributed_processing_spark, t_distributed_systems, t_docker_deployment, t_electronics_basics, t_embedded_toolchain_debugging, t_embeddings_rag, t_enterprise_integrations, t_feature_engineering, t_firmware_architecture, t_flutter, t_frontend_security, t_frontend_system_design, t_frontend_testing, t_full_stack_apps, t_git_version_control, t_go, t_html_css, t_http_apis, t_infrastructure_as_code, t_ios_swift, t_java, t_javascript, t_kubernetes, t_kubernetes_operations, t_linux_command_line, t_linux_troubleshooting, t_llm_fundamentals, t_low_latency_performance, t_math_for_ml, t_microcontrollers_peripherals, t_ml_fundamentals, t_ml_system_design, t_mlops, t_mobile_architecture, t_mobile_data_networking, t_mobile_performance_security, t_mobile_testing_release, t_model_evaluation, t_model_selection_fine_tuning, t_networking, t_numpy_pandas, t_observability_reliability, t_oop_solid, t_operating_systems, t_platform_engineering, t_programming_fundamentals, t_prompting_structured_outputs, t_python, t_react, t_react_native, t_reliability_architecture, t_rtos, t_secure_code_review, t_security_fundamentals, t_shipping_ai_apps, t_software_architecture, t_solution_architecture, t_state_data_fetching, t_streaming, t_supply_chain_security, t_system_design, t_technical_demos_pocs, t_technical_discovery, t_technical_ownership, t_testing, t_threat_modeling, t_trading_systems, t_typescript, t_web_performance, t_web_security_testing,
];

const step = (topic: string, why: string) => ({ topic, why });
const choose = (title: string, topics: string[], why: string) => ({ choose: topics, title, why });

// The 14 approved careers. A path stays a draft (`draft: true`) until every topic is written and reviewed; a career appears on the site
// once one of its paths is published. Each step says why the topic matters for this career.
export const careers: Career[] = [
  {
    slug: "software-engineer", group: "Software engineering", title: "Software Engineer", role: "software-engineer",
    description: "General software roles: writing, testing and shipping features in a team.",
    entry: { steps: [
      step("programming-fundamentals", "New to programming? Start here. Skip it if you already write code comfortably."),
      choose("One language for coding interviews", ["python", "java", "cpp", "javascript", "csharp-dotnet", "go"], "Pick one and get fluent in it. Python is the most common interview choice; use the language your target jobs ask for."),
      step("data-structures-algorithms", "Most software engineering interviews include coding problems built on these."),
      step("oop-solid", "How to structure code that others can read and change."),
      step("git-version-control", "Every team works through branches, pull requests and code review."),
      step("linux-command-line", "Most services run on Linux, and most tooling assumes a shell."),
      step("testing", "Professional code ships with tests; interviewers notice when you test without being asked."),
      step("debugging", "A large share of real work is finding out why something doesn't work."),
      step("databases-sql", "Almost every product stores data; SQL is a basic working skill."),
      step("http-apis", "Most software talks to other software over HTTP."),
      step("operating-systems", "Processes, threads and memory explain how your code actually runs."),
      step("networking", "What happens between a request leaving your code and a response coming back."),
      step("security-fundamentals", "Every engineer is responsible for not shipping common vulnerabilities."),
    ] },
    advanced: { steps: [
      step("software-architecture", "Structuring larger systems so teams can change them safely."),
      step("system-design", "Expected in interviews and design reviews once you have some experience."),
      step("concurrency-async", "Correctness and performance when work happens at the same time."),
      step("distributed-systems", "What changes when your system runs on many machines."),
      step("database-internals", "Why queries are slow and how to make them fast."),
      step("caching-messaging", "The two most common tools for scale and decoupling."),
      step("observability-reliability", "Knowing what production is doing and recovering when it breaks."),
      step("cloud-fundamentals", "Where most software is deployed and what it costs."),
      step("technical-ownership", "Design documents, code review and leading work to production."),
    ] },
  },
  {
    slug: "backend-engineer", group: "Software engineering", title: "Backend Engineer", role: "backend-engineer",
    description: "APIs, databases and the services behind products.",
    entry: { steps: [
      choose("One backend language", ["java", "csharp-dotnet", "python", "go", "typescript"], "Pick one. Java and C# are common in banks, insurers and large enterprises; Python, Go and TypeScript in startups and cloud-native teams. Match the jobs you want."),
      step("data-structures-algorithms", "Enough to pass coding screens: hashing, trees, graphs and complexity."),
      step("oop-solid", "Service code is organized around classes, interfaces and a few patterns."),
      step("git-version-control", "Branches, pull requests and reviewing other people's changes."),
      step("linux-command-line", "Backend services run on Linux; you will debug them from a shell."),
      step("networking", "TCP, DNS and TLS sit under every request your service handles."),
      step("databases-sql", "Schemas, joins, indexes and transactions: the core of most backend work."),
      step("http-apis", "Designing and implementing the APIs other teams and clients depend on."),
      step("backend-frameworks", "One framework for your language: Spring Boot, ASP.NET Core, FastAPI or Django, Go's standard library, or Express or NestJS."),
      step("auth", "Almost every backend decides who a user is and what they may do."),
      step("security-fundamentals", "Injection, broken access control and leaked secrets are backend failures."),
      step("testing", "Unit and integration tests for services and their databases."),
      step("debugging", "Reading logs and stack traces, and reproducing production bugs."),
      step("docker-deployment", "Packaging a service and shipping it through a pipeline."),
    ] },
    advanced: { steps: [
      step("concurrency-async", "Handling many requests at once without races or deadlocks."),
      step("database-internals", "Query plans, isolation and locking when the database becomes the bottleneck."),
      step("caching-messaging", "Caches, queues and streams, and their delivery guarantees."),
      step("software-architecture", "Service boundaries, modular monoliths versus microservices, and coupling."),
      step("distributed-systems", "Failure, replication, consistency and consensus between services."),
      step("observability-reliability", "Logs, metrics, traces, SLOs and incident response."),
      step("cloud-fundamentals", "Compute, storage, networking and identity in a cloud provider."),
      step("system-design", "Designing for scale, in interviews and at work."),
      step("operating-systems", "Memory, system calls and scheduling when you tune performance."),
      step("technical-ownership", "Design documents, code review and leading a project to production."),
    ] },
  },
  {
    slug: "frontend-engineer", group: "Software engineering", title: "Frontend Engineer", role: "frontend-engineer", also: "Front End Engineer, UI Engineer, Web Engineer",
    description: "Interfaces in the browser: HTML, CSS, JavaScript and React.",
    entry: { steps: [
      step("html-css", "The structure and layout of every page you build."),
      step("javascript", "The language of the browser; frontend interviews test it directly."),
      step("browser-dom", "How the browser turns your code into pixels and handles events."),
      step("typescript", "Most professional frontend codebases now use TypeScript."),
      step("react", "The most common framework in frontend postings. Angular and Vue are alternatives if your target jobs use them."),
      step("state-data-fetching", "Managing state and server data is where most frontend bugs live."),
      step("http-apis", "Your interface is only as good as its conversation with the backend."),
      step("accessibility", "Interfaces must work with a keyboard and a screen reader; many teams test this."),
      step("frontend-testing", "Component and end-to-end tests that catch regressions."),
      step("git-version-control", "Branches, pull requests and code review."),
      step("debugging", "Using browser DevTools to find layout, script and network problems."),
      step("data-structures-algorithms", "Frontend interviews usually include some coding problems, often lighter than backend ones."),
    ] },
    advanced: { steps: [
      step("web-performance", "Core Web Vitals, rendering strategies and making large apps fast."),
      step("frontend-security", "XSS, CSP, cookies and CORS: the browser's security model."),
      step("auth", "Login flows, sessions and tokens from the frontend's side."),
      step("networking", "HTTP caching, CDNs and why requests are slow."),
      step("frontend-system-design", "Component architecture, design systems and frontend design interviews."),
      step("system-design", "Senior frontend roles often share system design rounds with backend."),
      step("technical-ownership", "Design documents, code review and leading frontend projects."),
    ] },
  },
  {
    slug: "full-stack-engineer", group: "Software engineering", title: "Full-Stack Engineer", role: "full-stack-engineer",
    description: "A product feature end to end, from database to interface. Adds frontend, integration and deployment depth to general software engineering.",
    entry: { steps: [
      step("javascript", "Most full-stack roles use JavaScript or TypeScript on both sides."),
      step("typescript", "Shared types between frontend and backend prevent whole classes of bugs."),
      step("html-css", "Building and laying out the interface."),
      step("react", "The most common frontend framework in full-stack postings."),
      step("http-apis", "The contract between your frontend and backend."),
      step("backend-frameworks", "Node with Express or NestJS is common; use your team's language if it differs."),
      step("databases-sql", "Modeling and querying the data behind the feature."),
      step("auth", "Login, sessions and permissions across the whole stack."),
      step("testing", "Tests at each layer, from functions to the full user flow."),
      step("git-version-control", "Branches, pull requests and code review."),
      step("docker-deployment", "Shipping the whole application, not just your part of it."),
      step("full-stack-apps", "Putting it together: one complete, deployed application you can explain."),
      step("data-structures-algorithms", "Most full-stack interviews still include coding problems."),
    ] },
    advanced: { steps: [
      step("state-data-fetching", "Server state, caching and optimistic updates in larger apps."),
      step("web-performance", "Rendering strategies and performance across server and client."),
      step("frontend-security", "Browser-side security: XSS, CSP, cookies and CORS."),
      step("security-fundamentals", "Server-side security: injection, access control and secrets."),
      step("caching-messaging", "Scaling the backend with caches and background jobs."),
      step("software-architecture", "Keeping a growing codebase changeable across the stack."),
      step("observability-reliability", "Monitoring the whole user journey in production."),
      step("cloud-fundamentals", "Hosting, storage and identity in a cloud provider."),
      step("system-design", "Designing complete products in interviews and at work."),
      step("technical-ownership", "Leading features from design document to production."),
    ] },
  },
  {
    slug: "data-engineer", group: "Data and AI", title: "Data Engineer", role: "data-engineer", also: "Analytics Engineer, Data Platform Engineer, ETL Developer",
    description: "Pipelines, warehouses and data models for analytics and products.",
    entry: { steps: [
      step("python", "The most common language for pipelines and data tooling."),
      step("databases-sql", "SQL is the main tool of the job and of data engineering interviews."),
      step("data-modeling", "Designing tables that analysts can trust and query efficiently."),
      step("numpy-pandas", "Exploring and transforming data in Python."),
      step("data-pipelines-orchestration", "Building reliable, rerunnable batch pipelines."),
      step("data-warehouses-dbt", "Where analytics data lives and how it is transformed."),
      step("data-quality", "Catching bad data before it reaches a dashboard or model."),
      step("git-version-control", "Pipelines are code: branches, reviews and history."),
      step("linux-command-line", "Running and debugging jobs on servers and containers."),
      step("cloud-fundamentals", "Most data platforms run on a cloud provider's storage and compute."),
      step("data-structures-algorithms", "Many data engineering interviews include a Python coding round."),
    ] },
    advanced: { steps: [
      step("distributed-processing-spark", "Processing data that doesn't fit on one machine."),
      step("streaming", "Real-time pipelines, Kafka and stream processing."),
      step("database-internals", "Storage engines, indexes and query plans behind every warehouse."),
      step("distributed-systems", "Partitioning, replication and delivery guarantees in data platforms."),
      step("data-system-design", "Designing data platforms in interviews and at work."),
      step("observability-reliability", "Monitoring pipelines and meeting freshness targets."),
      step("technical-ownership", "Leading data projects and working with analysts and product teams."),
    ] },
  },
  {
    slug: "machine-learning-engineer", group: "Data and AI", title: "Machine Learning Engineer", role: "machine-learning-engineer", also: "ML Engineer, Software Engineer (Machine Learning)",
    description: "Training, evaluating and serving ML models in production. Distinct from AI Engineer, which builds applications on existing large language models.",
    entry: { steps: [
      step("python", "The language of almost all ML work."),
      step("numpy-pandas", "Handling data and numbers efficiently in Python."),
      step("math-for-ml", "The working mathematics behind models: intuition, not proofs."),
      step("ml-fundamentals", "Core models, training and the bias–variance trade-off."),
      step("model-evaluation", "Choosing metrics and validating models without fooling yourself."),
      step("feature-engineering", "Turning raw data into inputs a model can learn from."),
      step("deep-learning", "Neural networks and training with a framework such as PyTorch."),
      step("databases-sql", "Getting training data usually starts with SQL."),
      step("data-structures-algorithms", "ML engineer interviews usually include standard coding rounds."),
      step("git-version-control", "Versioning code and collaborating on experiments."),
    ] },
    advanced: { steps: [
      step("mlops", "Serving, pipelines, monitoring and retraining in production."),
      step("ml-system-design", "Designing recommendation, ranking and other ML systems end to end."),
      step("distributed-processing-spark", "Feature pipelines on data too large for one machine."),
      step("llm-fundamentals", "Many ML teams now build on large language models."),
      step("model-selection-fine-tuning", "Fine-tuning and inference optimization for large models."),
      step("cloud-fundamentals", "Training and serving on cloud infrastructure."),
      step("system-design", "The software systems around the model."),
      step("technical-ownership", "Leading ML projects from problem framing to production."),
    ] },
  },
  {
    slug: "ai-engineer", group: "Data and AI", title: "AI Engineer", role: "ai-engineer", also: "Applied AI Engineer, LLM Engineer",
    description: "Applications built on large language models: RAG, agents and evaluation. Applied engineering on existing models, not training models or ML research.",
    entry: { steps: [
      step("python", "The main language of AI tooling and model APIs."),
      step("git-version-control", "Version control for prompts, code and evaluation sets."),
      step("http-apis", "You will call model APIs and expose your own."),
      step("ml-fundamentals", "Enough ML vocabulary to work with models and ML colleagues; research depth is not required."),
      step("llm-fundamentals", "Tokens, context windows, sampling and why models hallucinate."),
      step("prompting-structured-outputs", "Clear prompts, JSON schemas and tool calls."),
      step("embeddings-rag", "Connecting a model to your own data: the most common AI engineering task."),
      step("agents", "When a workflow is enough, when to use an agent, and how to keep it safe."),
      step("ai-evals", "Error analysis, test sets and graders: how you know it works."),
      step("ai-security", "Prompt injection, data leakage and excessive agency."),
      step("shipping-ai-apps", "Latency, cost, streaming, monitoring and a small deployed project."),
    ] },
    advanced: { steps: [
      step("math-for-ml", "Deeper intuition for embeddings, training and evaluation statistics."),
      step("deep-learning", "How the models you build on are trained."),
      step("model-selection-fine-tuning", "Choosing models, fine-tuning and inference optimization."),
      step("ai-system-design", "Designing complete LLM applications in interviews and at work."),
      step("system-design", "The software systems around AI features."),
      step("observability-reliability", "Monitoring quality, latency and cost in production."),
      step("cloud-fundamentals", "Deploying and scaling AI services."),
      step("technical-ownership", "Leading AI projects and setting quality bars."),
    ] },
  },
  {
    slug: "forward-deployed-engineer", group: "Customer-facing engineering", title: "Forward Deployed Engineer", role: "forward-deployed-engineer", also: "Forward Deployed Software Engineer",
    description: "Building with customers on their own systems and data. Most reviewed postings ask for several years of experience.",
    entry: { steps: [
      choose("One main language", ["python", "javascript"], "Python and TypeScript or JavaScript appear most often in the postings reviewed. Pick one to be fluent in."),
      step("data-structures-algorithms", "FDE interviews usually include coding problems."),
      step("http-apis", "Most deployments start by connecting systems through APIs."),
      step("databases-sql", "Customer data usually lives in a database you have to query."),
      step("auth", "Enterprise customers care how you authenticate and authorize."),
      step("full-stack-apps", "FDEs often build complete working tools for a customer."),
      step("llm-fundamentals", "Many FDE roles now deploy AI products."),
      step("prompting-structured-outputs", "Getting reliable output from models in customer workflows."),
      step("embeddings-rag", "Connecting models to a customer's documents and data."),
      step("technical-discovery", "Understanding what the customer actually needs before building."),
      step("enterprise-integrations", "SSO, webhooks and data integration with customer systems."),
      step("customer-communication", "Explaining technical work and managing expectations."),
      step("debugging", "Fixing problems in systems you didn't build, often live."),
    ] },
    advanced: { steps: [
      step("agents", "Agentic workflows are a common deployment pattern."),
      step("ai-evals", "Proving to a customer that the system works on their data."),
      step("ai-security", "Prompt injection and data exposure in customer environments."),
      step("shipping-ai-apps", "Taking a prototype to production for a customer."),
      step("technical-demos-pocs", "Scoping proofs of concept to success criteria."),
      step("solution-architecture", "Designing solutions that fit a customer's architecture."),
      step("cloud-fundamentals", "Deploying into customer cloud accounts."),
      step("system-design", "Designing systems under real customer constraints."),
      step("observability-reliability", "Keeping customer deployments healthy."),
      step("technical-ownership", "Owning outcomes with customers and internal teams."),
    ] },
  },
  {
    slug: "solutions-engineer", group: "Customer-facing engineering", title: "Solutions Engineer", role: "solutions-engineer", also: "Solutions Architect, Sales Engineer, Solutions Consultant, Customer Engineer",
    description: "Technical discovery, demonstrations and integration design for customers. Forward Deployed Engineers usually build and ship more code themselves.",
    entry: { steps: [
      choose("One scripting language", ["python", "javascript"], "Enough to build demos, scripts and sample integrations. Pick one."),
      step("networking", "Customers ask how traffic flows, what is exposed and why it is slow."),
      step("http-apis", "Most integrations you design and demonstrate are API-based."),
      step("auth", "Security reviews always ask about authentication and authorization."),
      step("databases-sql", "Customers' data and reporting questions often come down to SQL."),
      step("cloud-fundamentals", "Most products are sold into cloud environments."),
      step("linux-command-line", "Setting up and troubleshooting environments."),
      step("security-fundamentals", "Answering security questionnaires credibly."),
      step("technical-discovery", "Finding the real requirements behind a customer request."),
      step("technical-demos-pocs", "Demonstrations and proofs of concept that address those requirements."),
      step("customer-communication", "Explaining trade-offs to technical and non-technical audiences."),
    ] },
    advanced: { steps: [
      step("enterprise-integrations", "SSO, SCIM, webhooks and data integration at enterprise scale."),
      step("solution-architecture", "Designing solutions and leading architecture reviews with customers."),
      step("system-design", "Reasoning about scale, reliability and cost in customer designs."),
      step("observability-reliability", "What customers need to operate the solution."),
      step("llm-fundamentals", "AI products are a growing share of what solutions engineers sell and integrate."),
      step("embeddings-rag", "The most common pattern in AI solutions."),
      step("technical-ownership", "Leading technical relationships and internal advocacy."),
    ] },
  },
  {
    slug: "quant-developer", group: "Specialized engineering", title: "Quantitative Developer", role: "quant-developer", also: "Quant Developer, C++ / Trading Systems / Low-Latency Engineer",
    description: "Trading systems and research infrastructure. Software engineering, not quantitative research or trading.",
    entry: { steps: [
      step("cpp", "The main language for low-latency trading systems. Some firms and teams are Python-, Java- or OCaml-first: check the postings."),
      step("python", "Used for tooling, data and research infrastructure at most firms."),
      step("data-structures-algorithms", "Quant developer interviews include demanding coding rounds."),
      step("operating-systems", "Processes, memory and scheduling decide how fast your code runs."),
      step("linux-command-line", "Trading systems run on Linux servers you will operate."),
      step("networking", "Market data and orders travel over the network; latency matters."),
      step("computer-architecture", "Caches and memory layout often matter more than algorithms at low latency."),
      step("concurrency-async", "Multithreaded systems without races."),
      step("numpy-pandas", "Working with market and research data in Python."),
      step("testing", "Bugs in trading systems cost money; testing is a core skill."),
      step("debugging", "Finding problems in fast, concurrent systems."),
      step("git-version-control", "Branches, reviews and history."),
    ] },
    advanced: { steps: [
      step("low-latency-performance", "Measuring and removing latency on the hot path."),
      step("trading-systems", "Market data, order books, order management and risk checks."),
      step("distributed-systems", "Replication and failure handling in trading infrastructure."),
      step("observability-reliability", "Monitoring systems where seconds of downtime matter."),
      step("system-design", "Designing trading and data systems in interviews and at work."),
      step("technical-ownership", "Owning critical systems with traders and researchers."),
    ] },
  },
  {
    slug: "infrastructure-reliability-engineer", role: "infrastructure-reliability-engineer", group: "Specialized engineering", title: "Infrastructure & Reliability Engineer",
    also: "DevOps Engineer, Platform Engineer, Site Reliability Engineer, SRE, Cloud Engineer, Infrastructure Engineer",
    description: "One path for the shared foundations of DevOps, platform, site reliability and cloud engineering. Often reached after a few years in software engineering or systems administration.",
    entry: { steps: [
      step("linux-command-line", "Daily infrastructure work happens in a shell on Linux machines."),
      step("networking", "DNS, TCP, TLS and load balancers come up in almost every outage."),
      choose("One automation language", ["python", "go"], "Python is the most common for scripts and tooling; Go is common for cloud-native tools and Kubernetes work. Bash basics are covered in the Linux topic."),
      step("git-version-control", "Infrastructure changes are code, reviewed through pull requests."),
      step("docker-deployment", "Containers are the unit of deployment almost everywhere."),
      step("cloud-fundamentals", "Pick the provider your target employers use; certifications are optional."),
      step("kubernetes", "Kubernetes appears in most platform and SRE postings; start with the core objects."),
      step("infrastructure-as-code", "Cloud resources are created and changed through code, not consoles."),
      step("ci-cd", "Delivery automation: the centre of DevOps and much platform work."),
      step("linux-troubleshooting", "Troubleshooting a broken system is a common interview format and the daily job."),
      step("observability-reliability", "SLOs, alerting and incident response: the centre of SRE work."),
    ] },
    advanced: { steps: [
      step("kubernetes-operations", "Running clusters in production: architecture, networking, upgrades and debugging."),
      step("reliability-architecture", "Capacity planning, disaster recovery and large-scale design reviews."),
      step("distributed-systems", "Why replicated systems fail in the ways they do."),
      step("system-design", "Designing services for scale, a common round for SRE and platform roles."),
      step("cloud-security-identity", "IAM, secrets and encryption: the most common source of cloud incidents."),
      step("platform-engineering", "Internal developer platforms, golden paths and developer experience."),
      step("operating-systems", "Memory, scheduling and system calls behind performance problems."),
      step("security-fundamentals", "Infrastructure engineers own patching, least privilege and secrets."),
      step("technical-ownership", "Leading migrations, on-call improvements and cross-team changes."),
    ] },
  },
  {
    slug: "application-security-engineer", role: "application-security-engineer", group: "Specialized engineering", title: "Application Security Engineer",
    also: "AppSec Engineer, Product Security Engineer, Software Security Engineer, Security Engineer (application)",
    description: "Securing software: secure design, code review, security testing and supply-chain security. Usually reached after software engineering experience.",
    entry: { steps: [
      step("programming-fundamentals", "You will read and review other people's code every day. Skip this if you already program."),
      choose("One language for reading and writing code", ["python", "javascript", "java", "go"], "Pick the language most common in the codebases you want to secure; Python is useful for security tooling."),
      step("http-apis", "Most application vulnerabilities live in HTTP requests and API design."),
      step("networking", "How traffic flows, what TLS protects and what it doesn't."),
      step("linux-command-line", "Security tools and labs assume a shell."),
      step("security-fundamentals", "The baseline: the OWASP Top 10, injection, secrets and least privilege."),
      step("auth", "Authentication and access control are where many serious bugs are found."),
      step("frontend-security", "XSS, CSP, cookies and CORS: the browser side of web security."),
      step("web-security-testing", "Finding and verifying vulnerabilities in apps you are authorized to test."),
      step("secure-code-review", "Reviewing code for security is the core day-to-day skill."),
      step("threat-modeling", "Finding design flaws before code is written."),
      step("api-security", "The OWASP API Security Top 10 and the bugs behind it."),
    ] },
    advanced: { steps: [
      step("supply-chain-security", "Dependencies, build pipelines and signing are now a main attack route."),
      step("cloud-security-identity", "IAM, secrets and encryption for applications running in the cloud."),
      step("appsec-program", "Secure SDLC, CI security gates and vulnerability management at scale."),
      step("software-architecture", "Reviewing architectures for security, not just code."),
      step("system-design", "Security design reviews start from how the system is built."),
      step("operating-systems", "Processes, privileges and sandboxing."),
      step("testing", "Turning findings into regression tests that keep bugs fixed."),
      step("technical-ownership", "Working with engineering teams to get fixes prioritised and shipped."),
    ] },
  },
  {
    slug: "mobile-engineer", role: "mobile-engineer", group: "Specialized engineering", title: "Mobile Engineer",
    also: "iOS Engineer, Android Engineer, Mobile Developer, iOS Developer, Android Developer, React Native Developer, Flutter Developer",
    description: "Apps for iOS, Android or both. Pick one ecosystem to start; native Kotlin and Swift match most postings reviewed. Entry is often through internships or general new-grad software roles.",
    entry: { steps: [
      step("programming-fundamentals", "New to programming? Start here. Skip it if you already write code."),
      choose("One mobile ecosystem", ["android-kotlin", "ios-swift", "react-native", "flutter"], "Pick one. Kotlin (Android) and Swift (iOS) appear most in postings; React Native suits JavaScript developers (learn JavaScript, TypeScript and React first); Flutter uses Dart."),
      step("data-structures-algorithms", "Mobile interviews usually include general coding rounds."),
      step("git-version-control", "Branches, pull requests and code review."),
      step("http-apis", "What your app calls, and how to handle errors and slow responses."),
      step("mobile-data-networking", "Every app talks to APIs, stores data locally and must cope with poor networks."),
      step("testing", "Unit tests for logic that doesn't depend on the screen."),
      step("debugging", "Using the platform debugger and logs to find problems."),
      step("mobile-testing-release", "UI tests, signing and shipping through the app stores."),
    ] },
    advanced: { steps: [
      step("mobile-architecture", "Structuring larger apps: layers, unidirectional data flow and modules."),
      step("concurrency-async", "Keeping the main thread free while work happens in the background."),
      step("mobile-performance-security", "Profiling, memory, startup time and secure storage."),
      step("auth", "Token flows and secure sign-in on mobile clients."),
      step("security-fundamentals", "Server-side risks your app depends on."),
      step("software-architecture", "Boundaries and coupling across app and backend."),
      step("system-design", "Mobile system design rounds include the backend your app talks to."),
      step("technical-ownership", "Leading features and releases across platforms."),
    ] },
  },
  {
    slug: "embedded-firmware-engineer", role: "embedded-firmware-engineer", group: "Specialized engineering", title: "Embedded & Firmware Engineer",
    also: "Embedded Software Engineer, Firmware Engineer, Embedded Systems Engineer",
    description: "C and C++ on microcontrollers: hardware interfaces, memory, real-time systems and debugging. No electrical engineering degree assumed; some practice needs an inexpensive development board.",
    entry: { steps: [
      step("c-programming", "C is the core firmware language; most embedded interviews test it directly."),
      step("data-structures-algorithms", "Coding screens still apply, often with bit manipulation."),
      step("electronics-basics", "Enough electronics to read a schematic and a datasheet, and to use basic test equipment."),
      step("microcontrollers-peripherals", "Registers, GPIO, timers, interrupts and serial buses: the daily work of firmware."),
      step("embedded-toolchain-debugging", "Building, flashing and debugging code on a board."),
      step("rtos", "Many products run a real-time operating system such as FreeRTOS or Zephyr."),
      step("cpp", "Most embedded postings reviewed also ask for C++; learn it after C."),
      step("linux-command-line", "Toolchains run on Linux, and many devices run embedded Linux."),
      step("git-version-control", "Firmware is code: branches, reviews and history."),
    ] },
    advanced: { steps: [
      step("firmware-architecture", "State machines, DMA, low power, updates, watchdogs and safety awareness."),
      step("concurrency-async", "Races between interrupts, tasks and DMA, and how to prevent them."),
      step("computer-architecture", "Caches, memory and pipelines on the processors you program."),
      step("operating-systems", "Scheduling, memory management and drivers, including embedded Linux."),
      step("low-latency-performance", "Measuring timing and removing latency from critical paths."),
      step("testing", "Testing firmware on the host before it reaches the hardware."),
      step("networking", "Connected devices talk over the network, with its failures and security risks."),
      step("technical-ownership", "Leading bring-up, releases and work with hardware teams."),
    ] },
  },
];

// The topic slugs a step refers to (one, or the alternatives of a choice).
export const stepTopics = (s: PathStep) => ("choose" in s ? s.choose : [s.topic]);

export const getTopic = (slug: string) => topics.find((t) => t.slug === slug);
export const getCareer = (slug: string) => careers.find((c) => c.slug === slug);

// Drafts show in development only, so a batch can be reviewed before it is published.
const preview = process.env.NODE_ENV === "development";
const isPublished = (path?: LearningPath): path is LearningPath => !!path && path.steps.length > 0 && !path.draft && path.steps.every((s) => stepTopics(s).every((t) => getTopic(t)));
export const visiblePath = (path?: LearningPath): path is LearningPath => !!path && path.steps.length > 0 && (preview || isPublished(path));
export const visibleCareers = careers.filter((c) => visiblePath(c.entry) || visiblePath(c.advanced));

// The careers whose published paths use a topic, for "In the paths for" on topic pages.
export const careersUsing = (slug: string) => visibleCareers.filter((c) => [c.entry, c.advanced].some((p) => visiblePath(p) && p.steps.some((s) => stepTopics(s).includes(slug))));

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
  for (const [list, id] of Object.entries(t.start ?? {})) if (id && !(t[list as "watch" | "read" | "practice"] ?? []).includes(id)) throw new Error(`${t.slug}: start.${list} ${id} is not in its ${list} list`);
  for (const link of t.interview) checkLink(link.href, t.slug);
}
const referenced = new Set<Resource>([...questionSets.flatMap((q) => q.resources), ...patterns.map((p) => p.resource)]);
for (const [id, r] of Object.entries(library)) {
  if (!used.has(id) && !referenced.has(r)) throw new Error(`Library resource ${id} is not used by any topic or question set`);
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
    const all = path.steps.flatMap(stepTopics);
    if (new Set(all).size !== all.length) throw new Error(`${c.slug} lists a topic twice`);
  }
}
