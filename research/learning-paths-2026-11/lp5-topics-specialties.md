# LP5 record: coverage and resource-quality audit, specialty topics (2026-11-28)

Scope: 36 topics whose resources live in `content/library/{customer,systems,infrastructure,security,mobile,embedded}.ts`.
Method: each `know` item was mapped to the listed resources using the LP3/LP4 verification records
(`lp3-customer-systems.md`, `lp4-infrastructure.md`, `lp4-security.md`, `lp4-mobile.md`, `lp4-embedded.md`,
`lp4-caption-pass.md`, all dated 2026-11-28). Those checks were reused, not repeated. New and changed resources were
opened with curl (browser User-Agent), WebFetch or the Apple documentation JSON endpoint. Videos were checked with `ytmeta.py`.
This is an automated review, not a human expert review. No video was watched in full.

Levels: A = Adequate, P = Partial, G = Material gap. No item was rated Unable to verify.

## Coverage counts

| Topic | Items | A | P | G | Change |
|---|---|---|---|---|---|
| technical-discovery | 7 | 4 | 3 | 0 | none (stakeholders, constraints such as budget, and success criteria are Partial; howToUse already says so) |
| technical-demos-pocs | 7 | 4 | 3 | 0 | + `atlassian-premortem` (preparing for failure: G→P) |
| enterprise-integrations | 8 | 6 | 2 | 0 | none (bulk sync is stated in howToUse; sandbox to production is Partial) |
| customer-communication | 7 | 5 | 1 | 1 | + `gitlab-support-get-help` (escalation: G→A); howToUse rewritten |
| solution-architecture | 7 | 5 | 2 | 0 | none (customer-environment deployment is stated in howToUse) |
| computer-architecture | 7 | 6 | 1 | 0 | none (NUMA is covered only by Drepper; stated) |
| low-latency-performance | 8 | 7 | 1 | 0 | none (kernel bypass is conceptual by design) |
| trading-systems | 7 | 5 | 2 | 0 | + 3 records; FIX: G→A; backtesting: G→P; 2 know items reworded |
| kubernetes | 9 | 9 | 0 | 0 | none |
| kubernetes-operations | 8 | 8 | 0 | 0 | + 4 official pages (networking, autoscaling and multi-tenancy: P→A); practice start added |
| infrastructure-as-code | 8 | 7 | 1 | 0 | none (drift is Partial) |
| ci-cd | 8 | 7 | 1 | 0 | none (keeping database changes compatible across versions is Partial) |
| linux-troubleshooting | 7 | 7 | 0 | 0 | none |
| reliability-architecture | 8 | 7 | 1 | 0 | none (multi-region trade-offs are Partial) |
| platform-engineering | 7 | 7 | 0 | 0 | none |
| cloud-security-identity | 8 | 6 | 2 | 0 | none (network boundaries and audit logs point to Cloud fundamentals; stated) |
| web-security-testing | 8 | 8 | 0 | 0 | none |
| threat-modeling | 7 | 7 | 0 | 0 | + Shostack playlist; book currency note |
| secure-code-review | 7 | 7 | 0 | 0 | none |
| api-security | 7 | 7 | 0 | 0 | none |
| supply-chain-security | 7 | 6 | 1 | 0 | none (secret rotation lives in Security fundamentals; stated) |
| appsec-program | 6 | 6 | 0 | 0 | + EPSS, KEV, merge protection (CI gates and prioritisation: P→A); know item reworded |
| ios-swift | 8 | 8 | 0 | 0 | none |
| android-kotlin | 8 | 8 | 0 | 0 | none |
| react-native | 7 | 6 | 1 | 0 | none |
| flutter | 8 | 8 | 0 | 0 | none |
| mobile-data-networking | 7 | 4 | 3 | 0 | + `apple-background-strategies` (iOS offline sync: P→A); know item and howToUse corrected |
| mobile-testing-release | 7 | 6 | 1 | 0 | none (XCTest UI, Maestro and Detox are stated as not covered) |
| mobile-architecture | 7 | 7 | 0 | 0 | none |
| mobile-performance-security | 9 | 8 | 1 | 0 | + 4 platform pages; app size made two-platform; battery item added (new item, A) |
| c-programming | 8 | 8 | 0 | 0 | none |
| electronics-basics | 7 | 7 | 0 | 0 | + oscilloscope tutorial and physical debugging lesson (scope and analyser: P→A) |
| microcontrollers-peripherals | 8 | 6 | 2 | 0 | + TI CAN note; CAN added to the bus item; timers and HAL are Partial (they need hardware or the book) |
| embedded-toolchain-debugging | 7 | 7 | 0 | 0 | none |
| rtos | 8 | 8 | 0 | 0 | none |
| firmware-architecture | 8 | 7 | 1 | 0 | howToUse points bring-up to the physical debugging lesson; safety standards are awareness only, by design |
| **Total** | **270** | **239** | **30** | **1** | |

The one remaining G is "saying no or pushing back with technical facts" (customer-communication). It is documented in
howToUse with a plain statement (state the constraint, the evidence and an alternative).

## New records (21; all Content-verified unless stated)

| id | URL | Evidence |
|---|---|---|
| atlassian-premortem | atlassian.com/team-playbook/plays/pre-mortem | Steps for imagining failure, listing risks and turning them into actions with owners and deadlines; 60-minute run time, 3 to 11 people. Templates are optional. |
| gitlab-support-get-help | handbook.gitlab.com/handbook/support/workflows/how-to-get-help/ | "Asking a good question": a summary, links, error messages and a clear ask. Routes: pairing, experts, development teams (Request for Help issue), managers, STAR. |
| fix-protocol-overview | fixtrading.org/standards/fix-protocol/ | "An Introduction to the FIX Protocol": application layer; fields, components, messages and categories. FIX Latest is recommended; 4.2 and 4.4 are still supported. The Introduction PDF (EP284) downloaded without login (HTTP 200, application/pdf, 5.8 MB). |
| onixs-fixt-session | onixs.biz/fix-dictionary/fixt1.1/section_session_protocol.html | A reproduction of the FIXT 1.1 session protocol by a FIX vendor: "bi-directional stream of ordered messages … continuous sequence number series", the optimistic model with gaps, Logon, ResetSeqNumFlag, Resend. |
| nautilus-backtest-execution-flow | nautilustrader.io/docs/latest/concepts/backtesting/execution-flow/ | Three phases per timestamp: exchange processing, strategy callbacks, venue settling. Covers latency-delayed commands and timers batched by timestamp. Open-source framework documentation. |
| k8s-services-networking, k8s-autoscaling, k8s-multi-tenancy | kubernetes.io/docs/concepts/… | Networking: "own unique cluster-wide IP", CNI, DNS, NetworkPolicy. Autoscaling: HPA, VPA and KEDA, linking to node autoscaling (Cluster Autoscaler and Karpenter pages verified). Multi-tenancy: quotas, policies, sandboxing, noisy neighbours, virtual control planes. |
| k8s-debug-running-pods | kubernetes.io/docs/tasks/debug/debug-application/debug-running-pod/ | kubectl debug 25 mentions, ephemeral containers. |
| shostack-shortest-tm-course | YouTube playlist PLCVhBqLDKoOOZqKt74QI4pbDUnXSQo0nf | 12 videos, Adam Shostack's channel. Sampled: 2pvprvsr1lo 1:21, YP4mNRXGcks 0:56, Yt0PhyEdZXU 0:59, C3QtxbkF7pY 1:06, oZWy-PEhBT8 1:04, Men0xfFl8sE 1:33. All playable with captions (A/T; captions not sampled). |
| first-epss-using | first.org/epss/using-epss | Thresholds, combining EPSS with CVSS and KEV, "regardless of EPSS score" for a recent KEV addition, and common misuses. Version from first.org/epss/data: "EPSS v5 (v2026.06.15): started publishing 2026-06-15". |
| cisa-kev | cisa.gov/known-exploited-vulnerabilities-catalog | curl returned 403; WebFetch (Content): "CISA maintains the authoritative source of vulnerabilities that have been exploited in the wild", with CSV and JSON downloads. |
| github-code-scanning-merge-protection | docs.github.com/…/set-merge-protection | A ruleset that requires code scanning results, with thresholds for security alert severity (Critical, High or higher …). Availability: public repositories, or organization repositories with GitHub Code Security (paid), so Partly free. |
| apple-background-strategies | developer.apple.com/documentation/backgroundtasks/choosing-background-strategies-for-your-app | JSON endpoint: continuing foreground work, deferring intensive work, background downloads, and runtime the system schedules. |
| android-reduce-app-size, apple-reducing-app-size | developer.android.com/topic/performance/reduce-apk-size; developer.apple.com/documentation/xcode/reducing-your-app-s-size | Android: App Bundles, R8, WebP. Apple: the cellular install limit and device storage, the app size report and App Store Connect. The Apple page is mainly about measuring, so its note says so. |
| android-doze-standby, apple-battery-use | developer.android.com/training/monitoring-device-state/doze-standby; developer.apple.com/documentation/xcode/analyzing-your-app-s-battery-use | Android: "Understand Doze", "Adapt your app to Doze", "Test with Doze and App Standby". Apple: Xcode Organizer Battery Usage, MetricKit and Instruments. |
| sparkfun-oscilloscope | learn.sparkfun.com/tutorials/how-to-use-an-oscilloscope/all | Sections: Basics, Lexicon, Anatomy (horizontal and vertical controls, triggers, probes), Using (Vpp, frequency, ringing). |
| nordic-physical-debugging | academy.nordicsemi.com/…/physical-debugging/ | curl was blocked by Cloudflare; WebFetch (Content): logic analyser, PPK2, multimeter, oscilloscope, a power and wiring checklist, LED and pin toggling. The text is visible without an account (an account only saves progress). Nordic-specific examples. |
| ti-can-intro | ti.com/lit/an/sloa101b/sloa101b.pdf | SLOA101B, Steve Corrigan, August 2002, revised May 2016. Contents: standard and extended CAN, arbitration, message types, error checking and fault confinement, the bus and transceivers. "CANFD" appears 0 times. |

Changed notes: `shostack-threat-modeling` now says the second edition is announced for 2 February 2027 (shostack.org book
page: "will be available February 2, 2027"). `droidcon-masvs-holguera` now says it shows MASVS v1 numbered requirements,
following lp4-caption-pass. `android-offline-first` now says WorkManager is Android-only. No records were removed.

## Start changes
- kubernetes-operations: added a practice start, `k8s-debug-running-pods`. It is free, runs on a local cluster and targets the
  debugging item. Kubernetes The Hard Way needs four machines.
- All other starts were retained. The Shostack playlist was not made the threat-modeling start: its videos run one to two
  minutes and orient rather than build a model, so the Netsec end-to-end example stays the start. The new appsec and mobile
  pages each cover one item, so none of them is a clear best start.

## Gap research
- **Customer-facing.** Escalation is now covered by the GitLab support "How to Get Help" page. Implementation risk is
  covered by the Atlassian pre-mortem. Trade-offs are covered by Design Docs at Google (already listed, alternatives
  considered). Customer troubleshooting is covered by Tatham plus GitLab. Objection handling was rejected twice. GitLab's
  "Effective Objection Handling Practice" (sales techniques: LACE, boomerang, closing techniques), and Rework, HubSpot and
  Saleo pages from search results, are sales training. It stays a documented gap.
- **FIX.** These pages return 404: fixtrading.org/what-is-fix/, /online-specification/ (and /introduction/), /implementation-guide/,
  /standards/fix-session-layer-online/ and /standards/fix-5-0-sp-2/. Working: /standards/fix-protocol/ (introduction and
  free PDFs) and /standards/technical-standards/ (session layer descriptions). FIXimate redirects to orchimate.org, which
  renders with JavaScript only, so it was not verified. FIXP, SBE and SOFH are on GitHub (FIXTradingCommunity), but they
  are too advanced for this level. No credible engineering blog was found. Exchange FIX specifications (Cboe, CME and others)
  exist but are venue-specific.
- **Backtesting.** QuantStart's "Event-Driven Backtesting with Python" could not be checked: the domain did not resolve
  (DNS failure from both curl and WebFetch). QuantConnect's Research Guide (Content: look-ahead, survivorship, overfitting)
  was rejected because it is strategy-oriented and promotes the vendor's platform. NautilusTrader's execution-flow page was
  added for simulation architecture. No neutral resource covers data quality or reproducibility, so those are stated in
  howToUse. Backtesting stays Partial.
- **Kubernetes.** Four official pages were added (see above). The current release is 1.37.2 (released 2026-10-13); 1.38
  is upcoming. kind is at v0.33.0 (GitHub API).
- **AppSec.** CVSS v4.0 is still current on first.org/cvss (no v4.1 or v5). EPSS is at v5 (2026-06-15). The topic now
  says no single score decides priority. For CI/CD gates, the OWASP DevSecOps Guideline is v0.2 (thin, but it has the
  secrets, SAST, DAST, SCA and container sections), plus GitHub merge protection. For threat modeling intros, the Shostack
  playlist was added. Shostack's "Ultimate Beginner's Guide" (Content) was considered but overlaps the OWASP cheat sheet and
  promotes training. Sarah-Jane Madden's OWASP Global AppSec Dublin talk (1Zkta9i1CYQ, 56:42) was noted but not added.
- **Mobile.** MASVS is at v2.1.0 (GitHub release, 2024-01-18), so the current guidance is MASVS v2.1 plus MASTG. The
  Android security checklist (Content) was considered but not added, to keep the list short. Offline sync on iOS, app size
  and battery are covered by separate official pages per platform. The topic now says Android advice does not carry over
  to iOS.
- **Embedded.** CAN: the TI application note was added. The CSS Electronics video (oYps7vT708E, 14:44, 2021) was
  considered: it comes from a vendor that sells CAN loggers, and the TI note covers the material. Oscilloscope: the
  SparkFun tutorial was added. SparkFun's video u4zyptPLlJI (12:32) has only a product-link description, so its content was
  not verified. Hardware debugging: the Nordic lesson was added. applied-ee.github.io was not added (unknown authorship).
  Interrupt's "four favorite tools" post is product picks.

## Currency checks (no change needed)
- Helm 4 is named on the quickstart.
- SLSA v1.2 is current (/spec/ redirects to v1.2).
- The OWASP API Security Top 10 2023 is still current.
- WSTG v4.2 is still the stable release.
- The Ingress and Gateway API wording stands.

## Contradictions and notes for the orchestrator (questions not edited)
- `content/questions/mobile.ts`, "How would you make an app work offline?": the answer names only WorkManager (Android) and
  has no iOS equivalent. This is not wrong, but it is Android-only. The topic now says iOS background work is
  system-scheduled.
- `content/questions/application-security.ts`, CVSS 9.8 prioritisation: consistent with the topic (KEV, EPSS over 30 days).
  No contradiction.
- No other contradictions were found in spot checks of customer-scenarios, infrastructure-reliability and embedded.
- Caption check candidate: `shostack-shortest-tm-course` (threat modeling, a consequential topic). It is not a start pick.

## Limitations
Coverage ratings rely on earlier LP3 and LP4 records for retained resources. Access labels of retained records were not
re-verified in this pass, except for those reopened above. Nordic and CISA were verified through WebFetch summaries, not
raw page text. Apple pages were read through the documentation JSON endpoint.
