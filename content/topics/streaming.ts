import type { Topic } from "../types";

const topic: Topic = {
  slug: "streaming",
  title: "Streaming",
  summary: "Event logs and Kafka, delivery guarantees, windowing and watermarks, and change data capture.",
  why: "Many products need data within seconds rather than the next day, and event streams connect services and pipelines. Streaming questions test whether you understand ordering, duplicates and late data.",
  know: [
    "Events and logs: an append-only, replayable log versus a queue that deletes messages",
    "Kafka concepts: topics, partitions, keys and ordering, brokers and replication, retention",
    "Consumer groups, offsets and rebalancing; how a consumer resumes after failure",
    "Delivery semantics: at-most-once, at-least-once and exactly-once; idempotent producers, transactions and idempotent sinks",
    "Event time versus processing time; tumbling, sliding and session windows",
    "Watermarks and late data, with Flink and Spark Structured Streaming as alternative engines",
    "Change data capture (CDC) from a database log, for example with Debezium",
  ],
  watch: ["kafka-101-2025", "flink-event-time-watermarks", "seattle-cdc"],
  read: ["akidau-streaming-101", "confluent-delivery-semantics", "debezium-features"],
  practice: ["zoomcamp-streaming", "gossip-glomers"],
  books: ["ddia-2e"],
  start: { watch: "kafka-101-2025", read: "akidau-streaming-101", practice: "zoomcamp-streaming" },
  howToUse: "Kafka 101 covers topics, partitions, replication and consumer groups; delivery guarantees are covered only by the Confluent page. Akidau's article and the Flink video cover windows and watermarks, and the Zoomcamp module puts them into practice with late events. CDC is covered by the Seattle Data Guy video and the Debezium page.",
  interview: [
    { title: "Data Engineering: Pipelines", href: "/questions/data-engineering?group=Pipelines", detail: "Batch versus streaming, delivery guarantees and late data." },
    { title: "System Design: Building blocks", href: "/questions/system-design?group=Building+blocks", detail: "Message queues and logs among other components." },
  ],
  checked: "2026-11-28",
};

export default topic;
