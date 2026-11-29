import type { Topic } from "../types";

const topic: Topic = {
  slug: "mobile-architecture",
  title: "Mobile architecture",
  summary: "Structuring larger mobile apps: layers, unidirectional data flow, MVVM, dependency injection, modules, concurrency and mobile system design.",
  why: "As apps and teams grow, architecture decides how easy an app is to test, change and keep fast. Mid-level and senior mobile interviews often include a mobile system design round.",
  know: [
    "Layered architecture: UI layer, optional domain layer and data layer with repositories",
    "Unidirectional data flow: immutable UI state flows down, events flow up",
    "MVVM on each platform: ViewModel on Android, @Observable models in SwiftUI, view models in Flutter",
    "Single source of truth and dependency injection (constructor injection, Hilt)",
    "Modularization: feature and core modules, build times and team ownership",
    "Concurrency on mobile: UI on the main thread, work off it, and cancelling work with the screen's lifecycle",
    "Mobile system design: requirements, client components, API choice, pagination, caching and offline behaviour",
  ],
  watch: ["mad-skills-ui-layer", "wwdc23-discover-observation", "wwdc25-explore-concurrency-swiftui", "lackner-mobile-system-design"],
  read: ["android-app-architecture", "weeebox-mobile-system-design", "android-modularization"],
  practice: ["nowinandroid"],
  start: { read: "android-app-architecture" },
  howToUse: "Android's architecture guide is the most complete statement of the layered, unidirectional approach and applies beyond Android; the Observation and SwiftUI concurrency sessions show the iOS equivalents, and Flutter's guide is in Flutter and Dart. The system design video and repository are complements for interview rounds. Now in Android shows the guidance applied in a real codebase.",
  practiceNote: "Sketch a mobile system design for a photo feed in 45 minutes: requirements, client components, API and pagination, caching and offline, then compare it with the repository's worked example.",
  interview: [
    { title: "Mobile: Architecture & performance", href: "/questions/mobile?group=Architecture+%26+performance", detail: "Layers, startup, leaks and a feed design." },
    { title: "System Design: Approach", href: "/questions/system-design?group=Approach", detail: "How to structure a design conversation." },
    { title: "OOP & SOLID: Design patterns", href: "/questions/oop-solid?group=Design+patterns", detail: "Patterns that come up in architecture discussions." },
  ],
  checked: "2026-11-28",
};

export default topic;
