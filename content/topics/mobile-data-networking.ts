import type { Topic } from "../types";

const topic: Topic = {
  slug: "mobile-data-networking",
  title: "Mobile data and networking",
  summary: "Calling APIs, decoding JSON, storing data on the device, caching and working offline on mobile.",
  why: "Almost every mobile app loads data from a server and has to keep working on slow or missing networks. How you store, cache and sync data shapes the user experience and is a common interview and system design topic.",
  know: [
    "Calling REST APIs off the main thread: URLSession, Retrofit, fetch or Dart's http package",
    "Decoding JSON into typed models and handling missing or unexpected fields",
    "Choosing local storage: key-value (UserDefaults, DataStore), databases (SwiftData or Core Data, Room, SQLite) and files",
    "A repository with the local database as the single source of truth",
    "Offline-first: read locally, queue writes, sync in the background (WorkManager on Android; system-scheduled background tasks on iOS) and resolve conflicts",
    "Poor networks: timeouts, retries with exponential backoff and checking connectivity and metered networks",
    "Loading and caching images and showing loading and error states",
  ],
  watch: ["mad-skills-data-layer", "android-offline-first-video", "wwdc23-meet-swiftdata"],
  read: ["android-offline-first", "apple-background-strategies", "android-data-storage", "apple-codable"],
  practice: ["android-basics-compose", "flutter-fetch-data"],
  start: { read: "android-offline-first" },
  howToUse: "The offline-first guide covers the repository, sync, backoff and conflicts; the patterns apply on every platform, but iOS has no WorkManager: Apple's background strategies page explains how the system schedules background work, so sync also when the app opens; the videos introduce the same ideas plus SwiftData. For practice, use units 5 and 6 of Android Basics with Compose (Retrofit, image loading with Coil, Room and DataStore) or the Flutter worked example. Keep secrets out of plain storage: see Mobile performance and security.",
  practiceNote: "Make your app usable offline: cache the last response in a local database, show it instantly on launch and refresh it in the background.",
  interview: [
    { title: "Mobile: Data & networking", href: "/questions/mobile?group=Data+%26+networking", detail: "Offline-first, storage choices, flaky networks and push notifications." },
    { title: "Networking & HTTP", href: "/questions/networking", detail: "HTTP, TLS and what happens on a request." },
    { title: "APIs: API design", href: "/questions/apis?group=API+design", detail: "Pagination, idempotency and versioning from the client side." },
  ],
  checked: "2026-11-28",
};

export default topic;
