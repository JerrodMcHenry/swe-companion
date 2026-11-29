import type { Topic } from "../types";

const topic: Topic = {
  slug: "ios-swift",
  title: "iOS with Swift and SwiftUI",
  summary: "Swift essentials and building iOS apps with SwiftUI: views, state, navigation, lifecycle and concurrency.",
  why: "Swift and SwiftUI are how most new iOS apps are built, and iOS roles expect fluent Swift. Native iOS skills also help on cross-platform teams when an app needs platform features.",
  know: [
    "Swift essentials: structs versus classes, optionals, enums, protocols, closures and error handling",
    "SwiftUI views and modifiers, layout with stacks, and previews in Xcode",
    "State and data flow: @State, @Binding, @Observable models and the environment",
    "Lists with stable identity and navigation with NavigationStack",
    "The app lifecycle: active, inactive and background scene phases",
    "async/await, tasks, the main actor and actors, and Swift 6 data-race checking",
    "Accessibility basics: VoiceOver labels and Dynamic Type",
    "Running on the simulator and your own device, and using the Xcode debugger",
  ],
  watch: ["wwdc24-swiftui-essentials", "wwdc24-swift-tour", "wwdc25-embracing-swift-concurrency"],
  read: ["apple-develop-in-swift", "swift-book-guided-tour", "apple-swiftui-scenephase"],
  practice: ["apple-swiftui-tutorials", "hws-100-days-swiftui"],
  start: { watch: "wwdc24-swiftui-essentials", read: "apple-develop-in-swift", practice: "apple-swiftui-tutorials" },
  howToUse: "Develop in Swift covers most of the list in order, including accessibility (Add inclusive features) and debugging (Investigate and fix a bug); the Swift Tour video and book are alternatives for the language. Concurrency is covered by the WWDC25 session, the lifecycle by the ScenePhase page; 100 Days of SwiftUI is optional extra practice. Xcode runs only on a Mac.",
  practiceNote: "Build a two-screen app that loads a list from a public JSON API, shows details with NavigationStack and works with VoiceOver and the largest text size.",
  interview: [
    { title: "Mobile: Platform fundamentals", href: "/questions/mobile?group=Platform+fundamentals", detail: "Lifecycle, main thread, memory and Swift concurrency." },
    { title: "Mobile: UI & state", href: "/questions/mobile?group=UI+%26+state", detail: "SwiftUI state, data flow and list identity." },
    { title: "Data Structures & Algorithms", href: "/questions/data-structures-algorithms", detail: "Coding rounds for iOS roles are usually general algorithm problems." },
  ],
  checked: "2026-11-28",
};

export default topic;
