import type { LearningResource } from "../types";

// Computer science and engineering foundations: algorithms, OOP, Git, Linux, operating systems, networking, testing, debugging, security fundamentals.
const resources: Record<string, LearningResource> = {
  // ----- Data structures and algorithms -----
  "cs50x-lecture-3": {
    kind: "Video", title: "CS50x 2026, Lecture 3: Algorithms", by: "CS50 (Harvard; David J. Malan)", url: "https://www.youtube.com/watch?v=6Svu_ae5ebk",
    duration: "1:59:35", level: "Entry", access: "Free",
    note: "Linear and binary search, running time, selection, bubble and merge sort, and recursion, explained from first principles with chapters.",
  },
  "neetcode-big-o": {
    kind: "Video", title: "Big-O Notation - For Coding Interviews", by: "NeetCode", url: "https://www.youtube.com/watch?v=BgLTDT03QtU",
    duration: "20:37", level: "Entry", access: "Free",
    note: "Time and space complexity the way interviews use it, with the common complexity classes and short code examples.",
  },
  "fiset-data-structures": {
    kind: "Video", title: "Data Structures Easy to Advanced Course", by: "freeCodeCamp.org (William Fiset)", url: "https://www.youtube.com/watch?v=RBSGKlAvoiM",
    duration: "8:03:17", level: "Entry", access: "Free",
    note: "Animated explanations of arrays, linked lists, stacks, queues, heaps, binary search trees and hash tables. The chapters after hash tables go beyond most interviews.",
  },
  "fcc-graph-algorithms": {
    kind: "Video", title: "Graph Algorithms for Technical Interviews", by: "freeCodeCamp.org (Alvin Zablan)", url: "https://www.youtube.com/watch?v=tWVWeAqZ0WU",
    duration: "2:12:18", level: "Entry", access: "Free",
    note: "Graph basics, depth-first and breadth-first traversal, then interview-style problems such as connected components, shortest path and island count.",
  },
  "fcc-dynamic-programming": {
    kind: "Video", title: "Dynamic Programming - Learn to Solve Algorithmic Problems & Coding Challenges", by: "freeCodeCamp.org (Alvin Zablan)", url: "https://www.youtube.com/watch?v=oBt53YbR9Kk",
    duration: "5:10:02", level: "Intermediate", access: "Free",
    note: "A step-by-step recipe for memoization, then tabulation, applied to the same set of problems. The clearest free introduction to dynamic programming.",
  },
  "tih-array": {
    kind: "Article", title: "Array cheatsheet", by: "Tech Interview Handbook (Yangshun Tay)", url: "https://www.techinterviewhandbook.org/algorithms/array/",
    access: "Free", note: "Costs of array operations, corner cases and the techniques most array problems reduce to: sliding window, two pointers, sorting and precomputation.",
  },
  "tih-recursion": {
    kind: "Article", title: "Recursion cheatsheet", by: "Tech Interview Handbook (Yangshun Tay)", url: "https://www.techinterviewhandbook.org/algorithms/recursion/",
    access: "Free", note: "Base cases, recursion depth, memoization and common corner cases, with practice problems.",
  },
  visualgo: {
    kind: "Exercise", title: "VisuAlgo", by: "Steven Halim, National University of Singapore", url: "https://visualgo.net/en",
    access: "Free", note: "Step through sorting, heaps, binary search trees, hash tables and graph traversals on your own inputs to check your mental model.",
  },

  // ----- OOP, SOLID and design patterns -----
  "mosh-oop-simplified": {
    kind: "Video", title: "Object-Oriented Programming, Simplified", by: "Programming with Mosh", url: "https://www.youtube.com/watch?v=pTB0EiLXUC8",
    duration: "7:34", level: "Entry", access: "Free",
    note: "Encapsulation, abstraction, inheritance and polymorphism in under eight minutes: a quick refresher before the deeper material.",
  },
  "codeaesthetic-inheritance": {
    kind: "Video", title: "The Flaws of Inheritance", by: "CodeAesthetic", url: "https://www.youtube.com/watch?v=hxGOiiR9ZKg",
    duration: "10:00", level: "Intermediate", access: "Free",
    note: "Why composition with interfaces is usually easier to change than deep inheritance, shown with one evolving example.",
  },
  "arjancodes-solid": {
    kind: "Video", title: "Uncle Bob's SOLID Principles Made Easy - In Python!", by: "ArjanCodes", url: "https://www.youtube.com/watch?v=pTB30aXS77U",
    duration: "19:09", level: "Intermediate", access: "Free",
    note: "Refactors one small program through each of the five SOLID principles, so you see the problem each principle solves.",
  },
  "okhravi-design-patterns": {
    kind: "Playlist", title: "Design Patterns in Object Oriented Programming", by: "Christopher Okhravi", url: "https://www.youtube.com/playlist?list=PLrhzvIcii6GNjpARdnO4ueTUAVR9eMBpc",
    videos: 18, level: "Intermediate", access: "Free",
    note: "Whiteboard walkthroughs of the classic patterns with design reasoning. Episodes 1 to 4 and 8 cover strategy, observer, decorator, factory method and adapter.",
  },
  "hi-lld-oop-concepts": {
    kind: "Article", title: "Low Level Design in a Hurry: OOP Concepts", by: "Hello Interview", url: "https://www.hellointerview.com/learn/low-level-design/in-a-hurry/oop-concepts",
    access: "Free", note: "Encapsulation, abstraction, polymorphism, and inheritance versus composition, explained for design interviews.",
  },
  "hi-lld-design-principles": {
    kind: "Article", title: "Low Level Design in a Hurry: Design Principles", by: "Hello Interview", url: "https://www.hellointerview.com/learn/low-level-design/in-a-hurry/design-principles",
    access: "Free", note: "The SOLID principles and related rules of thumb, with when to apply them and when they are overkill in an interview.",
  },
  "hi-lld-patterns": {
    kind: "Article", title: "Low Level Design in a Hurry: Design Patterns", by: "Hello Interview", url: "https://www.hellointerview.com/learn/low-level-design/in-a-hurry/patterns",
    access: "Free", note: "The handful of patterns that come up in practice, including strategy, observer, factory and decorator, with code.",
  },
  "hi-lld-elevator": {
    kind: "Exercise", title: "Elevator low-level design (worked problem)", by: "Hello Interview", url: "https://www.hellointerview.com/learn/low-level-design/problem-breakdowns/elevator",
    access: "Free", note: "A complete worked design from requirements to classes and code. Attempt it yourself first, then compare.",
  },
  "hi-lld-connect-four": {
    kind: "Exercise", title: "Connect Four low-level design (worked problem)", by: "Hello Interview", url: "https://www.hellointerview.com/learn/low-level-design/problem-breakdowns/connect-four",
    access: "Free", note: "A smaller worked design that shows the same requirements-to-classes approach on a game.",
  },

  // ----- Git and version control -----
  "missing-semester-git": {
    kind: "Video", title: "Lecture 5: Version Control and Git (2026)", by: "Missing Semester (MIT)", url: "https://www.youtube.com/watch?v=9K8lB61dl3Y",
    duration: "1:09:32", level: "Entry", access: "Free",
    note: "Explains Git's data model (snapshots, commits, references) before the commands, so branching, merging and remotes make sense.",
  },
  "pro-git": {
    kind: "Book", title: "Pro Git, 2nd edition", by: "Scott Chacon and Ben Straub", url: "https://git-scm.com/book/en/v2",
    access: "Free", note: "The official Git book. Chapter 2 Git Basics, chapter 3 Git Branching and chapter 5 Distributed Git cover daily work.",
  },
  "atlassian-merge-vs-rebase": {
    kind: "Article", title: "Merging vs. Rebasing", by: "Atlassian Git Tutorial", url: "https://www.atlassian.com/git/tutorials/merging-vs-rebasing",
    access: "Free", note: "What each does to history, the golden rule of rebasing and how teams combine the two.",
  },
  "beams-commit-messages": {
    kind: "Article", title: "How to Write a Git Commit Message", by: "Chris Beams", url: "https://cbea.ms/git-commit/",
    access: "Free", note: "Seven widely followed rules for clear commit messages, with examples.",
  },
  "learn-git-branching": {
    kind: "Exercise", title: "Learn Git Branching", by: "Peter Cottle", url: "https://learngitbranching.js.org/",
    access: "Free", note: "Interactive levels that visualize commits as you branch, merge, rebase and work with remotes.",
  },
  "github-skills-intro": {
    kind: "Exercise", title: "Introduction to GitHub", by: "GitHub Skills", url: "https://github.com/skills/introduction-to-github",
    access: "Free with account", note: "A guided exercise in a real repository: create a branch, commit, open a pull request and merge it.",
  },

  // ----- Linux and the command line -----
  "missing-semester-shell": {
    kind: "Video", title: "Lecture 1: Course Overview + Introduction to the Shell (2026)", by: "Missing Semester (MIT)", url: "https://www.youtube.com/watch?v=MSgoeuMqUmU",
    duration: "1:14:43", level: "Entry", access: "Free",
    note: "Navigating the shell, the core tools (including grep, sed and awk) and the basics of the bash language. Notes and exercises on the course site.",
  },
  "missing-semester-cli-env": {
    kind: "Video", title: "Lecture 2: Command-line Environment (2026)", by: "Missing Semester (MIT)", url: "https://www.youtube.com/watch?v=ccBGsPedE9Q",
    duration: "1:06:19", level: "Entry", access: "Free",
    note: "Arguments, streams and pipes, environment variables, exit codes, signals, SSH, terminal multiplexers and shell customization.",
  },
  "linuxcommand-learning-shell": {
    kind: "Article", title: "Learning the Shell", by: "William Shotts, LinuxCommand.org", url: "https://linuxcommand.org/lc3_learning_the_shell.php",
    access: "Free", note: "Short lessons on navigation, manipulating files, I/O redirection, expansion, permissions and job control.",
  },
  "linuxcommand-shell-scripts": {
    kind: "Article", title: "Writing Shell Scripts", by: "William Shotts, LinuxCommand.org", url: "https://linuxcommand.org/lc3_writing_shell_scripts.php",
    access: "Free", note: "A gentle sequence of lessons that builds one useful script step by step.",
  },
  "overthewire-bandit": {
    kind: "Exercise", title: "Bandit", by: "OverTheWire", url: "https://overthewire.org/wargames/bandit/",
    access: "Free", note: "A level-by-level game played over SSH: each level needs a shell skill such as finding files, reading permissions or chaining commands.",
  },
  "tlcl-book": {
    kind: "Book", title: "The Linux Command Line", by: "William Shotts", url: "https://linuxcommand.org/tlcl.php",
    access: "Free", note: "A complete, readable book on the shell, from first commands to scripting. Free PDF under a Creative Commons licence; print edition paid.",
  },

  // ----- Operating systems -----
  "remzi-cs537-lectures": {
    kind: "Course", title: "CS 537 Introduction to Operating Systems, Fall 2021: lecture videos", by: "Remzi Arpaci-Dusseau, University of Wisconsin-Madison", url: "https://pages.cs.wisc.edu/~remzi/Classes/537/Fall2021/Discussion/videos.html",
    level: "Intermediate", access: "Free",
    note: "Recorded lectures by an author of OSTEP that follow the book: CPU virtualization and scheduling, paging, threads, locks, condition variables, semaphores and file systems.",
  },
  "remzi-threads-intro": {
    kind: "Video", title: "Lecture 10: Part 1 (CS 537, Fall 2021): intro to threads", by: "Remzi Arpaci-Dusseau, University of Wisconsin-Madison", url: "https://www.youtube.com/watch?v=yHnJiUA20wk",
    duration: "41:14", level: "Intermediate", access: "Free",
    note: "Threads versus processes, why concurrency is hard and what a thread shares. Part 2, on the course page, covers race conditions, critical sections and a first lock.",
  },
  "crashcourse-os": {
    kind: "Video", title: "Operating Systems: Crash Course Computer Science #18", by: "CrashCourse (Carrie Anne Philbin)", url: "https://www.youtube.com/watch?v=26QPDBe-NB8",
    duration: "13:35", level: "Entry", access: "Free",
    note: "A short, accurate overview of multitasking, virtual memory, memory protection and kernels, told historically. Orientation before the lectures.",
  },
  ostep: {
    kind: "Book", title: "Operating Systems: Three Easy Pieces", by: "Remzi and Andrea Arpaci-Dusseau", url: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
    access: "Free", note: "The clearest free OS textbook, chapter by chapter. Print copies are paid; every chapter is a free PDF.",
  },
  "ostep-homework": {
    kind: "Exercise", title: "OSTEP homework simulators", by: "Remzi Arpaci-Dusseau", url: "https://github.com/remzi-arpacidusseau/ostep-homework",
    access: "Free", note: "Small Python simulators for the book's chapters, such as scheduling, paging and threads, with questions to answer and check.",
  },

  // ----- Networking -----
  "bytebytego-url": {
    kind: "Video", title: "What happens when you type a URL into your browser?", by: "ByteByteGo", url: "https://www.youtube.com/watch?v=AlkDbnbv7dk",
    duration: "5:20", level: "Entry", access: "Free",
    note: "The journey from typing a URL to a loaded page in one short animated overview. Use it as the map; the lectures and reading fill in each step.",
  },
  "kurose-ross-lectures": {
    kind: "Course", title: "Computer Networking: A Top-Down Approach, online lectures", by: "Jim Kurose and Keith Ross", url: "https://gaia.cs.umass.edu/kurose_ross/lectures.php",
    level: "Intermediate", access: "Free",
    note: "The textbook authors' own short lecture videos. Chapter 1 (layering, performance), 2 (HTTP, DNS) and 3 (UDP, TCP) cover what engineers need.",
  },
  "bytebytego-tls": {
    kind: "Video", title: "SSL, TLS, HTTPS Explained", by: "ByteByteGo", url: "https://www.youtube.com/watch?v=j9QmMEWmcfo",
    duration: "5:54", level: "Entry", access: "Free",
    note: "How HTTPS uses certificates, asymmetric keys and a symmetric session key. Its RSA example is the older TLS 1.2 style; TLS 1.3 removed RSA key exchange.",
  },
  "hpbn-latency-bandwidth": {
    kind: "Article", title: "Primer on Latency and Bandwidth", by: "Ilya Grigorik, High Performance Browser Networking", url: "https://hpbn.co/primer-on-latency-and-bandwidth/",
    access: "Free", note: "Where latency comes from and why it, more than bandwidth, limits most web performance.",
  },
  "hpbn-tcp": {
    kind: "Article", title: "Building Blocks of TCP", by: "Ilya Grigorik, High Performance Browser Networking", url: "https://hpbn.co/building-blocks-of-tcp/",
    access: "Free", note: "The three-way handshake, flow and congestion control, slow start and head-of-line blocking, from a developer's view.",
  },
  "cloudflare-dns": {
    kind: "Article", title: "What is DNS?", by: "Cloudflare Learning Center", url: "https://www.cloudflare.com/learning/dns/what-is-dns/",
    access: "Free", note: "Recursive resolvers, root, TLD and authoritative servers, the steps of a lookup and where caching happens.",
  },
  "kurose-wireshark-labs": {
    kind: "Exercise", title: "Wireshark labs", by: "Jim Kurose and Keith Ross", url: "https://gaia.cs.umass.edu/kurose_ross/wireshark.php",
    access: "Free", note: "Capture and inspect real traffic to see HTTP, DNS, TCP and TLS packets for yourself.",
  },

  // ----- Testing -----
  "missing-semester-code-quality": {
    kind: "Video", title: "Lecture 9: Code Quality (2026)", by: "Missing Semester (MIT)", url: "https://www.youtube.com/watch?v=XBiLUNx84CQ",
    duration: "1:15:14", level: "Entry", access: "Free",
    note: "Testing, coverage, pre-commit hooks and continuous integration, alongside formatting and linting.",
  },
  "cooper-tdd": {
    kind: "Video", title: "TDD, Where Did It All Go Wrong", by: "Ian Cooper, DevTernity 2017", url: "https://www.youtube.com/watch?v=EZ05e7EMOLM",
    duration: "1:03:55", level: "Intermediate", access: "Free",
    note: "Test behaviour through public interfaces, not implementation details, so tests survive refactoring. Opinionated but widely cited.",
  },
  "swe-google-testing-overview": {
    kind: "Article", title: "Software Engineering at Google, chapter 11: Testing Overview", by: "Adam Bender; Winters, Manshreck and Wright (eds.)", url: "https://abseil.io/resources/swe-book/html/ch11.html",
    access: "Free", note: "Why automated tests pay off, test size versus scope, the test pyramid, flaky tests and testing in CI.",
  },
  "swe-google-test-doubles": {
    kind: "Article", title: "Software Engineering at Google, chapter 13: Test Doubles", by: "Winters, Manshreck and Wright (eds.)", url: "https://abseil.io/resources/swe-book/html/ch13.html",
    access: "Free", note: "Fakes, stubs and mocks, when each helps and why overusing mocks makes tests brittle.",
  },
  "dodds-testing-trophy": {
    kind: "Article", title: "The Testing Trophy and Testing Classifications", by: "Kent C. Dodds", url: "https://kentcdodds.com/blog/the-testing-trophy-and-testing-classifications",
    access: "Free", note: "Static, unit, integration and end-to-end tests compared, and the case for weighting integration tests.",
  },
  "mit-6031-testing": {
    kind: "Article", title: "Reading 3: Testing (6.031 Software Construction, Spring 2022)", by: "Rob Miller and Max Goldman, MIT", url: "https://web.mit.edu/6.031/www/sp22/classes/03-testing/",
    level: "Entry", access: "Free", note: "Choosing test cases systematically: partitioning inputs, including boundaries, combining partitions, black-box versus glass-box tests and coverage. Examples in TypeScript with short exercises.",
  },
  "istqb-ctfl-syllabus": {
    kind: "Docs", title: "Certified Tester Foundation Level syllabus v4.0.1 (PDF)", by: "ISTQB", url: "https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf",
    level: "Entry", access: "Free", note: "A certification syllabus, used here only as a reference: section 4.2 defines equivalence partitioning, boundary values, decision tables and state transitions; 5.2 covers risk-based testing.",
  },
  "gilded-rose-kata": {
    kind: "Exercise", title: "Gilded Rose Refactoring Kata", by: "Emily Bache", url: "https://github.com/emilybache/GildedRose-Refactoring-Kata",
    access: "Free", note: "Messy legacy code in dozens of languages: write characterization tests that pin its behaviour, then refactor safely.",
  },
  "aniche-effective-testing": {
    kind: "Book", title: "Effective Software Testing: A developer's guide", by: "Maurício Aniche (Manning, 2022)", url: "https://www.manning.com/books/effective-software-testing",
    access: "Paid", note: "A systematic method for choosing test cases, including specification-based and boundary testing, aimed at developers.",
  },

  // ----- Debugging -----
  "missing-semester-debugging": {
    kind: "Video", title: "Lecture 4: Debugging and Profiling (2026)", by: "Missing Semester (MIT)", url: "https://www.youtube.com/watch?v=8VYT9TcUmKs",
    duration: "1:13:09", level: "Entry", access: "Free",
    note: "Printf debugging and logging, debuggers, record-replay, system call tracing, sanitizers and profiling.",
  },
  "taymor-scientific-debugging": {
    kind: "Video", title: "Getting Unstuck: Using the Scientific Method for Debugging", by: "Caroline Taymor, RubyConf 2017", url: "https://www.youtube.com/watch?v=spwAyEn2VXs",
    duration: "32:55", level: "Entry", access: "Free",
    note: "Turn a stuck debugging session into experiments: observe, form a hypothesis, test it and record what you learn. Language-neutral.",
  },
  "debuggingbook-intro": {
    kind: "Article", title: "Introduction to Debugging", by: "Andreas Zeller, The Debugging Book", url: "https://www.debuggingbook.org/html/Intro_Debugging.html",
    access: "Free", note: "Debugging as the scientific method, with assertions and tracebacks, worked through one small buggy function in Python.",
  },
  "jvns-debugging-skills": {
    kind: "Article", title: "Some ways to get better at debugging", by: "Julia Evans", url: "https://jvns.ca/blog/2022/08/30/a-way-to-categorize-debugging-skills/",
    access: "Free", note: "Learn the codebase, the system and your tools, plus strategies: a practical map for debugging code you did not write.",
  },
  "pro-git-debugging": {
    kind: "Docs", title: "Pro Git: Debugging with Git", by: "Scott Chacon and Ben Straub", url: "https://git-scm.com/book/en/v2/Git-Tools-Debugging-with-Git",
    access: "Free", note: "git blame to find who changed a line and git bisect to binary-search history for the commit that introduced a bug.",
  },
  "chrome-devtools-debug-js": {
    kind: "Exercise", title: "Debug JavaScript", by: "Chrome DevTools documentation", url: "https://developer.chrome.com/docs/devtools/javascript",
    access: "Free", note: "A hands-on tutorial on a demo page: reproduce the bug, set breakpoints, step through code, inspect values and apply a fix.",
  },
  "missing-semester-debugging-exercises": {
    kind: "Exercise", title: "Debugging and Profiling exercises", by: "Missing Semester (MIT)", url: "https://missing.csail.mit.edu/2026/debugging-profiling/#exercises",
    access: "Free", note: "Find a bug in a merge sort with a real debugger, then trace and profile programs. Any language.",
  },
};

export default resources;
