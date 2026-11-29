import type { Topic } from "../types";

const topic: Topic = {
  slug: "git-version-control",
  title: "Git and version control",
  summary: "Commits, branches, merging and rebasing, pull requests, conflicts and history.",
  why: "Every engineering team uses Git every day, and clean commits and pull requests are how colleagues judge your work. Interviewers often ask about branching, rebasing and fixing mistakes.",
  know: [
    "Git's model: commits are snapshots, and branches and HEAD are pointers to them",
    "The everyday loop: status, add, commit, diff and log",
    "Branching, merging and fast-forwards",
    "Rebasing versus merging, and why you do not rebase shared history",
    "Remotes: clone, fetch, pull, push, and the pull request workflow",
    "Resolving merge conflicts",
    "Inspecting and undoing: log, blame, restore, revert and reset",
    "Small, focused commits with clear messages",
  ],
  watch: ["missing-semester-git"],
  read: ["pro-git", "atlassian-merge-vs-rebase", "beams-commit-messages"],
  practice: ["learn-git-branching", "github-skills-intro"],
  practiceNote: "Then create a merge conflict on purpose in a practice repository and resolve it from the command line.",
  start: { watch: "missing-semester-git", read: "pro-git", practice: "learn-git-branching" },
  howToUse: "The lecture explains the model; Pro Git chapters 2, 3 and 5 are the reference for the commands, including conflicts and undoing. Atlassian covers rebasing, Chris Beams covers commit messages, and the GitHub exercise covers pull requests.",
  interview: [
    { title: "Git questions", href: "/questions/git-tools-ai?group=Git", detail: "Questions with answers on branching, rebasing, conflicts and undoing changes." },
    { title: "Code review", href: "/questions/testing-debugging?group=Code+review", detail: "How to give and receive review on pull requests." },
  ],
  checked: "2026-11-28",
};

export default topic;
