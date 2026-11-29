import type { Topic } from "../types";

const topic: Topic = {
  slug: "csharp-dotnet",
  title: "C# and .NET",
  summary: "C# and .NET: types, LINQ, async/await, generics, exceptions and the dotnet CLI.",
  why: "C# is one of several backend languages; pick it if your target employers ask for it. It is common in Microsoft-centred enterprises, including many insurers and healthcare organisations, and in game development.",
  know: [
    "Value and reference types, classes, structs and records",
    "Interfaces, inheritance and object-oriented design in C#",
    "Generics and the collection types (List, Dictionary)",
    "LINQ queries over collections",
    "Exceptions and using for disposal",
    "async and await with Task, and not blocking on async code",
    "Projects, NuGet packages and the dotnet CLI",
  ],
  watch: ["dotnet-csharp-beginners", "toub-async-from-scratch"],
  read: ["csharp-tour", "csharp-using-statement", "csharp-async", "dotnet-cli"],
  practice: ["exercism-csharp", "devinterview-csharp"],
  practiceNote: "Then create a console app with dotnet new, add one NuGet package, and use LINQ and one async method.",
  start: { watch: "dotnet-csharp-beginners", read: "csharp-tour", practice: "exercism-csharp" },
  howToUse: "The official playlist covers basics, collections, LINQ and OOP; async is covered by the async guide and, in depth, the Toub video. The tour covers types, generics and exceptions, the using page covers disposal, and the CLI page covers projects and NuGet. Web APIs in ASP.NET Core belong to the backend framework step.",
  interview: [
    { title: "OOP & SOLID: Classes & objects", href: "/questions/oop-solid?group=Classes+%26+objects", detail: "Object-oriented questions often asked in C# interviews." },
    { title: "Backend Engineering: Async", href: "/questions/backend-engineering?group=Async", detail: "Asynchronous work in backend services." },
    { title: "Data Structures & Algorithms", href: "/questions/data-structures-algorithms", detail: "Coding rounds you can usually take in C#." },
  ],
  checked: "2026-11-28",
};

export default topic;
