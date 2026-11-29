import type { Topic } from "../types";

const topic: Topic = {
  slug: "programming-fundamentals",
  title: "Programming fundamentals",
  summary: "Programming from zero: variables, control flow, functions, collections and debugging.",
  why: "Every engineering role starts with writing small, correct programs. Career switchers need this foundation before data structures, frameworks or interview problems make sense.",
  know: [
    "Variables, basic types (numbers, strings, booleans) and converting between them",
    "Conditionals and loops, and tracing by hand what a short program does",
    "Writing functions with parameters and return values, and why scope matters",
    "Lists and dictionaries: storing, looking up and iterating over data",
    "Reading an error message and traceback, and handling expected errors with exceptions",
    "Breaking a problem into steps (pseudocode) before writing code",
    "Running a program from a file and the command line, and testing it with a few inputs",
  ],
  watch: ["cs50p-lectures", "cs50x-lecture-0"],
  read: ["think-python-3e"],
  practice: ["cs50p-problem-sets"],
  practiceNote: "Then write one small program of your own from a blank file, such as a tip calculator or a word counter, and test it on unusual inputs.",
  start: { watch: "cs50p-lectures", read: "think-python-3e", practice: "cs50p-problem-sets" },
  howToUse: "CS50P Lectures 0 to 3 (functions, conditionals, loops, exceptions) with Problem Sets 0 to 3 cover the whole list; Think Python chapters 1 to 11 are the written alternative. CS50x Lecture 0 is an optional, language-free introduction to algorithms and pseudocode.",
  interview: [
    { title: "Data Structures & Algorithms: Interview approach", href: "/questions/data-structures-algorithms?group=Interview+approach", detail: "How to talk through a coding problem once the basics are in place." },
    { title: "Arrays & hashing problems", href: "/problems?pattern=Arrays+%26+hashing", detail: "The first coding problems to try after the fundamentals." },
  ],
  checked: "2026-11-28",
};

export default topic;
