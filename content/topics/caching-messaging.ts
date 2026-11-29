import type { Topic } from "../types";

const topic: Topic = {
  slug: "caching-messaging",
  title: "Caching and messaging",
  summary: "Cache patterns and invalidation, Redis and CDNs, message queues versus logs, and delivery guarantees.",
  why: "Caches and queues appear in almost every production backend and every system design interview. Using them wrongly causes stale data, lost work or duplicate side effects.",
  know: [
    "Cache-aside and write-through, and where caching happens (browser, CDN, application, database)",
    "Invalidation, TTLs and eviction policies such as LRU",
    "Cache problems: stampedes, hot keys and stale reads",
    "Redis as the usual application cache: keys with expiry, and why it is shared by every server",
    "Message queues (RabbitMQ, SQS) versus logs (Kafka): deletion versus retention and replay",
    "Delivery semantics: at-most-once, at-least-once and effectively-once",
    "Idempotent consumers, retries and dead-letter queues",
  ],
  watch: ["hellointerview-caching-video", "hellointerview-message-queues-video", "hellointerview-kafka-vs-rabbitmq"],
  read: ["hellointerview-caching", "confluent-delivery-semantics", "sqs-dead-letter-queues"],
  practice: ["rabbitmq-tutorials", "gossip-glomers"],
  practiceNote: "Add cache-aside with a TTL to one slow endpoint of your project, then measure the hit rate and decide how it should be invalidated.",
  start: { watch: "hellointerview-caching-video", read: "hellointerview-caching", practice: "rabbitmq-tutorials" },
  howToUse: "The caching video and its written version are the same material: pick one. The message queues video covers delivery guarantees, idempotent consumers and dead-letter queues; the Confluent page shows the same guarantees precisely for Kafka. Gossip Glomers includes a Kafka-style log challenge.",
  interview: [
    { title: "System Design: Building blocks", href: "/questions/system-design?group=Building+blocks", detail: "Caching, CDNs and message queues." },
    { title: "System Design: Scaling & reliability", href: "/questions/system-design?group=Scaling+%26+reliability", detail: "Scaling databases, latency and throughput." },
  ],
  checked: "2026-11-28",
};

export default topic;
