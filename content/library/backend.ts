import type { LearningResource } from "../types";

// Backend engineering: APIs, frameworks, deployment, concurrency, caching, messaging, architecture, distributed systems, observability, system design.
const resources: Record<string, LearningResource> = {
  // ----- Distributed systems -----
  "kleppmann-ds-series": {
    kind: "Playlist", title: "Distributed Systems lecture series", by: "Martin Kleppmann, University of Cambridge", url: "https://www.youtube.com/playlist?list=PLeKd45zvjcDFUEv_ohr_HdUFe97RItdiB",
    videos: 23, level: "Intermediate", access: "Free",
    note: "The best free structured course: clocks, broadcast, replication, quorums, Raft, two-phase commit and consistency, in videos of 8 to 39 minutes. Watch the parts you need.",
  },
  "brooker-try-again": {
    kind: "Video", title: "Try again: the tools and techniques behind resilient systems", by: "Marc Brooker, AWS re:Invent 2024", url: "https://www.youtube.com/watch?v=rvHd4Y76-fs",
    duration: "58:59", level: "Advanced", access: "Free",
    note: "How retries, backoff, timeouts and load shedding behave in real large-scale systems.",
  },
  "kleppmann-ds-notes": {
    kind: "Article", title: "Distributed Systems lecture notes (PDF)", by: "Martin Kleppmann, University of Cambridge", url: "https://www.cl.cam.ac.uk/teaching/2122/ConcDisSys/dist-sys-notes.pdf",
    access: "Free", note: "About 90 pages accompanying the lectures: clocks, broadcast, quorums, Raft, two-phase commit and consistency models.",
  },
  "hodges-young-bloods": {
    kind: "Article", title: "Notes on Distributed Systems for Young Bloods", by: "Jeff Hodges", url: "https://www.somethingsimilar.com/2013/01/14/notes-on-distributed-systems-for-young-bloods/",
    access: "Free", note: "Short, practical lessons about failure, backpressure and metrics. Written in 2013; the principles still hold.",
  },
  "aws-timeouts-retries": {
    kind: "Article", title: "Timeouts, retries and backoff with jitter", by: "Marc Brooker, Amazon Builders' Library", url: "https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter",
    access: "Free", note: "How a very large system handles transient failures, directly usable in design discussions.",
  },
  "microservices-saga": {
    kind: "Article", title: "Pattern: Saga", by: "Chris Richardson, microservices.io", url: "https://microservices.io/patterns/data/saga.html",
    level: "Intermediate", access: "Free", note: "Keeping data consistent across services without two-phase commit: local transactions with compensating actions, choreography versus orchestration. The site also promotes the author's paid workshops.",
  },
  "gossip-glomers": {
    kind: "Exercise", title: "Gossip Glomers", by: "Fly.io, with Jepsen's Maelstrom", url: "https://fly.io/dist-sys/",
    access: "Free", note: "Six short challenges (unique IDs, broadcast, counters, a Kafka-style log, transactions) tested under network partitions. Any language.",
  },
  "mit-6-5840-labs": {
    kind: "Course", title: "MIT 6.5840 Distributed Systems labs", by: "MIT", url: "https://pdos.csail.mit.edu/6.824/",
    level: "Advanced", access: "Free", note: "Implement MapReduce, Raft and a fault-tolerant key-value store in Go. Weeks of work, and a strong portfolio project.",
  },

  // ----- HTTP and APIs -----
  "hellointerview-api-design-video": {
    kind: "Video", title: "API Design in System Design Interviews", by: "Hello Interview (Evan King)", url: "https://www.youtube.com/watch?v=DQ57zYedMdQ",
    duration: "28:40", level: "Entry", access: "Free",
    note: "REST resources, methods and status codes, then GraphQL and RPC as alternatives, pagination and API security, with chapters.",
  },
  "traversy-http-crash-course": {
    kind: "Video", title: "HTTP Crash Course & Exploration", by: "Traversy Media", url: "https://www.youtube.com/watch?v=iYM2zFP3Zn0",
    duration: "38:30", level: "Entry", access: "Free",
    note: "The request/response cycle, methods, status codes, headers and bodies, shown live with Postman and Express. From 2019; HTTP itself has not changed.",
  },
  "mdn-http-overview": {
    kind: "Docs", title: "Client-server overview", by: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview",
    level: "Entry", access: "Free", note: "HTTP requests and responses from the server's side: methods, URLs, headers, status codes and what a web server does with each request.",
  },
  "zalando-api-guidelines": {
    kind: "Docs", title: "Zalando RESTful API and Event Guidelines", by: "Zalando", url: "https://opensource.zalando.com/restful-api-guidelines/",
    level: "Intermediate", access: "Free", note: "A real company's API rulebook: resource naming, idempotency, cursor pagination, versioning, Problem JSON errors and OpenAPI. Use it as a reference, not a read-through.",
  },
  "stripe-idempotency": {
    kind: "Article", title: "Designing robust and predictable APIs with idempotency", by: "Brandur Leach, Stripe", url: "https://stripe.com/blog/idempotency",
    level: "Intermediate", access: "Free", note: "Why network calls fail ambiguously, and how idempotency keys plus retries with exponential backoff make them safe to repeat.",
  },
  "openapi-getting-started": {
    kind: "Docs", title: "OpenAPI: Getting Started", by: "OpenAPI Initiative", url: "https://learn.openapis.org/",
    level: "Entry", access: "Free", note: "The official introduction to describing an HTTP API in an OpenAPI document. Write one for your own API.",
  },
  "roadmap-todo-list-api": {
    kind: "Exercise", title: "Todo List API project", by: "roadmap.sh", url: "https://roadmap.sh/projects/todo-list-api",
    level: "Entry", access: "Free", note: "A specified REST API project with CRUD, status codes, token authentication and pagination. Build it in any language.",
  },

  // ----- Authentication and authorization -----
  "deryck-oauth-oidc-devoxx": {
    kind: "Video", title: "Introduction to OAuth 2.0 and OpenID Connect", by: "Philippe De Ryck, Devoxx 2023", url: "https://www.youtube.com/watch?v=ZuQoN2x8T6k",
    duration: "2:43:45", level: "Intermediate", access: "Free",
    note: "A current, careful walk through the authorization code flow with PKCE, client credentials, refresh tokens and OpenID Connect identity tokens. Treats the implicit flow as deprecated.",
  },
  "bytebytego-session-vs-jwt": {
    kind: "Video", title: "Session Vs JWT: The Differences You May Not Know!", by: "ByteByteGo", url: "https://www.youtube.com/watch?v=fyTxwIa-1U0",
    duration: "6:59", level: "Entry", access: "Free",
    note: "Server-side sessions versus signed tokens, and the trade-offs in revocation and scaling.",
  },
  "computerphile-password-storage": {
    kind: "Video", title: "How NOT to Store Passwords!", by: "Tom Scott, Computerphile", url: "https://www.youtube.com/watch?v=8ZtInClXe1Q",
    duration: "9:24", level: "Entry", access: "Free",
    note: "Why plain text, encryption and fast unsalted hashes fail. From 2013: the reasoning holds, but use the algorithms in the OWASP cheat sheet.",
  },
  "owasp-password-storage": {
    kind: "Docs", title: "Password Storage Cheat Sheet", by: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html",
    level: "Entry", access: "Free", note: "Current recommendations: Argon2id, scrypt, bcrypt or PBKDF2, with salts, work factors and peppers.",
  },
  "oauth-com-pkce": {
    kind: "Docs", title: "Protecting Apps with PKCE", by: "Aaron Parecki, OAuth 2.0 Simplified (oauth.com)", url: "https://www.oauth.com/oauth2-servers/pkce/",
    level: "Intermediate", access: "Free", note: "Short explanation of the authorization code flow with PKCE by an OAuth specification editor. The site is sponsored by Okta.",
  },
  "owasp-authorization": {
    kind: "Docs", title: "Authorization Cheat Sheet", by: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
    level: "Intermediate", access: "Free", note: "Deny by default, least privilege, checking permissions on every request and every object, and RBAC versus ABAC.",
  },
  "oauth-playground": {
    kind: "Exercise", title: "OAuth 2.0 Playground", by: "oauth.com", url: "https://www.oauth.com/playground/",
    level: "Intermediate", access: "Free", note: "Step through the authorization code, PKCE, device and OpenID Connect flows against a test server and see every request.",
  },
  "portswigger-authentication": {
    kind: "Exercise", title: "Authentication vulnerabilities", by: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security/authentication",
    level: "Intermediate", access: "Free with account", note: "Explanations and hands-on labs on password brute force, broken multi-factor authentication and flawed login logic.",
  },
  "portswigger-access-control": {
    kind: "Exercise", title: "Access control vulnerabilities", by: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security/access-control",
    level: "Intermediate", access: "Free with account", note: "Labs on vertical and horizontal privilege escalation and insecure direct object references (IDOR).",
  },

  // ----- Security fundamentals -----
  "appsecengineer-owasp-2025": {
    kind: "Video", title: "What's New in 2025 OWASP Top 10?", by: "Abhay Bhargav, AppSecEngineer", url: "https://www.youtube.com/watch?v=mTk3K4077GI",
    duration: "13:39", level: "Entry", access: "Free",
    note: "Walks through each 2025 category and what changed since 2021, including the new supply chain and exceptional-conditions entries. Vendor channel.",
  },
  "computerphile-sql-injection": {
    kind: "Video", title: "Hacking Websites with SQL Injection", by: "Tom Scott, Computerphile", url: "https://www.youtube.com/watch?v=_jKylhJtPmI",
    duration: "8:59", level: "Entry", access: "Free",
    note: "A clear demonstration of how string-built queries become exploitable. From 2013; the fix, parameterized queries, is unchanged.",
  },
  "computerphile-xss": {
    kind: "Video", title: "Cracking Websites with Cross Site Scripting", by: "Tom Scott, Computerphile", url: "https://www.youtube.com/watch?v=L5l9lSnNMxg",
    duration: "8:33", level: "Entry", access: "Free",
    note: "How unescaped user input becomes script running in other users' browsers. From 2013; output encoding is still the core defence.",
  },
  "owasp-top-10-2025": {
    kind: "Docs", title: "OWASP Top 10:2025", by: "OWASP", url: "https://top10.owasp.org/2025/",
    level: "Entry", access: "Free", note: "The current edition. Each category page explains the risk, examples and prevention; A01, A03 and A05 matter most for everyday code.",
  },
  "owasp-input-validation": {
    kind: "Docs", title: "Input Validation Cheat Sheet", by: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html",
    level: "Entry", access: "Free", note: "Validate on the server, prefer allowlists, and know why validation alone does not stop injection or XSS.",
  },
  "owasp-secrets-management": {
    kind: "Docs", title: "Secrets Management Cheat Sheet", by: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html",
    level: "Intermediate", access: "Free", note: "Keeping keys out of code and logs, secret stores, rotation, least privilege and secrets in CI/CD pipelines.",
  },
  "portswigger-learning-paths": {
    kind: "Exercise", title: "Web Security Academy learning paths", by: "PortSwigger", url: "https://portswigger.net/web-security/learning-paths",
    level: "Entry", access: "Free with account", note: "Ordered topics with interactive labs: SQL injection, XSS, CSRF, access control and more. The best free hands-on route.",
  },
  "owasp-juice-shop": {
    kind: "Exercise", title: "OWASP Juice Shop", by: "OWASP", url: "https://owasp.org/projects/juice-shop",
    level: "Intermediate", access: "Free", note: "A deliberately insecure web shop you run locally, with challenges covering the OWASP Top 10.",
  },

  // ----- Backend frameworks -----
  "vega-spring-boot-4-rest": {
    kind: "Video", title: "Build a Spring Boot 4 REST API in Minutes", by: "Dan Vega (Spring developer advocate)", url: "https://www.youtube.com/watch?v=klnxzL8oQdM",
    duration: "25:32", level: "Entry", access: "Free",
    note: "A CRUD REST API with Spring Initializr, controllers and records on the current Spring Boot 4.",
  },
  "casal-aspnet-core-net10": {
    kind: "Video", title: "ASP.NET Core Full Course For Beginners (.NET 10)", by: "Julio Casal", url: "https://www.youtube.com/watch?v=YbRe4iIVYJk",
    duration: "3:27:32", level: "Entry", access: "Free",
    note: "A REST API on .NET 10 (LTS) with validation, Entity Framework Core and migrations, in chapters. The chapters before 1:34 cover the API and validation.",
  },
  "schafer-fastapi-series": {
    kind: "Playlist", title: "FastAPI Tutorials", by: "Corey Schafer", url: "https://www.youtube.com/playlist?list=PL-osiE80TeTsak-c-QsVeg0YYG_0TeyXI",
    videos: 19, level: "Entry", access: "Free",
    note: "A 2026 series building a full FastAPI application: routing, Pydantic models, SQLAlchemy, CRUD and authentication. Watch the first few for the basics.",
  },
  "spring-rest-guide": {
    kind: "Docs", title: "Building a RESTful Web Service", by: "Spring", url: "https://spring.io/guides/gs/rest-service/",
    level: "Entry", access: "Free", note: "The official short guide: a @RestController returning a record as JSON. Java 17 or later.",
  },
  "aspnet-core-minimal-api": {
    kind: "Docs", title: "Tutorial: Create a Minimal API with ASP.NET Core", by: "Microsoft Learn", url: "https://learn.microsoft.com/en-us/aspnet/core/tutorials/min-web-api",
    level: "Entry", access: "Free", note: "The official CRUD API tutorial with an in-memory database and tests. A controller-based version is linked from the same page.",
  },
  "go-gin-tutorial": {
    kind: "Docs", title: "Tutorial: Developing a RESTful API with Go and Gin", by: "The Go team", url: "https://go.dev/doc/tutorial/web-service-gin",
    level: "Entry", access: "Free", note: "The official Go tutorial: GET and POST endpoints with the Gin router. Go's standard net/http package can do the same routing since Go 1.22.",
  },
  "express-getting-started": {
    kind: "Docs", title: "Express: Getting started", by: "Express", url: "https://expressjs.com/en/starter/installing/",
    level: "Entry", access: "Free", note: "The official starter pages: installing, hello world, routing and static files. Express 5 is the current major version.",
  },
  "roadmap-blogging-platform-api": {
    kind: "Exercise", title: "Blogging Platform API project", by: "roadmap.sh", url: "https://roadmap.sh/projects/blogging-platform-api",
    level: "Entry", access: "Free", note: "A specified CRUD API with a database and correct status codes. Build it in the framework you chose.",
  },

  // ----- Docker and deployment -----
  "nana-docker-crash-course": {
    kind: "Video", title: "Docker Crash Course for Absolute Beginners", by: "TechWorld with Nana", url: "https://www.youtube.com/watch?v=pg19Z8LL06w",
    duration: "1:07:39", level: "Entry", access: "Free",
    note: "Images, containers, registries, port binding and writing a Dockerfile for a Node.js app, with chapters. Use a current Node LTS base image rather than the node:19 shown.",
  },
  "github-actions-beginners": {
    kind: "Video", title: "How to use GitHub Actions", by: "GitHub (GitHub for Beginners)", url: "https://www.youtube.com/watch?v=BQrohJ3PT7I",
    duration: "8:04", level: "Entry", access: "Free",
    note: "Official, current introduction to workflows, triggers and jobs, building a first workflow step by step.",
  },
  "docker-build-images-path": {
    kind: "Docs", title: "Build and share your own images", by: "Docker Docs", url: "https://docs.docker.com/learn/paths/build-and-share-your-own-images/",
    level: "Entry", access: "Free", note: "Four short lessons: your first Dockerfile, layers and the build cache, multi-stage builds and pushing to a registry.",
  },
  "github-actions-understand": {
    kind: "Docs", title: "Understanding GitHub Actions", by: "GitHub Docs", url: "https://docs.github.com/en/actions/get-started/understand-github-actions",
    level: "Entry", access: "Free", note: "Workflows, events, jobs, steps and runners in one page, the vocabulary of most CI systems.",
  },
  "docker-get-started-path": {
    kind: "Exercise", title: "Get started with Docker containers", by: "Docker Docs", url: "https://docs.docker.com/learn/paths/get-started-with-docker-containers/",
    level: "Entry", access: "Free", note: "Hands-on: run a container, keep data in volumes and run an app with a database using Docker Compose.",
  },
  "github-actions-quickstart": {
    kind: "Exercise", title: "Quickstart for GitHub Actions", by: "GitHub Docs", url: "https://docs.github.com/en/actions/get-started/quickstart",
    level: "Entry", access: "Free", note: "Create a first workflow in a repository in a few minutes, then extend it to run your tests on every push.",
  },

  // ----- Concurrency and async -----
  "gopalan-concurrency-deadlocks": {
    kind: "Video", title: "Concurrency, Race Conditions, Mutual Exclusion, and Deadlocks", by: "Kartik Gopalan, Binghamton University", url: "https://www.youtube.com/watch?v=OcKBHUTs2eA",
    duration: "39:18", level: "Entry", access: "Free",
    note: "A university operating-systems lecture: execution models, race conditions, critical sections, locks and spin locks, and deadlocks with lock ordering.",
  },
  "roberts-event-loop": {
    kind: "Video", title: "What the heck is the event loop anyway?", by: "Philip Roberts, JSConf EU 2014", url: "https://www.youtube.com/watch?v=8aGhZQkoFbQ",
    duration: "26:52", level: "Entry", access: "Free",
    note: "The standard explanation of the call stack, callbacks and the event loop behind JavaScript and Node.js. Predates promises, which run as microtasks.",
  },
  "schafer-asyncio": {
    kind: "Video", title: "Python Tutorial: AsyncIO - Complete Guide to Asynchronous Programming with Animations", by: "Corey Schafer", url: "https://www.youtube.com/watch?v=oAkLSJNr5zY",
    duration: "1:42:41", level: "Intermediate", access: "Free",
    note: "Coroutines, tasks and the event loop animated, then when to choose asyncio, threads or processes. From 2025.",
  },
  "oracle-virtual-threads": {
    kind: "Docs", title: "Virtual Threads", by: "Oracle, Java SE 25 documentation", url: "https://docs.oracle.com/en/java/javase/25/core/virtual-threads.html",
    level: "Intermediate", access: "Free", note: "How Java's virtual threads differ from platform threads and thread pools, and when to use them for blocking I/O.",
  },
  "deadlock-empire": {
    kind: "Exercise", title: "The Deadlock Empire", by: "Petr Hudeček and Michal Pokorný", url: "https://deadlockempire.github.io/",
    level: "Entry", access: "Free", note: "A browser game where you play the scheduler and break flawed concurrent code. Builds intuition for races and deadlocks quickly.",
  },
  "go-tour-concurrency": {
    kind: "Exercise", title: "A Tour of Go: Concurrency", by: "The Go team", url: "https://go.dev/tour/concurrency/1",
    level: "Intermediate", access: "Free", note: "Goroutines, channels, select and mutexes with exercises that run in the browser.",
  },

  // ----- Caching and messaging -----
  "hellointerview-caching-video": {
    kind: "Video", title: "Caching in System Design Interviews", by: "Hello Interview (Evan King)", url: "https://www.youtube.com/watch?v=1NngTUYPdpI",
    duration: "30:13", level: "Entry", access: "Free",
    note: "Where to cache, cache-aside and write-through, eviction policies and common problems such as stampedes and stale data.",
  },
  "hellointerview-message-queues-video": {
    kind: "Video", title: "Message Queues in System Design Interviews", by: "Hello Interview (Evan King)", url: "https://www.youtube.com/watch?v=1ISRd0bS714",
    duration: "26:46", level: "Entry", access: "Free",
    note: "When to use a queue, at-least-once delivery and idempotent consumers, retries, dead-letter queues, ordering and partitions, with SQS, RabbitMQ and Kafka.",
  },
  "hellointerview-kafka-vs-rabbitmq": {
    kind: "Video", title: "Kafka vs RabbitMQ", by: "Hello Interview", url: "https://www.youtube.com/watch?v=1HOVtQ-_fcE",
    duration: "10:55", level: "Intermediate", access: "Free",
    note: "A broker that routes and deletes messages versus an append-only log that keeps and replays them, and how that drives the choice.",
  },
  "hellointerview-caching": {
    kind: "Article", title: "Caching (System Design in a Hurry)", by: "Hello Interview", url: "https://www.hellointerview.com/learn/system-design/core-concepts/caching",
    level: "Entry", access: "Free", note: "The written version of the caching video: cache layers including CDNs, cache-aside and write-through, TTLs, invalidation and stampedes.",
  },
  "sqs-dead-letter-queues": {
    kind: "Docs", title: "Using dead-letter queues in Amazon SQS", by: "AWS documentation", url: "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html",
    level: "Intermediate", access: "Free", note: "How a queue moves a message aside after a maximum number of receives, and how to inspect and redrive it. The idea applies to any broker.",
  },
  "rabbitmq-tutorials": {
    kind: "Exercise", title: "RabbitMQ Tutorials", by: "RabbitMQ", url: "https://www.rabbitmq.com/tutorials",
    level: "Entry", access: "Free", note: "Short runnable tutorials in many languages: work queues with acknowledgements, publish/subscribe, routing and RPC.",
  },

  // ----- Software architecture -----
  "brown-modular-monoliths": {
    kind: "Video", title: "Modular Monoliths", by: "Simon Brown, GOTO 2018", url: "https://www.youtube.com/watch?v=5OjqD-ow8GE",
    duration: "46:32", level: "Intermediate", access: "Free",
    note: "Why code structure should match the architecture: layers versus components, enforcing boundaries, and why a well-modularised monolith often beats microservices.",
  },
  "fowler-microservices-talk": {
    kind: "Video", title: "Microservices", by: "Martin Fowler, GOTO 2014", url: "https://www.youtube.com/watch?v=wgdBVIX9ifA",
    duration: "26:26", level: "Intermediate", access: "Free",
    note: "The defining characteristics of microservices and when they are worth their cost, from the author of the original article.",
  },
  "cockburn-hexagonal-talk": {
    kind: "Video", title: "The Hexagonal (Ports & Adapters) Architecture", by: "Alistair Cockburn, iSAQB SAG 2025", url: "https://www.youtube.com/watch?v=ChUlRa0xsWo",
    duration: "44:41", level: "Intermediate", access: "Free",
    note: "The pattern explained by its creator: keep the application testable without a UI or database by putting ports inside and adapters outside.",
  },
  "fowler-microservice-trade-offs": {
    kind: "Article", title: "Microservice Trade-Offs", by: "Martin Fowler", url: "https://martinfowler.com/articles/microservice-trade-offs.html",
    level: "Intermediate", access: "Free", note: "Strong module boundaries and independent deployment against distribution, eventual consistency and operational complexity.",
  },
  "fowler-bounded-context": {
    kind: "Article", title: "Bounded Context", by: "Martin Fowler", url: "https://martinfowler.com/bliki/BoundedContext.html",
    level: "Intermediate", access: "Free", note: "A short introduction to the central idea of domain-driven design: each model and its language hold within one boundary.",
  },
  "architectural-katas": {
    kind: "Exercise", title: "Architectural Katas", by: "Ted Neward", url: "https://www.architecturalkatas.com/kata.html",
    level: "Advanced", access: "Free", note: "Generates a random system brief to design: pick components, boundaries and trade-offs, ideally with others, then compare designs.",
  },
};

export default resources;
