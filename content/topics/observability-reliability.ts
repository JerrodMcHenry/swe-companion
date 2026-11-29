import type { Topic } from "../types";

const topic: Topic = {
  slug: "observability-reliability",
  title: "Observability and reliability",
  summary: "Logs, metrics and traces, SLOs and error budgets, alerting, incidents and postmortems.",
  why: "Engineers who own services in production are expected to notice problems before users report them, fix them calmly and stop them from happening again. This is how reliability work is judged.",
  know: [
    "Logs, metrics and traces: what question each answers, and spans and trace context across services",
    "OpenTelemetry as the vendor-neutral way to instrument code and send telemetry to any backend",
    "The four golden signals (latency, traffic, errors, saturation) and monitoring symptoms rather than causes",
    "Dashboards versus alerts: page a person only for urgent, user-visible problems they can act on",
    "SLIs, SLOs and SLAs, and choosing indicators that reflect what users experience",
    "Error budgets and how they decide between shipping features and reliability work",
    "Incident response: an incident commander, clear roles, communication, and mitigating before finding the root cause",
    "Blameless postmortems: impact, timeline, root cause and owned action items",
    "Sustainable on-call: actionable pages and a manageable load",
  ],
  watch: ["google-slis-slos-slas", "fong-jones-error-budgets", "slack-incident-management"],
  read: ["sre-monitoring-distributed-systems", "sre-service-level-objectives", "otel-observability-primer"],
  practice: ["otel-demo", "sre-workbook-implementing-slos", "sre-example-postmortem"],
  practiceNote: "For a service you run, write down two SLIs, an SLO for each and the one alert you would page on.",
  books: ["google-sre-book"],
  start: { watch: "google-slis-slos-slas", read: "sre-monitoring-distributed-systems" },
  howToUse: "The SRE chapters cover monitoring, alerting and SLOs; the OpenTelemetry primer and demo cover logs, metrics and traces. Incident response, postmortems and on-call are covered by the Slack talk and chapters 11, 14 and 15 of the SRE book.",
  interview: [
    { title: "Backend: Logging & configuration", href: "/questions/backend-engineering?group=Logging+%26+configuration", detail: "Structured logging, metrics, tracing and health checks." },
    { title: "Testing & Debugging: Debugging", href: "/questions/testing-debugging?group=Debugging", detail: "Includes triaging production problems." },
    { title: "System Design: Scaling & reliability", href: "/questions/system-design?group=Scaling+%26+reliability", detail: "Latency, throughput and failure handling in design answers." },
  ],
  checked: "2026-11-28",
};

export default topic;
