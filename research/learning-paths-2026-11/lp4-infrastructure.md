# LP4 verification record: infrastructure group (2026-11-28)

Topics (new): `kubernetes`, `kubernetes-operations`, `infrastructure-as-code`, `ci-cd`, `linux-troubleshooting`, `reliability-architecture`, `platform-engineering`, `cloud-security-identity`.
Records: `content/library/infrastructure.ts` (53 records, 15 of them videos). Question set: `content/questions/infrastructure-reliability.ts` (24 questions, 5 groups; not registered in `content/questions.ts`, which the orchestrator owns).
Reused, not redefined: `owasp-secrets-management` (backend.ts). Existing topics deliberately reused rather than rewritten: linux-command-line, networking, cloud-fundamentals, docker-deployment, observability-reliability, distributed-systems, system-design, security-fundamentals, operating-systems.

Levels are as in lp3-production.md. Videos: **A** = `ytmeta.py` metadata (title, channel, duration, upload date, playable); **T** = topic confirmed from the description or description chapters. As the LP4 addendum requires, **no captions were sampled (no C)**. Pages: **Content** = fetched with curl (browser User-Agent) and the promised sections or text found; **Partial** = only part confirmed (JS-rendered or listing); **Status** = HTTP only. No video was watched. No human expert review has taken place.

Duplicate check: every added URL was compared with `content/library/*.ts`, `content/questions.ts` and `content/resources.ts`; none appears elsewhere. Several question-set answer sources reuse pages also listed as topic resources (probes, resource management, DR whitepaper, NALSD chapter), which is the same practice as earlier sets.

## Currency checks (all 2026-11-28)

| Fact | Source | Result |
|---|---|---|
| Kubernetes current release | https://kubernetes.io/releases/ | 1.37 latest (1.37.2, 2026-10-13); 1.36 and 1.35 supported. |
| Ingress API status | https://kubernetes.io/docs/concepts/services-networking/ingress/ | "The Kubernetes project recommends using Gateway instead of Ingress. The Ingress API has been frozen"; no plans to remove it. |
| Ingress NGINX retirement | https://kubernetes.io/blog/2025/11/11/ingress-nginx-retirement/ | Best-effort maintenance until March 2026, then no releases or security fixes; existing installs keep working; Gateway API recommended. Release notes put the retirement at 2026-03-24 (search result, not re-fetched). |
| Dockershim | https://kubernetes.io/blog/2022/02/17/dockershim-faq/ | Removed in 1.24. No listed resource tells users to rely on dockershim; Nana's 2021 video predates it only in passing (not caption-checked). |
| Helm version | Web search: helm.sh blog "Helm 4 Released", CNCF announcement 2025-11-12 | Helm 4.0.0 released 2025-11-12; Helm 3 security patches end 2027-02-10 (search summary of the Helm blog, not fetched directly). |
| Terraform licence / OpenTofu | https://opentofu.org/manifesto/ (Content); web search (Linux Foundation press release 2023-09-20) | HashiCorp moved Terraform from MPL to Business Source License v1.1 in August 2023; OpenTofu is the MPL 2.0 fork hosted by the Linux Foundation. hashicorp.com/license-faq returned HTTP 429 and was not read. Topic text states this neutrally. |
| Argo CD version | https://argo-cd.readthedocs.io/en/stable/getting_started/ | Upgrade notes run to v3.5 to 3.6; Nana's tutorial (2021) is Argo CD 2, noted. |
| DORA metrics | https://dora.dev/guides/dora-metrics/ | Five metrics now: change lead time, deployment frequency, failed deployment recovery time (throughput); change fail rate, deployment rework rate (instability). |
| Secrets at rest | https://kubernetes.io/docs/concepts/configuration/secret/ | "Kubernetes Secrets are, by default, stored unencrypted in the API server's underlying data store (etcd)." |

## 1. kubernetes

| id | URL | Verified | Notes |
|---|---|---|---|
| nana-kubernetes-crash-course | https://www.youtube.com/watch?v=s_o8dwzRlu4 | A (1:12:03, 2021-09-30, TechWorld with Nana), T (15 chapters: architecture, Node and Pod, Service and Ingress, ConfigMap and Secret, Volume, Deployment and StatefulSet, minikube and kubectl, demo) | Currency: 2021; core objects unchanged; Ingress chapter is now superseded by Gateway API (stated in note and howToUse). Description promotes a paid bootcamp. |
| devops-directive-kubernetes-course | https://www.youtube.com/watch?v=2T86xAtR6Fo | A (6:14:41, 2024-08-01, DevOps Directive), T (19 chapters incl. 0:22:15 Installation (KinD, Civo, GKE), 0:51:35 Built-in resources, 2:52:31 Helm, 3:50:59 Extending the Kubernetes API, 4:35:42 Debugging, 5:25:14 Cluster/Node upgrades, 5:35:18 CI/CD with GitHub Actions and Kluctl GitOps) | Used in both Kubernetes topics with chapter ranges. Some demos use GKE or Civo (paid cloud); kind is free. |
| k8s-probes | https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/ | Content | Liveness, readiness and startup probe sections with examples. |
| k8s-resource-management | https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/ | Content | "cpu limits are enforced by CPU throttling"; "memory limits are enforced by the kernel with out of memory (OOM) kills". |
| k8s-gateway-api | https://kubernetes.io/docs/concepts/services-networking/gateway/ | Content | GatewayClass, Gateway, HTTPRoute. |
| kind-quick-start | https://kind.sigs.k8s.io/docs/user/quick-start/ | Content | `kind create cluster`, multi-node config. Needs Docker (or Podman) locally. |
| helm-quickstart | https://helm.sh/docs/intro/quickstart/ | Content | repo add, install, list, uninstall. |

Start: watch `nana-kubernetes-crash-course` (one hour, entry level, the clearest object-by-object introduction; the DevOps Directive course is the current but much longer alternative). Practice `kind-quick-start` (free, local, real cluster). No read start: the three pages each cover different `know` items.
Coverage: namespaces and kubectl are covered by both videos (chapters); Helm by DevOps Directive and the quickstart; Secrets encryption fact by the Secret docs page (used as a question source, not listed). Killercoda (https://killercoda.com/playgrounds) was considered as a no-install option but the page is JS-rendered and its free scope could not be confirmed (Partial); not listed. The official Kubernetes Basics tutorial (Content: uses minikube) was not listed because kind is lighter and both videos already deploy an app.

## 2. kubernetes-operations

| id | URL | Verified | Notes |
|---|---|---|---|
| kubernetes-deconstructed | https://www.youtube.com/watch?v=90kZRyPcRZw | A (33:15, 2017-12-15, CNCF), T (description: layers "for the End User", "for the Cluster Admin" covering kube-controller-manager, kube-scheduler, admission, Ingress controllers) | Currency: 2017. Architecture is unchanged; some details (auto-created service account token Secrets, removed from 1.24) are not; stated in howToUse. Considered: "Life of a Packet" (Michael Rubin, 0Omvgd7Hg1I, 34:19, 2017, A/T) — GKE-specific and old; not listed. |
| devops-directive-kubernetes-course (reused from §1) | | | Day-two chapters from 3:50:59. |
| k8s-cluster-architecture | https://kubernetes.io/docs/concepts/architecture/ | Content | etcd, kube-scheduler, kubelet, controller managers. |
| learnkube-troubleshooting-deployments | https://learnkube.com/troubleshooting-deployments | Content | Redirected from learnk8s.io. Dated May 2024. Pending, ImagePullBackOff, CrashLoopBackOff sections; flowchart. Page promotes paid training. |
| k8s-rbac | https://kubernetes.io/docs/reference/access-authn-authz/rbac/ | Content | Role, ClusterRole, RoleBinding, default roles. |
| kubernetes-the-hard-way | https://github.com/kelseyhightower/kubernetes-the-hard-way | Content | README: Kubernetes v1.32.x, containerd v2.1.x, etcd v3.6.x; "requires four (4) ARM64 or AMD64 based virtual or physical machines". Hardware/cost caveat in note. |

Also fetched (Content) and used in `howToUse` wording or as question sources, not listed: autoscaling (https://kubernetes.io/docs/concepts/workloads/autoscaling/), multi-tenancy (https://kubernetes.io/docs/concepts/security/multi-tenancy/), operator pattern, kubeadm upgrade (drain, control plane first), cluster networking (CNI), network policies, disruptions (PodDisruptionBudget).
Start: read `learnkube-troubleshooting-deployments` (debugging failing workloads is the most interview-relevant and day-to-day skill). No watch or practice start.
Gap: no single free current resource covers CNI networking, autoscaling and multi-tenancy together; howToUse says the official Concepts pages are needed for deeper study.

## 3. infrastructure-as-code

| id | URL | Verified | Notes |
|---|---|---|---|
| hashicorp-intro-terraform | https://www.youtube.com/watch?v=ZFLWA1kQ3ls | A (22:55, 2025-08-26, HashiCorp, an IBM Company), T (12 chapters; 0:30 What is IaC, 1:05 IaC with Terraform, 3:26 Day 0/1/2, 10:13 onward products) | Speaker Armon Dadgar named in description. Vendor talk; note says the first ten minutes are the useful part. Description link has utm parameters (not used). |
| devops-directive-terraform-course | https://www.youtube.com/watch?v=7xngnjfIlK4 | A (2:38:04, 2022-02-14), T (21 chapters: Part 3 basic usage, Part 4 variables and outputs, Part 6 modules, Part 7 multiple environments, Part 8 testing, Part 9 developer workflows and automation) | Recorded before the 2023 licence change; HCL unaffected. Demos use AWS (cost caveat in note). |
| terraform-state | https://developer.hashicorp.com/terraform/language/state | Content | State purpose, remote state, locking; linked sub-pages on locking and remote storage (Content). |
| opentofu-intro | https://opentofu.org/docs/intro/ | Content | Getting started; MPL mentioned. |
| ansible-getting-started | https://docs.ansible.com/projects/ansible/latest/getting_started/index.html | Content | Redirected from docs.ansible.com/ansible/latest/...; inventory and playbook sections. |
| terraform-docker-tutorial | https://developer.hashicorp.com/terraform/tutorials/docker-get-started | Partial | WebFetch listed seven tutorials (What is IaC, Install, Build, Change, Destroy, Define input variables, Query data with outputs) and the local Docker container; the page itself does not say "no cloud account". The no-account claim rests on the tutorial using the local Docker provider. |
| terraform-up-and-running | https://www.terraformupandrunning.com/ | Content | Author site confirms "now in its 3rd edition" with new chapters Managing Secrets with Terraform and Working with Multiple Providers. Year not stated in the record. Paid. |

Start: watch `hashicorp-intro-terraform` (first ten minutes give the model quickly, current, from the tool's creator); practice `terraform-docker-tutorial` (free, local, no cloud spend). No read start.
Drift tutorial (https://developer.hashicorp.com/terraform/tutorials/state/resource-drift, Content) appears to use AWS, so it was not listed; drift is covered by the practiceNote and the DevOps Directive course.

## 4. ci-cd

| id | URL | Verified | Notes |
|---|---|---|---|
| bytebytego-deployment-strategies | https://www.youtube.com/watch?v=AWVTKBUnoIg | A only (10:00, 2023-06-06, ByteByteGo) | Description is promotional; topic from title. Note deliberately does not list the five strategies. Caption check recommended. |
| nana-gitops-explained | https://www.youtube.com/watch?v=f5EpcWp0THw | A (11:33, 2021-06-14), T (10 chapters: IaC, What is GitOps, push vs pull, easy rollback, single source of truth, security) | |
| nana-argocd-tutorial | https://www.youtube.com/watch?v=MeU5_k9ssrs | A (47:53, 2021-10-21), T (chapters: CD workflow with and without Argo CD, benefits, access control, multiple clusters, hands-on demo from 27:42) | Sponsored (Kasten); promotes a paid bootcamp. Argo CD 2 era. |
| sre-workbook-canarying | https://sre.google/workbook/canarying-releases/ | Content | Workbook chapter 16 (confirmed on the workbook table of contents). |
| github-actions-secure-use | https://docs.github.com/en/actions/reference/security/secure-use | Content | Redirected from the older security-hardening URL. Secrets, pinning, pull_request_target, OIDC sections. |
| dora-metrics | https://dora.dev/guides/dora-metrics/ | Content | Five metrics (see currency table). |
| argo-cd-getting-started | https://argo-cd.readthedocs.io/en/stable/getting_started/ | Content | Requirements, install, CLI, login, create app from Git. |

Start: read `sre-workbook-canarying` (the most authoritative free treatment of safe releases and rollback). No watch start (ByteByteGo is A only).
Also verified (Content), not listed: OpenGitOps principles (https://opengitops.dev/, used as a question source), Fowler's CI article (revised 2024-01-18, question source), Fowler bliki BlueGreenDeployment and CanaryRelease, Flux get started, SLSA (https://slsa.dev/), GitHub OIDC concept page (question source), OWASP Top 10 CI/CD Security Risks.

## 5. linux-troubleshooting

| id | URL | Verified | Notes |
|---|---|---|---|
| gregg-lisa19-linux-performance | https://www.youtube.com/watch?v=fhBHvsi0Ql0 | A (40:37, 2019-11-14, USENIX), T (description: observability tools, methodologies, benchmarking, profiling, tracing, tuning) | Already verified A/T in videos-systems-infra-frontend-data.md. Gregg notes loud sound effects. |
| rhel-linux-performance | https://www.youtube.com/watch?v=0sZlaQr3e2w | A (1:00:41, 2025-10-31, Red Hat Enterprise Linux), T (description: memory, CPU, processes, disk, network) | Livestream, no chapters; RHEL-flavoured. |
| gregg-use-linux-checklist | https://www.brendangregg.com/USEmethod/use-linux.html | Content | Per-resource utilization/saturation/errors with vmstat, mpstat, sar, iostat commands. The USE method page (https://www.brendangregg.com/usemethod.html, Content) was not listed separately. |
| sre-effective-troubleshooting | https://sre.google/sre-book/effective-troubleshooting/ | Content | Chapter 12 (confirmed on the TOC); triage, hypotheses, "What touched it last". |
| journalctl-man | https://www.freedesktop.org/software/systemd/man/latest/journalctl.html | Content | --unit, --since, -f. |
| sadservers | https://sadservers.com/scenarios | Content | FAQ (https://sadservers.com/faq): "Free, without registration", "Free, with registration", and paid "Pro" scenarios; Hobbyist plan has daily limits. Access: Partly free. |
| gregg-systems-performance-2e | https://www.brendangregg.com/systems-performance-2nd-edition-book.html | Content | Author page, Second Edition. Year and chapters not stated in the record. Paid. |

Start: watch `gregg-lisa19-linux-performance`, read `gregg-use-linux-checklist`, practice `sadservers` (method first, then a checklist, then realistic broken servers).
Not usable: Netflix "Linux Performance Analysis in 60,000 Milliseconds" (netflixtechblog.com) returned HTTP 403 to curl and WebFetch; not listed. Question sources also fetched (Content): uptime(1), lsof(8) (+L1), df(1), ss(8), strace(1), kernel /proc/sys/vm docs.
Gap: /proc and strace have no dedicated listed resource (covered as tools in Gregg's talk; man pages exist). Stated by scope only; no extra record added.

## 6. reliability-architecture

| id | URL | Verified | Notes |
|---|---|---|---|
| aws-blast-radius | https://www.youtube.com/watch?v=swQbA4zub20 | A (55:43, 2018-11-27, Amazon Web Services), T (description: cell-based architecture, shuffle sharding, availability zone independence, region isolation) | Speaker not named in the description, so the byline names the session (ARC338). |
| netflix-mastering-chaos | https://www.youtube.com/watch?v=CZ3wIuvmHeM | A only (53:13, 2017-02-22, InfoQ) | Description is a generic QCon ad; speaker not named, so byline is "InfoQ (QCon)". Topic from title and earlier record. Caption check recommended. |
| aws-dr-options | https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html | Content | Backup and restore, pilot light, warm standby, multi-site active/active; RPO/RTO. Provider alternatives also Content: Google Cloud DR planning guide, Azure Well-Architected reliability. |
| sre-cascading-failures | https://sre.google/sre-book/addressing-cascading-failures/ | Content | Chapter 22 (TOC confirmed); load shedding, retries, deadlines. |
| principles-of-chaos | https://principlesofchaos.org/ | Content | Steady state, hypothesis, blast radius. |
| sre-workbook-nalsd | https://sre.google/workbook/non-abstract-design/ | Content | Workbook chapter 12 (TOC confirmed); AdWords CTR log-processing example with iterative design. |
| k6-test-types | https://grafana.com/docs/k6/latest/testing-guides/test-types/ | Content | Smoke, stress, soak, spike (and breakpoint, average-load per page). |

Start: practice `sre-workbook-nalsd` (the only worked capacity-planning example, and the closest free material to the NALSD format Google describes). No watch or read start.
Not listed: AWS Builders' Library static stability and shuffle-sharding articles (now redirect to builder.aws.com; Content) because the blast-radius talk covers them; SRE book chapter 26 Data Integrity (Content).
`google-sre-book` was not reused because its existing note is written for a different topic (chapters 11, 14, 15).

## 7. platform-engineering

| id | URL | Verified | Notes |
|---|---|---|---|
| bryant-platform-engineering | https://www.youtube.com/watch?v=qhfQfQmnNd4 | A (34:13, 2024-11-16, CNCF), T (description) | Speaker works for a platform vendor (Syntasso). Event not named in the record. |
| fournier-nowland-platform-teams | https://www.youtube.com/watch?v=9lPp-6nJ8bI | A only (31:48, 2025-04-15, CNCF) | Description is a KubeCon ad; topic from title. The claim that the speakers wrote O'Reilly's Platform Engineering was not re-verified (oreilly.com 403), so it was removed from the note. |
| cncf-platforms-whitepaper | https://tag-app-delivery.cncf.io/whitepapers/platforms/ | Content | Golden path, self-service, platform teams. |
| bottcher-platforms | https://martinfowler.com/articles/talk-about-platforms.html | Content | Evan Bottcher, 05 March 2018. |
| dora-platform-engineering | https://dora.dev/capabilities/platform-engineering/ | Content | Internal developer platform, golden paths, product management mindset, DevEx. |
| backstage-getting-started | https://backstage.io/docs/getting-started/ | Content | `npx @backstage/create-app`, Node and Yarn requirements. Backstage stable v1.57.0 shown on the docs. |

Start: read `cncf-platforms-whitepaper` (vendor-neutral reference definition). Not listed: CNCF Platform Engineering Maturity Model (Content; organisational, not individual skills), Team Topologies key concepts (Content; book promotion), platformengineering.org (Content; vendor community), ACM Queue DevEx article (HTTP 403).
Book omitted: Fournier and Nowland, Platform Engineering (O'Reilly) — publisher page returned 403, details unconfirmed.

## 8. cloud-security-identity

| id | URL | Verified | Notes |
|---|---|---|---|
| aws-iam-policy-master | https://www.youtube.com/watch?v=YQsK4MtsELU | A (55:35, 2018-11-28, Amazon Web Services), T (description: policy types and how they combine, permission boundaries, region conditions, tag-based access) | 2018: newer policy types (for example resource control policies) are not covered; noted. Speaker not named in the description. No more recent free IAM deep-dive recording was found by search. |
| aws-iam-best-practices | https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html | Content | Federation and temporary credentials, least privilege, MFA, root user, Access Analyzer with CloudTrail activity. |
| gcp-workload-identity-federation | https://docs.cloud.google.com/iam/docs/workload-identity-federation | Content | Redirected from cloud.google.com; AWS/Azure workloads, GitHub/GitLab pipelines, OIDC and SAML. Azure equivalent (Microsoft Entra Workload ID federation) also Content. |
| owasp-secrets-management (existing) | | reused | Confirmed it references envelope encryption and CI/CD secrets. |
| flaws-cloud | http://flaws.cloud/ | Content | "Through a series of levels you'll learn about common mistakes and gotchas when using AWS." A deliberate practice target published by its author. HTTP only (no TLS), as the site is served. |
| flaws2-cloud | http://flaws2.cloud/ | Content | Attacker and Defender paths (Lambda, ECS Fargate). |

Start: read `aws-iam-best-practices`, practice `flaws-cloud`. Also Content, not listed: AWS policy evaluation logic, KMS cryptography essentials (envelope encryption), CloudTrail user guide, VPC security groups and infrastructure security (stateful vs stateless), HashiCorp Vault "What is Vault", EKS Pod Identity, Kubernetes service accounts.
Gap: no single provider-neutral page covers KMS and audit logging; the topic relies on the OWASP cheat sheet and Cloud fundamentals, as said in howToUse.

## Question set: infrastructure-reliability (24 questions)

Groups: Linux & troubleshooting (5), Containers & Kubernetes (6), CI/CD & infrastructure as code (5), Reliability & incidents (5), Cloud & networking (3). Duplicate check: question texts grepped against content/questions/*.ts; the existing Backend set's "A deployment breaks production", "continuous delivery vs deployment" and "What is a container" were avoided. Scenario/review questions: slow server, full disk, OOM kill, service will not start, CrashLoopBackOff, Pending, review a Deployment, review a Terraform plan, design a pipeline, page on error rate, NALSD-style capacity estimate, service A cannot reach B.
Every answer source was fetched (Content) and the supporting text located: e.g. Pod lifecycle "exponential backoff delay (10s, 20s, 40s, …), that is capped at 300 seconds"; Images doc "avoid using the :latest tag when deploying containers in production"; uptime(1) "runnable or uninterruptible state"; lsof(8) +L1; Terraform lifecycle prevent_destroy. The capacity question uses invented numbers and cites the NALSD chapter for method only; it does not claim any employer asks it. The Kubernetes configuration good-practices blog was first chosen as the Deployment-review source but did not mention image tags, so it was replaced.

## Limitations

- No captions sampled; three videos are A only (bytebytego-deployment-strategies, netflix-mastering-chaos, fournier-nowland-platform-teams). The rest are A and T.
- Several strong videos are 2017–2021; architecture content is stable but tool versions in demos are not.
- Evidence for scope comes from specialties-and-languages.md, a one-day, tech-heavy, US-weighted posting sample; banks, insurers and healthcare were under-sampled.
- No human expert review.
