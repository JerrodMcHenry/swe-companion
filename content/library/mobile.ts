import type { LearningResource } from "../types";

// Mobile engineering: iOS with Swift, Android with Kotlin, React Native, Flutter, mobile data, testing, release, architecture, performance and security.
const resources: Record<string, LearningResource> = {
  // ----- iOS with Swift and SwiftUI -----
  "wwdc24-swiftui-essentials": {
    kind: "Video", title: "WWDC24: SwiftUI essentials", by: "Apple Developer", url: "https://www.youtube.com/watch?v=HyQgpxX__-A",
    duration: "24:16", level: "Entry", access: "Free",
    note: "Apple's tour of views, modifiers, state and layout in SwiftUI, then the built-in capabilities and UIKit interoperability.",
  },
  "wwdc24-swift-tour": {
    kind: "Video", title: "WWDC24: A Swift Tour: Explore Swift's features and design", by: "Apple Developer", url: "https://www.youtube.com/watch?v=boiLzazJ9j4",
    duration: "27:36", level: "Entry", access: "Free",
    note: "The language essentials in one session: value types, errors and optionals, classes, protocols and concurrency, built up in one example.",
  },
  "wwdc25-embracing-swift-concurrency": {
    kind: "Video", title: "WWDC25: Embracing Swift concurrency", by: "Apple Developer", url: "https://www.youtube.com/watch?v=u2rYp8AMuSg",
    duration: "28:01", level: "Intermediate", access: "Free",
    note: "The current Swift concurrency model, explained from single-threaded code to async tasks, the main actor, Sendable data and actors.",
  },
  "apple-develop-in-swift": {
    kind: "Course", title: "Develop in Swift Tutorials", by: "Apple", url: "https://developer.apple.com/tutorials/develop-in-swift",
    level: "Entry", access: "Free",
    note: "Apple's current beginner path: Xcode, SwiftUI views and state, lists, SwiftData, Swift Testing, accessibility (Add inclusive features), debugging and beta distribution.",
  },
  "swift-book-guided-tour": {
    kind: "Docs", title: "A Swift Tour (The Swift Programming Language)", by: "Swift.org", url: "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/guidedtour/",
    level: "Entry", access: "Free",
    note: "The official language tour: optionals, structs and classes, enums, protocols, closures, error handling and async functions.",
  },
  "apple-swiftui-scenephase": {
    kind: "Docs", title: "ScenePhase", by: "Apple Developer Documentation", url: "https://developer.apple.com/documentation/swiftui/scenephase",
    level: "Entry", access: "Free",
    note: "The SwiftUI app lifecycle in one page: the active, inactive and background phases and how to react when they change.",
  },
  "apple-swiftui-tutorials": {
    kind: "Exercise", title: "Introducing SwiftUI (Landmarks tutorials)", by: "Apple", url: "https://developer.apple.com/tutorials/swiftui",
    level: "Entry", access: "Free",
    note: "Step-by-step projects: creating and combining views, building lists and navigation, handling user input and interfacing with UIKit.",
  },
  "hws-100-days-swiftui": {
    kind: "Course", title: "100 Days of SwiftUI", by: "Paul Hudson (Hacking with Swift)", url: "https://www.hackingwithswift.com/100/swiftui",
    level: "Entry", access: "Free",
    note: "A free daily sequence of short videos, tutorials, tests and projects from Swift basics to complete apps. Use it for repeated practice.",
  },

  // ----- Android with Kotlin and Jetpack Compose -----
  "lackner-kotlin-crash-course-2025": {
    kind: "Video", title: "Full 2025 Kotlin Crash Course For Beginners", by: "Philipp Lackner", url: "https://www.youtube.com/watch?v=dzUc9vrsldM",
    duration: "3:11:50", level: "Entry", access: "Free",
    note: "Kotlin from val and var through nullability (36:41), lambdas (1:52:25), data classes (2:07:33) and sealed classes (2:35:24). Chapters make it easy to skip known parts.",
  },
  "android-state-in-compose": {
    kind: "Video", title: "State in Jetpack Compose", by: "Android Developers", url: "https://www.youtube.com/watch?v=PMMY23F0CFg",
    duration: "43:45", level: "Entry", access: "Free",
    note: "Official walkthrough of how state drives the UI, recomposition, structuring composables around state and using a ViewModel, while building a small app. From 2022.",
  },
  "android-compose-accessibility-2025": {
    kind: "Video", title: "Build more accessible UIs with Jetpack Compose", by: "Android Developers", url: "https://www.youtube.com/watch?v=80qkStdDWXQ",
    duration: "21:47", level: "Intermediate", access: "Free",
    note: "Semantics for Material and custom composables, and the tools for checking accessibility in Compose.",
  },
  "android-basics-compose": {
    kind: "Course", title: "Android Basics with Compose", by: "Google (Android Developers)", url: "https://developer.android.com/courses/android-basics-compose/course",
    level: "Entry", access: "Free",
    note: "Google's official course in eight units: Kotlin, Compose UI and state, lists, lifecycle, ViewModel and navigation (unit 4), networking (unit 5) and Room and DataStore (unit 6).",
  },
  "android-activity-lifecycle": {
    kind: "Docs", title: "The activity lifecycle", by: "Android Developers", url: "https://developer.android.com/guide/components/activities/activity-lifecycle",
    level: "Entry", access: "Free",
    note: "The lifecycle callbacks from onCreate to onDestroy, configuration changes and what happens when the system kills the process.",
  },
  "android-coroutines": {
    kind: "Docs", title: "Kotlin coroutines on Android", by: "Android Developers", url: "https://developer.android.com/kotlin/coroutines",
    level: "Entry", access: "Free",
    note: "Suspend functions, main-safety with withContext and Dispatchers, and viewModelScope, with Android examples.",
  },
  "android-compose-tutorial": {
    kind: "Exercise", title: "Jetpack Compose tutorial", by: "Android Developers", url: "https://developer.android.com/develop/ui/compose/tutorial",
    level: "Entry", access: "Free",
    note: "A short hands-on start: composable functions, previews, layouts, Material Design, lists and state.",
  },

  // ----- React Native -----
  "traversy-react-native-2026": {
    kind: "Video", title: "React Native Crash Course 2026 - Build a Complete Mobile App", by: "Traversy Media", url: "https://www.youtube.com/watch?v=XCifkDC0yXA",
    duration: "1:38:36", level: "Entry", access: "Free",
    note: "Current React Native with Expo: how it works (4:15), native components, styling, Expo Router screens and tabs, built as one complete app.",
  },
  "expo-router-layouts": {
    kind: "Video", title: "Introduction to Expo Router Layout Files", by: "Expo", url: "https://www.youtube.com/watch?v=Yh6Qlg2CYwQ",
    duration: "12:54", level: "Entry", access: "Free",
    note: "File-based navigation explained by Expo: the app folder, layout files, navigators and redirects.",
  },
  "appjs-rn-under-the-hood": {
    kind: "Video", title: "React Native under the hood (App.js Conf 2024)", by: "Phillip Pan, Software Mansion", url: "https://www.youtube.com/watch?v=oLmGInjKU2U",
    duration: "21:19", level: "Advanced", access: "Free",
    note: "How the JavaScript Interface (JSI) connects JavaScript to native code, the basis of the New Architecture.",
  },
  "rn-082-new-architecture": {
    kind: "Article", title: "React Native 0.82: A New Era", by: "React Native team (Meta and Expo)", url: "https://reactnative.dev/blog/2025/10/08/react-native-0.82",
    level: "Intermediate", access: "Free",
    note: "The release that made the New Architecture the only architecture, with background on the change since 0.76.",
  },
  "rn-turbo-native-modules": {
    kind: "Docs", title: "Native Modules: Introduction", by: "React Native", url: "https://reactnative.dev/docs/turbo-native-modules-introduction",
    level: "Advanced", access: "Free",
    note: "When and how to call platform code: a typed spec, Codegen and Turbo Native Modules for iOS and Android.",
  },
  "rn-performance": {
    kind: "Docs", title: "Performance Overview", by: "React Native", url: "https://reactnative.dev/docs/performance",
    level: "Intermediate", access: "Free",
    note: "The JavaScript thread versus the UI thread, frame drops and the common causes of slow screens.",
  },
  "expo-tutorial": {
    kind: "Exercise", title: "Tutorial: Using React Native and Expo", by: "Expo", url: "https://docs.expo.dev/tutorial/introduction/",
    level: "Entry", access: "Free",
    note: "Build one app for Android, iOS and web with Expo Router tabs, flexbox layout, an image picker, gestures and an app icon. About two hours.",
  },

  // ----- Flutter and Dart -----
  "flutter-get-started-playlist": {
    kind: "Playlist", title: "Get started with Flutter and Dart", by: "Flutter", url: "https://www.youtube.com/playlist?list=PLjxrf2q8roU2bqkohF-r9TNmo8HWSu0TG",
    videos: 8, level: "Entry", access: "Free",
    note: "Flutter's official 2026 short-video series that accompanies the written learning pathway, from Dart basics to stateful widgets.",
  },
  "flutter-three-trees": {
    kind: "Video", title: "How Flutter Works: The Three Trees #DecodingFlutter (2/6)", by: "Flutter", url: "https://www.youtube.com/watch?v=xiW3ahr4CRU",
    duration: "7:40", level: "Intermediate", access: "Free",
    note: "Widgets, stateless versus stateful widgets, and the element and render trees that sit behind them.",
  },
  "flutter-learning-pathway": {
    kind: "Course", title: "Flutter learning pathway", by: "Flutter (Google)", url: "https://docs.flutter.dev/learn/pathway",
    level: "Entry", access: "Free",
    note: "The official start: Dart tutorial, then widgets, layout, DevTools, stateful widgets, HTTP requests, ChangeNotifier and stack-based navigation.",
  },
  "dart-language-tour": {
    kind: "Docs", title: "Introduction to Dart", by: "Dart (Google)", url: "https://dart.dev/language",
    level: "Entry", access: "Free",
    note: "A short tour of the language: variables, null safety, classes, async and await, and links to each feature.",
  },
  "flutter-architecture-guide": {
    kind: "Docs", title: "Guide to app architecture", by: "Flutter (Google)", url: "https://docs.flutter.dev/app-architecture/guide",
    level: "Intermediate", access: "Free",
    note: "Flutter's recommended structure: views and view models (MVVM) in the UI layer, repositories and services in the data layer.",
  },
  "flutter-first-app-codelab": {
    kind: "Exercise", title: "Your first Flutter app", by: "Google Codelabs", url: "https://codelabs.developers.google.com/codelabs/flutter-codelab-first",
    level: "Entry", access: "Free",
    note: "Build a small app with stateless and stateful widgets, shared state with ChangeNotifier and Provider, and a responsive layout.",
  },

  // ----- Mobile data and networking -----
  "android-offline-first-video": {
    kind: "Video", title: "Create offline-first apps", by: "Android Developers", url: "https://www.youtube.com/watch?v=jaZ2gLMGUsM",
    duration: "5:59", level: "Intermediate", access: "Free",
    note: "Six minutes on modeling, local and network data access, synchronization and conflict resolution.",
  },
  "wwdc23-meet-swiftdata": {
    kind: "Video", title: "WWDC23: Meet SwiftData", by: "Apple Developer", url: "https://www.youtube.com/watch?v=Y7FLskzCTGE",
    duration: "8:52", level: "Entry", access: "Free",
    note: "Apple's persistence framework: the @Model macro, working with data and using it from SwiftUI.",
  },
  "mad-skills-data-layer": {
    kind: "Video", title: "Architecture: The data layer - MAD Skills", by: "Android Developers", url: "https://www.youtube.com/watch?v=r5AseKQh2ZE",
    duration: "7:29", level: "Intermediate", access: "Free",
    note: "Repositories and data sources, immutable data, error handling and threading in the data layer.",
  },
  "android-offline-first": {
    kind: "Docs", title: "Build an offline-first app", by: "Android Developers", url: "https://developer.android.com/topic/architecture/data-layer/offline-first",
    level: "Intermediate", access: "Free",
    note: "The clearest offline-first guide on any platform: local source of truth, queued writes, sync with WorkManager, backoff and conflicts. The patterns transfer; WorkManager is Android-only.",
  },
  "apple-codable": {
    kind: "Docs", title: "Encoding and Decoding Custom Types", by: "Apple Developer Documentation", url: "https://developer.apple.com/documentation/foundation/encoding-and-decoding-custom-types",
    level: "Entry", access: "Free",
    note: "Codable and CodingKeys for turning JSON into Swift types, including renamed and nested keys.",
  },
  "apple-background-strategies": {
    kind: "Docs", title: "Choosing Background Strategies for Your App", by: "Apple Developer Documentation", url: "https://developer.apple.com/documentation/backgroundtasks/choosing-background-strategies-for-your-app",
    level: "Intermediate", access: "Free",
    note: "How iOS grants background time: finishing work after the app leaves the foreground, background URL sessions, system-scheduled refresh and processing tasks, and push-triggered updates. The system decides when they run.",
  },
  "android-data-storage": {
    kind: "Docs", title: "Data and file storage overview", by: "Android Developers", url: "https://developer.android.com/training/data-storage",
    level: "Entry", access: "Free",
    note: "Which storage to choose: app-specific files, shared storage, preferences (DataStore) and databases (Room).",
  },
  "flutter-fetch-data": {
    kind: "Exercise", title: "Fetch data from the internet", by: "Flutter cookbook", url: "https://docs.flutter.dev/cookbook/networking/fetch-data",
    level: "Entry", access: "Free",
    note: "A worked example: an HTTP request, decoding JSON into a Dart class with fromJson, and showing loading and error states.",
  },

  // ----- Mobile testing and release -----
  "wwdc24-meet-swift-testing": {
    kind: "Video", title: "WWDC24: Meet Swift Testing", by: "Apple Developer", url: "https://www.youtube.com/watch?v=WFnkNcvLnCI",
    duration: "23:58", level: "Entry", access: "Free",
    note: "Apple's testing library: @Test, #expect and #require, traits, parameterized tests and how it relates to XCTest (17:35).",
  },
  "android-testing-strategies": {
    kind: "Video", title: "Android Testing Strategies", by: "Android Developers", url: "https://www.youtube.com/watch?v=qeFWCYc7u3E",
    duration: "8:24", level: "Entry", access: "Free",
    note: "Test scope versus size, the testing pyramid, fast JVM tests versus emulator tests, and writing a team testing strategy, in eight minutes. Tools are covered in part 2.",
  },
  "android-compose-testing": {
    kind: "Docs", title: "Test your Compose layout", by: "Android Developers", url: "https://developer.android.com/develop/ui/compose/testing",
    level: "Entry", access: "Free",
    note: "UI tests through the semantics tree: test rules, finders, assertions and actions.",
  },
  "apple-distributing-app": {
    kind: "Docs", title: "Distributing your app for beta testing and releases", by: "Apple Developer Documentation", url: "https://developer.apple.com/documentation/xcode/distributing-your-app-for-beta-testing-and-releases",
    level: "Entry", access: "Free",
    note: "Archiving, signing and uploading a build in Xcode, then TestFlight beta testing and App Store Connect release.",
  },
  "play-prepare-rollout": {
    kind: "Docs", title: "Prepare and roll out a release", by: "Play Console Help (Google)", url: "https://support.google.com/googleplay/android-developer/answer/9859348",
    level: "Entry", access: "Free",
    note: "Internal, closed and open testing tracks, Play App Signing, production releases and staged rollouts.",
  },
  "android-accessibility-testing": {
    kind: "Docs", title: "Test your app's accessibility", by: "Android Developers", url: "https://developer.android.com/guide/topics/ui/accessibility/testing",
    level: "Entry", access: "Free",
    note: "Manual checks with TalkBack and Switch Access, Accessibility Scanner and automated checks, step by step.",
  },
  "apple-accessibility-testing": {
    kind: "Docs", title: "Performing accessibility testing for your app", by: "Apple Developer Documentation", url: "https://developer.apple.com/documentation/accessibility/performing-accessibility-testing-for-your-app",
    level: "Entry", access: "Free",
    note: "How to test with VoiceOver, Voice Control and larger text sizes, plus Accessibility Inspector audits.",
  },
  "firebase-crashlytics": {
    kind: "Docs", title: "Firebase Crashlytics", by: "Firebase (Google)", url: "https://firebase.google.com/docs/crashlytics",
    level: "Entry", access: "Free",
    note: "Crash reporting for iOS, Android, Flutter and other platforms: grouped crashes, stack traces and alerts. Using it needs a free Firebase project.",
  },

  // ----- Mobile architecture -----
  "mad-skills-ui-layer": {
    kind: "Video", title: "Architecture: The UI layer - MAD Skills", by: "Android Developers", url: "https://www.youtube.com/watch?v=p9VR8KbmzEE",
    duration: "8:03", level: "Intermediate", access: "Free",
    note: "UI state, how it is produced and consumed, and unidirectional data flow. Applies to SwiftUI and Flutter too.",
  },
  "wwdc23-discover-observation": {
    kind: "Video", title: "WWDC23: Discover Observation in SwiftUI", by: "Apple Developer", url: "https://www.youtube.com/watch?v=W6FF70H_GwI",
    duration: "12:51", level: "Intermediate", access: "Free",
    note: "The @Observable macro for SwiftUI models, how views track what they read, and migrating from ObservableObject.",
  },
  "wwdc25-explore-concurrency-swiftui": {
    kind: "Video", title: "WWDC25: Explore concurrency in SwiftUI", by: "Apple Developer", url: "https://www.youtube.com/watch?v=Ttxz8bVvX3s",
    duration: "24:55", level: "Advanced", access: "Free",
    note: "Why SwiftUI runs on the main actor, how to move work off it and how to manage async tasks in views.",
  },
  "lackner-mobile-system-design": {
    kind: "Video", title: "Beginner's Guide to Mobile App System Design (+ Tips for Interviews!)", by: "Philipp Lackner", url: "https://www.youtube.com/watch?v=OP6JHa21We8",
    duration: "37:01", level: "Intermediate", access: "Free",
    note: "What a mobile system design covers, the parts to think through and what counts in interviews.",
  },
  "android-app-architecture": {
    kind: "Docs", title: "Guide to app architecture", by: "Android Developers", url: "https://developer.android.com/topic/architecture",
    level: "Intermediate", access: "Free",
    note: "UI, domain and data layers, unidirectional data flow, single source of truth and dependency injection. The principles transfer to iOS and Flutter.",
  },
  "android-modularization": {
    kind: "Docs", title: "Guide to Android app modularization", by: "Android Developers", url: "https://developer.android.com/topic/modularization",
    level: "Advanced", access: "Free",
    note: "Why and how to split an app into modules: build times, encapsulation, ownership and common pitfalls.",
  },
  "weeebox-mobile-system-design": {
    kind: "Repo", title: "A Simple Framework For Mobile System Design Interviews (iOS & Android)", by: "Alex Lementuev (weeeBox)", url: "https://github.com/weeeBox/mobile-system-design",
    level: "Intermediate", access: "Free",
    note: "A worked feed design: requirements, client components, API protocols, pagination, storage and the signals interviewers look for.",
  },
  "nowinandroid": {
    kind: "Repo", title: "Now in Android", by: "Android (Google)", url: "https://github.com/android/nowinandroid",
    level: "Advanced", access: "Free",
    note: "A complete production-style Kotlin and Compose app that follows the official architecture and modularization guidance. Read it to see the guides applied.",
  },

  // ----- Mobile performance and security -----
  "wwdc26-instruments-responsiveness": {
    kind: "Video", title: "WWDC26: Profile, fix, and verify: Improve app responsiveness with Instruments", by: "Apple Developer", url: "https://www.youtube.com/watch?v=uFExeZgEvI0",
    duration: "26:43", level: "Advanced", access: "Free",
    note: "A measure, fix and verify workflow with Time Profiler, System Trace and the Swift Concurrency template.",
  },
  "android-memory-performant-apps": {
    kind: "Video", title: "Engineering memory-performant Android apps", by: "Android Developers", url: "https://www.youtube.com/watch?v=fOXJR5qLq54",
    duration: "23:22", level: "Advanced", access: "Free",
    note: "R8 code shrinking, bitmap memory and finding out-of-memory problems in production with ProfilingManager.",
  },
  "droidcon-masvs-holguera": {
    kind: "Video", title: "Securing Mobile Apps with OWASP MASVS & MSTG", by: "Carlos Holguera (OWASP MAS project lead), droidcon", url: "https://www.youtube.com/watch?v=NxRdG0XXPAQ",
    duration: "20:59", level: "Intermediate", access: "Free",
    note: "An OWASP MAS project lead on the mobile attack surface and how the standard and testing guide are used. It shows MASVS v1 requirements and the old name MSTG; v2 uses controls.",
  },
  "owasp-masvs": {
    kind: "Docs", title: "OWASP Mobile Application Security Verification Standard (MASVS)", by: "OWASP", url: "https://mas.owasp.org/MASVS/",
    level: "Intermediate", access: "Free",
    note: "The industry standard for mobile app security: storage, crypto, auth, network, platform, code, resilience and privacy controls.",
  },
  "wwdc24-analyze-heap-memory": {
    kind: "Video", title: "WWDC24: Analyze heap memory", by: "Apple Developer", url: "https://www.youtube.com/watch?v=X_JYRz-Hd0o",
    duration: "33:03", level: "Advanced", access: "Free",
    note: "Transient and persistent memory growth, the Xcode memory graph, and fixing leaks from closure captures with weak and unowned (21:54).",
  },
  "android-anrs": {
    kind: "Docs", title: "ANRs", by: "Android Developers", url: "https://developer.android.com/topic/performance/issues/anr",
    level: "Intermediate", access: "Free",
    note: "What triggers an Application Not Responding error (such as no response to input within 5 seconds), how to diagnose it and how to fix common causes.",
  },
  "android-launch-time": {
    kind: "Docs", title: "App startup time", by: "Android Developers", url: "https://developer.android.com/topic/performance/issues/launch-time",
    level: "Advanced", access: "Free",
    note: "Cold, warm and hot starts, time to initial and full display, and how to find and fix slow startup.",
  },
  "android-reduce-app-size": {
    kind: "Docs", title: "Reduce your app size", by: "Android Developers", url: "https://developer.android.com/topic/performance/reduce-apk-size",
    level: "Intermediate", access: "Free",
    note: "Publishing with Android App Bundles, shrinking code and resources with R8, removing unused resources and using smaller image formats such as WebP.",
  },
  "apple-reducing-app-size": {
    kind: "Docs", title: "Reducing your app's size", by: "Apple Developer Documentation", url: "https://developer.apple.com/documentation/xcode/reducing-your-app-s-size",
    level: "Intermediate", access: "Free",
    note: "Why size matters (cellular download limits, device storage) and how to measure real download and install sizes with an app size report or App Store Connect before optimising.",
  },
  "android-doze-standby": {
    kind: "Docs", title: "Optimize for Doze and App Standby", by: "Android Developers", url: "https://developer.android.com/training/monitoring-device-state/doze-standby",
    level: "Intermediate", access: "Free",
    note: "How Android defers network access, jobs and alarms on idle devices and unused apps to save battery, and how to schedule work and test the app under these modes.",
  },
  "apple-battery-use": {
    kind: "Docs", title: "Analyzing your app's battery use", by: "Apple Developer Documentation", url: "https://developer.apple.com/documentation/xcode/analyzing-your-app-s-battery-use",
    level: "Intermediate", access: "Free",
    note: "Finding what drains battery with the Xcode Organizer's battery usage report, MetricKit data from users' devices and Instruments.",
  },
  "owasp-mastg": {
    kind: "Docs", title: "OWASP Mobile Application Security Testing Guide (MASTG)", by: "OWASP", url: "https://mas.owasp.org/MASTG/",
    level: "Advanced", access: "Free",
    note: "How each MASVS control is tested on Android and iOS, including Keychain, Keystore and certificate pinning.",
  },
  "owasp-mas-crackmes": {
    kind: "Exercise", title: "MAS Crackmes", by: "OWASP", url: "https://mas.owasp.org/crackmes/",
    level: "Advanced", access: "Free",
    note: "Deliberately vulnerable Android and iOS apps built for legal practice at finding secrets and bypassing protections.",
  },
};

export default resources;
