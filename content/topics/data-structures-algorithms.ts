import type { Topic } from "../types";

const topic: Topic = {
  slug: "data-structures-algorithms",
  title: "Data structures and algorithms",
  summary: "Complexity, core data structures, searching, sorting, graphs, recursion and dynamic programming.",
  why: "Coding interviews at most employers test whether you can choose the right data structure and reason about running time. The same skills keep everyday code fast and simple.",
  know: [
    "Big-O time and space complexity, and comparing two solutions by it",
    "Arrays, strings and hash maps: the costs of lookup, insert and delete",
    "Stacks, queues and linked lists, and when each fits",
    "Trees, binary search trees and heaps (priority queues)",
    "Graphs: representing them, breadth-first and depth-first search",
    "Binary search, and how the common sorting algorithms work and what they cost",
    "Recursion: base cases, the call stack and when to convert to iteration",
    "Dynamic programming basics: memoization and tabulation",
    "Recognizing which pattern a new problem needs, then optimizing a brute-force answer",
  ],
  watch: ["neetcode-big-o", "cs50x-lecture-3", "fiset-data-structures", "fcc-graph-algorithms", "fcc-dynamic-programming"],
  read: ["tih-array", "tih-recursion"],
  practice: ["visualgo"],
  practiceNote: "Then work through the coding problems by pattern, starting with arrays and hashing, and say the time and space complexity aloud for each solution.",
  howToUse: "Each video covers different items: NeetCode for complexity, CS50 for searching, sorting and recursion, Fiset for the data structures (stop after hash tables), and the two Zablan courses for graphs and dynamic programming. The Tech Interview Handbook pages add array techniques and recursion corner cases. Pattern recognition comes from practice: each problem pattern in the app links its own explanation, and the interview guide below covers approaching an unseen problem.",
  interview: [
    { title: "Data Structures & Algorithms questions", href: "/questions/data-structures-algorithms", detail: "Concept questions with answers on complexity, data structures, sorting, graphs and dynamic programming." },
    { title: "Complexity", href: "/questions/data-structures-algorithms?group=Complexity", detail: "Big-O questions interviewers ask about your own solutions." },
    { title: "Arrays & hashing problems", href: "/problems?pattern=Arrays+%26+hashing", detail: "The first coding pattern to practise, in preparation order." },
    { title: "Performing in interviews", href: "/getting-hired/performing-in-interviews", detail: "How to approach an unseen coding problem and talk through it." },
  ],
  checked: "2026-11-28",
};

export default topic;
