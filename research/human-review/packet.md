# Human expert review packet (internal)

Prepared 2026-11-28 at the end of LP5. Internal only: not part of the static site and not a substitute for review. Nothing in SWE Companion has had qualified human expert review yet. Each item lists what automated work was done so reviewers do not need to rebuild the research. Record outcomes in `research/human-review/log.md` (reviewer, date, item, verdict, change made).

## How to use

1. Open the published page (paths are relative to the site root) and the source file.
2. Check the answer or recommendation against the cited source and your own expertise.
3. Correct the content file directly (keep answers concise and speakable; keep group names), then log the outcome.
4. Priority 1 first. A reviewer with the matching expertise should take each block (security, infrastructure, embedded, mobile, databases and concurrency, AI and ML).

## Priority 1 — consequential technical answers

### application-security — `content/questions/application-security.ts`
Automated review: `research/learning-paths-2026-11/lp5-audit-infra-appsec.md`.

| # | Group | Question | Page | Source | What to assess |
|---|---|---|---|---|---|
| 1 | Web vulnerabilities | A feature fetches a URL the user supplies, for example a link preview or a webhook. What is SSRF, and how do you defend against it? | `/questions/application-security#q1` | [OWASP — Server Side Request Forgery Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html) | Technical accuracy, completeness and currency against the source. |
| 2 | Web vulnerabilities | What is wrong with this endpoint, and how would you fix it? | `/questions/application-security#q2` | [OWASP — OS Command Injection Defense Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/OS_Command_Injection_Defense_Cheat_Sheet.html) | Technical accuracy, completeness and currency against the source. |
| 3 | Web vulnerabilities | This endpoint lets users download their reports. What can an attacker do, and how do you fix it? | `/questions/application-security#q3` | [OWASP — Path Traversal Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Path_Traversal_Prevention_Cheat_Sheet.html) | Technical accuracy, completeness and currency against the source. |
| 4 | Web vulnerabilities | A service stores session data in a cookie with pickle and loads it with pickle.loads. Why is that dangerous? | `/questions/application-security#q4` | [OWASP — Deserialization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Deserialization_Cheat_Sheet.html) | Technical accuracy, completeness and currency against the source. |
| 5 | Web vulnerabilities | You found a vulnerability during an authorized test. How do you write it up so it gets fixed? | `/questions/application-security#q5` | [OWASP Web Security Testing Guide v4.2 — Reporting](https://wstg.owasp.org/v4.2/5-Reporting/) | Technical accuracy, completeness and currency against the source. |
| 6 | Secure design & threat modeling | What is threat modeling, and how would you run one for a new feature? | `/questions/application-security#q6` | [OWASP — Threat Modeling Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html) | Technical accuracy, completeness and currency against the source. |
| 7 | Secure design & threat modeling | Threat model a \"forgot password\" feature. What can go wrong, and what controls do you require? | `/questions/application-security#q7` | [OWASP — Forgot Password Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html) | Technical accuracy, completeness and currency against the source. |
| 8 | Secure design & threat modeling | Users can upload profile pictures and documents. How would you design the upload securely? | `/questions/application-security#q8` | [OWASP — File Upload Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html) | Technical accuracy, completeness and currency against the source. |
| 9 | Secure design & threat modeling | In a multi-tenant SaaS application, how do you make sure one customer can never see another customer's data? | `/questions/application-security#q9` | [OWASP — Multi-Tenant Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html) | Technical accuracy, completeness and currency against the source. |
| 10 | Code review | How do you approach a security code review? | `/questions/application-security#q10` | [OWASP — Secure Code Review Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secure_Code_Review_Cheat_Sheet.html) | Technical accuracy, completeness and currency against the source. |
| 11 | Code review | Review this password reset token code. | `/questions/application-security#q11` | [Python documentation — secrets](https://docs.python.org/3/library/secrets.html) | Technical accuracy, completeness and currency against the source. |
| 12 | Code review | A teammate encrypts customer data with AES in ECB mode using a key defined in the source code. What do you flag? | `/questions/application-security#q12` | [OWASP — Cryptographic Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html) | Technical accuracy, completeness and currency against the source. |
| 13 | Code review | A static analysis tool reports a possible SQL injection. How do you triage it? | `/questions/application-security#q13` | [OWASP — Secure Code Review Cheat Sheet (Tools and techniques)](https://cheatsheetseries.owasp.org/cheatsheets/Secure_Code_Review_Cheat_Sheet.html) | Technical accuracy, completeness and currency against the source. |
| 14 | API & supply chain | What are broken object level authorization (BOLA) and broken function level authorization (BFLA)? | `/questions/application-security#q14` | [OWASP API Security Top 10 2023 — API1: Broken Object Level Authorization](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/) | Technical accuracy, completeness and currency against the source. |
| 15 | API & supply chain | What is wrong with this profile update endpoint? | `/questions/application-security#q15` | [OWASP API Security Top 10 2023 — API3: Broken Object Property Level Authorization](https://owasp.org/API-Security/editions/2023/en/0xa3-broken-object-property-level-authorization/) | Technical accuracy, completeness and currency against the source. |
| 16 | API & supply chain | What security concerns are specific to GraphQL APIs? | `/questions/application-security#q16` | [OWASP — GraphQL Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/GraphQL_Cheat_Sheet.html) | Technical accuracy, completeness and currency against the source. |
| 17 | API & supply chain | Dependency scanning reports a critical CVE in a transitive dependency. What do you do? | `/questions/application-security#q17` | [OWASP — Vulnerable Dependency Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Vulnerable_Dependency_Management_Cheat_Sheet.html) | Technical accuracy, completeness and currency against the source. |
| 18 | API & supply chain | A developer pushed an API key to a public repository. What are your first steps? | `/questions/application-security#q18` | [GitHub Docs — Removing sensitive data from a repository](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository) | Technical accuracy, completeness and currency against the source. |
| 19 | API & supply chain | What is SLSA, and how does build provenance help secure a software supply chain? | `/questions/application-security#q19` | [SLSA v1.2 — Build track basics](https://slsa.dev/spec/v1.2/build-track-basics) | Technical accuracy, completeness and currency against the source. |
| 20 | AppSec program | Where do SAST, DAST, SCA and secret scanning fit in a CI/CD pipeline, and which should block a merge? | `/questions/application-security#q20` | [OWASP DevSecOps Guideline](https://owasp.org/www-project-devsecops-guideline/) | Technical accuracy, completeness and currency against the source. |
| 21 | AppSec program | Two vulnerabilities both have a CVSS score of 9.8. How do you decide which to fix first? | `/questions/application-security#q21` | [FIRST — CVSS v4.0 User Guide](https://www.first.org/cvss/v4-0/user-guide) | Editorial prioritisation guidance (CVSS v4, EPSS v5, KEV) and remediation wording. |
| 22 | AppSec program | The company wants to launch a bug bounty programme. What needs to be in place first, and how do you handle incoming reports? | `/questions/application-security#q22` | [OWASP — Vulnerability Disclosure Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Vulnerability_Disclosure_Cheat_Sheet.html) | Editorial guidance on running disclosure and bug bounty programmes. |
| 23 | AppSec program | Security teams are usually much smaller than engineering. How do you get vulnerabilities fixed and secure practices adopted at scale? | `/questions/application-security#q23` | [OWASP Security Champions Guide](https://securitychampions.owasp.org/) | Technical accuracy, completeness and currency against the source. |

### infrastructure-reliability — `content/questions/infrastructure-reliability.ts`
Automated review: `research/learning-paths-2026-11/lp5-audit-infra-appsec.md`.

| # | Group | Question | Page | Source | What to assess |
|---|---|---|---|---|---|
| 1 | Linux & troubleshooting | Users say a Linux server is slow. How do you investigate? | `/questions/infrastructure-reliability#q1` | [Brendan Gregg — USE Method: Linux Performance Checklist](https://www.brendangregg.com/USEmethod/use-linux.html) | Technical accuracy, completeness and currency against the source. |
| 2 | Linux & troubleshooting | What does load average measure? Is a load average of 8 high? | `/questions/infrastructure-reliability#q2` | [uptime(1) — Linux manual page](https://man7.org/linux/man-pages/man1/uptime.1.html) | Exact Linux load-average definition and wording. |
| 3 | Linux & troubleshooting | An alert says a server's disk is full. What do you do? | `/questions/infrastructure-reliability#q3` | [lsof(8) — Linux manual page](https://man7.org/linux/man-pages/man8/lsof.8.html) | Technical accuracy, completeness and currency against the source. |
| 4 | Linux & troubleshooting | A process disappeared and the kernel log says \"Out of memory: Killed process\". What happened, and what do you do? | `/questions/infrastructure-reliability#q4` | [Linux kernel documentation — /proc/sys/vm (overcommit and OOM settings)](https://www.kernel.org/doc/html/latest/admin-guide/sysctl/vm.html) | Technical accuracy, completeness and currency against the source. |
| 5 | Linux & troubleshooting | A service will not start after a configuration change. How do you find out why? | `/questions/infrastructure-reliability#q5` | [systemd — journalctl manual page](https://www.freedesktop.org/software/systemd/man/latest/journalctl.html) | Technical accuracy, completeness and currency against the source. |
| 6 | Containers & Kubernetes | A pod is in CrashLoopBackOff. How do you debug it? | `/questions/infrastructure-reliability#q6` | [Kubernetes Docs — Pod Lifecycle (container restarts)](https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/) | Technical accuracy, completeness and currency against the source. |
| 7 | Containers & Kubernetes | A pod stays in Pending. What could be wrong? | `/questions/infrastructure-reliability#q7` | [Kubernetes Docs — Debug Pods](https://kubernetes.io/docs/tasks/debug/debug-application/debug-pods/) | Technical accuracy, completeness and currency against the source. |
| 8 | Containers & Kubernetes | What is the difference between liveness, readiness and startup probes? What goes wrong when they are misconfigured? | `/questions/infrastructure-reliability#q8` | [Kubernetes Docs — Configure Liveness, Readiness and Startup Probes](https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/) | Technical accuracy, completeness and currency against the source. |
| 9 | Containers & Kubernetes | What are CPU and memory requests and limits? What happens when a container exceeds them? | `/questions/infrastructure-reliability#q9` | [Kubernetes Docs — Resource Management for Pods and Containers](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/) | Eviction, QoS classes and memory-limit kill timing. |
| 10 | Containers & Kubernetes | How does a Service route traffic to pods, and how should traffic from outside the cluster get in? | `/questions/infrastructure-reliability#q10` | [Kubernetes Docs — Ingress (note on Gateway API and the frozen Ingress API)](https://kubernetes.io/docs/concepts/services-networking/ingress/) | Technical accuracy, completeness and currency against the source. |
| 11 | Containers & Kubernetes | Review this Deployment. What would you change before it goes to production? | `/questions/infrastructure-reliability#q11` | [Kubernetes Docs — Images (avoid the :latest tag in production)](https://kubernetes.io/docs/concepts/containers/images/) | Technical accuracy, completeness and currency against the source. |
| 17 | Reliability & incidents | Define SLIs and SLOs for a checkout API. | `/questions/infrastructure-reliability#q17` | [The Site Reliability Workbook — Implementing SLOs](https://sre.google/workbook/implementing-slos/) | Technical accuracy, completeness and currency against the source. |
| 18 | Reliability & incidents | You are paged because the error rate has jumped. Walk through how you respond. | `/questions/infrastructure-reliability#q18` | [The Site Reliability Workbook — Incident Response](https://sre.google/workbook/incident-response/) | Technical accuracy, completeness and currency against the source. |
| 19 | Reliability & incidents | What makes a good postmortem? | `/questions/infrastructure-reliability#q19` | [Site Reliability Engineering — Postmortem Culture: Learning from Failure](https://sre.google/sre-book/postmortem-culture/) | Technical accuracy, completeness and currency against the source. |
| 20 | Reliability & incidents | Estimate the servers and storage needed to ingest and keep 30 days of application logs: 2 million log lines per second, 500 bytes each. | `/questions/infrastructure-reliability#q20` | [The Site Reliability Workbook — Introducing Non-Abstract Large System Design](https://sre.google/workbook/non-abstract-design/) | Technical accuracy, completeness and currency against the source. |
| 21 | Reliability & incidents | What are RPO and RTO, and how do they decide a disaster recovery strategy? | `/questions/infrastructure-reliability#q21` | [AWS Whitepaper — Disaster recovery options in the cloud](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html) | Technical accuracy, completeness and currency against the source. |
| 22 | Cloud & networking | A service needs to read files from one storage bucket. How do you grant access with least privilege? | `/questions/infrastructure-reliability#q22` | [AWS Docs — Security best practices in IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html) | Technical accuracy, completeness and currency against the source. |
| 23 | Cloud & networking | How should a CI pipeline authenticate to a cloud provider to deploy? | `/questions/infrastructure-reliability#q23` | [GitHub Docs — OpenID Connect](https://docs.github.com/en/actions/concepts/security/openid-connect) | Technical accuracy, completeness and currency against the source. |
| 24 | Cloud & networking | Service A cannot connect to service B. How do you work out where the problem is? | `/questions/infrastructure-reliability#q24` | [Kubernetes Docs — Debug Services](https://kubernetes.io/docs/tasks/debug/debug-application/debug-service/) | NetworkPolicy semantics and "refused versus timeout" diagnostics. |

### embedded — `content/questions/embedded.ts`
Automated review: `research/learning-paths-2026-11/lp5-audit-mobile-embedded.md`.

| # | Group | Question | Page | Source | What to assess |
|---|---|---|---|---|---|
| 1 | C & memory | What does volatile do in C, and when do you need it in firmware? | `/questions/embedded#q1` | none (editorial) | volatile versus C11 atomics and memory barriers; compiler behaviour checked on one clang version only. |
| 2 | C & memory | How do you access a memory-mapped peripheral register in C? | `/questions/embedded#q2` | none (editorial) | Technical accuracy, completeness and currency against the source. |
| 3 | C & memory | Write code to set, clear, toggle and test a bit, and to update a multi-bit field in a register. | `/questions/embedded#q3` | none (editorial) | Technical accuracy, completeness and currency against the source. |
| 4 | C & memory | What do these lines produce? Explain integer promotion and signed/unsigned conversion. | `/questions/embedded#q4` | none (editorial) | Technical accuracy, completeness and currency against the source. |
| 5 | C & memory | Where does each variable live in memory on a microcontroller? | `/questions/embedded#q5` | none (editorial) | Technical accuracy, completeness and currency against the source. |
| 6 | C & memory | Why do many firmware projects avoid malloc after startup? | `/questions/embedded#q6` | none (editorial) | Technical accuracy, completeness and currency against the source. |
| 11 | Interrupts & real-time | What happens when an interrupt fires on an Arm Cortex-M? | `/questions/embedded#q11` | none (editorial) | Technical accuracy, completeness and currency against the source. |
| 12 | Interrupts & real-time | What rules do you follow when writing an interrupt service routine? | `/questions/embedded#q12` | none (editorial) | Technical accuracy, completeness and currency against the source. |
| 13 | Interrupts & real-time | Representative exercise: spot the bugs in this interrupt code. | `/questions/embedded#q13` | none (editorial) | Technical accuracy, completeness and currency against the source. |
| 14 | Interrupts & real-time | Representative exercise: pass bytes from a UART interrupt to the main loop with a ring buffer. | `/questions/embedded#q14` | [Embedded Artistry — Creating a Circular Buffer in C and C++](https://embeddedartistry.com/blog/2017/05/17/creating-a-circular-buffer-in-c-and-c/) | Correctness on real hardware (single producer/consumer, barriers on multi-core parts). |
| 15 | Interrupts & real-time | What is the difference between a mutex and a binary semaphore in an RTOS? | `/questions/embedded#q15` | none (editorial) | Technical accuracy, completeness and currency against the source. |
| 16 | Interrupts & real-time | What is priority inversion, and how do you prevent it? | `/questions/embedded#q16` | none (editorial) | Technical accuracy, completeness and currency against the source. |
| 17 | Interrupts & real-time | What does real-time mean, and when would you use an RTOS instead of a superloop? | `/questions/embedded#q17` | none (editorial) | Technical accuracy, completeness and currency against the source. |

### mobile — `content/questions/mobile.ts`
Automated review: `research/learning-paths-2026-11/lp5-audit-mobile-embedded.md`.

| # | Group | Question | Page | Source | What to assess |
|---|---|---|---|---|---|
| 1 | Platform fundamentals | Android: walk through the activity lifecycle. What happens when the user rotates the device? | `/questions/mobile#q1` | [Android Developers — The activity lifecycle](https://developer.android.com/guide/components/activities/activity-lifecycle) | Technical accuracy, completeness and currency against the source. |
| 2 | Platform fundamentals | Android: what is process death, and which state survives it? | `/questions/mobile#q2` | [Android Developers — Save UI states](https://developer.android.com/topic/libraries/architecture/saving-states) | Technical accuracy, completeness and currency against the source. |
| 3 | Platform fundamentals | iOS: describe the app lifecycle in a SwiftUI app. | `/questions/mobile#q3` | [Apple Developer Documentation — ScenePhase](https://developer.apple.com/documentation/swiftui/scenephase) | Technical accuracy, completeness and currency against the source. |
| 4 | Platform fundamentals | Why must UI work happen on the main thread, and how do you keep the app responsive? | `/questions/mobile#q4` | [Apple Developer Documentation — Improving app responsiveness](https://developer.apple.com/documentation/xcode/improving-app-responsiveness) | Technical accuracy, completeness and currency against the source. |
| 5 | Platform fundamentals | Kotlin: what are suspend functions and structured concurrency, and how do you use them in an Android ViewModel? | `/questions/mobile#q5` | [Android Developers — Kotlin coroutines on Android](https://developer.android.com/kotlin/coroutines) | Technical accuracy, completeness and currency against the source. |
| 6 | Platform fundamentals | Swift: what do async/await, actors, @MainActor and Sendable do? | `/questions/mobile#q6` | [The Swift Programming Language — Concurrency](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/concurrency/) | Actor reentrancy and Swift 6 isolation claims (checked only against Swift 5.8). |
| 7 | Platform fundamentals | Native (Swift, Kotlin) or cross-platform (React Native, Flutter): how would you choose? | `/questions/mobile#q7` | [Flutter — Architectural overview](https://docs.flutter.dev/resources/architectural-overview) | Technical accuracy, completeness and currency against the source. |
| 21 | Security, testing & release | How do you store secrets and tokens securely in a mobile app? | `/questions/mobile#q21` | [Android Developers — Android Keystore system](https://developer.android.com/privacy-and-security/keystore) | Technical accuracy, completeness and currency against the source. |
| 22 | Security, testing & release | What is certificate pinning, and what are its risks? | `/questions/mobile#q22` | [Android Developers — Network security configuration](https://developer.android.com/privacy-and-security/security-config) | NSPinnedDomains behaviour, pin expiry and rotation guidance. |
| 23 | Security, testing & release | How would you test a mobile app? | `/questions/mobile#q23` | [Android Developers — Fundamentals of testing Android apps](https://developer.android.com/training/testing/fundamentals) | Technical accuracy, completeness and currency against the source. |
| 24 | Security, testing & release | Walk me through releasing an update safely to the app stores. | `/questions/mobile#q24` | [Play Console Help — Prepare and roll out a release](https://support.google.com/googleplay/android-developer/answer/9859348) | Technical accuracy, completeness and currency against the source. |

### apis — `content/questions/apis.ts`
Automated review: `research/phase-e/content-review-web-backend.md`.

| # | Group | Question | Page | Source | What to assess |
|---|---|---|---|---|---|
| 11 | Authentication & authorization | What is the difference between 401 Unauthorized and 403 Forbidden? | `/questions/apis#q11` | [MDN — 401 Unauthorized](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/401) | Technical accuracy, completeness and currency against the source. |
| 12 | Authentication & authorization | Sessions or tokens: how do they differ, and when would you choose each? | `/questions/apis#q12` | [OWASP — Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) | Technical accuracy, completeness and currency against the source. |
| 13 | Authentication & authorization | What is a JWT, and what should you never put in it? | `/questions/apis#q13` | [OWASP — JSON Web Token Cheat Sheet: Signed JWTs are not confidential](https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_Cheat_Sheet.html) | Technical accuracy, completeness and currency against the source. |
| 14 | Authentication & authorization | How should a server validate a JWT it receives? | `/questions/apis#q14` | [PortSwigger Web Security Academy — JWT attacks: How to prevent JWT attacks](https://portswigger.net/web-security/jwt) | Technical accuracy, completeness and currency against the source. |
| 15 | Authentication & authorization | How do you log a user out or revoke access when you use JWTs? | `/questions/apis#q15` | [OWASP — JSON Web Token Cheat Sheet: JWT revocation](https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_Cheat_Sheet.html) | Technical accuracy, completeness and currency against the source. |
| 16 | Authentication & authorization | A logged-in user can view another user's invoice by changing the id in the URL. What is wrong, and how do you fix it? | `/questions/apis#q16` | [OWASP — Insecure Direct Object Reference Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html) | Technical accuracy, completeness and currency against the source. |
| 17 | Authentication & authorization | How would you implement roles and permissions? | `/questions/apis#q17` | [OWASP — Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) | Technical accuracy, completeness and currency against the source. |
| 18 | Authentication & authorization | What should a login endpoint return when the username or password is wrong, and how do you resist guessing attacks? | `/questions/apis#q18` | [OWASP — Authentication Cheat Sheet: Authentication and Error Messages](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) | Technical accuracy, completeness and currency against the source. |
| 19 | Authentication & authorization | What are OAuth 2.0 and OpenID Connect, and how do they differ? | `/questions/apis#q19` | [OWASP — Authentication Cheat Sheet: OAuth 2.0 and 2.1; OpenID Connect (OIDC)](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) | Technical accuracy, completeness and currency against the source. |

### backend-engineering — `content/questions/backend-engineering.ts`
Automated review: `research/phase-e/content-review-web-backend.md`.

| # | Group | Question | Page | Source | What to assess |
|---|---|---|---|---|---|
| 1 | Security | What is the difference between encoding, hashing and encryption? | `/questions/backend-engineering#q1` | [OWASP — Password Storage Cheat Sheet: Hashing vs Encryption](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html#hashing-vs-encryption) | Technical accuracy, completeness and currency against the source. |
| 2 | Security | How should passwords be stored? | `/questions/backend-engineering#q2` | [OWASP — Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) | Technical accuracy, completeness and currency against the source. |
| 3 | Security | What is SQL injection, and how do you prevent it? | `/questions/backend-engineering#q3` | [OWASP — SQL Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html) | Technical accuracy, completeness and currency against the source. |
| 4 | Security | What is cross-site scripting (XSS), and how do you prevent it? | `/questions/backend-engineering#q4` | [OWASP — Cross Site Scripting Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html) | Technical accuracy, completeness and currency against the source. |
| 5 | Security | What is CSRF, and how is it prevented? | `/questions/backend-engineering#q5` | [OWASP — Cross-Site Request Forgery Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) | Technical accuracy, completeness and currency against the source. |
| 6 | Security | How should secrets such as API keys be handled? | `/questions/backend-engineering#q6` | [OWASP — Secrets Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) | Technical accuracy, completeness and currency against the source. |

### sql-databases — `content/questions/sql-databases.ts`
Automated review: `research/phase-e/content-review-cpp-data.md`.

| # | Group | Question | Page | Source | What to assess |
|---|---|---|---|---|---|
| 20 | Performance & transactions | What is an index, and what are its trade-offs? | `/questions/sql-databases#q20` | [PostgreSQL Documentation — 11.1 Indexes: Introduction](https://www.postgresql.org/docs/current/indexes-intro.html) | Technical accuracy, completeness and currency against the source. |
| 21 | Performance & transactions | What is a transaction, and what does ACID mean? | `/questions/sql-databases#q21` | [PostgreSQL Documentation — Tutorial: 3.4 Transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html) | Technical accuracy, completeness and currency against the source. |
| 22 | Performance & transactions | What are transaction isolation levels, and which anomalies does each allow? | `/questions/sql-databases#q22` | [PostgreSQL Documentation — 13.2 Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html) | Technical accuracy, completeness and currency against the source. |
| 23 | Performance & transactions | A query in your API is slow. How do you investigate? | `/questions/sql-databases#q23` | [PostgreSQL Documentation — 14.1 Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html) | Technical accuracy, completeness and currency against the source. |
| 24 | Performance & transactions | What is the N+1 query problem, and how do you fix it? | `/questions/sql-databases#q24` | [SQLAlchemy Unified Tutorial — Loader Strategies](https://docs.sqlalchemy.org/en/20/tutorial/orm_related_objects.html#loader-strategies) | Technical accuracy, completeness and currency against the source. |
| 25 | Performance & transactions | Where should a transaction begin and end in a web application? | `/questions/sql-databases#q25` | [SQLAlchemy — Session Basics: When do I construct a Session, when do I commit it, and when do I close it?](https://docs.sqlalchemy.org/en/20/orm/session_basics.html) | Technical accuracy, completeness and currency against the source. |

### operating-systems — `content/questions/operating-systems.ts`
Automated review: `research/phase-e/content-review-dsa-systems.md`.

| # | Group | Question | Page | Source | What to assess |
|---|---|---|---|---|---|
| 4 | Concurrency | What is the difference between concurrency and parallelism? CPU-bound and I/O-bound? | `/questions/operating-systems#q4` | [Python Standard Library — threading: GIL and performance considerations](https://docs.python.org/3/library/threading.html#gil-and-performance-considerations) | Technical accuracy, completeness and currency against the source. |
| 5 | Concurrency | What is Python's global interpreter lock (GIL)? | `/questions/operating-systems#q5` | [Python HOWTO — Python support for free threading](https://docs.python.org/3/howto/free-threading-python.html) | Technical accuracy, completeness and currency against the source. |
| 6 | Concurrency | What is a race condition, and how do you prevent one? | `/questions/operating-systems#q6` | [OSTEP — Chapter 26: Concurrency: An Introduction](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf) | Technical accuracy, completeness and currency against the source. |
| 7 | Concurrency | What is a deadlock? | `/questions/operating-systems#q7` | [OSTEP — Chapter 32: Common Concurrency Problems](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-bugs.pdf) | Technical accuracy, completeness and currency against the source. |
| 8 | Concurrency | What is the difference between synchronous and asynchronous code? | `/questions/operating-systems#q8` | [Python HOWTO — A Conceptual Overview of asyncio](https://docs.python.org/3/howto/a-conceptual-overview-of-asyncio.html) | Technical accuracy, completeness and currency against the source. |
| 9 | Concurrency | What does calling an async function without await do? | `/questions/operating-systems#q9` | [Python Standard Library — Coroutines and Tasks: Coroutines](https://docs.python.org/3/library/asyncio-task.html#coroutines) | Technical accuracy, completeness and currency against the source. |
| 10 | Concurrency | How do you run several I/O operations concurrently with asyncio, and what happens if one fails? | `/questions/operating-systems#q10` | [Python Standard Library — Coroutines and Tasks: Running tasks concurrently](https://docs.python.org/3/library/asyncio-task.html#running-tasks-concurrently) | Technical accuracy, completeness and currency against the source. |

### cpp — `content/questions/cpp.ts`
Automated review: `research/phase-e/content-review-cpp-data.md`.

| # | Group | Question | Page | Source | What to assess |
|---|---|---|---|---|---|
| 1 | Memory & pointers | What is the difference between a pointer and a reference? | `/questions/cpp#q1` | none (editorial) | Technical accuracy, completeness and currency against the source. |
| 2 | Memory & pointers | What is the difference between stack and heap allocation in C++? | `/questions/cpp#q2` | none (editorial) | Technical accuracy, completeness and currency against the source. |
| 3 | Memory & pointers | What is a dangling pointer or reference? Give an example. | `/questions/cpp#q3` | none (editorial) | Technical accuracy, completeness and currency against the source. |
| 17 | Undefined behaviour | What is undefined behaviour? Give examples. | `/questions/cpp#q17` | none (editorial) | Technical accuracy, completeness and currency against the source. |
| 18 | Undefined behaviour | How do you find undefined behaviour and memory errors? | `/questions/cpp#q18` | [Clang — AddressSanitizer](https://clang.llvm.org/docs/AddressSanitizer.html) | Technical accuracy, completeness and currency against the source. |
| 19 | Concurrency in C++ | What is a data race, and how do you prevent one? | `/questions/cpp#q19` | none (editorial) | Technical accuracy, completeness and currency against the source. |
| 20 | Concurrency in C++ | What does std::atomic give you, and is volatile a substitute? | `/questions/cpp#q20` | none (editorial) | volatile versus C11 atomics and memory barriers; compiler behaviour checked on one clang version only. |
| 21 | Concurrency in C++ | How does a condition variable work, and why use a predicate when waiting? | `/questions/cpp#q21` | none (editorial) | Technical accuracy, completeness and currency against the source. |

### system-design — `content/questions/system-design.ts`
Automated review: `research/phase-e/content-review-dsa-systems.md`.

| # | Group | Question | Page | Source | What to assess |
|---|---|---|---|---|---|
| 8 | Scaling & reliability | How would you scale a database as traffic grows? | `/questions/system-design#q8` | none (editorial) | Technical accuracy, completeness and currency against the source. |
| 9 | Scaling & reliability | What is the difference between latency and throughput? | `/questions/system-design#q9` | none (editorial) | Technical accuracy, completeness and currency against the source. |
| 10 | Scaling & reliability | What does the CAP theorem say? | `/questions/system-design#q10` | [Eric Brewer — CAP Twelve Years Later: How the \"Rules\" Have Changed (InfoQ)](https://www.infoq.com/articles/cap-twelve-years-later-how-the-rules-have-changed/) | Technical accuracy, completeness and currency against the source. |
| 11 | Scaling & reliability | Would you start a new product with microservices? | `/questions/system-design#q11` | [Martin Fowler — MonolithFirst](https://martinfowler.com/bliki/MonolithFirst.html) | Technical accuracy, completeness and currency against the source. |

### ai-engineering — `content/questions/ai-engineering.ts`
Automated review: `research/phase-e/content-review-ai-people.md`.

| # | Group | Question | Page | Source | What to assess |
|---|---|---|---|---|---|
| 18 | Evaluation | How do you evaluate an LLM feature before shipping it? | `/questions/ai-engineering#q18` | [Hamel Husain — Your AI product needs evals](https://hamel.dev/blog/posts/evals/) | Technical accuracy, completeness and currency against the source. |
| 19 | Evaluation | What are the pitfalls of using an LLM as a judge? | `/questions/ai-engineering#q19` | [Hamel Husain — Using LLM-as-a-judge](https://hamel.dev/blog/posts/llm-judge/) | Technical accuracy, completeness and currency against the source. |
| 20 | Evaluation | How do you stop prompt or model changes from breaking things that used to work? | `/questions/ai-engineering#q20` | none (editorial) | Technical accuracy, completeness and currency against the source. |
| 25 | Security & privacy | What is prompt injection, and how do you mitigate it? | `/questions/ai-engineering#q25` | [OWASP Top 10 for LLM Applications 2026 — LLM01 Prompt Injection](https://genai.owasp.org/top-10-for-llm-applications-2026/) | Technical accuracy, completeness and currency against the source. |
| 26 | Security & privacy | What makes an AI agent especially risky from a security perspective? | `/questions/ai-engineering#q26` | [Simon Willison — The lethal trifecta for AI agents](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/) | Technical accuracy, completeness and currency against the source. |
| 27 | Security & privacy | How do you handle sensitive data in an LLM application? | `/questions/ai-engineering#q27` | none (editorial) | Technical accuracy, completeness and currency against the source. |

### ml-fundamentals — `content/questions/ml-fundamentals.ts`
Automated review: `research/phase-e/content-review-ml.md`.

| # | Group | Question | Page | Source | What to assess |
|---|---|---|---|---|---|
| 10 | Evaluation & metrics | Explain precision, recall and F1 with an example. | `/questions/ml-fundamentals#q10` | none (editorial) | Technical accuracy, completeness and currency against the source. |
| 11 | Evaluation & metrics | What do ROC-AUC and PR-AUC measure, and which would you use for imbalanced data? | `/questions/ml-fundamentals#q11` | none (editorial) | Technical accuracy, completeness and currency against the source. |
| 12 | Evaluation & metrics | How do you evaluate a regression model? | `/questions/ml-fundamentals#q12` | none (editorial) | Technical accuracy, completeness and currency against the source. |
| 13 | Evaluation & metrics | How do you choose an evaluation metric for a business problem? | `/questions/ml-fundamentals#q13` | none (editorial) | Technical accuracy, completeness and currency against the source. |
| 14 | Evaluation & metrics | How do you select a model and tune hyperparameters without fooling yourself? | `/questions/ml-fundamentals#q14` | none (editorial) | Technical accuracy, completeness and currency against the source. |
| 20 | Experimentation & statistics | How would you run an A/B test of a new model, and what does a p-value tell you? | `/questions/ml-fundamentals#q20` | none (editorial) | Technical accuracy, completeness and currency against the source. |

### data-engineering — `content/questions/data-engineering.ts`
Automated review: `research/phase-e/content-review-cpp-data.md`.

| # | Group | Question | Page | Source | What to assess |
|---|---|---|---|---|---|
| 5 | Pipelines | What is the difference between ETL and ELT? | `/questions/data-engineering#q5` | [dbt — What is dbt?](https://docs.getdbt.com/docs/introduction) | Technical accuracy, completeness and currency against the source. |
| 6 | Pipelines | When would you choose batch processing over stream processing? | `/questions/data-engineering#q6` | none (editorial) | Technical accuracy, completeness and currency against the source. |
| 7 | Pipelines | What does it mean for a pipeline to be idempotent, and how do you make it so? | `/questions/data-engineering#q7` | [PostgreSQL Documentation — INSERT … ON CONFLICT](https://www.postgresql.org/docs/current/sql-insert.html) | Technical accuracy, completeness and currency against the source. |
| 8 | Pipelines | How do you load data incrementally instead of reprocessing everything? | `/questions/data-engineering#q8` | none (editorial) | Technical accuracy, completeness and currency against the source. |
| 9 | Pipelines | What is a backfill, and how do you run one safely? | `/questions/data-engineering#q9` | none (editorial) | Technical accuracy, completeness and currency against the source. |
| 10 | Pipelines | How do you handle events that arrive late or out of order? | `/questions/data-engineering#q10` | [Spark Structured Streaming — Handling late data and watermarking](https://spark.apache.org/docs/latest/streaming/apis-on-dataframes-and-datasets.html#handling-late-data-and-watermarking) | Technical accuracy, completeness and currency against the source. |
| 11 | Pipelines | How do you handle schema changes from an upstream source? | `/questions/data-engineering#q11` | none (editorial) | Technical accuracy, completeness and currency against the source. |
| 12 | Pipelines | What does an orchestrator such as Airflow do? | `/questions/data-engineering#q12` | [Apache Airflow — Best practices (idempotent tasks)](https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html) | Technical accuracy, completeness and currency against the source. |
| 17 | Data quality & operations | How do you ensure data quality in a pipeline? | `/questions/data-engineering#q17` | [dbt — Add data tests to your DAG](https://docs.getdbt.com/docs/build/data-tests) | Technical accuracy, completeness and currency against the source. |
| 18 | Data quality & operations | What should you monitor in data pipelines, and how does lineage help? | `/questions/data-engineering#q18` | none (editorial) | Technical accuracy, completeness and currency against the source. |
| 19 | Data quality & operations | A daily pipeline failed overnight and dashboards are stale. What do you do? | `/questions/data-engineering#q19` | none (editorial) | Technical accuracy, completeness and currency against the source. |

### javascript — `content/questions/javascript.ts`
Automated review: `research/phase-e/content-review-web-backend.md`.

| # | Group | Question | Page | Source | What to assess |
|---|---|---|---|---|---|
| 12 | The browser | What is the DOM, and how is it different from the HTML source? | `/questions/javascript#q12` | [MDN — DOM scripting introduction](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting) | Technical accuracy, completeness and currency against the source. |
| 13 | The browser | Explain event bubbling and capturing. What is the difference between event.target and event.currentTarget? | `/questions/javascript#q13` | [MDN — Event bubbling](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling) | Technical accuracy, completeness and currency against the source. |
| 14 | The browser | What is event delegation, and why use it? | `/questions/javascript#q14` | [The Modern JavaScript Tutorial — Event delegation](https://javascript.info/event-delegation) | Technical accuracy, completeness and currency against the source. |
| 15 | The browser | What is the difference between preventDefault() and stopPropagation()? | `/questions/javascript#q15` | [MDN — Introduction to events: Preventing default behavior](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events) | Technical accuracy, completeness and currency against the source. |
| 16 | The browser | Compare localStorage, sessionStorage and cookies. | `/questions/javascript#q16` | [MDN — Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API) | Technical accuracy, completeness and currency against the source. |
| 17 | The browser | What is the same-origin policy? What counts as the same origin? | `/questions/javascript#q17` | [MDN — Same-origin policy](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Same-origin_policy) | Technical accuracy, completeness and currency against the source. |
| 18 | The browser | What is a CORS preflight request, and when does the browser send one? | `/questions/javascript#q18` | [MDN — Cross-Origin Resource Sharing (CORS): Preflighted requests](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS) | Technical accuracy, completeness and currency against the source. |
| 19 | The browser | How does the browser render a page? Why can a script tag slow it down? | `/questions/javascript#q19` | [MDN — Populating the page: how browsers work](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work) | Technical accuracy, completeness and currency against the source. |
| 20 | The browser | A user reports that clicking a button does nothing. How would you debug it in the browser? | `/questions/javascript#q20` | [Chrome DevTools — Debug JavaScript](https://developer.chrome.com/docs/devtools/javascript) | Technical accuracy, completeness and currency against the source. |

## Priority 1 — consequential learning topics

| Topic | File | Page | What to assess |
|---|---|---|---|
| auth | `content/topics/auth.ts` | `/learn/topics/auth` | OAuth/OIDC flow guidance, password hashing parameters, JWT pitfalls; whether the Start here picks are sound. |
| security-fundamentals | `content/topics/security-fundamentals.ts` | `/learn/topics/security-fundamentals` | OWASP Top 10:2025 mapping and secrets guidance; whether the Start here picks are sound. |
| frontend-security | `content/topics/frontend-security.ts` | `/learn/topics/frontend-security` | XSS prevention, CSP, CORS and token storage trade-offs; whether the Start here picks are sound. |
| web-security-testing | `content/topics/web-security-testing.ts` | `/learn/topics/web-security-testing` | Authorized-testing framing; vulnerability explanations; whether the Start here picks are sound. |
| threat-modeling | `content/topics/threat-modeling.ts` | `/learn/topics/threat-modeling` | STRIDE and prioritisation guidance; whether the Start here picks are sound. |
| appsec-program | `content/topics/appsec-program.ts` | `/learn/topics/appsec-program` | CVSS v4 / EPSS / KEV prioritisation wording; whether the Start here picks are sound. |
| cloud-security-identity | `content/topics/cloud-security-identity.ts` | `/learn/topics/cloud-security-identity` | IAM and KMS guidance; whether the Start here picks are sound. |
| concurrency-async | `content/topics/concurrency-async.ts` | `/learn/topics/concurrency-async` | Races, locks, async semantics; whether the Start here picks are sound. |
| databases-sql | `content/topics/databases-sql.ts` | `/learn/topics/databases-sql` | Isolation levels and transactions; whether the Start here picks are sound. |
| database-internals | `content/topics/database-internals.ts` | `/learn/topics/database-internals` | MVCC, locking and EXPLAIN guidance; whether the Start here picks are sound. |
| distributed-systems | `content/topics/distributed-systems.ts` | `/learn/topics/distributed-systems` | Consistency models, CAP/PACELC wording, sagas; whether the Start here picks are sound. |
| observability-reliability | `content/topics/observability-reliability.ts` | `/learn/topics/observability-reliability` | SLO and incident practice; whether the Start here picks are sound. |
| reliability-architecture | `content/topics/reliability-architecture.ts` | `/learn/topics/reliability-architecture` | RPO/RTO, multi-region and overload guidance; whether the Start here picks are sound. |
| kubernetes-operations | `content/topics/kubernetes-operations.ts` | `/learn/topics/kubernetes-operations` | Networking, autoscaling, multi-tenancy; whether the Start here picks are sound. |
| ai-evals | `content/topics/ai-evals.ts` | `/learn/topics/ai-evals` | Evaluation methodology; whether the Start here picks are sound. |
| ai-security | `content/topics/ai-security.ts` | `/learn/topics/ai-security` | Prompt injection and OWASP LLM 2026 mapping; whether the Start here picks are sound. |
| model-evaluation | `content/topics/model-evaluation.ts` | `/learn/topics/model-evaluation` | Metrics, leakage and A/B testing; whether the Start here picks are sound. |
| c-programming | `content/topics/c-programming.ts` | `/learn/topics/c-programming` | Undefined behaviour and memory layout; whether the Start here picks are sound. |
| rtos | `content/topics/rtos.ts` | `/learn/topics/rtos` | Scheduling, priority inversion, ISR rules; whether the Start here picks are sound. |
| firmware-architecture | `content/topics/firmware-architecture.ts` | `/learn/topics/firmware-architecture` | DMA, watchdogs, update safety; safety-standard awareness wording; whether the Start here picks are sound. |
| mobile-performance-security | `content/topics/mobile-performance-security.ts` | `/learn/topics/mobile-performance-security` | MASVS v2 mapping, secure storage, pinning; whether the Start here picks are sound. |

## Carried-forward verification limitations

- Swift: Swift 6 strict-concurrency claims (mobile questions on actors and the retain-cycle snippet) were checked only against a Swift 5.8 compiler.
- Kotlin: no Kotlin toolchain was available; Kotlin and Android answers were checked by reading against official docs, not compiled.
- C: compiler behaviour (volatile, undefined behaviour) checked on one Apple clang version and an Arm cross-compile; not on target hardware.
- Videos: caption samples (level C) cover about 140 videos; none was watched in full; two videos have only garbled captions.
- Security/auth, concurrency, distributed systems and databases, embedded memory and interrupts, AI security and evaluation, and all educational recommendations still need qualified human review.

## Priority 2 — recommended starting resources

Every topic's Start here video is listed in `research/learning-paths-2026-11/lp5-caption-pass.md` with the verification level reached (C = captions sampled, T = description and chapters only). A reviewer should watch at least the opening and one middle section of each start video for Priority 1 topics, and confirm it is accurate, current and appropriate for the level. Production-practice resources (SRE book chapters, Kubernetes docs, OWASP cheat sheets) should be checked for currency.

## Priority 3 — remaining content

- The other interview answers in all 29 question sets (`content/questions/*.ts`; automated audits in `research/phase-e/` and `research/learning-paths-2026-11/lp5-audit-*.md`).
- The other learning recommendations (`content/topics/*.ts`, `content/library/*.ts`; coverage audits in `research/learning-paths-2026-11/lp5-topics-*.md`).
- Getting Hired guides (`content/career-guides/*.ts`) and employer pages (`content/companies/*.ts`; evidence in `research/expansion-2026-11/` and `research/learning-paths-2026-11/lp5-employers-problems-guides.md`).
