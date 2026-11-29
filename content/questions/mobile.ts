import type { Question } from "../types";

const questions: Question[] = [
  {
    group: "Platform fundamentals",
    question: "Android: walk through the activity lifecycle. What happens when the user rotates the device?",
    answer: "An activity moves through onCreate, onStart and onResume as it becomes visible and interactive, then onPause, onStop and onDestroy as it leaves. By default a configuration change such as rotation, a language change or resizing destroys and recreates the activity, so anything held only in the activity is lost. Keep screen state in a ViewModel, which survives configuration changes, and save small pieces of UI state with rememberSaveable or SavedStateHandle so they also survive the system killing the process in the background.",
    followUps: ["What is the difference between onPause and onStop?", "How would you test that your screen survives process death?"],
    source: { title: "Android Developers — The activity lifecycle", url: "https://developer.android.com/guide/components/activities/activity-lifecycle" },
  },
  {
    group: "Platform fundamentals",
    question: "Android: what is process death, and which state survives it?",
    answer: "When your app is in the background, the system can kill its process to reclaim memory. When the user returns, Android recreates the activity, and the user expects to find the screen as they left it. ViewModel state survives configuration changes but not process death. Saved instance state (SavedStateHandle in a ViewModel, rememberSaveable in Compose) survives both but should hold only small, simple values such as an ID or a search query. It is restored only after a system-initiated kill: if the user dismisses the screen (back, or swiping the app away from Recents), it is cleared. Anything larger or important belongs in persistent storage such as Room or DataStore.",
    followUps: ["Why not put a whole list of items in saved state?"],
    source: { title: "Android Developers — Save UI states", url: "https://developer.android.com/topic/libraries/architecture/saving-states" },
  },
  {
    group: "Platform fundamentals",
    question: "iOS: describe the app lifecycle in a SwiftUI app.",
    answer: "A SwiftUI app declares an App with one or more scenes. Each scene reports a phase through the scenePhase environment value: active (in the foreground and receiving events), inactive (visible but not receiving events, for example during the app switcher) and background (not visible). Typical work: refresh data when the scene becomes active, pause timers or media when it becomes inactive, and save state promptly when it moves to the background, because the system can suspend the app and later terminate it without further notice.",
    code: `@Environment(\\.scenePhase) private var scenePhase

.onChange(of: scenePhase) { _, phase in
    if phase == .background { store.save() }
}`,
    followUps: ["How does this map to UIKit's scene delegate callbacks?"],
    source: { title: "Apple Developer Documentation — ScenePhase", url: "https://developer.apple.com/documentation/swiftui/scenephase" },
  },
  {
    group: "Platform fundamentals",
    question: "Why must UI work happen on the main thread, and how do you keep the app responsive?",
    answer: "Both iOS and Android update the UI and handle input on one main thread, so slow work there freezes the app. Apple's guidance is to keep main-thread work for a discrete interaction under about 100 ms and frame work within one display refresh (about 8 or 17 ms); longer delays are visible as hangs. On Android, no response to input within 5 seconds triggers an ANR (Application Not Responding). Move network, disk and heavy computation off the main thread with Swift concurrency or Kotlin coroutines (for example withContext(Dispatchers.IO)), then return to the main thread only to update the UI.",
    followUps: ["How would you find what is blocking the main thread?"],
    source: { title: "Apple Developer Documentation — Improving app responsiveness", url: "https://developer.apple.com/documentation/xcode/improving-app-responsiveness" },
  },
  {
    group: "Platform fundamentals",
    question: "Kotlin: what are suspend functions and structured concurrency, and how do you use them in an Android ViewModel?",
    answer: "A suspend function can pause without blocking its thread, for example while waiting for a network response, and resume later. Coroutines run in a scope; with structured concurrency, child coroutines belong to their parent scope, so cancelling the scope cancels all of them and errors propagate to the parent. In a ViewModel, launch work in viewModelScope, which is cancelled when the ViewModel is cleared, so requests stop when the user leaves the screen. Make suspend functions main-safe by switching to Dispatchers.IO or Dispatchers.Default inside them with withContext.",
    code: `fun refresh() = viewModelScope.launch {
    _uiState.value = UiState.Loading
    _uiState.value = try {
        UiState.Success(repository.loadNews()) // main-safe suspend function
    } catch (e: IOException) {
        UiState.Error
    }
}`,
    followUps: ["What happens to a coroutine launched in GlobalScope when the screen closes?"],
    source: { title: "Android Developers — Kotlin coroutines on Android", url: "https://developer.android.com/kotlin/coroutines" },
  },
  {
    group: "Platform fundamentals",
    question: "Swift: what do async/await, actors, @MainActor and Sendable do?",
    answer: "async/await lets a function suspend while it waits, for example for a network call, without blocking a thread. An actor protects its mutable state by letting only one task access it at a time, so callers from outside must await. Actors are reentrant: at an await inside an actor method other calls can run, so re-check state after each await. @MainActor is a global actor for the main thread: types and functions marked with it, such as SwiftUI views and UI models, always run there. Sendable marks values that are safe to pass between concurrency domains. In the Swift 6 language mode the compiler checks these rules and reports possible data races as errors.",
    followUps: ["Why are value types usually easy to make Sendable?"],
    source: { title: "The Swift Programming Language — Concurrency", url: "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/concurrency/" },
  },
  {
    group: "Platform fundamentals",
    question: "Native (Swift, Kotlin) or cross-platform (React Native, Flutter): how would you choose?",
    answer: "Cross-platform frameworks share most code across iOS and Android: React Native renders native platform views from React and JavaScript or TypeScript, while Flutter draws its own widgets with its rendering engine from Dart. They suit teams that want one codebase and already have the skills. Native development gives the fullest, earliest access to platform APIs and platform UI and avoids a framework layer when debugging performance. Both cross-platform options can call native code when needed. Decide from the team's skills, how much platform-specific functionality the app needs, performance requirements and long-term maintenance, not from general claims.",
    followUps: ["What kind of feature would push you to write native code inside a cross-platform app?"],
    source: { title: "Flutter — Architectural overview", url: "https://docs.flutter.dev/resources/architectural-overview" },
  },
  {
    group: "UI & state",
    question: "How does declarative UI (SwiftUI, Jetpack Compose) update the screen when data changes?",
    answer: "You describe the UI as a function of state instead of changing views by hand. When state that a view or composable reads changes, the framework runs that code again (recomposition in Compose, re-evaluating the view body in SwiftUI) and applies only the differences to the screen. So the code must be fast and free of side effects, because it can run as often as every frame or be skipped entirely. Work such as network calls belongs in effects or view models, not in the UI function itself.",
    followUps: ["Where should you start a network request in Compose, and where in SwiftUI?"],
    source: { title: "Android Developers — Thinking in Compose", url: "https://developer.android.com/develop/ui/compose/mental-model" },
  },
  {
    group: "UI & state",
    question: "Compose: when do you use remember, rememberSaveable or a ViewModel?",
    answer: "remember keeps a value across recompositions but loses it on configuration change. rememberSaveable also survives configuration changes and process death by saving to the saved instance state, so it suits small UI element state such as text in a field or whether a section is expanded. A ViewModel holds screen state and business logic, survives configuration changes and outlives individual composables, so it suits data loaded from a repository. A common pattern: the ViewModel exposes a StateFlow of UI state, and composables collect it and hoist small UI state with remember or rememberSaveable.",
    followUps: ["What is state hoisting, and why does it make composables easier to test?"],
    source: { title: "Android Developers — State and Jetpack Compose", url: "https://developer.android.com/develop/ui/compose/state" },
  },
  {
    group: "UI & state",
    question: "SwiftUI: explain @State, @Binding and @Observable.",
    answer: "@State is private storage owned by a view for simple values, such as whether a sheet is showing; SwiftUI keeps it across view updates. @Binding gives a child view read and write access to state owned by someone else, without copying it. @Observable is a macro for model classes: views that read its properties update automatically when those properties change, and only those views. A view that creates a model stores it in @State so it is not recreated on each update. Pass observable models down directly or through the environment, and use @Bindable when a view needs bindings to a model's properties.",
    code: `@Observable final class Cart { var items: [Item] = [] }

struct QuantityStepper: View {
    @Binding var quantity: Int
    var body: some View { Stepper("Qty \\(quantity)", value: $quantity) }
}`,
    followUps: ["How does @Observable differ from the older ObservableObject and @Published?"],
    source: { title: "Apple Developer Documentation — Managing model data in your app", url: "https://developer.apple.com/documentation/swiftui/managing-model-data-in-your-app" },
  },
  {
    group: "UI & state",
    question: "What is unidirectional data flow, and why do mobile architectures recommend it?",
    answer: "State flows down from a state holder (a ViewModel or model) to the UI, and events such as taps flow up from the UI to the state holder, which updates the state. The UI never changes the state directly. This gives one source of truth for each screen, makes UI a predictable function of state, and makes state holders easy to unit test without the UI. Android's architecture guide recommends exposing UI state as an immutable object, for example a data class in a StateFlow.",
    followUps: ["How would you handle a one-off event such as showing a message?"],
    source: { title: "Android Developers — UI layer", url: "https://developer.android.com/topic/architecture/ui-layer" },
  },
  {
    group: "UI & state",
    question: "Why do items in a lazy list need stable keys or identifiers?",
    answer: "Lazy lists (LazyColumn in Compose, List and ForEach in SwiftUI) reuse and rearrange item content as the data changes. By default Compose tracks items by position, so inserting or removing an item can attach remembered state, such as a checkbox or scroll position, to the wrong item and do extra work. Giving each item a stable, unique key (Compose's key parameter, SwiftUI's Identifiable id) lets the framework match items correctly when they move. Do not use the array index or a random value as the ID.",
    code: `LazyColumn {
    items(messages, key = { it.id }) { message -> MessageRow(message) }
}`,
    followUps: ["What goes wrong if you use the array index as a SwiftUI id?"],
    source: { title: "Android Developers — Lazy lists and lazy grids", url: "https://developer.android.com/develop/ui/compose/lists" },
  },
  {
    group: "Data & networking",
    question: "How would you make an app work offline?",
    answer: "Make the local database the single source of truth: the UI always reads from it through a repository, and the network only updates it. On launch, show the stored data immediately, then refresh in the background. For writes, save locally first, queue the change and sync it when the network returns, retrying with exponential backoff: WorkManager on Android; on iOS, a background task (BGTaskScheduler) or a background URLSession transfer, which the system schedules when it chooses. Decide how to resolve conflicts when the same data changed on the server and the device; last write wins is a common default, but device clocks drift, so prefer server-assigned timestamps or version numbers. Show users what is still pending or stale.",
    followUps: ["What would you do if two devices edit the same note offline?", "Which data should never be cached?"],
    source: { title: "Android Developers — Build an offline-first app", url: "https://developer.android.com/topic/architecture/data-layer/offline-first" },
  },
  {
    group: "Data & networking",
    question: "Where would you store an auth token, user settings, a list of 10,000 records and downloaded images?",
    answer: "Auth tokens and other secrets go in the platform's secure storage: Keychain on iOS, or data encrypted with a key held in the Android Keystore. Small settings go in key-value storage: UserDefaults on iOS, DataStore on Android. Structured records that you query go in a database: SwiftData or Core Data on iOS, Room on Android, or SQLite directly. Downloaded images go in app-specific files or a cache directory, which the system may clear, usually managed by an image-loading library. Avoid plain preferences for secrets and avoid shared storage for private data.",
    followUps: ["What happens to cached files when the device runs low on storage?"],
    source: { title: "Android Developers — Data and file storage overview", url: "https://developer.android.com/training/data-storage" },
  },
  {
    group: "Data & networking",
    question: "Users report the app is unreliable on poor mobile networks. What would you check and change?",
    answer: "Reproduce it with a slow or lossy network profile. Then check: reasonable timeouts on every request; retries with exponential backoff only for errors worth retrying, and only for requests that are safe to repeat (make writes idempotent, for example with an idempotency key); cancelling requests when the user leaves a screen; showing cached data with loading and error states instead of blank screens; smaller payloads and pagination; and listening to connectivity changes to resume work, rather than only checking reachability once. On metered connections, defer large downloads.",
    followUps: ["Why can a retried POST create duplicate orders?"],
    source: { title: "Android Developers — Read network state", url: "https://developer.android.com/develop/connectivity/network-ops/reading-network-state" },
  },
  {
    group: "Data & networking",
    question: "How do push notifications work on iOS and Android?",
    answer: "The app registers with the platform push service, Apple Push Notification service (APNs) on iOS or Firebase Cloud Messaging (FCM) on Android, and receives a device token. The app sends that token to your server. To notify a user, your server sends a request to APNs or FCM with the token and the payload, and the service delivers it to the device. Users must grant permission to show notifications (on iOS, and on Android 13 and later). Tokens can change, so send updates to the server, and never rely on delivery being guaranteed or immediate.",
    followUps: ["What is the difference between a visible notification and a background data message?"],
    source: { title: "Apple Developer Documentation — Registering your app with APNs", url: "https://developer.apple.com/documentation/usernotifications/registering-your-app-with-apns" },
  },
  {
    group: "Architecture & performance",
    question: "How would you structure a feature screen, such as a news list, in a production mobile app?",
    answer: "Use layers. The UI layer has the screen and a state holder (a ViewModel or observable model) that exposes immutable UI state and receives user events. The data layer has a repository that is the single entry point for news, combining a remote data source (the API client) and a local one (the database), and deciding which is the source of truth. Add a domain layer (use cases) only when logic is reused or complex. Provide dependencies through constructors, or a framework such as Hilt, so each layer can be tested with fakes.",
    followUps: ["What would you unit test in this design?", "When is a domain layer worth it?"],
    source: { title: "Android Developers — Guide to app architecture", url: "https://developer.android.com/topic/architecture" },
  },
  {
    group: "Architecture & performance",
    question: "The app takes several seconds to start. How do you investigate?",
    answer: "Measure first, on a release build and a real mid-range device. Distinguish cold starts (process created from scratch), warm starts and hot starts, and track time to initial display and time to full display. Profile startup to see what runs before the first frame: on Android, Application.onCreate and content providers are common culprits; on iOS, use Instruments' launch profiling. Then defer or lazily initialize anything not needed for the first screen (analytics, SDKs, large reads), move disk and network work off the main thread, show cached content first and, on Android, add Baseline Profiles. Verify each change with the same measurement.",
    followUps: ["Why measure on a release build rather than a debug build?"],
    source: { title: "Android Developers — App startup time", url: "https://developer.android.com/topic/performance/issues/launch-time" },
  },
  {
    group: "Architecture & performance",
    question: "Review this Swift code. Why might the view controller never be deallocated?",
    answer: "The view controller strongly owns the timer, and the timer's closure strongly captures self, so they keep each other alive: a strong reference cycle. The run loop also retains a scheduled timer, so the closure keeps self alive until the timer is invalidated. ARC frees an object only when no strong references remain, so the controller leaks even after it leaves the screen, and the timer keeps firing. Capture self weakly in the closure ([weak self]) and invalidate the timer when it is no longer needed. Use unowned only when the captured object is guaranteed to outlive the closure. Xcode's memory graph debugger shows such cycles. In the Swift 6 language mode this snippet also fails to compile, because the timer's closure is not main-actor isolated; a Task loop cancelled when the screen disappears avoids both problems.",
    code: `final class FeedViewController: UIViewController {
    var timer: Timer?
    override func viewDidLoad() {
        super.viewDidLoad()
        timer = Timer.scheduledTimer(withTimeInterval: 5, repeats: true) { _ in
            self.reload()   // strong capture of self
        }
    }
    func reload() { /* ... */ }
}`,
    followUps: ["How would you find leaks like this in a large app?"],
    source: { title: "The Swift Programming Language — Automatic Reference Counting", url: "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/automaticreferencecounting/" },
  },
  {
    group: "Architecture & performance",
    question: "Design the client side of a social feed app (mobile system design).",
    answer: "Clarify scope first: which screens (feed, post detail, create post), offline needs, real-time updates, scale and which platforms. Sketch the client components: UI with a state holder, a repository, an API client, a local database as the source of truth, an image loader with memory and disk caches, and background sync. Choose the API: REST or GraphQL with cursor-based pagination, which stays correct when new posts arrive; push notifications or a socket for updates. Cover how new posts are created offline and retried, prefetching the next page, image sizes for slow networks, and what you would measure. State trade-offs rather than naming libraries.",
    followUps: ["Why is cursor pagination better than offset pagination for a feed?", "How would you handle a post that fails to upload?"],
    source: { title: "A Simple Framework For Mobile System Design Interviews (weeeBox)", url: "https://github.com/weeeBox/mobile-system-design" },
  },
  {
    group: "Security, testing & release",
    question: "How do you store secrets and tokens securely in a mobile app?",
    answer: "Store user tokens in the platform's protected storage: the Keychain on iOS, with an accessibility class such as kSecAttrAccessibleWhenUnlockedThisDeviceOnly, or on Android encrypt them with a key kept in the Android Keystore, whose key material cannot be extracted from the app process. Never store them in plain preferences, logs or files. Do not ship API secrets in the app at all: anything in the binary can be extracted by decompiling it, so keep secrets on your server and have the app call your backend. Prefer short-lived access tokens with refresh tokens, and clear them on logout. OWASP MASVS-STORAGE and MASVS-CRYPTO list the controls to check.",
    followUps: ["If a third-party API needs a key, how can the app use it without shipping the key?"],
    source: { title: "Android Developers — Android Keystore system", url: "https://developer.android.com/privacy-and-security/keystore" },
  },
  {
    group: "Security, testing & release",
    question: "What is certificate pinning, and what are its risks?",
    answer: "Normally an app trusts any valid certificate signed by a trusted certificate authority. Pinning restricts the app to specific certificates or public keys for your servers, which protects against a mis-issued or rogue certificate. The risk is availability: if the server's certificate or key changes and the app does not have the new pin, the app cannot connect until users install an update. Mitigate it by pinning public keys rather than leaf certificates, including backup pins and planning rotation. Both platforms support declarative pins: Android's network security configuration and, on iOS, NSPinnedDomains in Info.plist. Android pin sets can have an expiry date, which avoids lock-out, but after it pinning is no longer enforced. Pinning does not stop someone analysing their own device's traffic on a rooted or jailbroken phone.",
    followUps: ["When would you decide not to pin?"],
    source: { title: "Android Developers — Network security configuration", url: "https://developer.android.com/privacy-and-security/security-config" },
  },
  {
    group: "Security, testing & release",
    question: "How would you test a mobile app?",
    answer: "Most tests should be fast local unit tests of view models, repositories and other logic, using fakes for the network and database (JUnit on Android, Swift Testing or XCTest on iOS). Add UI tests for key flows, run on emulators, simulators or devices (Compose testing, XCTest UI tests, or cross-platform tools such as Maestro or Detox); keep them few, because they are slower and more prone to flakiness. Cover the configurations that matter for your users: screen sizes, OS versions, dark mode, large text and rotation. Check accessibility with VoiceOver or TalkBack. Run tests in CI on every change.",
    followUps: ["How would you make a flaky UI test reliable?"],
    source: { title: "Android Developers — Fundamentals of testing Android apps", url: "https://developer.android.com/training/testing/fundamentals" },
  },
  {
    group: "Security, testing & release",
    question: "Walk me through releasing an update safely to the app stores.",
    answer: "Build a signed release: on Android, sign with your upload key and let Play App Signing sign for distribution; on iOS, archive in Xcode with a distribution certificate. Test it with real users first through TestFlight or Play's internal and closed testing tracks. Release gradually: a staged rollout on Google Play, or phased release on the App Store (it limits only automatic updates; anyone can still download the new version manually), while you watch crash rates and key metrics, and halt the rollout if they regress. Because old versions stay installed for months and store review takes time, keep the server API backward compatible and put risky features behind remote flags.",
    followUps: ["What would you do if the new version crashes for 2% of users?"],
    source: { title: "Play Console Help — Prepare and roll out a release", url: "https://support.google.com/googleplay/android-developer/answer/9859348" },
  },
];

export default questions;
