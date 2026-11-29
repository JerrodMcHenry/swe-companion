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
    "Exchange connectivity concepts: FIX order entry sessions (logon, sequence numbers, resend requests), acknowledgements and rejects, and tick-to-trade latency",
    "Backtesting and replay infrastructure: replaying recorded data in timestamp order, avoiding look-ahead and survivorship bias in the data, and reproducible runs",
    "Operating trading software: monitoring, alerting and incident response when every message matters",
  ],
  watch: ["jane-street-build-exchange", "jane-street-production-engineering", "optiver-fpga"],
  read: ["databento-microstructure", "fix-protocol-overview", "onixs-fixt-session", "nautilus-backtest-execution-flow"],
  practice: ["nasdaq-itch-spec"],
  practiceNote: "Write a limit order book that processes add, cancel and execute messages and reports the best bid and offer, then test it against replayed messages.",
  start: { watch: "jane-street-build-exchange", read: "databento-microstructure", practice: "nasdaq-itch-spec" },
  howToUse: "Jane Street's exchange talk covers order books, matching and replication; the production talk covers operations; Databento defines the vocabulary, including pre-trade risk rules. The FIX Trading Community page introduces FIX messages and the OnixS page covers its session layer; the NautilusTrader page shows how an event-driven backtester sequences data, fills and latency. No neutral free resource covers backtest data pitfalls: use only data available at each timestamp, include delisted instruments, and version data and configuration so runs reproduce.",
  interview: [
    { title: "C++: Practical exercises", href: "/questions/cpp?group=Practical+exercises", detail: "Includes a representative limit order book design." },
    { title: "Heap problems", href: "/problems?pattern=Heap", detail: "Includes an order backlog problem built on priority queues." },
    { title: "Low-Level Design: Design questions", href: "/questions/low-level-design?group=Design+questions", detail: "Designing classes and data structures for a small system." },
  ],
  checked: "2026-11-28",
};

export default topic;
