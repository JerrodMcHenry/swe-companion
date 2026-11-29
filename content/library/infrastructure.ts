import type { LearningResource } from "../types";

// Infrastructure and reliability: containers, Kubernetes, CI/CD, infrastructure as code, Linux troubleshooting, SRE, platform engineering, cloud security.
const resources: Record<string, LearningResource> = {
  // ----- Kubernetes -----
  "nana-kubernetes-crash-course": {
    kind: "Video", title: "Kubernetes Crash Course for Absolute Beginners", by: "TechWorld with Nana", url: "https://www.youtube.com/watch?v=s_o8dwzRlu4",
    duration: "1:12:03", level: "Entry", access: "Free",
    note: "Pods, Services, ConfigMaps, Secrets, Deployments and StatefulSets, then a local demo deploying a web app with a database. Recorded in 2021: it presents Docker as the node runtime (Kubernetes now uses containerd or CRI-O) and Ingress (use Gateway API today).",
  },
  "devops-directive-kubernetes-course": {
    kind: "Video", title: "Complete Kubernetes Course: From Beginner to Pro", by: "DevOps Directive (Sid Palas)", url: "https://www.youtube.com/watch?v=2T86xAtR6Fo",
    duration: "6:14:41", level: "Intermediate", access: "Free",
    note: "A 2024 course with chapters: local clusters with kind, built-in resources, Helm, then day-two work such as debugging, multiple environments, upgrades and GitOps.",
  },
  "k8s-probes": {
    kind: "Docs", title: "Configure Liveness, Readiness and Startup Probes", by: "Kubernetes Docs", url: "https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/",
    level: "Entry", access: "Free", note: "What each probe decides (restart, receive traffic, wait for slow start), with working examples to apply to a local cluster.",
  },
  "k8s-resource-management": {
    kind: "Docs", title: "Resource Management for Pods and Containers", by: "Kubernetes Docs", url: "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
    level: "Entry", access: "Free", note: "How CPU and memory requests affect scheduling, how limits are enforced, and why a container over its memory limit is killed.",
  },
  "k8s-gateway-api": {
    kind: "Docs", title: "Gateway API", by: "Kubernetes Docs", url: "https://kubernetes.io/docs/concepts/services-networking/gateway/",
    level: "Intermediate", access: "Free", note: "GatewayClass, Gateway and HTTPRoute: the routing API the Kubernetes project now recommends over the frozen Ingress API.",
  },
  "kind-quick-start": {
    kind: "Exercise", title: "kind Quick Start", by: "Kubernetes SIGs", url: "https://kind.sigs.k8s.io/docs/user/quick-start/",
    level: "Entry", access: "Free", note: "Run a real Kubernetes cluster inside Docker on your laptop, including multi-node clusters, at no cost.",
  },
  "helm-quickstart": {
    kind: "Exercise", title: "Helm Quickstart Guide", by: "Helm", url: "https://helm.sh/docs/intro/quickstart/",
    level: "Entry", access: "Free", note: "Add a chart repository, install a chart as a release, inspect it and uninstall it. Helm 4 is the current major version.",
  },

  // ----- Kubernetes operations -----
  "kubernetes-deconstructed": {
    kind: "Video", title: "Kubernetes Deconstructed: Understanding Kubernetes by Breaking It Down", by: "Carson Anderson, CNCF (2017)", url: "https://www.youtube.com/watch?v=90kZRyPcRZw",
    duration: "33:15", level: "Advanced", access: "Free",
    note: "Peels a cluster back layer by layer: what the controller manager, scheduler, kubelet and proxy each do when you create a Deployment.",
  },
  "k8s-cluster-architecture": {
    kind: "Docs", title: "Cluster Architecture", by: "Kubernetes Docs", url: "https://kubernetes.io/docs/concepts/architecture/",
    level: "Intermediate", access: "Free", note: "The control plane (API server, etcd, scheduler, controller managers) and node components (kubelet, container runtime, proxy) on one page.",
  },
  "k8s-rbac": {
    kind: "Docs", title: "Using RBAC Authorization", by: "Kubernetes Docs", url: "https://kubernetes.io/docs/reference/access-authn-authz/rbac/",
    level: "Advanced", access: "Free", note: "Roles, ClusterRoles and their bindings, default roles and how to grant service accounts only what they need.",
  },
  "k8s-services-networking": {
    kind: "Docs", title: "Services, Load Balancing, and Networking", by: "Kubernetes Docs", url: "https://kubernetes.io/docs/concepts/services-networking/",
    level: "Intermediate", access: "Free", note: "The networking model on one page (a cluster-wide IP per Pod, CNI plugins, Services, DNS and NetworkPolicies), linking to each concept.",
  },
  "k8s-autoscaling": {
    kind: "Docs", title: "Autoscaling Workloads", by: "Kubernetes Docs", url: "https://kubernetes.io/docs/concepts/workloads/autoscaling/",
    level: "Intermediate", access: "Free", note: "Horizontal and vertical Pod autoscaling and event-driven scaling, with a link to node autoscaling (Cluster Autoscaler and Karpenter) for adding machines.",
  },
  "k8s-multi-tenancy": {
    kind: "Docs", title: "Multi-tenancy", by: "Kubernetes Docs", url: "https://kubernetes.io/docs/concepts/security/multi-tenancy/",
    level: "Advanced", access: "Free", note: "Sharing a cluster between teams or customers: namespaces, RBAC, quotas, network policies, sandboxed runtimes, noisy neighbours and when to use separate clusters or virtual control planes.",
  },
  "learnkube-troubleshooting-deployments": {
    kind: "Article", title: "A visual guide on troubleshooting Kubernetes deployments", by: "Daniele Polencic, LearnKube", url: "https://learnkube.com/troubleshooting-deployments",
    level: "Intermediate", access: "Free", note: "A flowchart and walkthrough for Pods stuck in Pending, ImagePullBackOff or CrashLoopBackOff, then Services and Ingress that do not route.",
  },
  "k8s-debug-running-pods": {
    kind: "Exercise", title: "Debug Running Pods", by: "Kubernetes Docs", url: "https://kubernetes.io/docs/tasks/debug/debug-application/debug-running-pod/",
    level: "Intermediate", access: "Free", note: "Step-by-step tasks to try on a local cluster: events, logs, exec, and kubectl debug with ephemeral containers or a copy of the Pod.",
  },
  "kubernetes-the-hard-way": {
    kind: "Exercise", title: "Kubernetes The Hard Way", by: "Kelsey Hightower", url: "https://github.com/kelseyhightower/kubernetes-the-hard-way",
    level: "Advanced", access: "Free", note: "Build a cluster by hand: certificates, etcd, control plane, workers and pod routes. Needs four virtual or physical machines, which may cost money on a cloud.",
  },

  // ----- Infrastructure as code -----
  "hashicorp-intro-terraform": {
    kind: "Video", title: "Introduction to Terraform", by: "Armon Dadgar, HashiCorp", url: "https://www.youtube.com/watch?v=ZFLWA1kQ3ls",
    duration: "22:55", level: "Entry", access: "Free",
    note: "Infrastructure as code and the write, plan, apply lifecycle explained by Terraform's co-creator. The first ten minutes are the useful part; the rest covers HashiCorp products.",
  },
  "devops-directive-terraform-course": {
    kind: "Video", title: "Complete Terraform Course: From Beginner to Pro", by: "DevOps Directive (Sid Palas)", url: "https://www.youtube.com/watch?v=7xngnjfIlK4",
    duration: "2:38:04", level: "Intermediate", access: "Free",
    note: "Chaptered hands-on course: state, variables, modules, multiple environments, testing and running Terraform from CI. Demos create real AWS resources, which can cost money.",
  },
  "terraform-state": {
    kind: "Docs", title: "State", by: "HashiCorp Terraform Docs", url: "https://developer.hashicorp.com/terraform/language/state",
    level: "Entry", access: "Free", note: "Why Terraform keeps state, remote backends, locking and why state can contain secrets.",
  },
  "opentofu-intro": {
    kind: "Docs", title: "OpenTofu: Getting started", by: "OpenTofu", url: "https://opentofu.org/docs/intro/",
    level: "Entry", access: "Free", note: "The open-source fork of Terraform under the Linux Foundation. Its docs cover the same language and plan and apply workflow.",
  },
  "ansible-getting-started": {
    kind: "Docs", title: "Getting started with Ansible", by: "Ansible Community Documentation", url: "https://docs.ansible.com/projects/ansible/latest/getting_started/index.html",
    level: "Entry", access: "Free", note: "Inventories, playbooks and modules: configuring existing machines over SSH, the job Terraform does not do.",
  },
  "terraform-docker-tutorial": {
    kind: "Exercise", title: "Get started with Terraform: Docker", by: "HashiCorp Developer", url: "https://developer.hashicorp.com/terraform/tutorials/docker-get-started",
    level: "Entry", access: "Free", note: "Seven short tutorials that build, change and destroy a local Docker container with Terraform, then add variables and outputs. No cloud account needed.",
  },
  "terraform-up-and-running": {
    kind: "Book", title: "Terraform: Up and Running, Third Edition", by: "Yevgeniy Brikman (O'Reilly)", url: "https://www.terraformupandrunning.com/",
    level: "Intermediate", access: "Paid", note: "From a first resource to modules, state management, secrets, testing and team workflows, with public code samples.",
  },

  // ----- CI/CD -----
  "bytebytego-deployment-strategies": {
    kind: "Video", title: "Top 5 Most-Used Deployment Strategies", by: "ByteByteGo", url: "https://www.youtube.com/watch?v=AWVTKBUnoIg",
    duration: "10:00", level: "Entry", access: "Free",
    note: "A ten-minute animated overview of the most common deployment strategies and the trade-offs between them.",
  },
  "nana-gitops-explained": {
    kind: "Video", title: "What is GitOps, How GitOps works and Why it's so useful", by: "TechWorld with Nana", url: "https://www.youtube.com/watch?v=f5EpcWp0THw",
    duration: "11:33", level: "Entry", access: "Free",
    note: "Git as the source of truth for infrastructure and deployments, push versus pull pipelines, and rollback by reverting a commit.",
  },
  "nana-argocd-tutorial": {
    kind: "Video", title: "ArgoCD Tutorial for Beginners: GitOps CD for Kubernetes", by: "TechWorld with Nana", url: "https://www.youtube.com/watch?v=MeU5_k9ssrs",
    duration: "47:53", level: "Intermediate", access: "Free",
    note: "How a GitOps controller syncs a cluster to a repository, then a hands-on demo. Recorded with Argo CD 2; the concepts are unchanged in Argo CD 3.",
  },
  "sre-workbook-canarying": {
    kind: "Docs", title: "The Site Reliability Workbook, Chapter 16: Canarying Releases", by: "Google", url: "https://sre.google/workbook/canarying-releases/",
    level: "Intermediate", access: "Free", note: "Release engineering and canarying: choosing a canary population and duration, which metrics to compare, and when to roll back.",
  },
  "github-actions-secure-use": {
    kind: "Docs", title: "Secure use reference", by: "GitHub Docs", url: "https://docs.github.com/en/actions/reference/security/secure-use",
    level: "Intermediate", access: "Free", note: "Pipeline security: handling secrets, pinning third-party actions, script injection, pull_request_target risks and OpenID Connect instead of stored cloud keys.",
  },
  "dora-metrics": {
    kind: "Docs", title: "DORA's software delivery performance metrics", by: "DORA", url: "https://dora.dev/guides/dora-metrics/",
    level: "Entry", access: "Free", note: "The current five delivery metrics (throughput and instability) that replaced the original four keys, and how to use them without gaming them.",
  },
  "argo-cd-getting-started": {
    kind: "Exercise", title: "Argo CD: Getting Started", by: "Argo Project", url: "https://argo-cd.readthedocs.io/en/stable/getting_started/",
    level: "Intermediate", access: "Free", note: "Install Argo CD in a cluster, log in and create an application that syncs from a Git repository. Works on a local kind cluster.",
  },

  // ----- Linux troubleshooting -----
  "gregg-lisa19-linux-performance": {
    kind: "Video", title: "Linux Systems Performance", by: "Brendan Gregg, USENIX LISA19", url: "https://www.youtube.com/watch?v=fhBHvsi0Ql0",
    duration: "40:37", level: "Intermediate", access: "Free",
    note: "A 40-minute tour of Linux observability tools, analysis methods, benchmarking, profiling with flame graphs and BPF tracing, from the author of the standard tools and book.",
  },
  "rhel-linux-performance": {
    kind: "Video", title: "Linux Performance: Is it CPU, Memory, or I/O?", by: "Red Hat Enterprise Linux (Into the Terminal 166)", url: "https://www.youtube.com/watch?v=0sZlaQr3e2w",
    duration: "1:00:41", level: "Entry", access: "Free",
    note: "A 2025 livestream diagnosing a slow Linux machine: memory, CPU, processes, disk and network checks with standard tools.",
  },
  "gregg-use-linux-checklist": {
    kind: "Docs", title: "USE Method: Linux Performance Checklist", by: "Brendan Gregg", url: "https://www.brendangregg.com/USEmethod/use-linux.html",
    level: "Intermediate", access: "Free", note: "For every resource (CPU, memory, disks, network), the command that shows its utilization, saturation and errors.",
  },
  "sre-effective-troubleshooting": {
    kind: "Docs", title: "Site Reliability Engineering, Chapter 12: Effective Troubleshooting", by: "Google", url: "https://sre.google/sre-book/effective-troubleshooting/",
    level: "Intermediate", access: "Free", note: "A method for live problems: triage, examine, form and test hypotheses, and check what changed last, with a worked case study.",
  },
  "journalctl-man": {
    kind: "Docs", title: "journalctl manual page", by: "systemd", url: "https://www.freedesktop.org/software/systemd/man/latest/journalctl.html",
    level: "Intermediate", access: "Free", note: "Reading service logs: filter by unit, time and priority, follow live output and see previous boots.",
  },
  "sadservers": {
    kind: "Exercise", title: "SadServers scenarios", by: "SadServers", url: "https://sadservers.com/scenarios",
    level: "Intermediate", access: "Partly free",
    note: "Broken Linux servers to fix in the browser: disks, services, networking, Docker and Kubernetes. Some scenarios need no account, some a free account; Pro ones are paid.",
  },
  "gregg-systems-performance-2e": {
    kind: "Book", title: "Systems Performance, Second Edition", by: "Brendan Gregg", url: "https://www.brendangregg.com/systems-performance-2nd-edition-book.html",
    level: "Advanced", access: "Paid", note: "The reference on analysing CPU, memory, file system, disk and network performance on Linux.",
  },

  // ----- Reliability architecture -----
  "aws-blast-radius": {
    kind: "Video", title: "How AWS Minimizes the Blast Radius of Failures", by: "Amazon Web Services, re:Invent 2018 (ARC338)", url: "https://www.youtube.com/watch?v=swQbA4zub20",
    duration: "55:43", level: "Advanced", access: "Free",
    note: "Cell-based architecture, shuffle sharding, availability zone independence and region isolation as ways to keep one failure from taking down everything.",
  },
  "netflix-mastering-chaos": {
    kind: "Video", title: "Mastering Chaos: A Netflix Guide to Microservices", by: "InfoQ (QCon)", url: "https://www.youtube.com/watch?v=CZ3wIuvmHeM",
    duration: "53:13", level: "Advanced", access: "Free",
    note: "A widely cited case study of failure modes in a large microservice architecture and how Netflix designed its systems to stay available.",
  },
  "aws-dr-options": {
    kind: "Docs", title: "Disaster recovery options in the cloud", by: "AWS Whitepaper", url: "https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html",
    level: "Intermediate", access: "Free", note: "Backup and restore, pilot light, warm standby and active-active compared by recovery point and recovery time objectives and cost. The ideas apply on any cloud.",
  },
  "sre-cascading-failures": {
    kind: "Docs", title: "Site Reliability Engineering, Chapter 22: Addressing Cascading Failures", by: "Google", url: "https://sre.google/sre-book/addressing-cascading-failures/",
    level: "Advanced", access: "Free", note: "How overload spreads, and the defences: load shedding, graceful degradation, retry limits, deadlines and load testing to find the breaking point.",
  },
  "principles-of-chaos": {
    kind: "Article", title: "Principles of Chaos Engineering", by: "principlesofchaos.org", url: "https://principlesofchaos.org/",
    level: "Intermediate", access: "Free", note: "A one-page definition: hypothesise a steady state, inject real-world events, run in production carefully and minimise the blast radius.",
  },
  "sre-workbook-nalsd": {
    kind: "Exercise", title: "The Site Reliability Workbook, Chapter 12: Introducing Non-Abstract Large System Design", by: "Google", url: "https://sre.google/workbook/non-abstract-design/",
    level: "Advanced", access: "Free", note: "A worked design with concrete capacity arithmetic: machines, disks and bandwidth for a large log-processing system, refined step by step.",
  },
  "k6-test-types": {
    kind: "Docs", title: "Load test types", by: "Grafana k6 Docs", url: "https://grafana.com/docs/k6/latest/testing-guides/test-types/",
    level: "Intermediate", access: "Free", note: "Smoke, average-load, stress, soak, spike and breakpoint tests: what each answers. k6 itself is free and runs locally.",
  },

  // ----- Platform engineering -----
  "bryant-platform-engineering": {
    kind: "Video", title: "Platform Engineering for Software Developers and Architects", by: "Daniel Bryant, CNCF", url: "https://www.youtube.com/watch?v=qhfQfQmnNd4",
    duration: "34:13", level: "Intermediate", access: "Free",
    note: "Platform engineering from the side of the developers who use it: what a good platform looks like and how it changes the delivery lifecycle.",
  },
  "fournier-nowland-platform-teams": {
    kind: "Video", title: "Starting and Scaling a Platform Engineering Team", by: "Camille Fournier and Ian Nowland, CNCF", url: "https://www.youtube.com/watch?v=9lPp-6nJ8bI",
    duration: "31:48", level: "Advanced", access: "Free",
    note: "How a platform engineering team is started and how it changes as the organisation grows: the team and organisational side of platforms.",
  },
  "cncf-platforms-whitepaper": {
    kind: "Docs", title: "CNCF Platforms White Paper", by: "CNCF TAG App Delivery", url: "https://tag-app-delivery.cncf.io/whitepapers/platforms/",
    level: "Intermediate", access: "Free", note: "What an internal platform is, its capabilities and interfaces, golden paths, self-service, and running the platform as a product.",
  },
  "bottcher-platforms": {
    kind: "Article", title: "What I Talk About When I Talk About Platforms", by: "Evan Bottcher, martinfowler.com", url: "https://martinfowler.com/articles/talk-about-platforms.html",
    level: "Intermediate", access: "Free", note: "A short, widely cited definition of a digital platform: self-service APIs, tools and knowledge that let teams deliver with less coordination.",
  },
  "dora-platform-engineering": {
    kind: "Docs", title: "Capabilities: Platform engineering", by: "DORA", url: "https://dora.dev/capabilities/platform-engineering/",
    level: "Intermediate", access: "Free", note: "Research-backed guidance on treating the platform as an internal product, focusing on developer experience and measuring whether it helps.",
  },
  "backstage-getting-started": {
    kind: "Exercise", title: "Backstage: Standalone installation", by: "Backstage (CNCF)", url: "https://backstage.io/docs/getting-started/",
    level: "Advanced", access: "Free", note: "Create and run a local developer portal with a software catalog and templates. Needs Node.js and Yarn installed.",
  },

  // ----- Cloud security and identity -----
  "aws-iam-policy-master": {
    kind: "Video", title: "Become an IAM Policy Master in 60 Minutes or Less", by: "Amazon Web Services, re:Invent 2018 (SEC316)", url: "https://www.youtube.com/watch?v=YQsK4MtsELU",
    duration: "55:35", level: "Advanced", access: "Free",
    note: "How the different AWS policy types combine, permission boundaries for safe delegation, conditions and tag-based access. Newer policy types are not covered.",
  },
  "aws-iam-best-practices": {
    kind: "Docs", title: "Security best practices in IAM", by: "AWS Docs", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html",
    level: "Intermediate", access: "Free", note: "Federation and temporary credentials, least privilege, MFA, protecting the root user and removing unused access, with links to the tools for each.",
  },
  "gcp-workload-identity-federation": {
    kind: "Docs", title: "Workload Identity Federation", by: "Google Cloud Docs", url: "https://docs.cloud.google.com/iam/docs/workload-identity-federation",
    level: "Advanced", access: "Free", note: "Letting workloads outside Google Cloud, including CI pipelines and other clouds, authenticate with short-lived tokens instead of stored service account keys.",
  },
  "flaws-cloud": {
    kind: "Exercise", title: "flAWS", by: "Scott Piper", url: "http://flaws.cloud/",
    level: "Intermediate", access: "Free", note: "A legal challenge built for practice: a series of levels exposing common AWS misconfigurations, with hints. No AWS account is needed to start.",
  },
  "flaws2-cloud": {
    kind: "Exercise", title: "flAWS 2", by: "Scott Piper", url: "http://flaws2.cloud/",
    level: "Advanced", access: "Free", note: "Attacker and defender paths through misconfigured serverless and container workloads; the defender path is an incident-response exercise using logs.",
  },

  // ----- Interview preparation (for the infrastructure-reliability question set) -----
  "google-nalsd-interviewing": {
    kind: "Article", title: "Interviewing for Systems Design Skills", by: "Google Research (SREcon18 Asia)", url: "https://research.google/pubs/interviewing-for-systems-design-skills/",
    level: "Intermediate", access: "Free", note: "Google's own description of its SRE non-abstract large system design interview: what it assesses and why.",
  },
  "devops-exercises": {
    kind: "Repo", title: "DevOps Exercises", by: "Arie Bregman and contributors", url: "https://github.com/bregman-arie/devops-exercises",
    level: "Intermediate", access: "Free", note: "A very large community bank of Linux, Kubernetes, Terraform, cloud and CI/CD questions. Answers are uneven: use it for self-testing, not as a source.",
  },
};

export default resources;
