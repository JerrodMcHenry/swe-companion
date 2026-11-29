# LP4 verification: application security (2026-11-28)

Internal record for six topics: `web-security-testing`, `threat-modeling`, `secure-code-review`, `api-security`, `supply-chain-security` and `appsec-program`, plus the question set `application-security` (`content/questions/application-security.ts`, not yet registered in `content/questions.ts`). Records live in `content/library/security.ts` (43 records). Ids defined by other groups are reused and marked "(ref)".

Scope: application security engineering (web and API security, secure design, code review, supply chain, secure SDLC). Security operations, incident-response analysis and network penetration testing are out of scope, as recommended in `specialties-and-languages.md` 1.6 and 1.8.

## Method

- **Videos.** Every video was checked with `ytmeta.py` on 2026-11-28 (title, channel, duration, upload date, playable, captions available, description and chapters). Candidates were found with YouTube search result pages and earlier records (`videos-systems-infra-frontend-data.md` section 10). Durations are copied from `ytmeta.py`.
- **Levels.** A = metadata verified. T = topic verified from the description or its chapters. **No C (captions) checks were done**, per the LP4 addendum; start videos of consequential topics are listed at the end for the orchestrator's caption pass.
- **Web pages.** Fetched with curl (browser User-Agent), text extracted and searched for the promised material (term counts below), and the key sources read in full with WebFetch. Content = material found; Partial = some of it; Status = HTTP only. Redirect targets are used as the stored URL.
- **Duplicates.** All 43 URLs and ids were compared with every other `content/library/*.ts` file and with `content/questions.ts` and `content/resources.ts`: no clashes. The OWASP API Top 10 list page (`owasp.org/API-Security/editions/2023/en/0x11-t10/`) is already a resource of the APIs question set, so the library uses the OWASP API Security project page instead.
- **Labs and tools** were checked as pages, not completed. No accounts were created and nothing was installed.
- **Review status.** None of this is human expert review.

## 1. web-security-testing

| Id | URL | Verified | Notes |
|---|---|---|---|
| rana-khalil-access-control (start) | youtube.com/watch?v=_jz5qFWhLcg | A, T (chapters: what it is, how to find, exploit, prevent): 39:32, 2023-01-21 | Independent educator; description promotes her paid course |
| rana-khalil-ssrf | youtube.com/watch?v=ih5R_c16bKc | A, T (same chapter structure): 47:03, 2021-11-22 | SSRF technique is stable; PortSwigger labs still match |
| rana-khalil-sql-injection | youtube.com/watch?v=1nJgupaUPEQ | A, T (chapters incl. prevention at 1:00:27): 1:11:52, 2021-02-28 | Description includes a Udemy referral link; we link only the video |
| burp-getting-started (start) | portswigger.net/burp/documentation/desktop/getting-started | Content: proxy 8, Repeater 3, Intruder 2, Community 6, intercept 3 | Official docs |
| owasp-wstg | wstg.owasp.org/v4.2/ | Content: categories 4.1 to 4.12; Reporting section (WebFetch) lists findings with likelihood, impact, risk, description and remediation | `/stable/` redirects to v4.2; v5.0 is in development (project page). v4.2 dates from 2020 |
| portswigger-deserialization | portswigger.net/web-security/deserialization | Content: deserialization 36, PHP and Java examples, prevention, labs | Labs need a free account |
| owasp-webgoat | owasp.org/projects/webgoat | Content: "deliberately insecure application", lessons, Java focus, Docker | Old www-project URL redirects here |
| portswigger-learning-paths (ref, start) | backend.ts | Reused | |
| owasp-juice-shop (ref) | backend.ts | Reused | |

**Authorization.** The topic's first `know` item and `howToUse` say to practise only in labs built for practice or apps you run yourself.
**Rejected.** PortSwigger "A guide to the Burp Suite user interface" (nECt-0zW0O4, 11:56, 2020): the Burp UI has changed since 2020; docs used instead. John Hammond "Burpsuite Basics" (2019-era, 28:01): dated. PwnFunction "Insecure Deserialization Attack Explained" (jwzeJU_62IQ, 8:51, 2021, A, T): good but a fourth video; PortSwigger's page covers the concept.

## 2. threat-modeling

| Id | URL | Verified | Notes |
|---|---|---|---|
| netsec-stride-beginners (start) | youtube.com/watch?v=rEnJYNkUde0 | A, T (title, description linking the OWASP Threat Modeling Process and a draw.io diagram): 21:49, 2023-10-23 | Independent channel; no chapters |
| douglen-value-driven-tm | youtube.com/watch?v=3Fl_7FrM_gI | A, T (full abstract: lightweight, agile threat modeling by developers): 34:57, 2018-11-14 | Speaker is a Threat Modeling Manifesto co-author (known, not stated in the description) |
| owasp-threat-modeling-cheat-sheet (start) | cheatsheetseries.owasp.org/…/Threat_Modeling_Cheat_Sheet.html | Content (WebFetch): four questions, DFDs and trust boundaries, STRIDE with violated properties, likelihood × impact, mitigate/eliminate/transfer/accept, review | |
| threat-modeling-manifesto | threatmodelingmanifesto.org | Content: four questions, values, principles | |
| owasp-threat-dragon | owasp.org/projects/threat-dragon | Content (WebFetch): free, open source, desktop or self-hosted, STRIDE/LINDDUN/CIA/DIE/PLOT4ai, rule engine, v2.6.2; sample model at threatdragon.com | DFD and trust-boundary support not stated on the page itself |
| owasp-cornucopia | owasp.org/projects/cornucopia | Content: card game for web and mobile apps; Copi online version | |
| shostack-threat-modeling | wiley.com/…-p-9781118809990 | Status + title, author, February 2014, 624 pages on the Wiley page | Paid |

**Gap.** No strong 20–40 minute introductory talk by a recognised threat-modeling author was found (as in the earlier research). The OWASP "Threat Modeling For Developers (Panel)" (ekwOAPlkf9c, 53:25, 2024-06-17) was rejected because the description does not name the panelists.

## 3. secure-code-review

| Id | URL | Verified | Notes |
|---|---|---|---|
| liveoverflow-sources-sinks (start) | youtube.com/watch?v=ZaOtY4i5w_U | A, T (9 chapters, incl. DOM XSS sinks): 7:52, 2018-04-13 | Concept is stable; description has a Hextree ad |
| greiler-owasp-code-review | youtube.com/watch?v=kpf3UkMc5Y4&t=611s | A, T (abstract: OWASP code review task force practices): 1:16:37, 2021-02-07 | Talk starts at 10:11 per description, so the link starts there |
| semgrep-rule-writing-101 | youtube.com/watch?v=3_0dUUzQHvA | A, T (description: patterns, taint mode, autofix): 53:22, 2025-04-03 | Vendor channel |
| owasp-secure-code-review (start) | cheatsheetseries.owasp.org/…/Secure_Code_Review_Cheat_Sheet.html | Content (WebFetch): baseline vs diff reviews, source-to-sink, high-risk areas, tools and false positives | |
| owasp-asvs | asvs.owasp.org | Content: 5.0 (6 matches), requirements, download | Reference checklist |
| semgrep-taint-mode | docs.semgrep.dev/writing-rules/data-flow/taint-mode/overview | Content: taint 211, source 100, sink 119, sanitizer 42 | semgrep.dev/docs redirects here |
| github-secure-code-game (start) | github.com/skills/secure-code-game | Content (WebFetch): Seasons 1–2 free and playable in Codespaces (Python, C; then Actions, Go, JS, CodeQL); Season 3 read-only, Season 4 paused | Needs a GitHub account; Codespaces free hours apply |

**Not used.** Semgrep's interactive tutorial (semgrep.dev/learn) is JavaScript-only and could not be verified with curl. `practiceNote` suggests the free Semgrep CLI instead.

## 4. api-security

| Id | URL | Verified | Notes |
|---|---|---|---|
| fcc-owasp-api-top-10 (start) | youtube.com/watch?v=YYe0FdfdgDU | A, T (description: 2023 edition, every risk, by APIsec University and Corey Ball): 1:27:00, 2023-08-30 | Matches the current edition |
| apisec-api-top-10-2023-changes | youtube.com/watch?v=GOo387csZaU | A, T (chapters: 2019 vs 2023, Coinbase BOLA case, client-side enforcement): 11:08, 2023-08-08 | |
| owasp-api-security-project (start) | owasp.org/projects/api-security-project | Content: API1–API10:2023 with summaries; no newer edition on the page | Chosen to avoid duplicating the APIs set's 0x11-t10 link |
| owasp-rest-security | cheatsheetseries.owasp.org/…/REST_Security_Cheat_Sheet.html | Content: JWT 19, API key 11, access control 12; keys not in URLs | |
| owasp-graphql | cheatsheetseries.owasp.org/…/GraphQL_Cheat_Sheet.html | Content: introspection 22, depth 18, batching 20, authorization 12 | |
| portswigger-api-testing (start) | portswigger.net/web-security/api-testing | Content: documentation 23, hidden parameters 8, mass assignment 8, labs | Free account for labs |
| portswigger-graphql | portswigger.net/web-security/graphql | Content: introspection 46, alias 12, rate limit 7, labs | |
| owasp-crapi | github.com/OWASP/crAPI | Content: "vulnerable by design", Docker | Runs locally |

**Currency.** The OWASP API Security Top 10 is still the 2023 edition on the project page (2026-11-28).

## 5. supply-chain-security

| Id | URL | Verified | Notes |
|---|---|---|---|
| ndc-sghiouar-supply-chain (start) | youtube.com/watch?v=hF95PiItWtM | A, T (abstract: clarifies SLSA, SBOM, Sigstore and tooling): 43:03, 2023-11-01 | 2023 predates SLSA v1.1/1.2; concepts unchanged |
| owasp-supply-chain-cheat-sheet (start) | cheatsheetseries.owasp.org/…/Software_Supply_Chain_Security_Cheat_Sheet.html | Content: SCA 14, SLSA 7, provenance 7, CI/CD 7, lockfile 4, pin 4, SBOM 3, dependency confusion 1 | No Sigstore mention; typosquatting not named |
| slsa-build-track | slsa.dev/spec/v1.2/build-track-basics | Content: Build L0–L3 definitions and requirements | `/spec/` redirects to v1.2 (current) |
| sigstore-overview | docs.sigstore.dev/about/overview/ | Content: Cosign 11, Fulcio 4, Rekor 3, transparency 7, OIDC 7 | |
| github-skills-supply-chain (start) | github.com/skills/secure-repository-supply-chain | Content (WebFetch): dependency graph, alerts, security updates, version updates; under an hour | GitHub account needed; not archived |
| openssf-scorecard | scorecard.dev | Content: Scorecard 30, checks, risk | |

**Coverage.** Secrets in repositories is covered by `owasp-secrets-management` in Security fundamentals (named in `howToUse`) and by the question set's leaked-secret answer (GitHub Docs source). Rejected: OpenSSF "SLSA Project Spotlight" (gdYlSuH5Srs, 3:11): promotional.

## 6. appsec-program (advanced)

| Id | URL | Verified | Notes |
|---|---|---|---|
| nana-devsecops (start) | youtube.com/watch?v=nrhxNNH5lt0 | A, T (6 chapters): 8:19, 2021-05-16 | Sponsored (Kasten); concepts are stable |
| owasp-champions-maturity-model | youtube.com/watch?v=R8jKJ5I1LHA | A, T (abstract and speaker bio: Cheyenne Seur, founder of the OWASP Security Champions Guide): 48:11, 2025-12-15 | |
| owasp-samm (start) | owaspsamm.org/model/ | Content: business functions and practices, v2 | |
| first-cvss-v4-guide | first.org/cvss/v4-0/user-guide | Content (WebFetch): Base/Threat/Environmental/Supplemental; Base "should not be used alone to assess risk"; CVSS-B/BT/BTE | EPSS only in site navigation; KEV only in the glossary |
| owasp-vulnerability-disclosure | cheatsheetseries.owasp.org/…/Vulnerability_Disclosure_Cheat_Sheet.html | Content (WebFetch): security.txt, scope, rewards, safe harbor, triage capacity, report handling | |
| owasp-samm-assessment | owaspsamm.org/assessment/ | Content: questions, quality criteria, scorecard spreadsheet, SAMMwise | |
| first-cvss-calculator | first.org/cvss/calculator/4-0 | Content: CVSS 4.0 calculator | |
| janca-alice-bob | wiley.com/…-p-9781119687405 | Status + title, author, 2020, 288 pages on the Wiley page | Paid; edition not stated, so omitted |

**Gaps.** No credible free video on vulnerability management and prioritisation (CVSS with EPSS and KEV) was found: search results were certification-prep clips and vendor webinars. The CVSS guide and calculator are used instead. The `know` item on pipeline gating is editorial: the OWASP DevSecOps Guideline lists pipeline stages but does not discuss gating.
**Not used.** NIST SSDF SP 800-218 (Content: version 1.1 final page) and the OWASP DevSecOps Guideline (Incubator): good references but over the three-item read limit; the DevSecOps Guideline is used as a question source.

## Question set `application-security` (23 questions)

Groups: Web vulnerabilities (5), Secure design & threat modeling (4), Code review (4), API & supply chain (6), AppSec program (4). Every question text was checked for exact duplicates across `content/questions/*.ts` (none). Topics already covered elsewhere were avoided: SQL injection, XSS, CSRF, password storage and secrets basics (Backend Engineering), IDOR, JWT validation and OAuth (APIs), the SQL-injection diff review (Testing & Debugging).

| Question (short) | Source | Source verified |
|---|---|---|
| SSRF | OWASP SSRF Prevention Cheat Sheet | WebFetch: allowlist, full URLs, DNS pinning, redirects, metadata, IMDSv2 |
| Command injection snippet | OWASP OS Command Injection Defense Cheat Sheet | Content: shell 23, argument 36, allowlist 3 |
| Path traversal snippet | OWASP Path Traversal Prevention Cheat Sheet | Content: allowlist 3, realpath/getCanonicalPath 5 |
| pickle in a cookie | OWASP Deserialization Cheat Sheet | WebFetch: pickle "can execute arbitrary code", JSON, signing, yaml.safe_load |
| Writing a finding | WSTG v4.2 Reporting | WebFetch (no explicit "steps to reproduce" field; it asks for enough information to act) |
| Threat modeling a feature | OWASP Threat Modeling Cheat Sheet | WebFetch |
| Forgot password threat model | OWASP Forgot Password Cheat Sheet | WebFetch: consistent responses, token properties, Host header, Referrer-Policy, rate limits, no auto-login |
| File upload design | OWASP File Upload Cheat Sheet | WebFetch |
| Multi-tenant isolation | OWASP Multi-Tenant Security Cheat Sheet | WebFetch |
| Security code review approach | OWASP Secure Code Review Cheat Sheet | WebFetch |
| Reset token snippet | Python docs, secrets | Content: random "designed for modelling and simulation, not security", compare_digest |
| AES-ECB and hard-coded key | OWASP Cryptographic Storage Cheat Sheet | Content: "ECB should not be used outside of very specific circumstances", GCM, key management |
| Triaging a SAST finding | OWASP Secure Code Review Cheat Sheet | WebFetch: tools guide review, human judgment filters false positives |
| BOLA vs BFLA | OWASP API Top 10 2023, API1 | Content (redirects to api-security.owasp.org) |
| Mass assignment snippet | OWASP API Top 10 2023, API3 | Content: mass assignment 5, excessive data exposure 3 |
| GraphQL concerns | OWASP GraphQL Cheat Sheet | Content as above |
| Vulnerable transitive dependency | OWASP Vulnerable Dependency Management Cheat Sheet | WebFetch: five cases, act on the direct dependency, per-CVE suppression, risk owner accepts |
| Leaked API key | GitHub Docs, Removing sensitive data | Content: "as a first step you need to revoke and/or rotate that secret" |
| SLSA and provenance | SLSA v1.2 Build track basics | Content: L1 provenance exists, L2 signed by hosted platform, L3 hardened |
| Pipeline placement of SAST/DAST/SCA/secrets | OWASP DevSecOps Guideline | WebFetch: lists stages; gating advice is editorial |
| CVSS 9.8 vs 9.8 | FIRST CVSS v4.0 User Guide | WebFetch; the EPSS definition (30-day exploitation probability) is from first.org/epss (Content) |
| Bug bounty readiness | OWASP Vulnerability Disclosure Cheat Sheet | WebFetch |
| Scaling security, champions | OWASP Security Champions Guide (securitychampions.owasp.org) | WebFetch: ten principles by title only; the rest of the answer is editorial |

Proposed set resources: `owasp-secure-code-review`, `portswigger-learning-paths` (ref), `owasp-threat-modeling-cheat-sheet` and `owasp-api-security-project`, all library ids.

## Limitations

- No video was caption-checked or watched. Levels are A and T only.
- Labs, tools and courses were checked as pages, not completed.
- The posting evidence behind the scope (`specialties-and-languages.md` 1.1–1.8) is tech-heavy and US-weighted; banks, insurers and healthcare employers are under-represented.
- No human expert has reviewed any answer or recommendation.
