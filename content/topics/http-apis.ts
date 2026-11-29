import type { Topic } from "../types";

const topic: Topic = {
  slug: "http-apis",
  title: "HTTP and APIs",
  summary: "HTTP, REST resource design, idempotency, pagination, errors and calling other services safely.",
  why: "Almost every backend, full-stack and integration role builds or calls HTTP APIs, and API design questions appear in many interviews.",
  know: [
    "HTTP methods, status code classes and common headers (Content-Type, Authorization, caching headers)",
    "REST resource design: nouns, nesting only for real ownership, and safe versus idempotent methods",
    "Idempotency keys, so that a retried request does not charge or create twice",
    "Pagination (offset versus cursor), filtering and sorting through query parameters",
    "Consistent error responses and the difference between 400, 401, 403, 404, 409 and 422",
    "Versioning and backward-compatible changes",
    "Describing an API with OpenAPI",
    "Calling other services safely: timeouts, retries with backoff and handling ambiguous failures",
    "GraphQL and gRPC as alternatives, and when each fits",
  ],
  watch: ["hellointerview-api-design-video", "traversy-http-crash-course"],
  read: ["mdn-http-overview", "zalando-api-guidelines", "stripe-idempotency"],
  practice: ["roadmap-todo-list-api", "openapi-getting-started"],
  practiceNote: "Add an Idempotency-Key header to the create endpoint of your project and test that sending the same request twice creates one record.",
  start: { watch: "hellointerview-api-design-video", read: "mdn-http-overview", practice: "roadmap-todo-list-api" },
  howToUse: "The Hello Interview video covers design, GraphQL, RPC and pagination; Traversy and MDN cover the HTTP mechanics. Use the Zalando guidelines as a reference for versioning, errors and pagination, and the Stripe article for idempotency and retries.",
  interview: [
    { title: "APIs: API design", href: "/questions/apis?group=API+design", detail: "REST endpoints, pagination and calling third-party APIs." },
    { title: "APIs: Validation & errors", href: "/questions/apis?group=Validation+%26+errors", detail: "Validation layers, 422 versus 400 and consistent error responses." },
    { title: "Networking & HTTP: HTTP", href: "/questions/networking?group=HTTP", detail: "Methods, idempotency, status codes, REST and statelessness." },
  ],
  checked: "2026-11-28",
};

export default topic;
