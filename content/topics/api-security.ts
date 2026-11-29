import type { Topic } from "../types";

const topic: Topic = {
  slug: "api-security",
  title: "API security",
  summary: "The OWASP API Security Top 10: object and function level authorization, mass assignment, rate limits, tokens and GraphQL.",
  why: "Most applications expose APIs, and their most common serious flaws are authorization mistakes that scanners rarely find. Backend and security interviews often probe them.",
  know: [
    "The OWASP API Security Top 10, 2023 edition (still the current edition when checked)",
    "Broken object level authorization (BOLA) versus broken function level authorization (BFLA)",
    "Broken object property level authorization: mass assignment and returning more data than the client needs",
    "Rate limiting and resource limits, and protecting sensitive business flows from automated abuse",
    "Token handling: validating JWTs and API keys, short lifetimes, and keeping credentials out of URLs and logs",
    "GraphQL concerns: introspection, query depth and cost limits, batching and authorization in resolvers",
    "API inventory and third-party APIs: knowing every version and host you expose, and validating data you consume",
  ],
  watch: ["fcc-owasp-api-top-10", "apisec-api-top-10-2023-changes"],
  read: ["owasp-api-security-project", "owasp-rest-security", "owasp-graphql"],
  practice: ["portswigger-api-testing", "portswigger-graphql", "owasp-crapi"],
  start: { watch: "fcc-owasp-api-top-10", read: "owasp-api-security-project", practice: "portswigger-api-testing" },
  howToUse: "The freeCodeCamp course and the OWASP project page cover the whole Top 10; the short APIsec video is a quicker alternative. The REST cheat sheet covers token handling and the GraphQL cheat sheet and labs cover GraphQL. Practise in PortSwigger's labs or crAPI running locally.",
  interview: [
    { title: "Application Security: API & supply chain", href: "/questions/application-security?group=API+%26+supply+chain", detail: "BOLA versus BFLA, mass assignment and GraphQL." },
    { title: "APIs: Authentication & authorization", href: "/questions/apis?group=Authentication+%26+authorization", detail: "JWT validation, IDOR, roles and OAuth." },
  ],
  checked: "2026-11-28",
};

export default topic;
