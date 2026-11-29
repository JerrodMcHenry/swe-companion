import type { Topic } from "../types";

const topic: Topic = {
  slug: "kubernetes-operations",
  title: "Kubernetes operations",
  summary: "Cluster architecture, debugging failing workloads, RBAC, networking, autoscaling, upgrades and operators.",
  why: "Teams that run their own clusters need engineers who understand what happens underneath kubectl, can find why a workload is failing and can change a cluster without an outage. This is day-to-day work in platform and SRE roles.",
  know: [
    "Control plane components (API server, etcd, scheduler, controller managers) and node components (kubelet, container runtime, kube-proxy)",
    "Debugging workloads: Pending, ImagePullBackOff, CrashLoopBackOff and OOMKilled, using events, describe, logs and kubectl debug",
    "Cluster networking: one IP per Pod, CNI plugins, Services and kube-proxy, DNS, and NetworkPolicies",
    "RBAC: Roles, ClusterRoles, bindings and service accounts with least privilege",
    "Autoscaling: Horizontal Pod Autoscaler, and adding nodes with a cluster autoscaler",
    "Upgrading a cluster: control plane first, then draining and upgrading nodes, one minor version at a time",
    "Multi-tenancy with namespaces, quotas and policies, and when teams need separate clusters",
    "Operators and custom resources at the level of what they automate",
  ],
  watch: ["kubernetes-deconstructed", "devops-directive-kubernetes-course"],
  read: ["k8s-cluster-architecture", "learnkube-troubleshooting-deployments", "k8s-services-networking", "k8s-rbac", "k8s-autoscaling", "k8s-multi-tenancy"],
  practice: ["k8s-debug-running-pods", "kubernetes-the-hard-way"],
  practiceNote: "On a local kind cluster, create a namespace with a ResourceQuota, a service account limited by a Role, and a NetworkPolicy that blocks traffic from other namespaces, then prove each one works.",
  start: { read: "learnkube-troubleshooting-deployments", practice: "k8s-debug-running-pods" },
  howToUse: "Kubernetes Deconstructed and the architecture page explain the components; its 2017 details (such as auto-created service account tokens) have since changed. The DevOps Directive course's day-two chapters (from 3:50:59) cover operators, debugging, upgrades and GitOps. The official networking, autoscaling and multi-tenancy pages cover those items, and Debug Running Pods covers kubectl debug and OOMKilled containers. Kubernetes The Hard Way shows the control plane and Pod networking from the inside but needs four machines.",
  interview: [
    { title: "Infrastructure & Reliability: Containers & Kubernetes", href: "/questions/infrastructure-reliability?group=Containers+%26+Kubernetes", detail: "Includes CrashLoopBackOff and node-level scenarios." },
    { title: "Infrastructure & Reliability: Cloud & networking", href: "/questions/infrastructure-reliability?group=Cloud+%26+networking", detail: "Least privilege and network boundaries." },
  ],
  checked: "2026-11-28",
};

export default topic;
