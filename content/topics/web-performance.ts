import type { Topic } from "../types";

const topic: Topic = {
  slug: "web-performance",
  title: "Web performance",
  summary: "Core Web Vitals, measuring, bundles, images, caching and rendering strategies.",
  why: "Slow pages lose users, and performance questions are a standard part of frontend and frontend system design interviews. Engineers are expected to measure before optimizing.",
  know: [
    "The Core Web Vitals: LCP, INP and CLS, their thresholds and the 75th percentile",
    "Lab versus field data, and measuring with Lighthouse, PageSpeed Insights and the DevTools Performance panel",
    "The critical rendering path and render-blocking resources",
    "Reducing JavaScript: bundle size, code splitting and lazy loading",
    "Images and fonts: modern formats, responsive images, sizing to avoid layout shift and font loading",
    "Caching, prefetching and service-worker precaching",
    "Rendering strategies: client-side, server-side and static rendering, hydration and streaming, and their trade-offs",
  ],
  watch: ["chrome-optimizing-lcp", "chrome-optimizing-inp", "chrome-devtools-perf-debugging"],
  read: ["web-dev-learn-performance", "web-dev-vitals", "web-dev-rendering-on-the-web", "mdn-http-caching"],
  practice: ["devtools-runtime-performance"],
  practiceNote: "Run Lighthouse and PageSpeed Insights on one of your own pages, fix the largest problem and measure again.",
  start: { read: "web-dev-vitals", practice: "devtools-runtime-performance" },
  howToUse: "Web Vitals defines the metrics; Learn Performance covers loading, images, fonts, code splitting and precaching; Rendering on the web covers rendering strategies. The three Chrome videos show how to debug LCP, INP and the Performance panel. HTTP cache headers (Cache-Control, ETag) are covered by the MDN caching guide.",
  interview: [
    { title: "Performance & Core Web Vitals", href: "/questions/frontend-system-design?group=Performance+%26+Core+Web+Vitals", detail: "Metrics, measuring and common fixes." },
    { title: "Rendering & caching", href: "/questions/frontend-system-design?group=Rendering+%26+caching", detail: "CSR, SSR, static rendering and caching." },
    { title: "React: Rendering & performance", href: "/questions/react?group=Rendering+%26+performance", detail: "Re-renders, memoization and lazy loading." },
  ],
  checked: "2026-11-28",
};

export default topic;
