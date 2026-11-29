import type { Topic } from "../types";

const topic: Topic = {
  slug: "kubernetes",
  title: "Kubernetes",
  summary: "Pods, Deployments, Services, configuration, probes, resource requests and Helm on a local cluster.",
  why: "Kubernetes is the most common way teams run containers in production, and it appears in most infrastructure, platform and SRE job postings. Engineers are expected to deploy a service to it and read what is wrong when it does not start.",
  know: [
    "What Kubernetes does: a control plane that keeps the cluster matching the desired state you declare in YAML",
    "Pods, Deployments and ReplicaSets, and how a rolling update and a rollback work",
    "Services for stable networking inside the cluster, and Gateway API (or the older, frozen Ingress API) for HTTP traffic from outside",
    "ConfigMaps and Secrets, and why Secrets are only base64-encoded unless encryption at rest is configured",
    "Namespaces, labels and selectors",
    "kubectl for everyday work: get, describe, logs, exec, apply and rollout",
    "Liveness, readiness and startup probes",
    "CPU and memory requests and limits, and what happens when a container exceeds its memory limit",
    "Helm charts for packaging and installing applications",
  ],
  watch: ["nana-kubernetes-crash-course", "devops-directive-kubernetes-course"],
  read: ["k8s-probes", "k8s-resource-management", "k8s-gateway-api"],
  practice: ["kind-quick-start", "helm-quickstart"],
  practiceNote: "On a kind cluster, deploy your own container image with a Deployment, a Service, a ConfigMap, probes and resource requests, then break the image tag and fix it with kubectl describe and logs.",
  start: { watch: "nana-kubernetes-crash-course", practice: "kind-quick-start" },
  howToUse: "Nana's crash course covers the core objects and kubectl in an hour; the DevOps Directive course is the longer, more current alternative (watch 0:22:15 to 3:14:26 for setup, built-in resources and Helm). Both predate the Ingress NGINX retirement in March 2026, so read the Gateway API page for current routing; the probes and resources pages cover what the videos treat briefly.",
  interview: [
    { title: "Infrastructure & Reliability: Containers & Kubernetes", href: "/questions/infrastructure-reliability?group=Containers+%26+Kubernetes", detail: "Pods, probes, resource limits and debugging a pod that will not start." },
    { title: "Backend Engineering: Deployment & CI/CD", href: "/questions/backend-engineering?group=Deployment+%26+CI/CD", detail: "Containers, verifying a deployment and rolling back." },
  ],
  checked: "2026-11-28",
};

export default topic;
