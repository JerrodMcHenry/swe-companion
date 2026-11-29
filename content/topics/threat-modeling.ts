import type { Topic } from "../types";

const topic: Topic = {
  slug: "threat-modeling",
  title: "Threat modeling",
  summary: "Finding what can go wrong in a design before it is built: data-flow diagrams, STRIDE and prioritised mitigations.",
  why: "Design flaws are the most expensive security bugs to fix after release. Engineers who can threat model a feature in a design review prevent them, and security roles expect it.",
  know: [
    "The four questions: what are we working on, what can go wrong, what are we going to do about it, and did we do a good enough job",
    "Drawing a data-flow diagram with processes, data stores, external entities and trust boundaries",
    "STRIDE (spoofing, tampering, repudiation, information disclosure, denial of service, elevation of privilege) and the property each violates",
    "Prioritising threats by likelihood and impact, and the limits of scoring them",
    "Responses: mitigate, eliminate, transfer or accept, with mitigations written as testable security requirements",
    "Threat modeling one feature in a design review, kept lightweight and updated when the design changes",
    "Tools are optional: a whiteboard works; OWASP Threat Dragon and the Cornucopia card game help teams start",
  ],
  watch: ["netsec-stride-beginners", "shostack-shortest-tm-course", "douglen-value-driven-tm"],
  read: ["owasp-threat-modeling-cheat-sheet", "threat-modeling-manifesto"],
  practice: ["owasp-threat-dragon", "owasp-cornucopia"],
  practiceNote: "Threat model a password reset flow: draw it, apply STRIDE at each trust boundary and write three mitigations as testable requirements.",
  books: ["shostack-threat-modeling"],
  start: { watch: "netsec-stride-beginners", read: "owasp-threat-modeling-cheat-sheet" },
  howToUse: "The Netsec video shows one model built end to end, Shostack's very short videos explain the four questions from their author, and the OWASP cheat sheet covers every item in the list; Douglen's talk and the Manifesto explain how to keep threat modeling lightweight inside a team's normal process. Threat Dragon and Cornucopia are alternatives for practice; Shostack's book is for depth.",
  interview: [
    { title: "Application Security: Secure design & threat modeling", href: "/questions/application-security?group=Secure+design+%26+threat+modeling", detail: "STRIDE, and threat modeling password reset and file upload features." },
    { title: "System Design: Approach", href: "/questions/system-design?group=Approach", detail: "How a design discussion is structured, where threat modeling fits." },
  ],
  checked: "2026-11-28",
};

export default topic;
