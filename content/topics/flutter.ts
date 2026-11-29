import type { Topic } from "../types";

const topic: Topic = {
  slug: "flutter",
  title: "Flutter and Dart",
  summary: "Dart essentials and building iOS and Android apps with Flutter widgets, state and navigation.",
  why: "Flutter builds iOS, Android and other platforms from one Dart codebase and is a common cross-platform choice. It is a smaller share of postings than native Kotlin or Swift, so check your target employers first.",
  know: [
    "Dart essentials: null safety, classes, collections, Futures and async/await",
    "Widgets: stateless versus stateful, composition, and the widget, element and render trees",
    "Layout widgets (Row, Column, Stack) and scrolling lists",
    "State: setState for local state, ChangeNotifier and ListenableBuilder for shared state; packages such as Provider are options",
    "Stack-based navigation between screens",
    "HTTP requests and decoding JSON into Dart classes",
    "Hot reload and DevTools for debugging",
    "Flutter's recommended architecture: views, view models, repositories and services",
  ],
  watch: ["flutter-get-started-playlist", "flutter-three-trees"],
  read: ["flutter-learning-pathway", "dart-language-tour", "flutter-architecture-guide"],
  practice: ["flutter-first-app-codelab"],
  start: { watch: "flutter-get-started-playlist", read: "flutter-learning-pathway" },
  howToUse: "The learning pathway is the main route and covers everything except architecture; the short playlist accompanies it, and the Dart tour is a reference. The three-trees video explains widgets in more depth, and the architecture guide covers the last item. The codelab is a quicker alternative first app.",
  practiceNote: "Build a two-screen Flutter app that fetches a list from a public JSON API and keeps a favourites list in shared state.",
  interview: [
    { title: "Mobile: Platform fundamentals", href: "/questions/mobile?group=Platform+fundamentals", detail: "Includes native versus cross-platform trade-offs." },
    { title: "Mobile: UI & state", href: "/questions/mobile?group=UI+%26+state", detail: "Declarative UI, state holders and list identity." },
  ],
  checked: "2026-11-28",
};

export default topic;
