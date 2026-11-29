import type { Topic } from "../types";

const topic: Topic = {
  slug: "debugging",
  title: "Debugging",
  summary: "Reproduce, isolate, hypothesize and test, with stack traces, debuggers, logs and git bisect.",
  why: "Engineers spend much of their time finding out why code does not do what they expect. A systematic method separates engineers who fix bugs in minutes from those stuck for days, and interviewers ask you to walk through one.",
  know: [
    "Reproducing a bug reliably, ideally as a failing test",
    "Isolating it: shrink the input and narrow down where it happens",
    "The scientific method: form a hypothesis, test it, record the result",
    "Reading stack traces and error messages from the top frame you own",
    "Using a debugger: breakpoints, stepping and inspecting variables",
    "Logging and print debugging, and what useful logs contain",
    "Finding the commit that introduced a bug with git bisect",
    "Debugging unfamiliar code: learn the codebase, the system and your tools",
  ],
  watch: ["missing-semester-debugging", "taymor-scientific-debugging"],
  read: ["debuggingbook-intro", "jvns-debugging-skills", "pro-git-debugging"],
  practice: ["chrome-devtools-debug-js", "missing-semester-debugging-exercises"],
  start: { watch: "taymor-scientific-debugging", read: "debuggingbook-intro" },
  howToUse: "Taymor's talk and Zeller's chapter teach the method; Missing Semester covers the tools (logging, debuggers, tracing). Julia Evans covers unfamiliar code and Pro Git covers git bisect. Both exercises practise breakpoints and stepping, in the browser or in any language.",
  interview: [
    { title: "Debugging questions", href: "/questions/testing-debugging?group=Debugging", detail: "Questions with answers on debugging approach, production issues and tools." },
    { title: "Code review", href: "/questions/testing-debugging?group=Code+review", detail: "Spotting bugs in other people's code." },
  ],
  checked: "2026-11-28",
};

export default topic;
