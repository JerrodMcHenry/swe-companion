import type { Topic } from "../types";

const topic: Topic = {
  slug: "cloud-fundamentals",
  title: "Cloud fundamentals",
  summary: "Regions, compute, storage, managed databases, networking, IAM, shared responsibility and cost.",
  why: "Most software now runs on a public cloud, and engineers are expected to choose services, reason about cost and avoid basic security mistakes. The concepts are the same on AWS, Azure and Google Cloud.",
  know: [
    "Regions and availability zones, and designing for a zone failure",
    "Compute options: virtual machines, containers and serverless functions, and when each fits",
    "Storage types: object, block and file storage, and managed databases",
    "Networking: virtual private networks (VPC or VNet), subnets, security groups and load balancers",
    "Identity and access management: roles, policies and least privilege",
    "The shared responsibility model: what the provider secures and what you must secure",
    "Cost basics: consumption-based and reserved pricing, and why idle resources still cost money",
    "Well-architected principles: reliability, security, cost and performance trade-offs",
  ],
  watch: ["bebetterdev-cloud-concepts", "fcc-aws-cloud-practitioner"],
  read: ["ms-learn-cloud-concepts", "gcp-service-comparison", "aws-well-architected-pillars"],
  practice: ["cloud-resume-challenge"],
  practiceNote: "Before you deploy anything, set a budget alert on your account, and delete what you create when you finish.",
  start: { watch: "bebetterdev-cloud-concepts", read: "ms-learn-cloud-concepts" },
  howToUse: "The video (scaling, storage, networks) and the Microsoft Learn modules (shared responsibility, pricing) complement each other; the 13-hour AWS exam course is optional deeper study, by chapter, and no certification is required. Then learn the provider your target employer uses: AWS is the most common in surveys and postings, Azure in Microsoft-based enterprises.",
  interview: [
    { title: "Backend: Deployment & CI/CD", href: "/questions/backend-engineering?group=Deployment+%26+CI/CD", detail: "Deploying, configuring and rolling back services." },
    { title: "System Design: Building blocks", href: "/questions/system-design?group=Building+blocks", detail: "Load balancers, caches, CDNs and message queues." },
    { title: "Customer scenarios: Integration, security & architecture", href: "/questions/customer-scenarios?group=Integration,+security+%26+architecture", detail: "Cloud architecture questions for customer-facing roles." },
  ],
  checked: "2026-11-28",
};

export default topic;
