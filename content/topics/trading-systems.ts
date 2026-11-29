import type { Topic } from "../types";

const topic: Topic = {
  slug: "trading-systems",
  title: "Trading systems",
  summary: "What quantitative developers build: market data, order books, order management, risk checks and exchange connectivity.",
  why: "Quantitative developers build and run the software that trades, so they need its vocabulary and architecture. Several firms say finance knowledge is not required for engineering roles, but order-book exercises appear in candidate reports.",
  know: [
    "Market data: quotes and trades, L1/L2/L3 (market-by-price and market-by-order) feeds and multicast",
    "The limit order book: price levels, price-time priority and the operations add, modify, cancel and execute",
    "Matching engines: sequencing messages, deterministic processing and replicas that replay the same input",
    "Order management and pre-trade risk checks: order states, position and price limits",
    "Exchange connectivity concepts: order entry sessions, acknowledgements and rejects, and tick-to-trade latency",
    "Recording and replaying market data for testing, simulation and backtesting infrastructure",
    "Operating trading software: monitoring, alerting and incident response when every message matters",
  ],
  watch: ["jane-street-build-exchange", "jane-street-production-engineering", "optiver-fpga"],
  read: ["databento-microstructure"],
  practice: ["nasdaq-itch-spec"],
  practiceNote: "Write a limit order book that processes add, cancel and execute messages and reports the best bid and offer, then test it against replayed messages.",
  start: { watch: "jane-street-build-exchange", read: "databento-microstructure", practice: "nasdaq-itch-spec" },
  howToUse: "Jane Street's exchange talk covers order books, matching and replication; the production talk covers operations; Databento defines the vocabulary, including pre-trade risk rules. Order entry protocols such as FIX and backtesting infrastructure are not covered in depth by any of these resources.",
  interview: [
    { title: "C++: Practical exercises", href: "/questions/cpp?group=Practical+exercises", detail: "Includes a representative limit order book design." },
    { title: "Heap problems", href: "/problems?pattern=Heap", detail: "Includes an order backlog problem built on priority queues." },
    { title: "Low-Level Design: Design questions", href: "/questions/low-level-design?group=Design+questions", detail: "Designing classes and data structures for a small system." },
  ],
  checked: "2026-11-28",
};

export default topic;
