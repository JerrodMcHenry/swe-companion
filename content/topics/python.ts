import type { Topic } from "../types";

const topic: Topic = {
  slug: "python",
  title: "Python",
  summary: "Python for engineers: data model, collections, functions, classes, packaging and type hints.",
  why: "Python is the most common language in data, machine learning and AI work, appears in many backend and infrastructure postings, and is a popular choice for coding interviews.",
  know: [
    "Names, references and mutability: what assignment and argument passing really do",
    "Built-in collections (list, dict, set, tuple) and the cost of their common operations",
    "Comprehensions, slicing and unpacking",
    "Functions: default arguments, *args and **kwargs, closures and decorators",
    "Classes, dunder methods and dataclasses",
    "Exceptions and context managers (with)",
    "Iterators and generators, and when lazy evaluation helps",
    "Modules, packages, virtual environments and pip",
    "Type hints and checking them with a type checker",
  ],
  watch: ["batchelder-names-values", "powell-python-expert", "cs50p-lectures"],
  read: ["python-tutorial", "python-time-complexity", "mypy-cheat-sheet"],
  practice: ["exercism-python"],
  practiceNote: "Then package one small script as a module with a virtual environment, type hints and a test, and run a type checker over it.",
  books: ["fluent-python-2e"],
  start: { read: "python-tutorial", practice: "exercism-python" },
  howToUse: "The Python Tutorial covers most of the list, including dataclasses, iterators and generators (section 9) and virtual environments (section 12); the time-complexity page gives the cost of collection operations, and type hints are covered only by the mypy cheat sheet. Batchelder's talk explains names and mutability, and Powell's covers dunder methods, decorators, generators and context managers. New programmers should start with CS50P instead.",
  interview: [
    { title: "Python questions", href: "/questions/python", detail: "Questions with answers on the language, collections and common pitfalls." },
    { title: "Python: Built-in collections", href: "/questions/python?group=Built-in+collections", detail: "Choosing a collection and the cost of its operations." },
    { title: "Python: Data model & types", href: "/questions/python?group=Data+model+%26+types", detail: "Mutability, identity and equality." },
    { title: "Python: Functions & scope", href: "/questions/python?group=Functions+%26+scope", detail: "Closures, decorators and default arguments." },
    { title: "Python: Errors, modules & type hints", href: "/questions/python?group=Errors,+modules+%26+type+hints", detail: "Exceptions, imports, packaging and typing." },
  ],
  checked: "2026-11-28",
};

export default topic;
