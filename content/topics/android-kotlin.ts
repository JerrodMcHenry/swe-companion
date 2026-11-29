import type { Topic } from "../types";

const topic: Topic = {
  slug: "android-kotlin",
  title: "Android with Kotlin and Compose",
  summary: "Kotlin essentials and building Android apps with Jetpack Compose: composables, state, lifecycle, ViewModel and coroutines.",
  why: "Kotlin is the most requested mobile language in postings, and Jetpack Compose is Android's recommended UI toolkit. Android roles expect both, plus a working model of the lifecycle.",
  know: [
    "Kotlin essentials: val and var, null safety, data and sealed classes, lambdas and extension functions",
    "Composables, modifiers, layouts and previews in Android Studio",
    "State in Compose: remember, rememberSaveable, state hoisting and recomposition",
    "Lists with LazyColumn and navigation between screens",
    "The activity lifecycle, configuration changes and process death",
    "ViewModel and StateFlow for screen state",
    "Coroutines: suspend functions, viewModelScope, Dispatchers and main-safety",
    "Accessibility basics: semantics, content descriptions and TalkBack",
  ],
  watch: ["android-state-in-compose", "lackner-kotlin-crash-course-2025", "android-compose-accessibility-2025"],
  read: ["android-basics-compose", "android-activity-lifecycle", "android-coroutines"],
  practice: ["android-compose-tutorial"],
  start: { watch: "android-state-in-compose", read: "android-basics-compose" },
  howToUse: "Android Basics with Compose covers the whole list with codelabs and projects (lifecycle, ViewModel and navigation in unit 4, coroutines in unit 5); use the lifecycle and coroutines pages as references. The Kotlin crash course is an alternative to the course's Kotlin pathways. The course uses Navigation Compose; the newer Navigation 3 library is covered in Mobile architecture.",
  practiceNote: "Build a two-screen app that loads a list from a public JSON API into a ViewModel, survives rotation and works with TalkBack.",
  interview: [
    { title: "Mobile: Platform fundamentals", href: "/questions/mobile?group=Platform+fundamentals", detail: "Lifecycle, process death, main thread and coroutines." },
    { title: "Mobile: UI & state", href: "/questions/mobile?group=UI+%26+state", detail: "Recomposition, state holders and list keys." },
    { title: "Data Structures & Algorithms", href: "/questions/data-structures-algorithms", detail: "Coding rounds for Android roles are usually general algorithm problems." },
  ],
  checked: "2026-11-28",
};

export default topic;
