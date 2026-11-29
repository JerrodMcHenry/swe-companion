import type { Topic } from "../types";

const topic: Topic = {
  slug: "mobile-performance-security",
  title: "Mobile performance and security",
  summary: "Profiling, responsiveness, memory, startup and app size, and mobile app security with OWASP MASVS.",
  why: "Slow, crashing or insecure apps lose users and fail store and security reviews. Experienced mobile engineers are expected to profile real problems and protect data stored on and sent from the device.",
  know: [
    "A profiling workflow: measure, find the bottleneck, fix and verify, with Instruments or the Android Studio profilers",
    "Main-thread responsiveness: hangs on iOS, ANRs on Android and the frame budget",
    "Memory: ARC, retain cycles and weak or unowned captures on iOS; leaks, bitmaps and out-of-memory errors on Android",
    "Startup time: cold, warm and hot starts and deferring work at launch",
    "App size: measuring download and install size; App Bundles and R8 shrinking on Android, the app size report on iOS",
    "Battery: background work, networking and location drain it; Doze and App Standby on Android, Xcode Organizer and MetricKit battery data on iOS",
    "The OWASP MASVS control groups: storage, crypto, auth, network, platform, code, resilience and privacy",
    "Secure storage with Keychain and Android Keystore, and why secrets in the app binary are not secret",
    "Network security: TLS everywhere and the trade-offs of certificate pinning",
  ],
  watch: ["wwdc26-instruments-responsiveness", "wwdc24-analyze-heap-memory", "android-memory-performant-apps", "droidcon-masvs-holguera"],
  read: ["owasp-masvs", "android-launch-time", "android-anrs", "android-reduce-app-size", "apple-reducing-app-size", "android-doze-standby", "apple-battery-use"],
  practice: ["owasp-mastg", "owasp-mas-crackmes"],
  start: { read: "owasp-masvs" },
  howToUse: "Each video covers one area: iOS responsiveness, iOS memory and ARC leaks, and Android memory and app size (R8); the startup and ANR guides cover Android launch time and responsiveness, and each platform has its own app size and battery page (Android advice such as Doze does not apply to iOS). For security, read the MASVS first, then the MASTG for how Keychain, Keystore and pinning are tested, and the Crackmes for legal hands-on practice; the droidcon talk is an optional introduction.",
  interview: [
    { title: "Mobile: Architecture & performance", href: "/questions/mobile?group=Architecture+%26+performance", detail: "Startup time, memory leaks and app architecture." },
    { title: "Mobile: Security, testing & release", href: "/questions/mobile?group=Security,+testing+%26+release", detail: "Secure storage and certificate pinning." },
    { title: "Operating Systems: Performance & low latency", href: "/questions/operating-systems?group=Performance+%26+low+latency", detail: "General performance reasoning." },
  ],
  checked: "2026-11-28",
};

export default topic;
