# LP3 verification: backend and web topics (2026-11-28)

Internal record for eight topics: `http-apis`, `auth`, `security-fundamentals`, `backend-frameworks`, `docker-deployment`, `concurrency-async`, `caching-messaging` and `software-architecture`. Records live in `content/library/backend.ts`. A few ids defined by other groups are reused, and each is marked "(ref)" below.

## Method

- **Videos.** Every video and playlist was checked with `ytmeta.py` on 2026-11-28 for title, channel, duration or video count, upload date, playability and captions. Durations are copied from that output.
- **Levels.** A = metadata verified. T = topic verified from the description or its chapter list. C = English auto-captions sampled: the opening, a passage from the middle and counts of topic terms across the whole transcript.
- **How C was done.** In my own Chrome tab, each video was loaded muted with English captions turned on. The player's own `timedtext` request was then re-read as json3, and ad transcripts were thrown away by checking `v=`. **No video was watched in full.** C means the auto-caption transcript supports the coverage claim. It is not a check of technical accuracy.
- **Web pages.** Fetched with curl using a browser User-Agent, or with WebFetch, and the promised material was searched for in the page. Results are recorded as Content (material found), Partial or Status (HTTP only).
- **Duplicates.** URLs were checked against `content/questions.ts`, `content/problems.ts`, `content/resources.ts`, companies, career guides and every `content/library/*.ts` file. No URL here duplicates a question-set, pattern, featured, official or guide resource. Some OWASP cheat sheets also appear as answer sources inside `content/questions/*.ts`; those are noted in the tables, and the build-time check does not cover them.
- **Review status.** None of this is human expert review.

## Shared id `mdn-http-overview`

The MDN "An overview of HTTP" page (`/Web/HTTP/Guides/Overview`) is already a resource of the Networking question set in `content/questions.ts`. The library check forbids copying it. `mdn-http-overview` therefore points to MDN's **Client-server overview** (`/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview`). That page covers HTTP requests and responses, methods, headers and status codes from the server's side. Content verified (106 "GET" matches; status code, header, request and response sections present).

## 1. http-apis

| Id | URL | Verified | Notes |
|---|---|---|---|
| hellointerview-api-design-video (start) | youtube.com/watch?v=DQ57zYedMdQ | A, T: 28:40, 2025-07-27. Chapters cover REST, GraphQL, RPC, and Pagination & Security | Company channel; promotes mock interviews |
| traversy-http-crash-course | youtube.com/watch?v=iYM2zFP3Zn0 | A, T: 38:30, 2019-05-03. Description covers request/response, status codes, headers and body | Old, but HTTP is stable |
| mdn-http-overview (start) | MDN Client-server overview | Content | See above |
| zalando-api-guidelines | opensource.zalando.com/restful-api-guidelines/ | Content: pagination (115 matches), cursor, idempotency, versioning, Problem JSON, OpenAPI | Reference document |
| stripe-idempotency | stripe.com/blog/idempotency | Content: idempotency keys, retries, exponential backoff, Idempotency-Key header | |
| roadmap-todo-list-api (start) | roadmap.sh/projects/todo-list-api | Content: CRUD, token authentication, pagination | |
| openapi-getting-started | learn.openapis.org/ | Content: "Getting Started" guide | |

The retry and timeout item is covered by the Stripe article (retries with backoff). `aws-timeouts-retries` (distributed-systems) was considered but not added, so that Read stays at three.

## 2. auth (consequential: C required)

| Id | URL | Verified | Notes |
|---|---|---|---|
| deryck-oauth-oidc-devoxx (start) | youtube.com/watch?v=ZuQoN2x8T6k | A: 2:43:45, 2023-10-02. **C**: ASR transcript of 157,827 characters. Opening: a three-hour session on OAuth and OpenID Connect. Middle passage: refresh-token revocation. Term counts: "pixie" (the ASR rendering of PKCE) 44, code verifier 21, code challenge 15, authorization code 82, identity token 21, refresh 116. At about 15% the implicit and password flows are described as deprecated | Long. The note tells users to watch the authorization code, PKCE and OIDC parts |
| bytebytego-session-vs-jwt | youtube.com/watch?v=fyTxwIa-1U0 | A, T (title): 6:59, 2024-07-23 | Description promotes books and newsletter |
| computerphile-password-storage | youtube.com/watch?v=8ZtInClXe1Q | A, T (description): 9:24, 2013-11-20 | Old. Its note points to OWASP for current algorithms |
| owasp-password-storage | cheatsheetseries.owasp.org/…/Password_Storage_Cheat_Sheet.html | Content: Argon2id 21, bcrypt 48, scrypt, PBKDF2, salt, pepper | Also an answer source in questions/backend-engineering.ts |
| oauth-com-pkce | oauth.com/oauth2-servers/pkce/ | Content: "Protecting Apps with PKCE". The same site's SPA page carries a deprecation notice for the implicit flow | Sponsored by Okta (stated in note) |
| owasp-authorization | cheatsheetseries.owasp.org/…/Authorization_Cheat_Sheet.html | Content: RBAC 19, ABAC 15, least privilege, deny by default | Also an answer source in questions/apis.ts |
| portswigger-authentication | portswigger.net/web-security/authentication | Content: labs, brute force, multi-factor | Free account needed for labs |
| portswigger-access-control (start) | portswigger.net/web-security/access-control | Content: IDOR, horizontal and vertical escalation, labs | Free account |
| oauth-playground | oauth.com/playground/ | Content: PKCE, OpenID Connect, Authorization Code and Device flows listed | Interactive steps not run |

**Rejected after C check.** De Ryck's "Introduction to OAuth 2.0 and OpenID Connect" at GOTO 2018 (GyCL8AJUhww, 47:17, A and C). Its transcript presents the **implicit grant flow** for front-end apps ("implicit" 12 times) and never mentions PKCE (0 matches). That advice is outdated (RFC 9700, January 2025). Also rejected: OktaDev "OAuth 2.0 and OpenID Connect (in plain English)" (996OiexHze0, 2018), whose own description says the implicit-flow part is out of date. The C check on OktaDev "An Illustrated Guide to OAuth and OpenID Connect" (t18YB3xDfXI, 16:35, 2019) failed: the player stayed buffering in three attempts. It was not used.

**Coverage.** JWT validation in detail is not covered by a listed resource. The know item was narrowed, and `howToUse` points to the APIs interview answers. RFC 9700 (OAuth 2.0 Security BCP) was fetched and confirms its implicit-grant and PKCE guidance (Content), but it is not listed because it is too dense for this level.

## 3. security-fundamentals (consequential: C required)

| Id | URL | Verified | Notes |
|---|---|---|---|
| appsecengineer-owasp-2025 (start) | youtube.com/watch?v=mTk3K4077GI | A: 13:39, 2025-11-28. **C**: ASR transcript of 13,914 characters. Opening: "talking to you about the OWASP top 10 in 2025, what's new, what's changed". Middle passage: injection, including prompt injection. Term counts: injection 20, access control 8, insecure design 7, authentication 7, cryptograph 6, logging 6, supply chain 4, integrity 4, exceptional 2, "2021" 9 | Vendor channel (AppSecEngineer). It mentions the release candidate once; the categories match the final list on top10.owasp.org/2025 |
| computerphile-sql-injection | youtube.com/watch?v=_jKylhJtPmI | A, T: 8:59, 2013-10-09 | Old; the principle is unchanged |
| computerphile-xss | youtube.com/watch?v=L5l9lSnNMxg | A, T: 8:33, 2013-10-23 | Old; the description promotes Audible |
| owasp-top-10-2025 (start) | top10.owasp.org/2025/ | Content: A01:2025 to A10:2025 listed (Broken Access Control, Security Misconfiguration, Software Supply Chain Failures, Cryptographic Failures, Injection, Insecure Design, Authentication Failures, Software or Data Integrity Failures, Security Logging and Alerting Failures, Mishandling of Exceptional Conditions) | owasp.org/Top10/2025/ redirects here. The project page owasp.org/www-project-top-ten/ is already a resource in questions.ts and was not reused |
| owasp-input-validation | cheatsheetseries.owasp.org/…/Input_Validation_Cheat_Sheet.html | Content: allowlist, server side | |
| owasp-secrets-management | cheatsheetseries.owasp.org/…/Secrets_Management_Cheat_Sheet.html | Content: rotation 71, vault, CI/CD 30, least privilege | Also an answer source in questions/backend-engineering.ts |
| portswigger-learning-paths (start) | portswigger.net/web-security/learning-paths | Content: SQL injection, XSS, CSRF paths | Free account |
| owasp-juice-shop | owasp.org/projects/juice-shop | Content: deliberately insecure app, challenges, Top Ten | The old www-project URL redirects here |

**Rejected.** Aikido Security "OWASP Top 10 2025: Your complete guide" (Jzr0Jdnq_EI, 24:35, 2025-12-15, A and T, with full per-category chapters). It is a strong alternative, but the C check failed: the player stayed buffering in three attempts. The C-checked AppSecEngineer video was chosen as start instead. Computerphile's CSRF video (vRBihr41JTo, 9:19, A) was not added, because CSRF is covered in the PortSwigger learning path.

## 4. backend-frameworks

These are alternatives, one per language, so Read lists five official tutorials. That exceeds the usual one to three, on the orchestrator's instruction.

| Id | URL | Verified | Notes |
|---|---|---|---|
| vega-spring-boot-4-rest | youtube.com/watch?v=klnxzL8oQdM | A, T: 25:32, 2025-12-18. Description covers a Spring Boot 4 REST API with Initializr, controllers and records | Spring Boot 4.x is current. The 2024 Spring Boot 3 freeCodeCamp course was not used (version) |
| casal-aspnet-core-net10 | youtube.com/watch?v=YbRe4iIVYJk | A, T: 3:27:32, 2025-12-25. Chapters: REST API from 28:44, validation 1:25:07, EF Core 1:34:00, migrations | .NET 10 is the LTS release. Description has tracking links to paid courses; the video URL itself is clean |
| schafer-fastapi-series | playlist PL-osiE80TeTsak-c-QsVeg0YYG_0TeyXI | A: 19 videos, "FastAPI Tutorials", Corey Schafer. Part 1 (7AMjmCTumuo, 23:53) uploaded 2026-01-12. T from Part 1's description | |
| spring-rest-guide | spring.io/guides/gs/rest-service/ | Content: @RestController, record Greeting, Java 17+ | Guide does not name a Boot version |
| aspnet-core-minimal-api | learn.microsoft.com/…/tutorials/min-web-api | Content: MapGet 131, minimal API; it redirects to the latest docs view | |
| fastapi-tutorial (ref, ai.ts) | fastapi.tiangolo.com/tutorial/ | Content: First Steps, Path Parameters, Request Body, Dependencies, Security | Defined by the AI group. Its note is AI-specific ("wrap a model call…"); suggest a general note |
| go-gin-tutorial | go.dev/doc/tutorial/web-service-gin | Content: Gin, GET and POST, albums example | Official tutorial uses Gin. `net/http` routing since Go 1.22 is stated in the note from general knowledge, not from this page |
| express-getting-started | expressjs.com/en/starter/installing/ | Content: version selector v5.x and v4.x, Node.js 18+ | |
| roadmap-blogging-platform-api | roadmap.sh/projects/blogging-platform-api | Content: CRUD, POST and DELETE | |

**No video, by choice.** Go has none: only short or low-provenance tutorials were found (e.g. TutorialEdge tgLvIghsJFo, 7:09, A). Express has none: Traversy's "Express Crash Course" (CnH3kAXSrmU, 1:46:10, 2024-05-07, A and T) predates Express 5, so it was left out under the current-versions rule. Django was not added; FastAPI is the Python pick, to keep the topic compact.

## 5. docker-deployment

| Id | URL | Verified | Notes |
|---|---|---|---|
| nana-docker-crash-course (start) | youtube.com/watch?v=pg19Z8LL06w | A, T: 1:07:39, 2023-02-15. 18 chapters: images versus containers, registries, port binding, Dockerfile, build | No Compose chapter; Compose is covered by the Docker path. Description promotes paid courses |
| github-actions-beginners | youtube.com/watch?v=BQrohJ3PT7I | A, T: 8:04, 2026-03-16. Official GitHub channel; chapters cover what Actions are and building and testing a first workflow | Its example workflow labels issues rather than running tests |
| docker-build-images-path (start) | docs.docker.com/learn/paths/build-and-share-your-own-images/ | Content: four lessons (first Dockerfile, layers and build cache, multi-stage builds, Docker Hub) | docs.docker.com/get-started/ now redirects to /learn/ |
| twelve-factor-config (ref, frontend.ts) | 12factor.net/config | Content | 12factor.net/ is a questions.ts resource; the config page is a separate library entry owned by frontend |
| github-actions-understand | docs.github.com/en/actions/get-started/understand-github-actions | Content: workflow, job, runner, event, step | |
| docker-get-started-path (start) | docs.docker.com/learn/paths/get-started-with-docker-containers/ | Content: four lessons (what is a container, run, volumes and bind mounts, multi-container app with Compose) | |
| github-actions-quickstart | docs.github.com/en/actions/get-started/quickstart | Content: .github/workflows | |

Deploying to a managed platform is a `practiceNote` with no link. Free tiers and sign-up rules differ between vendors, and no vendor-neutral free guide was verified. Kubernetes is deliberately only mentioned in `howToUse`.

## 6. concurrency-async (consequential: C required)

| Id | URL | Verified | Notes |
|---|---|---|---|
| gopalan-concurrency-deadlocks (start) | youtube.com/watch?v=OcKBHUTs2eA | A: 39:18, 2019-10-29, empty description. **C**: ASR transcript of 31,309 characters. Opening: "welcome to CS 350, this is Kartik Gopalan… race conditions and deadlocks… execution models". Middle passage: spin locks wasting CPU cycles on long critical sections. Term counts: critical section 65, thread 71, deadlock 22, spin lock 17, mutual exclusion 5, lock ordering 3, race condition 3; atomic, semaphore and mutex 0 | A web search confirms Gopalan teaches operating systems at Binghamton University (oscourse.github.io). Personal channel |
| roberts-event-loop | youtube.com/watch?v=8aGhZQkoFbQ | A, T: 26:52, 2014-10-09, JSConf channel | Predates promises and microtasks (stated in note). Frontend may also want it; checked that no other library file defines it |
| schafer-asyncio | youtube.com/watch?v=oAkLSJNr5zY | A, T: 1:42:41, 2025-08-20. Description covers coroutines, tasks, event loop, and asyncio versus threads versus multiprocessing | |
| ostep (ref, foundations.ts) | pages.cs.wisc.edu/~remzi/OSTEP/ | Content: Concurrency part chapters (Concurrency and Threads, Thread API, Locks, Locked Data Structures, Condition Variables, Semaphores, Concurrency Bugs, Event-based Concurrency) | Chapter numbers omitted |
| oracle-virtual-threads | docs.oracle.com/en/java/javase/25/core/virtual-threads.html | Content: virtual thread 138, platform thread 40, carrier, ExecutorService | Fills the Java concurrency gap in writing |
| hodges-young-bloods (ref, backend.ts) | somethingsimilar.com 2013 article | Content: section "Implement backpressure throughout your system" | |
| deadlock-empire (start) | deadlockempire.github.io | Content: the page describes playing the scheduler to break flawed concurrent programs | JS game; levels not played |
| go-tour-concurrency | go.dev/tour/concurrency/1 | Status, plus page title "A Tour of Go" | Content is rendered client-side; goroutine text was not in the static HTML |

**Gaps.**
- *Java concurrency video.* None verified; the Java channel's "Virtual Threads Explained" (bOnIYy3Y5OA) is only 2:25. Covered in writing by the Oracle page.
- *Atomics.* Gopalan's transcript does not use the word; `howToUse` says atomics beyond the basics need deeper study.
- *Backpressure article.* Jay Phelps's article was not used because Medium returned 403 to curl and to WebFetch.
- *Rob Pike's "Go Concurrency Patterns".* It is A-verified (f6kdp27TYZs, 51:27, 2012) but was left out to keep three videos. The Go Tour covers Go concurrency in practice.

## 7. caching-messaging

| Id | URL | Verified | Notes |
|---|---|---|---|
| hellointerview-caching-video (start) | youtube.com/watch?v=1NngTUYPdpI | A, T: 30:13, 2025-11-12. Chapters: where to cache, cache architectures, eviction policies, common issues | |
| hellointerview-message-queues-video | youtube.com/watch?v=1ISRd0bS714 | A: 26:46, 2026-03-01. **C** (an ad transcript, v=OtCHsj7sxw4, was caught and discarded): ASR transcript of 30,498 characters. Defines at-least-once delivery as "by far the most common delivery guarantee" and says consumers then need to be idempotent (ASR "item potent", 5 matches). It explains retries and then moving a message to a dead-letter queue. Term counts: at least once 4, at most once 2, exactly once 3, dead letter 2, partition 33, ordering 8, back pressure 2 | **This fills the delivery-semantics video gap recorded in videos-foundations-backend.md** |
| hellointerview-kafka-vs-rabbitmq | youtube.com/watch?v=1HOVtQ-_fcE | A, T: 10:55, 2026-03-22. Description: broker that routes and deletes versus append-only log with retention and replay | |
| hellointerview-caching (start) | hellointerview.com/learn/system-design/core-concepts/caching | Content: cache-aside, write-through, TTL, invalidation, stampede, CDN, Redis 45, LRU, hot keys. Page data shows `isPremiumContent:false` | Written version of the video |
| confluent-delivery-semantics (ref, data.ts) | docs.confluent.io/kafka/design/delivery-semantics.html | Content: all three guarantees from the producer and consumer side, offset commit order, idempotent producer, transactions, idempotent updates by primary key | No DLQ coverage |
| sqs-dead-letter-queues | docs.aws.amazon.com/…/sqs-dead-letter-queues.html | Content: maxReceiveCount, redrive | |
| rabbitmq-tutorials (start) | rabbitmq.com/tutorials | Content: Work Queues, Publish/Subscribe, Routing, many languages | |
| gossip-glomers (ref, backend.ts) | fly.io/dist-sys/ | Already verified in LP2 | Kafka-style log challenge |

Considered and not used: AWS Caching Best Practices (Content: lazy loading, write-through, TTL, thundering herd), dropped as redundant with Hello Interview. microservices.io Idempotent Consumer (Content, but short and largely promotional). Redis docs caching page (404). Cloudflare "What is a CDN" (403 to scripts).

## 8. software-architecture

| Id | URL | Verified | Notes |
|---|---|---|---|
| brown-modular-monoliths (start) | youtube.com/watch?v=5OjqD-ow8GE | A, T: 46:32, 2018-11-22. Chapters: package by layer versus component, relaxed versus strict layering, code reflecting architecture | |
| fowler-microservices-talk | youtube.com/watch?v=wgdBVIX9ifA | A, T: 26:26, 2015-01-15 (GOTO Berlin 2014). Chapters: monolith versus microservices, definition, characteristics | |
| cockburn-hexagonal-talk | youtube.com/watch?v=ChUlRa0xsWo | A, T: 44:41, 2026-01-28, iSAQB channel. Description: Cockburn on ports and adapters | |
| fowler-microservice-trade-offs (start) | martinfowler.com/articles/microservice-trade-offs.html | Content: Strong Module Boundaries, Distribution, Eventual Consistency, Operational Complexity | |
| fowler-bounded-context | martinfowler.com/bliki/BoundedContext.html | Content | |
| nygard-adr (ref, production.ts) | cognitect.com 2011 ADR post | Content: WebFetch confirmed Michael Nygard, 2011-11-15, and the five sections | Defined by the production group as an Exercise |
| architectural-katas | architecturalkatas.com/kata.html | **Partial**: the page shell loads ("Your Architectural Kata is…"), but the kata text is generated by JavaScript and was not seen. The home page credits Ted Neward (© Neward & Associates 2012) | nealford.com/katas/ returned 404 |

Considered: Cockburn's hexagonal article (Content), not added because the talk by the same author covers it. No book was added: the edition of *Fundamentals of Software Architecture* could not be confirmed (O'Reilly returned 403). Design patterns are left to the OOP & SOLID interview set (refactoring.guru's catalog is already a question-set resource).

## Counts

- New library records: 56 in backend.ts (21 videos, 1 playlist, 17 Docs, 4 Articles, 13 Exercises).
- Referenced from other groups: fastapi-tutorial, confluent-delivery-semantics, ostep, twelve-factor-config and nygard-adr. From this file's distributed-systems section: hodges-young-bloods and gossip-glomers.
- Video levels: C for 4 used videos (deryck-oauth-oidc-devoxx, appsecengineer-owasp-2025, gopalan-concurrency-deadlocks, hellointerview-message-queues-video) and 1 rejected (GOTO 2018 OAuth talk). The other 17 videos and the playlist are A and T.
- `noVideo` exceptions: none.

## Limitations

- C rests on auto-generated captions, sampled. It does not establish technical accuracy, and no video was watched in full.
- Caption sampling failed repeatedly for some videos. The player stayed buffering, apparently because several agents shared the browser at once. Those videos were replaced or kept only as complements at A and T.
- Exercises and labs were checked as pages, not completed (PortSwigger, Juice Shop, Deadlock Empire, OAuth Playground, Go Tour, roadmap.sh).
- Framework versions are as of 2026-11-28: Spring Boot 4, .NET 10 LTS, Express 5, FastAPI current docs. Recheck every six months (maintenance policy).
- No human expert review has taken place. Every pick still needs qualified human review before release.
