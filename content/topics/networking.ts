import type { Topic } from "../types";

const topic: Topic = {
  slug: "networking",
  title: "Networking",
  summary: "The TCP/IP model, TCP and UDP, DNS, HTTP and TLS, and what happens when a page loads.",
  why: "Almost every system talks over a network, and slow or failing requests are among the most common production problems. Interviewers often ask you to explain what happens when you load a URL.",
  know: [
    "The layered model: application, transport, network and link, and what each adds",
    "IP addresses, ports and how packets are routed at a high level",
    "TCP versus UDP: connections, reliability, ordering and when each fits",
    "DNS: resolvers, authoritative servers and caching",
    "HTTP requests and responses: methods, status codes and headers",
    "HTTPS and the TLS handshake at a high level: certificates and session keys",
    "What happens, step by step, when you load a URL",
    "Latency versus bandwidth, and why round trips dominate web performance",
  ],
  watch: ["bytebytego-url", "kurose-ross-lectures", "bytebytego-tls"],
  read: ["hpbn-latency-bandwidth", "hpbn-tcp", "cloudflare-dns"],
  practice: ["kurose-wireshark-labs"],
  practiceNote: "Run dig on a domain and curl -v on an HTTPS URL, and name each step you see: DNS answer, TCP connect, TLS handshake, request and response.",
  start: { read: "hpbn-latency-bandwidth" },
  howToUse: "The ByteByteGo video gives the end-to-end map; the Kurose and Ross lectures (chapters 1 to 3, with chapter 4 for IP addressing) cover each layer properly. The reading goes deeper on latency, TCP and DNS; TLS is covered by the second ByteByteGo video.",
  interview: [
    { title: "Networking & HTTP questions", href: "/questions/networking", detail: "Questions with answers on the internet, TCP, DNS and HTTP." },
    { title: "The internet", href: "/questions/networking?group=The+internet", detail: "TCP versus UDP, DNS and what happens when you load a page." },
    { title: "HTTP", href: "/questions/networking?group=HTTP", detail: "Methods, status codes, caching and HTTPS." },
  ],
  checked: "2026-11-28",
};

export default topic;
