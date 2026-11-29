import type { Topic } from "../types";

const topic: Topic = {
  slug: "infrastructure-as-code",
  title: "Infrastructure as code",
  summary: "Terraform or OpenTofu: state, modules, plan and apply, drift and reviewing changes; Ansible for configuration.",
  why: "Most infrastructure teams create and change cloud resources through reviewed code rather than console clicks, so changes are repeatable and auditable. Terraform-style tools appear in most SRE and platform postings.",
  know: [
    "Declarative infrastructure: describe the desired resources and let the tool work out the changes",
    "The workflow: init, plan, review the plan, apply, and destroy what you no longer need",
    "State: what it records, remote backends with locking for teams, and why state files can contain secrets",
    "Variables, outputs and modules for reusing infrastructure across environments",
    "Drift: when real resources change outside the code, and how a plan reveals it",
    "Reviewing an infrastructure change: read the plan for replacements and deletions before approving",
    "Immutable infrastructure (replace rather than modify servers) versus configuration management tools such as Ansible",
    "Terraform and OpenTofu: the same language and workflow, different licences and governance",
  ],
  watch: ["hashicorp-intro-terraform", "devops-directive-terraform-course"],
  read: ["terraform-state", "opentofu-intro", "ansible-getting-started"],
  practice: ["terraform-docker-tutorial"],
  practiceNote: "Put one of your project's cloud resources in Terraform or OpenTofu, store state remotely with locking, change something in the console, and use a plan to find the drift.",
  books: ["terraform-up-and-running"],
  start: { watch: "hashicorp-intro-terraform", practice: "terraform-docker-tutorial" },
  howToUse: "Watch the first ten minutes of the HashiCorp video for the model, then use the DevOps Directive course (parts 3 to 7) for state, modules and environments and part 9 for running it from CI. In 2023 HashiCorp moved Terraform to the Business Source License and the community created OpenTofu (MPL 2.0, Linux Foundation); learn either, and use whichever your employer uses. Ansible is optional unless postings ask for it.",
  interview: [
    { title: "Infrastructure & Reliability: CI/CD & infrastructure as code", href: "/questions/infrastructure-reliability?group=CI/CD+%26+infrastructure+as+code", detail: "State, drift and reviewing a plan." },
    { title: "Backend Engineering: Logging & configuration", href: "/questions/backend-engineering?group=Logging+%26+configuration", detail: "Configuration and secrets across environments." },
  ],
  checked: "2026-11-28",
};

export default topic;
