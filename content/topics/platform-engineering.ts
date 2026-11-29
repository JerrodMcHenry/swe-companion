import type { Topic } from "../types";

const topic: Topic = {
  slug: "platform-engineering",
  title: "Platform engineering",
  summary: "Internal developer platforms, golden paths, self-service and running the platform as a product.",
  why: "Platform teams build the shared tools that let other engineers ship without filing tickets. In general, platform roles focus on reusable infrastructure and developer experience, DevOps roles on delivery automation, SRE roles on reliability and incidents, and cloud roles on cloud architecture, identity and networking, though titles overlap a lot.",
  know: [
    "What an internal developer platform is: self-service capabilities such as environments, pipelines, databases, observability and secrets",
    "Golden paths: a supported, documented default way to build and deploy a typical service",
    "Self-service through APIs, templates and portals rather than tickets",
    "Platform as a product: developers are the users, so research their needs, measure adoption and publish a roadmap",
    "Reducing cognitive load without hiding everything: sensible defaults with escape hatches",
    "Measuring a platform: adoption, developer satisfaction and delivery metrics, not number of features",
    "Developer portals and software catalogs such as Backstage, as one option",
  ],
  watch: ["bryant-platform-engineering", "fournier-nowland-platform-teams"],
  read: ["cncf-platforms-whitepaper", "bottcher-platforms", "dora-platform-engineering"],
  practice: ["backstage-getting-started"],
  practiceNote: "Write a one-page golden path for deploying a new service at a team you know: the template, pipeline, defaults and where a team can deviate.",
  start: { read: "cncf-platforms-whitepaper" },
  howToUse: "The CNCF white paper is the reference definition; Bottcher's article is the short version and DORA's page covers measuring it. Bryant's talk is the developer's view and Fournier and Nowland's the team's view. Backstage is one portal among several, and a platform does not need a portal.",
  interview: [
    { title: "Infrastructure & Reliability: CI/CD & infrastructure as code", href: "/questions/infrastructure-reliability?group=CI/CD+%26+infrastructure+as+code", detail: "Pipelines and infrastructure that a platform offers as self-service." },
    { title: "Behavioral: Common questions", href: "/questions/behavioral?group=Common+questions", detail: "Platform work is judged on influence and on working with the teams who use it." },
  ],
  checked: "2026-11-28",
};

export default topic;
