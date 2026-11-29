import type { Topic } from "../types";

const topic: Topic = {
  slug: "mobile-testing-release",
  title: "Mobile testing and release",
  summary: "Unit, UI and accessibility testing, signing, beta testing, store release and crash reporting for mobile apps.",
  why: "Mobile releases go through store review and stay on users' devices for months, so bugs are slow to fix. Engineers are expected to test well, ship through beta tracks and watch crash reports after release.",
  know: [
    "Test types on mobile: local unit tests versus tests on a device or emulator, and a balanced test strategy",
    "Unit tests with Swift Testing or XCTest on iOS and JUnit on Android",
    "UI tests with Compose testing and XCTest UI tests; cross-platform teams may use tools such as Maestro or Detox",
    "Accessibility checks: VoiceOver and TalkBack walkthroughs, Accessibility Inspector and Accessibility Scanner, large text",
    "Code signing: Apple certificates and provisioning, Android upload keys and Play App Signing",
    "Beta testing and release: TestFlight and App Store Connect, Play testing tracks and staged rollouts",
    "Crash reporting: reading grouped crashes and stack traces after release",
  ],
  watch: ["android-testing-strategies", "wwdc24-meet-swift-testing"],
  read: ["android-compose-testing", "apple-distributing-app", "play-prepare-rollout"],
  practice: ["android-accessibility-testing", "apple-accessibility-testing", "firebase-crashlytics"],
  start: { watch: "android-testing-strategies" },
  howToUse: "The Android strategy video applies to both platforms; then follow your platform's testing, release and accessibility pages. XCTest UI tests, Maestro and Detox are not covered here; use their official documentation if your team uses them. Crashlytics is one option; Xcode Organizer and Play Console also show crashes.",
  practiceNote: "Publishing is optional. Simulators and emulators are free and a free Apple account can run your app on your own iPhone; store release needs the Apple Developer Program (99 USD a year) or a Google Play account (US$25 one-time).",
  interview: [
    { title: "Mobile: Security, testing & release", href: "/questions/mobile?group=Security,+testing+%26+release", detail: "Test strategy, safe releases and accessibility checks." },
    { title: "Testing & Debugging: Testing", href: "/questions/testing-debugging?group=Testing", detail: "General testing questions." },
    { title: "Testing & Debugging: Debugging", href: "/questions/testing-debugging?group=Debugging", detail: "How to investigate a bug or crash." },
  ],
  checked: "2026-11-28",
};

export default topic;
