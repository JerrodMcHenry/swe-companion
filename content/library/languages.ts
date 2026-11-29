import type { LearningResource } from "../types";

// Programming fundamentals and languages: Python, JavaScript, TypeScript, Java, C#, Go, C++.
const resources: Record<string, LearningResource> = {
  // ----- Programming fundamentals -----
  "cs50x-lecture-0": {
    kind: "Video", title: "CS50x 2026, Lecture 0: Scratch", by: "CS50, Harvard (David J. Malan)", url: "https://www.youtube.com/watch?v=UuIEbpQms8o",
    duration: "2:00:53", level: "Entry", access: "Free",
    note: "How computers represent information, then algorithms, pseudocode, abstraction and conditionals, taught in Scratch before any text syntax.",
  },
  "cs50p-lectures": {
    kind: "Playlist", title: "CS50's Introduction to Programming with Python (CS50P)", by: "CS50, Harvard (David J. Malan)", url: "https://www.youtube.com/playlist?list=PLhQjrBD2T3817j24-GogXmWqO5Q5vYy0V",
    videos: 11, level: "Entry", access: "Free",
    note: "Programming from zero in Python: functions, variables, conditionals, loops, exceptions, libraries, unit tests, files and classes, one lecture each.",
  },
  "think-python-3e": {
    kind: "Book", title: "Think Python, 3rd edition", by: "Allen B. Downey", url: "https://allendowney.github.io/ThinkPython/",
    level: "Entry", access: "Free", note: "A short beginner book with exercises in every chapter, runnable in the browser. Chapters 1 to 11 cover the fundamentals.",
  },
  "cs50p-problem-sets": {
    kind: "Exercise", title: "CS50P problem sets", by: "CS50, Harvard", url: "https://cs50.harvard.edu/python/psets/",
    level: "Entry", access: "Free with account", note: "Small programs with automated checks, one set per lecture. Problem Sets 0 to 3 match the fundamentals.",
  },

  // ----- Python -----
  "batchelder-names-values": {
    kind: "Video", title: "Facts and Myths about Python names and values", by: "Ned Batchelder, PyCon 2015", url: "https://www.youtube.com/watch?v=_AEJHKGk9ns",
    duration: "25:20", level: "Entry", access: "Free",
    note: "How assignment, mutability and argument passing really work in Python. Explains a whole class of interview questions and bugs.",
  },
  "powell-python-expert": {
    kind: "Video", title: "So you want to be a Python expert?", by: "James Powell, PyData Seattle 2017", url: "https://www.youtube.com/watch?v=cKPlPJyQrt4",
    duration: "1:54:11", level: "Intermediate", access: "Free",
    note: "The data model (dunder methods), decorators, generators and context managers, built up live in code. Chaptered; skip the metaclass section.",
  },
  "python-tutorial": {
    kind: "Docs", title: "The Python Tutorial", by: "Python documentation", url: "https://docs.python.org/3/tutorial/",
    access: "Free", note: "The official tutorial for people who already program: control flow, data structures, modules, exceptions, classes, iterators, generators and virtual environments.",
  },
  "mypy-cheat-sheet": {
    kind: "Docs", title: "Type hints cheat sheet", by: "mypy documentation", url: "https://mypy.readthedocs.io/en/stable/cheat_sheet_py3.html",
    access: "Free", note: "One page of type hint syntax for variables, functions, classes and common patterns.",
  },
  "python-time-complexity": {
    kind: "Docs", title: "Time complexity of operations on built-in types", by: "Python documentation", url: "https://docs.python.org/3/builtins/time-complexity.html",
    access: "Free", note: "Tables of average and worst-case costs for list, tuple, dict, set and str operations in CPython, including amortized append.",
  },
  "exercism-python": {
    kind: "Exercise", title: "Exercism Python track", by: "Exercism", url: "https://exercism.org/tracks/python",
    access: "Free with account", note: "146 exercises grouped into 17 concepts, with automated feedback and optional volunteer mentoring.",
  },
  "fluent-python-2e": {
    kind: "Book", title: "Fluent Python, 2nd edition", by: "Luciano Ramalho (O'Reilly)", url: "https://www.fluentpython.com/",
    level: "Advanced", access: "Paid", note: "Idiomatic Python in depth: the data model, collections, functions, classes, iterators and concurrency. Read the chapters you need.",
  },

  // ----- JavaScript -----
  "ardman-modern-javascript": {
    kind: "Video", title: "Modern JavaScript Full Beginner Course", by: "Conner Ardman", url: "https://www.youtube.com/watch?v=oQlrw-xViA8",
    duration: "4:04:46", level: "Entry", access: "Free",
    note: "Recent, chaptered course on the language core: types, scope, functions, objects, arrays, var/let/const, equality, coercion and truthiness.",
  },
  "hallie-closures": {
    kind: "Video", title: "JavaScript Visualized: Closures", by: "Lydia Hallie", url: "https://www.youtube.com/watch?v=6Ixyltr8_R0",
    duration: "11:33", level: "Intermediate", access: "Free",
    note: "Animated explanation of execution contexts, environment records and closures, with a short quiz.",
  },
  "hallie-event-loop": {
    kind: "Video", title: "JavaScript Visualized: Event Loop, Web APIs, (Micro)task Queue", by: "Lydia Hallie", url: "https://www.youtube.com/watch?v=eiC58R16hb8",
    duration: "12:34", level: "Intermediate", access: "Free",
    note: "The call stack, task queue and microtask queue, and why promise callbacks run before timers.",
  },
  "javascript-info": {
    kind: "Docs", title: "The Modern JavaScript Tutorial, Part 1: The JavaScript language", by: "Ilya Kantor (javascript.info)", url: "https://javascript.info/",
    access: "Free", note: "The most complete free tutorial of the modern language, with tasks after each lesson.",
  },
  "exercism-javascript": {
    kind: "Exercise", title: "Exercism JavaScript track", by: "Exercism", url: "https://exercism.org/tracks/javascript",
    access: "Free with account", note: "160 exercises grouped into 37 concepts, including closures, promises and classes, with optional mentoring.",
  },
  "eloquent-javascript": {
    kind: "Book", title: "Eloquent JavaScript, 4th edition", by: "Marijn Haverbeke", url: "https://eloquentjavascript.net/",
    level: "Intermediate", access: "Free", note: "A well-written book on the language with exercises. The chapters on functions, objects, asynchronous programming and modules suit this topic.",
  },

  // ----- TypeScript -----
  "bootdev-typescript": {
    kind: "Video", title: "The TypeScript Course for JS Devs", by: "Boot.dev (recorded by Web Dev Simplified)", url: "https://www.youtube.com/watch?v=K01hLNDdqg4",
    duration: "4:24:19", level: "Entry", access: "Free",
    note: "Recent, chaptered course: types, unions, interfaces, narrowing, classes, utility types, generics and conditional types.",
  },
  "pocock-generics": {
    kind: "Video", title: "Generics: The most intimidating TypeScript feature", by: "Matt Pocock", url: "https://www.youtube.com/watch?v=dLPgQRbVquo",
    duration: "18:19", level: "Intermediate", access: "Free",
    note: "Type arguments, inference, constraints and defaults, shown in short practical examples.",
  },
  "ts-handbook": {
    kind: "Docs", title: "The TypeScript Handbook", by: "TypeScript documentation", url: "https://www.typescriptlang.org/docs/handbook/intro.html",
    access: "Free", note: "The official guide: everyday types, type aliases versus interfaces, narrowing, functions, object types and generics.",
  },
  "ts-utility-types": {
    kind: "Docs", title: "Utility Types", by: "TypeScript documentation", url: "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    access: "Free", note: "Reference for Partial, Pick, Omit, Record, ReturnType and the other built-in utility types.",
  },
  "tsconfig-strict": {
    kind: "Docs", title: "TSConfig reference: strict", by: "TypeScript documentation", url: "https://www.typescriptlang.org/tsconfig/#strict",
    access: "Free", note: "What the strict flag turns on, including strictNullChecks and noImplicitAny.",
  },
  "type-challenges": {
    kind: "Repo", title: "Type Challenges", by: "type-challenges contributors", url: "https://github.com/type-challenges/type-challenges",
    level: "Intermediate", access: "Free", note: "Type-level puzzles with an online judge in the TypeScript playground. The easy ones (Pick, Readonly) are enough for interviews.",
  },
  "exercism-typescript": {
    kind: "Exercise", title: "Exercism TypeScript track", by: "Exercism", url: "https://exercism.org/tracks/typescript",
    access: "Free with account", note: "110 exercises with automated tests and optional mentoring.",
  },

  // ----- Java -----
  "fcc-java-17": {
    kind: "Video", title: "Java Programming for Beginners – Full Course", by: "freeCodeCamp (Farhan Hasin Chowdhury)", url: "https://www.youtube.com/watch?v=A74TOX803D0",
    duration: "4:10:59", level: "Entry", access: "Free",
    note: "Chaptered Java 17 course: types, strings, control flow, arrays, ArrayList, HashMap and object-oriented programming. One slip: int to double is a widening conversion, not narrowing.",
  },
  "cwj-java-generics": {
    kind: "Video", title: "Generics In Java - Full Simple Tutorial", by: "Coding with John", url: "https://www.youtube.com/watch?v=K1iu1kXkVoA",
    duration: "17:34", level: "Entry", access: "Free",
    note: "Generic classes and methods with short code examples, for learners who finished a basics course. The description promotes the author's paid course.",
  },
  "cwj-java-lambdas": {
    kind: "Video", title: "Lambda Expressions in Java - Full Simple Tutorial", by: "Coding with John", url: "https://www.youtube.com/watch?v=tj5sLSFjVj4",
    duration: "13:05", level: "Entry", access: "Free",
    note: "Lambda syntax and functional interfaces, the prerequisite for the Streams API. From 2022; lambdas have not changed since Java 8.",
  },
  "cwj-java-checked-unchecked": {
    kind: "Video", title: "Checked vs. Unchecked Exceptions in Java Tutorial", by: "Coding with John", url: "https://www.youtube.com/watch?v=bCPClyGsVhc",
    duration: "10:14", level: "Entry", access: "Free",
    note: "What makes an exception checked or unchecked, and what each means for the code that calls a method.",
  },
  "java-21-pattern-matching": {
    kind: "Video", title: "Java 21 Pattern Matching Tutorial (#RoadTo21)", by: "Java (Oracle's official Java channel)", url: "https://www.youtube.com/watch?v=QrwFrm1R8OY",
    duration: "23:27", level: "Intermediate", access: "Free",
    note: "Records, sealed types, switch patterns and record patterns in Java 21, and how they combine into data-oriented programming.",
  },
  "dev-java-learn": {
    kind: "Docs", title: "Dev.java Learn", by: "Oracle (dev.java)", url: "https://dev.java/learn/",
    access: "Free", note: "Official modern Java tutorials: language basics, OOP, generics, lambdas, exceptions, collections and streams, virtual threads and the JVM's garbage collectors.",
  },
  "maven-in-5-minutes": {
    kind: "Docs", title: "Maven in 5 Minutes", by: "Apache Maven", url: "https://maven.apache.org/guides/getting-started/maven-in-five-minutes.html",
    access: "Free", note: "Create, build and package a project with Maven, and see what a pom.xml declares.",
  },
  "exercism-java": {
    kind: "Exercise", title: "Exercism Java track", by: "Exercism", url: "https://exercism.org/tracks/java",
    access: "Free with account", note: "160 exercises grouped into 28 concepts, with automated tests and optional mentoring.",
  },

  // ----- C# and .NET -----
  "dotnet-csharp-beginners": {
    kind: "Playlist", title: "C# for Beginners", by: "dotnet (Microsoft)", url: "https://www.youtube.com/playlist?list=PLdo4fOcmZ0oULFjxrOagaERVAMbmG20Xe",
    videos: 19, level: "Entry", access: "Free",
    note: "Microsoft's official short episodes: strings, numbers, branching, loops, lists, LINQ and object-oriented programming in VS Code.",
  },
  "toub-async-from-scratch": {
    kind: "Video", title: "Deep .NET: Writing async/await from scratch in C#", by: "Stephen Toub and Scott Hanselman (dotnet)", url: "https://www.youtube.com/watch?v=R-z2Hv-7nxk",
    duration: "1:06:01", level: "Advanced", access: "Free",
    note: "Stephen Toub builds a thread pool, Task and async/await by hand, so the model behind them is clear. Optional depth.",
  },
  "csharp-tour": {
    kind: "Docs", title: "A tour of C#: Overview", by: "Microsoft Learn", url: "https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/overview",
    access: "Free", note: "A compact official overview of the language and .NET: types, generics, exceptions, LINQ and async, with links to deeper pages.",
  },
  "csharp-async": {
    kind: "Docs", title: "Asynchronous programming with async and await", by: "Microsoft Learn", url: "https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/",
    access: "Free", note: "The official async guide: Task, await, running work concurrently with WhenAll, and common mistakes.",
  },
  "csharp-using-statement": {
    kind: "Docs", title: "using statement: ensure the correct use of disposable objects", by: "Microsoft Learn", url: "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/statements/using",
    access: "Free", note: "How using and using declarations call Dispose on IDisposable objects, including await using for asynchronous disposal.",
  },
  "dotnet-cli": {
    kind: "Docs", title: ".NET CLI overview", by: "Microsoft Learn", url: "https://learn.microsoft.com/en-us/dotnet/core/tools/",
    access: "Free", note: "The dotnet command for creating, building, testing and running projects, and adding NuGet packages.",
  },
  "exercism-csharp": {
    kind: "Exercise", title: "Exercism C# track", by: "Exercism", url: "https://exercism.org/tracks/csharp",
    access: "Free with account", note: "178 exercises grouped into 62 concepts, with automated tests and optional mentoring.",
  },

  // ----- Go -----
  "fcc-go-course": {
    kind: "Video", title: "Go Programming – Golang Course with Bonus Projects", by: "freeCodeCamp (Lane Wagner, Boot.dev)", url: "https://www.youtube.com/watch?v=un6ZyFkqFKo",
    duration: "9:32:47", level: "Entry", access: "Free",
    note: "Chaptered course on idiomatic Go: structs, interfaces, errors, slices, maps, pointers, channels, mutexes and generics. The first six hours cover the language.",
  },
  "pike-go-concurrency": {
    kind: "Video", title: "Go Concurrency Patterns", by: "Rob Pike, Google I/O 2012", url: "https://www.youtube.com/watch?v=f6kdp27TYZs",
    duration: "51:27", level: "Intermediate", access: "Free",
    note: "Go's co-creator on goroutines, channels and select through small patterns that are still idiomatic.",
  },
  "tour-of-go": {
    kind: "Docs", title: "A Tour of Go", by: "The Go team", url: "https://go.dev/tour/",
    access: "Free", note: "The official interactive introduction in the browser: basics, flow control, structs, slices, maps, methods, interfaces, errors, generics and concurrency.",
  },
  "how-to-write-go-code": {
    kind: "Docs", title: "How to Write Go Code", by: "The Go team", url: "https://go.dev/doc/code",
    access: "Free", note: "Modules, packages, go mod init, importing other modules and writing tests with go test.",
  },
  "effective-go": {
    kind: "Docs", title: "Effective Go", by: "The Go team", url: "https://go.dev/doc/effective_go",
    access: "Free", note: "The classic guide to idiomatic Go: naming, errors, interfaces and sharing by communicating. Written in 2009, so it predates generics and modules.",
  },
  "learn-go-with-tests": {
    kind: "Book", title: "Learn Go with Tests", by: "Chris James", url: "https://quii.gitbook.io/learn-go-with-tests",
    level: "Entry", access: "Free", note: "Learn the language by writing a test first for each feature: slices, structs, pointers, maps, concurrency and select.",
  },
  "exercism-go": {
    kind: "Exercise", title: "Exercism Go track", by: "Exercism", url: "https://exercism.org/tracks/go",
    access: "Free with account", note: "168 exercises grouped into 36 concepts, with automated tests and optional mentoring.",
  },

  // ----- C++ -----
  "cppcon-back-to-basics-2022": {
    kind: "Playlist", title: "CppCon 2022: Back to Basics track", by: "CppCon", url: "https://www.youtube.com/playlist?list=PLHTh1InhhwT47Xpx7Cn-bPw9Qygjr98rs",
    videos: 14, level: "Intermediate", access: "Free",
    note: "One-hour talks on single modern C++ topics, including RAII, value semantics, smart pointers, move semantics, containers and templates.",
  },
  "cppcon-undefined-behavior": {
    kind: "Video", title: "Back to Basics: Undefined Behavior", by: "Ansel Sermersheim and Barbara Geller, CppCon 2021", url: "https://www.youtube.com/watch?v=NpL9YnxnOqM",
    duration: "1:02:07", level: "Intermediate", access: "Free",
    note: "What undefined behaviour is, why C++ has it, and short examples of how it appears in ordinary code.",
  },
  learncpp: {
    kind: "Docs", title: "Learn C++", by: "learncpp.com", url: "https://www.learncpp.com/",
    access: "Free", note: "The strongest free C++ tutorial, kept current with modern C++. Chapter 12 covers references and pointers; chapter 22 covers move semantics and smart pointers.",
  },
  "cpp-core-guidelines": {
    kind: "Docs", title: "C++ Core Guidelines", by: "Bjarne Stroustrup and Herb Sutter, editors (isocpp)", url: "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines",
    access: "Free", note: "Rules for safe modern C++. The resource management (R) and expressions (ES) sections matter most for interviews.",
  },
  "cppreference-iterator-invalidation": {
    kind: "Docs", title: "Containers library: Iterator invalidation", by: "cppreference.com", url: "https://en.cppreference.com/w/cpp/container#Iterator_invalidation",
    access: "Free", note: "One table of which insertions and erasures invalidate iterators and references for each standard container.",
  },
  "exercism-cpp": {
    kind: "Exercise", title: "Exercism C++ track", by: "Exercism", url: "https://exercism.org/tracks/cpp",
    access: "Free with account", note: "101 exercises grouped into 19 concepts, with automated tests and optional mentoring.",
  },
  "tour-of-cpp-3e": {
    kind: "Book", title: "A Tour of C++, 3rd edition", by: "Bjarne Stroustrup (Addison-Wesley, 2022)", url: "https://www.stroustrup.com/tour3.html",
    level: "Intermediate", access: "Paid", note: "A short overview of C++20 and its standard library by the language's creator, for people who already program.",
  },
  "devinterview-java": {
    kind: "Repo", title: "Java Interview Questions", by: "DevInterview (GitHub)", url: "https://github.com/Devinterview-io/java-interview-questions",
    level: "Intermediate", access: "Partly free",
    note: "Interview-style Java questions for self-testing; about 15 answers are free in the README, the rest are on devinterview.io and mostly premium.",
  },
  "devinterview-csharp": {
    kind: "Repo", title: "C# Interview Questions", by: "DevInterview (GitHub)", url: "https://github.com/Devinterview-io/c-sharp-interview-questions",
    level: "Intermediate", access: "Partly free",
    note: "Interview-style C# questions for self-testing; about 15 answers are free in the README, the rest are on devinterview.io and mostly premium.",
  },
};

export default resources;
