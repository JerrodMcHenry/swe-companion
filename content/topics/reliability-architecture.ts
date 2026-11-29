import type { Topic } from "../types";

const topic: Topic = {
  slug: "reliability-architecture",
  title: "Reliability architecture",
  summary: "Capacity planning, load testing, redundancy and failover, multi-region, backups and disaster recovery, chaos engineering.",
  why: "Senior infrastructure and SRE engineers are expected to design systems that survive the loss of a machine, a zone or a region and to prove it. Google has described (in 2018) a non-abstract large system design interview, with capacity estimates, taken by every SRE candidate.",
  know: [
    "Capacity planning: estimate machines, storage and bandwidth from traffic numbers, and leave headroom for peaks and failures",
    "Load testing: smoke, load, stress, soak and spike tests, and finding the breaking point before users do",
    "Redundancy and failover across availability zones, and avoiding single points of failure",
    "Limiting blast radius: cells, shuffle sharding, and isolating zones and regions",
    "Multi-region trade-offs: latency, data replication and the cost of active-active",
    "Backups and disaster recovery: RPO and RTO, backup and restore, pilot light, warm standby and active-active, and testing restores",
    "Overload and cascading failures: load shedding, graceful degradation, retry budgets and deadlines",
    "Chaos engineering: deliberately injecting failures with a hypothesis and a small blast radius",
  ],
  watch: ["aws-blast-radius", "netflix-mastering-chaos"],
  read: ["aws-dr-options", "sre-cascading-failures", "principles-of-chaos"],
  practice: ["sre-workbook-nalsd", "k6-test-types"],
  practiceNote: "For one of your services, write down its RPO and RTO, restore it from a backup into a fresh environment, and time how long it takes.",
  start: { practice: "sre-workbook-nalsd" },
  howToUse: "The NALSD chapter is the worked example for capacity planning; k6's test types cover load testing. The AWS talk covers blast radius and zones, the whitepaper covers disaster recovery (the strategies apply on Azure and Google Cloud too), and the cascading failures chapter covers overload. Chaos engineering is covered by the principles page and the Netflix talk. Builds on Observability and reliability and Distributed systems.",
  interview: [
    { title: "Infrastructure & Reliability: Reliability & incidents", href: "/questions/infrastructure-reliability?group=Reliability+%26+incidents", detail: "SLO design, capacity estimates and disaster recovery." },
    { title: "System Design: Scaling & reliability", href: "/questions/system-design?group=Scaling+%26+reliability", detail: "Scaling databases, latency, throughput and CAP." },
  ],
  checked: "2026-11-28",
};

export default topic;
