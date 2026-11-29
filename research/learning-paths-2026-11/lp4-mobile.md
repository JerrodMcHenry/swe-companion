# LP4 verification record: mobile topics and question set

Date: 2026-11-28. Internal evidence record, not page copy. Group: mobile. Library file: `content/library/mobile.ts` (60 records). Topics: `content/topics/{ios-swift, android-kotlin, react-native, flutter, mobile-data-networking, mobile-testing-release, mobile-architecture, mobile-performance-security}.ts`. Question set: `content/questions/mobile.ts` (24 questions, 5 groups; not registered in `content/questions.ts`, which the orchestrator owns).

No human expert review has happened. Every recommendation and answer still needs qualified human review before release.

## Method

- **Videos and playlists:** `ytmeta.py` was run on every video and playlist; durations, upload dates and counts were copied from it. **A** = metadata verified (title, channel, duration, upload date, playable); **T** = topic verified from the description or chapter list. Per the LP4 addendum, no caption sampling (C) was attempted; start videos of consequential topics are listed at the end for the orchestrator's caption pass.
- **Web pages:** curl with a browser User-Agent and text extraction, counting the promised terms (**Content**). Apple Developer documentation and the Swift book are JavaScript-rendered; their content was read from the DocC JSON behind each page (`developer.apple.com/tutorials/data/...json`, `docs.swift.org/swift-book/data/...json`), which is the page's own data (**Content (JSON)**). Kotlin tour exercise widgets are rendered client-side and were not seen.
- **Candidate search:** YouTube search result pages (titles and channels only) were scraped for gaps, then ytmeta was run on plausible candidates. One WebSearch was used (droidcon talk date).
- **Reuse:** the four mobile candidates in `videos-systems-infra-frontend-data.md` section 18 and the four in `written-books-practice.md` "Mobile" were re-checked. No mobile URL existed elsewhere in `content/` (grep for developer.apple.com, developer.android.com, reactnative.dev, flutter.dev, mas.owasp, kotlinlang, hackingwithswift). No URL is defined twice across `content/library/`.
- **Currency checks (2026-11-28):** WWDC26 sessions exist (iOS 27, Xcode 27 named in session titles); React Native docs list 0.88 as latest, and the 0.82 release post says 0.82 is "the first React Native that runs entirely on the New Architecture"; reactnative.dev "Get Started" recommends a framework and names Expo; Flutter release notes list up to 3.50; Compose 1.10 and 1.11 are covered in "What's new in Jetpack Compose" (2026-06-13); Navigation 3 is documented at developer.android.com/guide/navigation/navigation-3; OWASP MASVS latest release v2.1.0 (2024-01-18), MASTG v2.0.0 (2026-06-30) per the GitHub releases API.
- **Account costs** (used in `mobile-testing-release` practiceNote): Apple Developer Program "99 USD per membership year" (developer.apple.com/programs/enroll/); a free Apple Account gives a Xcode "Personal Team" to run apps on a personal device, with 7-day provisioning and up to 3 devices (developer.apple.com/help/account/basics/about-your-developer-account); Google Play "US$25 one-time registration fee" (support.google.com/googleplay/android-developer/answer/6112435). Content.

## Evidence for scope

From `specialties-and-languages.md` (sample is tech-heavy and US-weighted): 106 mobile titles at 31 employers; mentions Kotlin 57%, SwiftUI/Compose 40%, Swift 39%, Java 22%, React Native/Flutter 15% (n=107). Entry is mostly via internships (5 intern titles) and generic new-grad SWE roles; median stated minimum 4 years. Distinct interview content noted there: app lifecycle, UI frameworks, concurrency on device, offline and sync, app size and performance, release and store process, mobile system design. No official employer mobile interview guidance was read; none is claimed.

Decisions: native Kotlin and Swift topics are the primary choice; React Native and Flutter are written as alternatives for a `choose` step because together they appear in about 15% of postings. Dart is covered inside `flutter`. Mobile accessibility is covered in two places: building accessible UI in `ios-swift` (Develop in Swift, "Add inclusive features") and `android-kotlin` (Compose accessibility video); testing it (VoiceOver, TalkBack, Accessibility Inspector, Accessibility Scanner, large text) in `mobile-testing-release`. The web `accessibility` topic is not reused for mobile.

## 1. ios-swift

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| wwdc24-swiftui-essentials | https://www.youtube.com/watch?v=HyQgpxX__-A | 24:16, 2024-06-10, Apple Developer; chapters Fundamentals of views (1:34), Built-in capability, Across all platforms, SDK interoperability | A, T |
| wwdc24-swift-tour | https://www.youtube.com/watch?v=boiLzazJ9j4 | 27:36, 2024-06-11; chapters Value types, Errors and optionals, Code organization, Classes, Protocols, Concurrency, Extensibility | A, T |
| wwdc25-embracing-swift-concurrency | https://www.youtube.com/watch?v=u2rYp8AMuSg | 28:01, 2025-06-09; chapters Single-threaded code, Asynchronous tasks, Interleaving, Concurrent functions, Nonisolated code, Sharing data, Value types, Actor-isolated types, Classes, Actors | A, T |
| apple-develop-in-swift | https://developer.apple.com/tutorials/develop-in-swift | Tutorial list includes New: Meet Xcode, Hello SwiftUI, Customize views with properties, Wrap-up: Buttons and state, Lists and text fields, Collect, model, and store data (SwiftData), Add functionality with Swift Testing, Add inclusive features, Investigate and fix a bug, Get your beta app ready for testing, Foundation Models chapter | Content (JSON). Current: includes Foundation Models and Swift Testing |
| swift-book-guided-tour | https://docs.swift.org/swift-book/documentation/the-swift-programming-language/guidedtour/ | Redirects to /latest/. optional 15, struct 12, protocol 16, closure 13, async 8 | Content (JSON) |
| apple-swiftui-scenephase | https://developer.apple.com/documentation/swiftui/scenephase | active, inactive, background described | Content (JSON) |
| apple-swiftui-tutorials | https://developer.apple.com/tutorials/swiftui | Chapters: Creating and combining views (40 min), Building lists and navigation (35 min), Handling user input, Drawing paths and shapes, Animating views, Composing complex interfaces, Working with UI controls, Interfacing with UIKit; total "4hr 25min" | Content (JSON). Age of the Landmarks code not dated on the page |
| hws-100-days-swiftui | https://www.hackingwithswift.com/100/swiftui | "This is a free collection of videos, tutorials, tests, and more"; Day 1 onward | Content. Site also sells books (sale banner); the 100 Days content is free |

Start: watch `wwdc24-swiftui-essentials` (official, short, the core model); read `apple-develop-in-swift` (official, current, covers almost every `know` item in order); practice `apple-swiftui-tutorials` (official projects for lists and navigation).
Not used: Stanford CS193p 2025 (L1 kCjDulwChRQ, 1:10:04, 2025-11-13, A/T). The course site says it "happened before iOS 26 and Xcode 26 were released"; it is also a university course, which CLAUDE.md says not to recommend as default preparation. WWDC24 "Catch up on accessibility in SwiftUI" (PHAA6nXTbdk, 21:19, A/T) was a candidate; Develop in Swift covers the entry-level accessibility item instead.

## 2. android-kotlin

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| android-state-in-compose | https://www.youtube.com/watch?v=PMMY23F0CFg | 43:45, 2022-05-11, Android Developers; description: state determines UI, recomposition, structuring composables, ViewModel | A, T. 2022, concepts unchanged |
| lackner-kotlin-crash-course-2025 | https://www.youtube.com/watch?v=dzUc9vrsldM | 3:11:50, 2025-03-19; chapters incl. Nullability (36:41), Lambda functions (1:52:25), Normal class & data class (2:07:33), Sealed interface & sealed class (2:35:24) | A, T. Description promotes paid courses; the video is free |
| android-compose-accessibility-2025 | https://www.youtube.com/watch?v=80qkStdDWXQ | 21:47, 2025-05-21; description: classifying composables, semantics, tools | A, T |
| android-basics-compose | https://developer.android.com/courses/android-basics-compose/course | 8 units read from the page: Unit 1 first app (10 h) … Unit 4 Navigation and app architecture (activity lifecycle, ViewModel, StateFlow and UDF, Navigation component, adaptive layouts), Unit 5 Connect to the internet (coroutines, Retrofit, Coil, repository, manual DI), Unit 6 Data persistence (SQL, Room, DataStore), Unit 7 WorkManager, Unit 8 Views and Compose; "Testing for Accessibility" item present | Content. Uses Navigation Compose, not Navigation 3 |
| android-activity-lifecycle | https://developer.android.com/guide/components/activities/activity-lifecycle | onCreate…onDestroy all present; configuration change 12; process death 3 | Content |
| android-coroutines | https://developer.android.com/kotlin/coroutines | viewModelScope 8, Dispatchers 6, main-safe 4, withContext 5 | Content |
| android-compose-tutorial | https://developer.android.com/develop/ui/compose/tutorial | composable 81, preview 113, LazyColumn 6, state 41, Material 73 | Content |

Start: watch `android-state-in-compose` (official explanation of the central Compose concept); read `android-basics-compose` (official, covers the whole list). No practice start (single item).
Not used: "Jetpack Compose basics | Workshop" (qvDo0SKR8-k, 39:55, 2021-05-24, A/T) because it targets Android Studio Arctic Fox; "Thinking in Compose" (2020); Philipp Lackner's 2023 Compose crash course (6_wK_Ud8--0, 48:27) because the official state video and course cover it. "Kotlin Coroutines: Full 4-Hour Course" (Kotlin by JetBrains, 2kkvXR-J45E, 3:57:22, 2026-11-18, A/T with chapters) is a strong optional depth resource; not added to keep the list short.

## 3. react-native

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| traversy-react-native-2026 | https://www.youtube.com/watch?v=XCifkDC0yXA | 1:38:36, 2026-04-15; chapters What Is React Native, How It Works (4:15), What Is Expo, Expo Account & EAS CLI, Native Components, Styling, Screen Stack, Expo Router & Screens, Tabs | A, T. Description has an Expo referral link; we link the YouTube URL only. Uses a free Expo account for EAS |
| expo-router-layouts | https://www.youtube.com/watch?v=Yh6Qlg2CYwQ | 12:54, 2025-04-14, Expo; chapters App folder, Index route, Navigators and redirects, Layout files | A, T |
| appjs-rn-under-the-hood | https://www.youtube.com/watch?v=oLmGInjKU2U | 21:19, 2024-07-04, Software Mansion (App.js Conf 2024), Phillip Pan; description: JSI internals | A, T |
| rn-082-new-architecture | https://reactnative.dev/blog/2025/10/08/react-native-0.82 | "the first React Native that runs entirely on the New Architecture"; recalls 0.76 made it default | Content |
| rn-turbo-native-modules | https://reactnative.dev/docs/turbo-native-modules-introduction | Turbo Native Module 9, Codegen 28, spec 41 | Content |
| rn-performance | https://reactnative.dev/docs/performance | JS thread 5, UI thread 5, fps 6 | Content |
| expo-tutorial | https://docs.expo.dev/tutorial/introduction/ | Topics: default TypeScript template, native tabs from Expo Router, flexbox, Expo UI buttons, image picker, bottom sheet with FlatList, gestures, screenshot, splash screen and icon; "up to two hours" | Content |

Start: watch `traversy-react-native-2026` (current, covers Expo, routing and how React Native works in one build); practice `expo-tutorial` (official, current). No read start.
Not used: reactnative.dev "About the New Architecture" page still says the team is "working to make this the default", which is outdated after 0.82, so the 0.82 post is linked instead. Expo's "Universal App Tutorial Series" playlist (PLsXDmrmFV_AT6I9knFlpzP61_appiRTNP, 9 videos, part 1 2024-10-10) predates the current written tutorial (native tabs, Expo UI), so it would not match. React Conf 2025 React Native Keynote (NiYwlvXsBKw, 55:13) has no chapters or topic description. Gap closed versus LP2: a current walkthrough now exists, but it is a creator channel, not official.

## 4. flutter

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| flutter-get-started-playlist | https://www.youtube.com/playlist?list=PLjxrf2q8roU2bqkohF-r9TNmo8HWSu0TG | "Get started with Flutter and Dart", Flutter, 8 videos; part 1 2kjp9yAKpT4 (3:18, 2026-02-03, 7 chapters), part 4 sE1M2EayFes (2:36, 2026-02-11), part 8 Gzz8FwSlsUg "Stateful widgets in Flutter" (3:34, 2026-04-08, chapters initState, setState, dispose) | A, T |
| flutter-three-trees | https://www.youtube.com/watch?v=xiW3ahr4CRU | 7:40, 2025-04-30; chapters What is a widget, Stateless vs Stateful, Element tree, Render tree | A, T |
| flutter-learning-pathway | https://docs.flutter.dev/learn/pathway | 18 steps: install, Dart tutorial, create app, widget fundamentals, layout, DevTools, user input, stateful widgets, implicit animations, state management project, HTTP requests, ChangeNotifier, ListenableBuilder, adaptive layouts, scrolling, stack-based navigation, How Flutter works. The playlist's own "start here" link (goo.gle/3NUgYSg) redirects here | Content |
| dart-language-tour | https://dart.dev/language | null safety 7, async 20, class 41 | Content |
| flutter-architecture-guide | https://docs.flutter.dev/app-architecture/guide | MVVM 9, view model 43, repository 11, services 16 | Content |
| flutter-first-app-codelab | https://codelabs.developers.google.com/codelabs/flutter-codelab-first | stateless 14, Provider 11, ChangeNotifier 13 | Content. Update date not found on the page |

Start: watch `flutter-get-started-playlist`; read `flutter-learning-pathway` (they are the official paired route).

## 5. mobile-data-networking

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| mad-skills-data-layer | https://www.youtube.com/watch?v=r5AseKQh2ZE | 7:29, 2022-03-16; description: repositories, data sources, immutability, error handling, threading, testing | A, T |
| android-offline-first-video | https://www.youtube.com/watch?v=jaZ2gLMGUsM | 5:59, 2022-10-24; description: modeling, data access, synchronization, conflict resolution | A, T |
| wwdc23-meet-swiftdata | https://www.youtube.com/watch?v=Y7FLskzCTGE | 8:52, uploaded 2024-03-26 (WWDC23 session); chapters model macro, working with data, SwiftUI | A, T |
| android-offline-first | https://developer.android.com/topic/architecture/data-layer/offline-first | sync 75, conflict 12, WorkManager 12, exponential backoff and "last write wins" sections read | Content |
| android-data-storage | https://developer.android.com/training/data-storage | app-specific 13, preferences 6, database 14 | Content |
| apple-codable | https://developer.apple.com/documentation/foundation/encoding-and-decoding-custom-types | Codable 21, CodingKeys 4, JSON 11 | Content (JSON) |
| android-basics-compose (reused) | see 2 | Units 5 and 6 | Content |
| flutter-fetch-data | https://docs.flutter.dev/cookbook/networking/fetch-data | http 35, Future 28, fromJson 5 | Content |

Start: read `android-offline-first` (most complete offline-first explanation found on any platform, platform-neutral ideas). No watch start (three short complementary videos).
Limitation: no single Apple page on offline-first or sync was found; the iOS route is SwiftData plus the shared concepts.

## 6. mobile-testing-release

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| android-testing-strategies | https://www.youtube.com/watch?v=qeFWCYc7u3E | 8:24, 2025-05-05; chapters Why do we test, Testing strategies, Scope vs Size, Categories | A, T |
| wwdc24-meet-swift-testing | https://www.youtube.com/watch?v=WFnkNcvLnCI | 23:58, 2024-06-10; chapters @Test, #expect and #require, Traits, @Suite, arguments, Swift Testing and XCTest (17:35) | A, T |
| android-compose-testing | https://developer.android.com/develop/ui/compose/testing | createComposeRule 3, onNodeWithText 2, semantics 5 | Content |
| apple-distributing-app | https://developer.apple.com/documentation/xcode/distributing-your-app-for-beta-testing-and-releases | TestFlight 20, App Store Connect 18, archive 23, signing 12 | Content (JSON) |
| play-prepare-rollout | https://support.google.com/googleplay/android-developer/answer/9859348 | internal 9, closed 11, open 11, staged 5, rollout 10, app signing 4 | Content |
| android-accessibility-testing | https://developer.android.com/guide/topics/ui/accessibility/testing | TalkBack 24, Switch Access 25, Accessibility Scanner 5 | Content |
| apple-accessibility-testing | https://developer.apple.com/documentation/accessibility/performing-accessibility-testing-for-your-app | VoiceOver 23, Voice Control 23, audit 4, Accessibility Inspector 1, larger text 1 | Content (JSON) |
| firebase-crashlytics | https://firebase.google.com/docs/crashlytics | crash 44, iOS 20, Android 32, Flutter 11, alert 11, stack trace 5 | Content. Using the service needs a free Firebase project |

Start: watch `android-testing-strategies` (short, platform-neutral strategy). No read or practice start (platform-specific alternatives).
Gaps stated in `howToUse`: XCTest UI testing, Maestro and Detox are named but not linked (Maestro docs home and Detox getting-started returned 200 but were not added, to keep one route per platform).

## 7. mobile-architecture

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| mad-skills-ui-layer | https://www.youtube.com/watch?v=p9VR8KbmzEE | 8:03, 2022-03-22; description: UI state representation, production and consumption, UDF | A, T |
| wwdc23-discover-observation | https://www.youtube.com/watch?v=W6FF70H_GwI | 12:51, uploaded 2024-05-10 (WWDC23 session); description: Observable macro, migrating from ObservableObject | A, T |
| wwdc25-explore-concurrency-swiftui | https://www.youtube.com/watch?v=Ttxz8bVvX3s | 24:55, 2025-06-09; description: main actor by default, offloading work, managing async tasks | A, T |
| lackner-mobile-system-design | https://www.youtube.com/watch?v=OP6JHa21We8 | 37:01, 2026-05-03; description: parts of a mobile system design and what counts in interviews | A, T (no chapters). Creator channel that sells courses |
| android-app-architecture | https://developer.android.com/topic/architecture | UI layer 9, data layer 11, domain layer 10, unidirectional 4, single source of truth 3, dependency injection 8 | Content |
| weeebox-mobile-system-design | https://github.com/weeeBox/mobile-system-design | README headings: requirements, high-level diagram, feed deep dive, client library design, API design (REST, GraphQL, WebSocket, gRPC, MQTT), pagination, data storage. Owner name Alex Lementuev (GitHub API); last push 2026-01-07 | Content |
| android-modularization | https://developer.android.com/topic/modularization | build time 3, encapsulation 3 | Content |
| nowinandroid | https://github.com/android/nowinandroid | README: architecture 6, modularization 4, Compose 16; not archived, pushed 2026-11-29 | Content |

Start: read `android-app-architecture` (official and the most complete statement of the layered UDF approach; principles transfer). No watch start (four videos, four distinct concepts, which is why the list exceeds three).
Not used: Navigation 3 overview (6L6GfvlmKj8, 25:12, 2025-12-01, A/T, chapters incl. multi-module navigation) — navigation architecture was dropped from `know` to keep the topic focused; Andrey Tech mobile system design videos (promotional for paid mentoring); MAD Skills domain layer.

## 8. mobile-performance-security

| Resource (id) | URL | Verified | Level / result |
|---|---|---|---|
| wwdc26-instruments-responsiveness | https://www.youtube.com/watch?v=uFExeZgEvI0 | 26:43, 2026-06-08; chapters Diagnostic flow, Sampling data visualization, Execution contention, System blocking; description names Swift Concurrency instrument, Time Profiler, System Trace | A, T |
| wwdc24-analyze-heap-memory | https://www.youtube.com/watch?v=X_JYRz-Hd0o | 33:03, 2024-06-13; chapters incl. memory graph debugger (16:00), Resolving leaks of Swift closure contexts (21:54), weak and unowned (26:51) | A, T |
| android-memory-performant-apps | https://www.youtube.com/watch?v=fOXJR5qLq54 | 23:22, 2026-05-21; description: R8 code shrinking, bitmap optimization, ProfilingManager triggers for OOMs | A, T |
| droidcon-masvs-holguera | https://www.youtube.com/watch?v=NxRdG0XXPAQ | 20:59, uploaded 2026-04-07 to "The droidCon Archive"; speaker Carlos Holguera (OWASP MAS project leader per owasp.org/mas); description introduces OWASP MASVS | A, T. Original talk date not found (one WebSearch); the title uses the former name MSTG, so it likely predates MASVS v2 (2023). Inference, not verified |
| owasp-masvs | https://mas.owasp.org/MASVS/ | MASVS-STORAGE, CRYPTO, AUTH, NETWORK, PLATFORM, CODE, RESILIENCE, PRIVACY all present; latest release v2.1.0 | Content |
| android-launch-time | https://developer.android.com/topic/performance/issues/launch-time | cold start 11, warm 5, hot 8, TTID 19, TTFD 18, baseline 8, reportFullyDrawn 16 | Content |
| android-anrs | https://developer.android.com/topic/performance/issues/anr | "If your app has not responded to an input event … within 5 seconds" | Content |
| owasp-mastg | https://mas.owasp.org/MASTG/ | Keychain 6, Keystore 4, pinning 12; v2.0.0 | Content |
| owasp-mas-crackmes | https://mas.owasp.org/crackmes/ | UnCrackable apps for Android and iOS | Content. Built for practice; legal to use |

Start: read `owasp-masvs` (the standard; defines the security scope). No watch start because the four videos cover separate areas; the security video is optional.
Gaps: no current official Apple or Google video introducing mobile app security was found (Android "Safeguarding user security on Android", 2024, is about Play Integrity and scams). iOS app size and battery are not covered.

## Question set: `mobile` (24 questions)

Groups: Platform fundamentals (7), UI & state (5), Data & networking (4), Architecture & performance (4), Security, testing & release (4). Platform-specific questions are labelled "Android:", "iOS:", "Kotlin:", "Swift:", "Compose:" or "SwiftUI:" in the question text. No employer is said to ask any question. Grep found no overlapping questions in `content/questions/*.ts` (the testing-pyramid question in testing-debugging is general; the mobile testing question is device-specific).

Sources (all fetched and checked for the supporting text): Android activity lifecycle; Save UI states (table: ViewModel survives configuration change but not process death; saved state survives both); Apple ScenePhase; Apple Improving app responsiveness (100 ms discrete interaction, 8 or 17 ms per frame); Android ANRs (5 seconds input); Kotlin coroutines on Android; Swift book Concurrency; Flutter architectural overview; Compose lifecycle; Compose state; Apple Managing model data; Android UI layer; Compose lazy lists ("By default, each item's state is keyed against the position"); Android offline-first (backoff, last write wins); Android data storage overview; Android Read network state; Apple Registering your app with APNs; Android Guide to app architecture; Android App startup time; Swift book ARC; weeeBox mobile system design (repository, not vendor docs; used for the design scenario only); Android Keystore ("preventing the extraction of the key material"); Android Network security configuration (pin-set expiration and backup pin); Android testing fundamentals; Play Console Prepare and roll out a release. The App Store "phased release" mentioned in one answer is not covered by that answer's Play source.

Scenario questions: one code review (Swift timer retain cycle), one troubleshooting (slow startup), one flaky-network troubleshooting, one mobile system design (feed client).

## Start videos of consequential topics (for the orchestrator's caption pass)

- Concurrency: `wwdc25-embracing-swift-concurrency` (u2rYp8AMuSg) in ios-swift; `wwdc25-explore-concurrency-swiftui` (Ttxz8bVvX3s) in mobile-architecture. Neither is a `start` pick, but both carry the concurrency claims.
- Security: `droidcon-masvs-holguera` (NxRdG0XXPAQ), the only security video (not a `start` pick).
- Production reliability (crashes, responsiveness): `wwdc26-instruments-responsiveness` (uFExeZgEvI0).

## Limitations

- All videos are A/T only; no captions were sampled.
- Apple docs were checked through their JSON data, not rendered pages.
- Several official Android videos date from 2020–2022 (state, data layer, UI layer, offline-first); their concepts match current docs, but UI in the videos is older.
- The posting sample is tech-heavy and US-weighted; the React Native/Flutter share (15%) is combined and not split.
