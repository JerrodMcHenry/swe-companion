# LP3 verification record: programming fundamentals and languages

Checked: 2026-11-28. Group: languages. Files: `content/topics/{programming-fundamentals,python,javascript,typescript,java,csharp-dotnet,go,cpp}.ts`, `content/library/languages.ts` (47 records, including the shared id `cs50x-lecture-0`).

## Method

- **Videos and playlists.** Every one was run through `ytmeta.py` on 2026-11-28 (title, channel, duration, upload date, playable, description and chapters). Durations and playlist counts are copied from that output or, for playlists, from the playlist page's own video list. **A** = metadata verified. **T** = topic verified from the description's chapter list, the playlist's episode titles or the course page that embeds the video. No captions were sampled (**C** is optional for this group). No video was watched in full.
- **Web pages.** Fetched with curl (browser User-Agent). Text was extracted and checked for the promised material (chapter lists, section names, term counts). **Content** = the promised material is on the page. **Partial** = some confirmed, rest inferred. **Status** = only HTTP 200 and title.
- Reuse: candidates from `videos-foundations-backend.md`, `written-books-practice.md` and `specialties-and-languages.md` were re-checked, not trusted.
- URLs already used as question-set resources were avoided (`javascript.info/event-loop`, the TypeScript narrowing page, the learncpp smart-pointer lesson, Core Guidelines `#s-resource`, the Python FAQ, LeetCode 30 Days of JavaScript). The Carl Cook CppCon talk is not redefined.
- No human expert review has happened.

## Evidence for the Java and C# lines

The `why` text for Java and C# relies only on `specialties-and-languages.md` (2026-11-28):

- Java: in 66% of the JPMorgan Chase software-posting sample (99 postings), 26–37% across tech sectors, 29.6% of professionals in Stack Overflow 2025. Supports "widely used in tech companies" and "especially common at banks and other large enterprises". **Insurers were not claimed for Java**: no insurer evidence for Java exists in that file.
- C#/.NET: 24% of the healthcare posting sample, three insurer postings asking for C#/.NET (Chubb, General Re, Insurity; snippets, not a share), Stack Overflow 2025 C# 29.9% and ASP.NET Core 21.3%, hotspots at Roblox (game development). Supports "Microsoft-centred enterprises, including many insurers and healthcare organisations, and game development". **Government was not claimed**: it appears in the file only as editorial judgement, with no evidence. "Many insurers" rests on three postings plus the sampling-bias note; treat it as a soft claim.
- Both topics and Go say the language is one of several backend choices; pick the one target employers ask for.

## 1. programming-fundamentals

| Resource (id) | URL | Verified | Level |
|---|---|---|---|
| CS50x 2026 Lecture 0: Scratch (`cs50x-lecture-0`, shared, owner) | https://www.youtube.com/watch?v=UuIEbpQms8o | CS50, 2:00:53, 2025-12-31, playable. 20 chapters: binary, ASCII, Unicode, algorithms, pseudocode, Scratch, abstractions, conditionals. Embedded at cs50.harvard.edu/x/weeks/0/ (CS50x 2026). | A, T |
| CS50P playlist (`cs50p-lectures`) | https://www.youtube.com/playlist?list=PLhQjrBD2T3817j24-GogXmWqO5Q5vYy0V | CS50, 11 videos: Introduction then Lectures 0–9 (Functions/Variables, Conditionals, Loops, Exceptions, Libraries, Unit Tests, File I/O, Regular Expressions, OOP, Et Cetera). Lecture 0 (JP7ITIXGpHk) 1:45:38, 2022-07-08, 25+ chapters incl. "Bugs and Debugging", "Scope". cs50.harvard.edu/python/weeks/0/ still embeds these 2022 lectures. | A, T |
| Think Python 3e (`think-python-3e`) | https://allendowney.github.io/ThinkPython/ | Content: title "Think Python, 3rd edition"; chapter list 1–19 (2 Variables and Statements … 10 Dictionaries, 11 Tuples …); notebooks runnable on Colab; "more exercises". | Content |
| CS50P problem sets (`cs50p-problem-sets`) | https://cs50.harvard.edu/python/psets/ | Content: Problem Sets 0–8 listed; Problem Set 0 page has Indoor Voice, Playback Speed, Einstein, Tip Calculator; submission mentions GitHub and cs50.dev, so access set to Free with account. | Content |

Start picks: watch `cs50p-lectures` (it teaches every `know` item in a real language from zero; CS50x Lecture 0 is mostly data representation and Scratch, so it is listed as an optional conceptual intro); read `think-python-3e` (only read); practice `cs50p-problem-sets` (matches the lectures with automated checks). freeCodeCamp was not added: CS50P covers the same ground with a matching problem-set route, and its long single videos are harder to link precisely.

## 2. python

| Resource | URL | Verified | Level |
|---|---|---|---|
| Ned Batchelder, Facts and Myths about Python names and values (`batchelder-names-values`) | https://www.youtube.com/watch?v=_AEJHKGk9ns | PyCon 2015 channel, 25:20, 2015-04-11, playable. Description: names and values, call-by-reference vs value. | A, T |
| James Powell, So you want to be a Python expert? (`powell-python-expert`) | https://www.youtube.com/watch?v=cKPlPJyQrt4 | PyData, 1:54:11, 2017-07-24, playable. Chapters: data model methods (7:40), metaclasses (20:50), decorators (47:22), `__iter__`/`__next__` (1:14:02), generators (1:17:40), context managers (1:24:35). | A, T |
| CS50P playlist (`cs50p-lectures`) | (above) | Reused for beginners. | A, T |
| The Python Tutorial (`python-tutorial`) | https://docs.python.org/3/tutorial/ | Content: Python 3.15.2 docs; sections 4 Control Flow, 5 Data Structures, 6 Modules, 8 Errors and Exceptions, 9 Classes (Iterators, Generators), 12 Virtual Environments and Packages. Page says it is for people who already program. | Content |
| mypy type hints cheat sheet (`mypy-cheat-sheet`) | https://mypy.readthedocs.io/en/stable/cheat_sheet_py3.html | Content: mypy 2.4.1 docs; variables, functions, classes, Optional sections. | Content |
| Exercism Python (`exercism-python`) | https://exercism.org/tracks/python | Content: "146 exercises grouped into 17 Python Concepts … personal mentoring, all 100% free"; sign-up needed. | Content |
| Fluent Python 2e (`fluent-python-2e`, book) | https://www.fluentpython.com/ | Companion site confirms "Fluent Python, Second Edition", author Luciano Ramalho, O'Reilly toolchain. **Year and chapter numbers not confirmed; omitted.** | Partial |

Start: read `python-tutorial` (official and covers most items); practice `exercism-python` (only one). No watch start: the talks cover different items.

## 3. javascript

| Resource | URL | Verified | Level |
|---|---|---|---|
| Conner Ardman, Modern JavaScript Full Beginner Course (`ardman-modern-javascript`) | https://www.youtube.com/watch?v=oQlrw-xViA8 | 4:04:46, 2025-06-20, playable. Full description chapter list: variables, scope (1:17:09), arrow functions, objects, arrays, var/let/const (2:41:05), pass by reference, object equality, type coercion (2:56:10), truthy/falsy, DOM, try/catch, strict mode. No this, prototypes, classes, promises or modules chapters. Description promotes the author's paid product. | A, T |
| Lydia Hallie, JavaScript Visualized: Closures (`hallie-closures`) | https://www.youtube.com/watch?v=6Ixyltr8_R0 | 11:33, 2024-08-16, playable. Chapters: execution contexts, function objects, closures, quiz, use cases. | A, T |
| Lydia Hallie, JavaScript Visualized: Event Loop (`hallie-event-loop`) | https://www.youtube.com/watch?v=eiC58R16hb8 | 12:34, 2024-04-04, playable. 12 chapters incl. call stack, task queue, microtask queue, promisifying callbacks. | A, T |
| javascript.info (`javascript-info`) | https://javascript.info/ | Content: "The Modern JavaScript Tutorial"; Part 1 "The JavaScript language" lists Type Conversions, Closure, Object methods "this", Prototypes inheritance, Classes, Promises async/await, Modules. | Content |
| Exercism JavaScript (`exercism-javascript`) | https://exercism.org/tracks/javascript | Content: 160 exercises, 37 concepts. | Content |
| Eloquent JavaScript 4e (`eloquent-javascript`, book) | https://eloquentjavascript.net/ | Content: page states 4th edition, Marijn Haverbeke; chapter list includes Asynchronous Programming and Modules. Free online. | Content |

Not chosen: freeCodeCamp 2018 course (pre-ES2017 async), Philip Roberts 2014 talk (predates microtask discussion; Lydia Hallie covers both). Start: read `javascript-info` (only resource covering every item); practice `exercism-javascript`.

## 4. typescript

| Resource | URL | Verified | Level |
|---|---|---|---|
| The TypeScript Course for JS Devs (`bootdev-typescript`) | https://www.youtube.com/watch?v=K01hLNDdqg4 | Boot dev channel, 4:24:19, 2025-07-14, playable. "Recorded by @WebDevSimplified". Chapters: Types, Functions, Unions, Arrays, Objects, Tuples, Intersections, Interfaces, Enums, Type Narrowing, Classes, Utility Types, Generics, Conditional Types, Local Development. Promotes Boot.dev paid platform. | A, T |
| Matt Pocock, Generics (`pocock-generics`) | https://www.youtube.com/watch?v=dLPgQRbVquo | 18:19, 2023-01-12, playable. 12 chapters: type arguments, inference, constraints, defaults. | A, T |
| TypeScript Handbook (`ts-handbook`) | https://www.typescriptlang.org/docs/handbook/intro.html | Content: The Basics, Everyday Types, Narrowing, Generics, Object Types listed. (Narrowing page itself not linked: already a question-set resource.) | Content |
| Utility Types (`ts-utility-types`) | https://www.typescriptlang.org/docs/handbook/utility-types.html | Content: Partial, Pick, Omit, Record, ReturnType. | Content |
| TSConfig strict (`tsconfig-strict`) | https://www.typescriptlang.org/tsconfig/#strict | Content: strictNullChecks, noImplicitAny present. | Content |
| Type Challenges (`type-challenges`) | https://github.com/type-challenges/type-challenges | Content: easy/medium challenges incl. Pick, Readonly; playground judge. Maintainer names not confirmed on the page, so `by` is "type-challenges contributors". | Content |
| Exercism TypeScript (`exercism-typescript`) | https://exercism.org/tracks/typescript | Content: 110 exercises. | Content |

Currency: Mosh's 2022 course was replaced by the 2025 Boot.dev course. The TypeScript 7 native compiler does not change the language features covered. Start: watch `bootdev-typescript` (most complete current video), read `ts-handbook` (official).

## 5. java

| Resource | URL | Verified | Level |
|---|---|---|---|
| freeCodeCamp, Java Programming for Beginners (`fcc-java-17`) | https://www.youtube.com/watch?v=A74TOX803D0 | 4:10:59, 2022-09-27, playable. Description: "main features of Java (version 17)", by Farhan Hasin Chowdhury; contents: variables, data types, operators, strings, input, conditionals, switch, arrays, loops, ArrayLists, HashMaps, OOP. | A, T |
| Java 21 Pattern Matching Tutorial #RoadTo21 (`java-21-pattern-matching`) | https://www.youtube.com/watch?v=QrwFrm1R8OY | Official "Java" channel, 23:27, 2023-09-17, playable. Chapters: Language Features (instanceof, switch expressions, sealed types JEPs), Pattern Matching, Data-oriented Programming (records, record patterns). Speaker not named in description, so `by` names the channel. | A, T |
| Dev.java Learn (`dev-java-learn`) | https://dev.java/learn/ | Content: sections Language Basics, Object Oriented Programming, Generics/Lambda/Pattern Matching, Annotations and Exceptions, Collections and Streams, Virtual Threads, Getting to know the JVM; /learn/jvm/security-gc/ covers garbage collection. No Maven or Gradle content found. | Content |
| Maven in 5 Minutes (`maven-in-5-minutes`) | https://maven.apache.org/guides/getting-started/maven-in-five-minutes.html | Content: archetype, pom.xml, mvn package, dependencies. Gradle's equivalent (docs.gradle.org part1_gradle_init) was checked (Content) but not added to keep one build-tool read. | Content |
| Exercism Java (`exercism-java`) | https://exercism.org/tracks/java | Content: 160 exercises, 28 concepts. | Content |

**Modern Java video search (gap from prior research).** Searched YouTube and the official Java channel's playlists (@java/playlists: Learn.java, Road to 21, Road to 25, JEP Café, Sip of Java, Cracking the Java Coding Interview, JavaOne/Devoxx). Findings:
- No official, structured, modern Java beginner course exists on the Java channel. "Learn.java" (67 videos) is a set of 1–5-minute AP Computer Science clips; "Cracking the Java Coding Interview" (393) is one-minute shorts. Neither is a usable route.
- The best structured free course found is freeCodeCamp's 2022 Java 17 course (an LTS still in wide use); it does not cover lambdas, streams, generics, exceptions or Java 21 features. Java 21 features come from the official Road to 21 video. Also checked: "All New Java Language Features Since Java 21 #RoadTo25" (X0-TGhktFnE, 35:08, 2025-08-31, A, T) and "Java 21 new feature: Virtual Threads #RoadTo21" (5E0LU85EnTI, 33:34, 2023-08-30, A, T). Both are good, but neither was needed for the entry list. Garbage Collection progress since JDK 8 (L68zxvl2LPY, 49:32, 2025-02-15, A) is too deep.
- Rejected: Amigoscode "Java Full Course [NEW]" (2020, pre-17, promotes paid academy), Bro Code 12-hour course (too long), several "Java 21 Masterclass" playlists on unaffiliated channels (appear to be re-uploads of a paid course), Mosh 2019, Telusko shorts.
- **Remaining gap:** no single free video covers modern Java (17/21) beyond basics, including streams, generics and exceptions. Dev.java covers them in writing.

Books: *Effective Java* was not added; its edition details could not be confirmed on a publisher page in this pass.

Start: watch `fcc-java-17` (only structured course), read `dev-java-learn` (official, covers most items), practice `exercism-java`.

## 6. csharp-dotnet

| Resource | URL | Verified | Level |
|---|---|---|---|
| C# for Beginners playlist (`dotnet-csharp-beginners`) | https://www.youtube.com/playlist?list=PLdo4fOcmZ0oULFjxrOagaERVAMbmG20Xe | dotnet (official Microsoft), 19 videos (Pt 1–19): strings, numbers, branching, loops, List<T>, arrays, sorting, LINQ (Pt 15–17), OOP (Pt 18–19). Pt 15 (4ro5UCqU0P4) 11:17, 2023-11-10. No async or exceptions episodes. | A, T |
| Deep .NET: async/await from scratch (`toub-async-from-scratch`) | https://www.youtube.com/watch?v=R-z2Hv-7nxk | dotnet, 1:06:01, 2024-03-28, playable. Chapters: concurrency vs parallelism vs async, own ThreadPool, own Task, async iterators. | A, T |
| A tour of C#: Overview (`csharp-tour`) | https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/overview | Content: generics, exceptions, LINQ, async mentioned. (The /tour-of-csharp/ hub page was not used; it is a link index.) Hub lists "What's new in C# 15", so the docs are current. | Content |
| Asynchronous programming (`csharp-async`) | https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/ | Content: Task, await, WhenAll, breakfast example. | Content |
| .NET CLI (`dotnet-cli`) | https://learn.microsoft.com/en-us/dotnet/core/tools/ | Content: dotnet new, dotnet build, NuGet. (`dotnet package add` page also checked, Content.) | Content |
| Exercism C# (`exercism-csharp`) | https://exercism.org/tracks/csharp | Content: 178 exercises, 62 concepts. | Content |

Also checked: "C# for Beginners | Full 2-hour course" (Z5JS36NlJiU, dotnet, 2:15:27, 2022-02-09, A, T; covers exceptions) as an alternative single video; the 2023 playlist was preferred as newer and episode-linkable. ASP.NET Core is not linked here (backend framework step; the backend group owns those records). Start: playlist (official, current), tour (official overview), Exercism (only practice).

## 7. go

| Resource | URL | Verified | Level |
|---|---|---|---|
| freeCodeCamp Go course (`fcc-go-course`) | https://www.youtube.com/watch?v=un6ZyFkqFKo | 9:32:47, 2023-05-11, playable. Chapters 1–16: variables, functions, structs, interfaces, errors, loops, slices, maps, advanced functions, pointers, local development, channels and concurrency (5:31:43), mutexes, generics (6:30:56), then projects from 6:43:13. Lane Wagner, Boot.dev. No testing chapter. | A, T |
| Rob Pike, Go Concurrency Patterns (`pike-go-concurrency`) | https://www.youtube.com/watch?v=f6kdp27TYZs | Google for Developers, 51:27, 2012-07-02, playable. Description: goroutines and channels. Old; patterns unchanged. | A, T |
| A Tour of Go (`tour-of-go`) | https://go.dev/tour/ | Status on the page (JS-rendered). Content confirmed from the tour's source in github.com/golang/website `_content/tour/`: basics, flowcontrol, moretypes, methods (methods, interfaces, errors), generics, concurrency. | Content (source) |
| How to Write Go Code (`how-to-write-go-code`) | https://go.dev/doc/code | Content: go mod init, modules, packages, go test. | Content |
| Effective Go (`effective-go`) | https://go.dev/doc/effective_go | Content. Page notes it was written in 2009 and does not cover generics or modules; stated in the note. | Content |
| Learn Go with Tests (`learn-go-with-tests`) | https://quii.gitbook.io/learn-go-with-tests | Content: Hello World, Integers, Arrays and slices, Structs, Pointers, Maps, Concurrency, Select. | Content |
| Exercism Go (`exercism-go`) | https://exercism.org/tracks/go | Content: 168 exercises, 36 concepts. | Content |

Alternative seen: Alex Mux "Learn GO Fast" (8uiZC0l4Ajw, 1:07:53, 2023-09-04, A, T), shorter but thinner. Not added. Start: watch fCC (most complete), read Tour (official), practice Learn Go with Tests (adds testing).

## 8. cpp

| Resource | URL | Verified | Level |
|---|---|---|---|
| CppCon 2022 Back to Basics playlist (`cppcon-back-to-basics-2022`) | https://www.youtube.com/playlist?list=PLHTh1InhhwT47Xpx7Cn-bPw9Qygjr98rs | CppCon, 14 videos: Value Semantics (Iglberger, 48:28), Templates (Josuttis), Declarations, RAII (Kostur, 44:17), Testing, Core Guidelines, Smart Pointers (Olsen, 49:07), Debugging, Standard Library Containers (Grimm), OOP, Name Lookup, Move Semantics (Fertig, 1:02:06), Value Categories, API Design. Individual talks checked with ytmeta: RAII Rfu06XAhx90 (2022-12-13), Value Semantics G9MxNwUoSt0, Smart Pointers YokY6HzLkXs, Containers ZMUKa2kWtTk, Templates HqsEHG0QJXU; all playable, topic from descriptions. | A, T |
| Back to Basics: Undefined Behavior (`cppcon-undefined-behavior`) | https://www.youtube.com/watch?v=NpL9YnxnOqM | CppCon, 1:02:07, 2021-12-27, playable. Description: definition, terminology, why UB exists, examples. | A, T |
| Learn C++ (`learncpp`) | https://www.learncpp.com/ | Content: chapter list incl. 11 Function Templates, 12 Compound Types: References and Pointers, 16 std::vector, 18 Iterators and Algorithms (under construction), 22 Move Semantics and Smart Pointers, 26 Templates and Classes; lesson on uninitialized variables and undefined behavior; mentions C++20 and C++23. | Content |
| C++ Core Guidelines (`cpp-core-guidelines`) | https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines | Content: editors Bjarne Stroustrup and Herb Sutter; R (resource management) and ES sections present. | Content |
| Exercism C++ (`exercism-cpp`) | https://exercism.org/tracks/cpp | Content: 101 exercises, 19 concepts. | Content |
| A Tour of C++ 3e (`tour-of-cpp-3e`, book) | https://www.stroustrup.com/tour3.html | Content: "A Tour of C++ (Third edition)", Addison-Wesley, September 2022, covers C++20. | Content |

**Modern C++ video gap (from prior research) is closed** by the official CppCon Back to Basics track. Newer single talks also verified (A, T): Move Semantics (Ben Saks, CppCon 2025, szU5b972F7E, 1:03:31, uploaded 2026-03-24) and Lifetime Management (Phil Nash, CppCon 2024, aMvIv6blzBs, 52:47). The 2022 playlist was kept because it covers six `know` items in one list. The 2018 freeCodeCamp basics course is not used. Iterator invalidation is covered by the Containers talk and learncpp only in part (learncpp chapter 18 is marked "under construction"). Start: read `learncpp` (covers every item in order), practice `exercism-cpp`. No watch start: the playlist is a menu of talks.

## Interview links

All hrefs were copied from `scratchpad/lp/interview-links.txt` and checked by script against it. Java, C# and Go have no language question sets, so they link to OOP & SOLID, Concurrency, Backend Async and DSA, which are language-neutral.

## Gaps and limitations

- Java: no free modern (17/21) video covers streams, generics and exceptions (see section 5).
- TypeScript: runtime validation of API data is not covered by any listed resource; `howToUse` says so.
- C++: iterator invalidation has only partial coverage.
- Python: type hints are covered only by the mypy cheat sheet.
- Possible overlap with other groups: Lydia Hallie's event-loop video and javascript.info could also be chosen by the frontend group. If they are, the build's duplicate-URL check will fail, and one group should reference the other's id.
- Exercism and CS50P problem sets need a free account to submit. Exercism counts were read from the track pages on 2026-11-28 and will change.
- Several video descriptions promote paid products (Boot.dev, Conner Ardman's FrontendExpert). The videos are free.
- No captions were sampled. T rests on descriptions, chapters and playlist titles. Not a technical-accuracy review, and not a human expert review.
- `npx tsc --noEmit` passed. A local script also checked my eight topics against the build rules for these files (known ids, start ids in their lists, Watch kinds, durations and counts, interview hrefs, unique URLs). `npm run build` was not run, as the brief says. The topics are not yet listed in `content/learning.ts` (orchestrator).
