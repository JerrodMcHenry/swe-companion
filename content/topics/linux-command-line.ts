import type { Topic } from "../types";

const topic: Topic = {
  slug: "linux-command-line",
  title: "Linux and the command line",
  summary: "Shell navigation, files and permissions, pipes, processes, SSH, text tools and scripts.",
  why: "Servers, containers and most developer tools run on Linux and are driven from a shell. Comfort at the command line makes you faster at debugging, deploying and automating.",
  know: [
    "Navigating and manipulating files: ls, cd, cp, mv, rm, find and man",
    "File permissions and ownership (chmod, chown) and what the permission bits mean",
    "Pipes and redirection: stdin, stdout, stderr and chaining commands",
    "Processes and signals: ps, top, kill, background jobs and exit codes",
    "Environment variables and PATH",
    "SSH: connecting to a remote machine and using keys",
    "Searching and transforming text with grep, sed and awk",
    "Writing a small bash script with variables, conditionals and loops",
    "Installing software with a package manager such as apt or Homebrew",
  ],
  watch: ["missing-semester-shell", "missing-semester-cli-env"],
  read: ["linuxcommand-learning-shell", "linuxcommand-shell-scripts"],
  practice: ["overthewire-bandit"],
  books: ["tlcl-book"],
  start: { watch: "missing-semester-shell", read: "linuxcommand-learning-shell", practice: "overthewire-bandit" },
  howToUse: "The two Missing Semester lectures complement each other: lecture 1 covers the shell, text tools and bash, lecture 2 covers streams, environment, signals, SSH and package managers. Shotts's lessons are a slower written route through files, permissions and scripting.",
  interview: [
    { title: "Command line questions", href: "/questions/git-tools-ai?group=Command+line", detail: "Questions with answers on common shell tasks." },
    { title: "Processes & memory", href: "/questions/operating-systems?group=Processes+%26+memory", detail: "What processes are and how the OS manages them." },
  ],
  checked: "2026-11-28",
};

export default topic;
