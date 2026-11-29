import type { Topic } from "../types";

const topic: Topic = {
  slug: "react-native",
  title: "React Native",
  summary: "Building iOS and Android apps with React and TypeScript using React Native and Expo.",
  why: "React Native lets teams with React and TypeScript skills ship native iOS and Android apps from one codebase. Roles using it still expect an understanding of the native platforms underneath.",
  know: [
    "Core components (View, Text, Image, FlatList) and styling with StyleSheet and flexbox",
    "Starting with a framework such as Expo, as the official docs recommend",
    "File-based navigation with Expo Router: stacks, tabs and layout files",
    "Fetching data and writing platform-specific code for iOS and Android",
    "The New Architecture: JSI, Fabric rendering and Turbo Native Modules; since 0.82 it is the only architecture",
    "When and how to call native code with a native module",
    "Performance basics: the JavaScript thread versus the UI thread, and virtualized lists",
  ],
  watch: ["traversy-react-native-2026", "expo-router-layouts", "appjs-rn-under-the-hood"],
  read: ["rn-082-new-architecture", "rn-performance", "rn-turbo-native-modules"],
  practice: ["expo-tutorial"],
  start: { watch: "traversy-react-native-2026", practice: "expo-tutorial" },
  howToUse: "The crash course and the Expo tutorial are alternatives that cover components, styling, Expo and navigation; the Expo Router video goes deeper on layouts. The JSI talk and the three React Native pages cover the architecture, native modules and performance. Learn React and TypeScript first.",
  practiceNote: "Rebuild a small app you know (a list, a detail screen and a form) in Expo and run it on both an Android emulator and an iOS simulator or device.",
  interview: [
    { title: "React: Components & state", href: "/questions/react?group=Components+%26+state", detail: "React fundamentals apply directly to React Native." },
    { title: "Mobile: Platform fundamentals", href: "/questions/mobile?group=Platform+fundamentals", detail: "Includes native versus cross-platform trade-offs." },
    { title: "TypeScript", href: "/questions/typescript", detail: "Most React Native code is written in TypeScript." },
  ],
  checked: "2026-11-28",
};

export default topic;
