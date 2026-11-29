import type { Topic } from "../types";

const topic: Topic = {
  slug: "linux-troubleshooting",
  title: "Linux troubleshooting and performance",
  summary: "The USE method, performance tools, CPU, memory, disk and network debugging, systemd logs and /proc.",
  why: "When a production server is slow or broken, someone has to find out why from a shell. Candidate and third-party reports describe live Linux troubleshooting rounds for SRE and production engineering roles.",
  know: [
    "A method before tools: check utilization, saturation and errors for each resource (the USE method), and ask what changed",
    "Load average and CPU: uptime, top, vmstat and mpstat, and the difference between busy CPUs and processes waiting on I/O",
    "Memory: free, available versus cached memory, swapping, and finding the out-of-memory killer in the kernel log",
    "Disk: df and df -i for space and inodes, du to find what is large, iostat for latency, and deleted files still held open (lsof +L1)",
    "Network: ss for sockets and listening ports, ping and curl for reachability, dig for DNS, and tcpdump when you need packets",
    "Services and logs: systemctl status, journalctl and dmesg",
    "What a process is doing: /proc/<pid>, strace for system calls and perf for CPU profiles",
  ],
  watch: ["gregg-lisa19-linux-performance", "rhel-linux-performance"],
  read: ["gregg-use-linux-checklist", "sre-effective-troubleshooting", "journalctl-man"],
  practice: ["sadservers"],
  practiceNote: "In a disposable VM or container, fill the disk, start a CPU-heavy process and stop a service, then find each problem using only the checklist's commands.",
  books: ["gregg-systems-performance-2e"],
  start: { watch: "gregg-lisa19-linux-performance", read: "gregg-use-linux-checklist", practice: "sadservers" },
  howToUse: "Gregg's talk gives the method and tools; the Red Hat livestream is a slower, entry-level walkthrough of the same diagnosis. The checklist maps each resource to a command; the SRE chapter covers the reasoning. Assumes the shell basics in Linux and the command line; Gregg's perf examples page in Low-latency performance covers profiling in more depth.",
  interview: [
    { title: "Infrastructure & Reliability: Linux & troubleshooting", href: "/questions/infrastructure-reliability?group=Linux+%26+troubleshooting", detail: "A slow server, a full disk and a process killed for memory." },
    { title: "Operating Systems: Processes & memory", href: "/questions/operating-systems?group=Processes+%26+memory", detail: "Processes, threads and virtual memory underneath the tools." },
    { title: "Git, Tools & AI: Command line", href: "/questions/git-tools-ai?group=Command+line", detail: "Pipes, environment variables and finding a stuck process." },
  ],
  checked: "2026-11-28",
};

export default topic;
