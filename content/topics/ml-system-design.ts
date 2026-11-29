import type { Topic } from "../types";

const topic: Topic = {
  slug: "ml-system-design",
  title: "ML system design",
  summary: "Designing ML systems end to end, with recommendation, ranking and search examples.",
  why: "ML system design interviews test whether you can turn a vague product goal into a working ML system. They are uncommon at entry level but standard for mid-level and senior ML engineers.",
  know: [
    "Framing the problem: business goal, ML objective and how labels are obtained",
    "Data collection, labelling, sampling and splitting without leakage",
    "Choosing features and a baseline model before anything complex",
    "Offline metrics that match the online goal, and how the two are tested",
    "Multi-stage recommendation and search: candidate retrieval, then ranking",
    "Serving constraints: latency, throughput, batch versus real-time features",
    "Monitoring, feedback loops and retraining after launch",
    "Structuring a 45-minute design discussion and managing time",
  ],
  watch: ["hellointerview-harmful-content-video", "hellointerview-recsys-basics", "hellointerview-bot-detection-video"],
  read: ["hellointerview-mlsd-delivery", "eugeneyan-system-design-discovery"],
  practice: ["hellointerview-video-recommendations", "aimlinterviews-mlsd"],
  practiceNote: "Then design a news feed ranking system aloud in 45 minutes using one framework, and compare your design with a written breakdown.",
  books: ["huyen-designing-ml-systems"],
  start: { watch: "hellointerview-harmful-content-video", read: "hellointerview-mlsd-delivery" },
  howToUse: "Hello Interview's delivery framework and the AIMLInterviews template are alternative structures; pick one. Eugene Yan and the short recommendation video cover retrieval and ranking; the worked breakdowns show framing, metrics, serving and monitoring applied.",
  interview: [
    { title: "ML System Design questions", href: "/questions/ml-system-design", detail: "Framing, data, serving and monitoring questions with answers." },
    { title: "ML System Design: Approach", href: "/questions/ml-system-design?group=Approach", detail: "How to structure the interview." },
    { title: "ML System Design: Design scenarios", href: "/questions/ml-system-design?group=Design+scenarios", detail: "Representative design problems." },
  ],
  checked: "2026-11-28",
};

export default topic;
