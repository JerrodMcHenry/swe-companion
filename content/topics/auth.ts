import type { Topic } from "../types";

const topic: Topic = {
  slug: "auth",
  title: "Authentication and authorization",
  summary: "Password storage, sessions and tokens, OAuth 2.0 and OpenID Connect, and access control.",
  why: "Every application with users needs login and permissions, and mistakes here become security incidents. Interviewers expect engineers to know the safe defaults.",
  know: [
    "Authentication (who you are) versus authorization (what you may do)",
    "Storing passwords with a slow, salted hash (Argon2id, scrypt, bcrypt or PBKDF2)",
    "Server-side sessions versus tokens, and the trade-offs in revocation and scaling",
    "JWT pitfalls: the payload is readable, every claim must be validated, and tokens are hard to revoke",
    "OAuth 2.0 as delegated authorization and OpenID Connect as the identity layer on top",
    "The authorization code flow with PKCE as today's default; the implicit flow is deprecated",
    "Access control: role-based (RBAC) permissions and checking ownership of every object (IDOR)",
  ],
  watch: ["deryck-oauth-oidc-devoxx", "bytebytego-session-vs-jwt", "computerphile-password-storage"],
  read: ["owasp-password-storage", "oauth-com-pkce", "owasp-authorization"],
  practice: ["portswigger-authentication", "portswigger-access-control", "oauth-playground"],
  start: { watch: "deryck-oauth-oidc-devoxx", practice: "portswigger-access-control" },
  howToUse: "De Ryck's session is long: watch the parts on the authorization code flow, PKCE and OpenID Connect, and pair it with the oauth.com page and playground. Passwords, sessions and access control are covered by the short videos, the OWASP cheat sheets and the PortSwigger labs; JWT validation in detail is in the APIs interview answers.",
  interview: [
    { title: "APIs: Authentication & authorization", href: "/questions/apis?group=Authentication+%26+authorization", detail: "401 versus 403, sessions versus tokens, JWTs, IDOR, roles and OAuth versus OpenID Connect." },
    { title: "Backend Engineering: Security", href: "/questions/backend-engineering?group=Security", detail: "Includes how passwords should be stored." },
  ],
  checked: "2026-11-28",
};

export default topic;
