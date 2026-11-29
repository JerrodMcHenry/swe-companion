import type { Question } from "../types";

const questions: Question[] = [
  // ----- Linux & troubleshooting -----
  {
    group: "Linux & troubleshooting",
    question: "Users say a Linux server is slow. How do you investigate?",
    answer: "Start with scope: which requests are slow, since when, and what changed (a deploy, a config change, more traffic). Then check each resource for utilization, saturation and errors rather than guessing (the USE method). uptime and top show load and the busiest processes; vmstat 1 shows run-queue length, swapping and time waiting on I/O; free -m shows available memory; iostat -x shows disk utilization and latency; ss -s and sar -n DEV show network load; dmesg shows kernel errors such as out-of-memory kills or disk faults. Once one resource looks saturated, narrow to the process responsible and mitigate first (roll back, restart, shed load) if users are affected, then find the root cause.",
    code: `uptime                 # load averages
vmstat 1 5             # r = run queue, si/so = swapping, wa = I/O wait
free -m                # look at "available"
iostat -xz 1 3         # disk %util and await
dmesg -T | tail        # OOM kills, disk errors`,
    followUps: ["CPU looks idle but load is high. What could explain that?", "What would you check first if the slowdown started right after a deploy?"],
    source: { title: "Brendan Gregg — USE Method: Linux Performance Checklist", url: "https://www.brendangregg.com/USEmethod/use-linux.html" },
  },
  {
    group: "Linux & troubleshooting",
    question: "What does load average measure? Is a load average of 8 high?",
    answer: "Load average is an exponentially weighted average of the number of tasks (threads) that are running, waiting for a CPU, or in uninterruptible sleep (usually waiting for disk, sometimes for NFS or a kernel lock), over roughly 1, 5 and 15 minutes. Whether 8 is high depends on the number of CPUs: on a 16-core machine it may be fine, on a 2-core machine processes are queuing. Because Linux counts tasks in uninterruptible sleep, high load with idle CPUs usually points to disk, storage or network file system waits; vmstat's b and wa columns confirm it. Compare the three numbers to see whether load is rising or falling.",
    code: `nproc        # number of CPUs to compare against
uptime       # load averages: 1, 5 and 15 minutes`,
    source: { title: "uptime(1) — Linux manual page", url: "https://man7.org/linux/man-pages/man1/uptime.1.html" },
  },
  {
    group: "Linux & troubleshooting",
    question: "An alert says a server's disk is full. What do you do?",
    answer: "Confirm with df -h which file system is full, and df -i in case it has run out of inodes (many small files) rather than space. Find what grew with du, usually logs, temporary files, core dumps or container images. If df says the disk is full but du cannot find the files, a process is probably holding a deleted file open: lsof +L1 lists them, and restarting or signalling that process (for example to reopen its log) frees the space. Free space safely first (compress or move old logs, truncate a runaway log rather than deleting it while open), then fix the cause with log rotation, retention limits and an earlier alert.",
    code: `df -h ; df -i
sudo du -xh /var | sort -h | tail
sudo lsof +L1          # deleted files still held open`,
    followUps: ["Why might deleting a large log file not free any space?"],
    source: { title: "lsof(8) — Linux manual page", url: "https://man7.org/linux/man-pages/man8/lsof.8.html" },
  },
  {
    group: "Linux & troubleshooting",
    question: "A process disappeared and the kernel log says \"Out of memory: Killed process\". What happened, and what do you do?",
    answer: "The system ran out of memory it could reclaim, so the kernel's out-of-memory killer chose the process with the highest OOM score (mostly how much memory it uses, adjusted by oom_score_adj) and killed it to keep the machine alive. A \"Memory cgroup out of memory\" message means a cgroup or container limit was hit, not the whole machine. Linux overcommits memory by default, so allocations succeed until pages are actually used. Find which process was killed and why memory grew: a leak, a traffic spike, too many workers, or a limit set too low. Fixes are reducing memory use, adding memory, limiting the service's memory (with a cgroup or container limit) so one service cannot starve the rest, and alerting on memory before it runs out.",
    code: `dmesg -T | grep -i -E "out of memory|killed process"
journalctl -k --since "1 hour ago"`,
    followUps: ["How does this differ from a container being OOMKilled in Kubernetes?"],
    source: { title: "Linux kernel documentation — /proc/sys/vm (overcommit and OOM settings)", url: "https://www.kernel.org/doc/html/latest/admin-guide/sysctl/vm.html" },
  },
  {
    group: "Linux & troubleshooting",
    question: "A service will not start after a configuration change. How do you find out why?",
    answer: "Ask systemd for its state and last log lines with systemctl status, then read the full logs for that unit with journalctl -u, looking at the first error rather than the last. Common causes are a syntax error in the config (many programs have a check mode, such as nginx -t), a port already in use, missing permissions on a file, or a missing environment variable. If the change is the cause and users are affected, revert it first, then fix and test the new config.",
    code: `systemctl status myapp
journalctl -u myapp --since "10 min ago" --no-pager
sudo ss -tlnp | grep :8080     # is something else on the port?`,
    source: { title: "systemd — journalctl manual page", url: "https://www.freedesktop.org/software/systemd/man/latest/journalctl.html" },
  },

  // ----- Containers & Kubernetes -----
  {
    group: "Containers & Kubernetes",
    question: "A pod is in CrashLoopBackOff. How do you debug it?",
    answer: "CrashLoopBackOff means the container keeps exiting and the kubelet is restarting it with an increasing delay (capped at five minutes). Run kubectl describe pod to see the last state, exit code and events, then kubectl logs --previous to read the output of the crashed attempt. Exit code 137 with reason OOMKilled means it exceeded its memory limit; other common causes are a missing config value or Secret, a wrong command, a dependency it cannot reach at startup, or a liveness probe that kills it before it is ready. Fix the cause; deleting the pod or loosening the probe only hides it.",
    code: `kubectl describe pod <pod>          # Last State, Exit Code, Events
kubectl logs <pod> --previous       # output of the crashed container
kubectl get events --sort-by=.lastTimestamp`,
    followUps: ["How would you debug it if the container exits before writing any logs?"],
    source: { title: "Kubernetes Docs — Pod Lifecycle (container restarts)", url: "https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/" },
  },
  {
    group: "Containers & Kubernetes",
    question: "A pod stays in Pending. What could be wrong?",
    answer: "Pending means the scheduler has not placed the pod on a node. kubectl describe pod shows the scheduler's reason in the events. Common causes: no node has enough unrequested CPU or memory for its requests, a nodeSelector or affinity rule matches no node, nodes have taints the pod does not tolerate, or a PersistentVolumeClaim it needs is not bound. Fix the request, the rule or the volume, or add capacity. If kubectl get pod -o wide already shows a node, scheduling succeeded and the wait is on that node, usually pulling the image or mounting a volume.",
    code: `kubectl describe pod <pod>      # look for FailedScheduling events
kubectl describe nodes | grep -A5 "Allocated resources"`,
    source: { title: "Kubernetes Docs — Debug Pods", url: "https://kubernetes.io/docs/tasks/debug/debug-application/debug-pods/" },
  },
  {
    group: "Containers & Kubernetes",
    question: "What is the difference between liveness, readiness and startup probes? What goes wrong when they are misconfigured?",
    answer: "A readiness probe decides whether the pod receives traffic from Services; failing it removes the pod from load balancing without restarting it. A liveness probe decides whether the container should be restarted; failing it kills the container. A startup probe holds off the other probes until a slow-starting app is up. Common mistakes: a liveness probe that checks a database, so a database outage restarts every pod at once; a liveness probe with too short a delay, causing restart loops on slow starts; and no readiness probe, so traffic reaches pods before they can serve it.",
    followUps: ["What should a readiness endpoint check?"],
    source: { title: "Kubernetes Docs — Configure Liveness, Readiness and Startup Probes", url: "https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/" },
  },
  {
    group: "Containers & Kubernetes",
    question: "What are CPU and memory requests and limits? What happens when a container exceeds them?",
    answer: "Requests are what the scheduler reserves: a pod is placed only on a node with that much unrequested capacity. Limits are the maximum the container may use, enforced by the kernel through cgroups. Exceeding the CPU limit throttles the container, which shows up as latency rather than errors. Exceeding the memory limit gets a process in the container killed by the kernel (OOMKilled), though only once the kernel reclaims memory, so it may not happen immediately. Using memory above the request is allowed up to the limit, but when a node runs short of memory the kubelet evicts pods whose usage exceeds their requests first; requests and limits also set the QoS class (Guaranteed, Burstable or BestEffort). Setting requests too low overpacks nodes; setting memory limits too low causes restarts under load.",
    followUps: ["Why do some teams set CPU requests but no CPU limits?"],
    source: { title: "Kubernetes Docs — Resource Management for Pods and Containers", url: "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/" },
  },
  {
    group: "Containers & Kubernetes",
    question: "How does a Service route traffic to pods, and how should traffic from outside the cluster get in?",
    answer: "A Service gives a stable virtual IP and DNS name to the set of pods matched by its label selector. The control plane tracks those pods' addresses in EndpointSlices, and kube-proxy on each node (or a CNI plugin that replaces it) programs rules that send traffic for the virtual IP to a ready pod; pods failing readiness are skipped. ClusterIP is reachable inside the cluster, NodePort opens a port on every node, and LoadBalancer asks the cloud for an external load balancer. For HTTP routing by host and path, the Kubernetes project now recommends Gateway API (GatewayClass, Gateway and HTTPRoute). The Ingress API still works but is frozen, and the community Ingress NGINX controller was retired in March 2026, so new setups should use Gateway API or a maintained controller.",
    followUps: ["A Service has no endpoints. What do you check?"],
    source: { title: "Kubernetes Docs — Ingress (note on Gateway API and the frozen Ingress API)", url: "https://kubernetes.io/docs/concepts/services-networking/ingress/" },
  },
  {
    group: "Containers & Kubernetes",
    question: "Review this Deployment. What would you change before it goes to production?",
    answer: "The latest tag makes deployments unrepeatable and rollbacks unreliable: pin a version or digest. One replica means any restart or node drain is an outage. There are no resource requests or limits, so scheduling is guesswork and one pod can starve a node. There are no probes, so traffic arrives before the app is ready and a hung process is never restarted. The database password is in plain text in the manifest, which ends up in Git: reference a Secret, ideally populated from a secret manager.",
    code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: orders
spec:
  replicas: 1
  selector:
    matchLabels: { app: orders }
  template:
    metadata:
      labels: { app: orders }
    spec:
      containers:
        - name: orders
          image: registry.example.com/orders:latest
          ports: [{ containerPort: 8080 }]
          env:
            - name: DB_PASSWORD
              value: "s3cret"`,
    followUps: ["How would you stop a node drain from taking down every replica at once?"],
    source: { title: "Kubernetes Docs — Images (avoid the :latest tag in production)", url: "https://kubernetes.io/docs/concepts/containers/images/" },
  },

  // ----- CI/CD & infrastructure as code -----
  {
    group: "CI/CD & infrastructure as code",
    question: "Compare rolling, blue-green and canary deployments. When would you use each?",
    answer: "A rolling deployment replaces instances a few at a time; it is the default in Kubernetes and needs little extra capacity (a surge of a few instances), but old and new versions run side by side and rollback is another rollout. Blue-green runs the new version as a full separate environment and switches traffic at once; rollback is instant, but it doubles capacity during the release. A canary sends a small share of traffic to the new version, compares its error rate and latency with the old version, and continues only if they match; it limits the blast radius of a bad change and suits high-traffic services with good metrics. All three need backward-compatible database changes, because both versions run at the same time.",
    followUps: ["How large should a canary be, and how long should it run?"],
    source: { title: "The Site Reliability Workbook — Canarying Releases", url: "https://sre.google/workbook/canarying-releases/" },
  },
  {
    group: "CI/CD & infrastructure as code",
    question: "Design a CI/CD pipeline for a containerized web service.",
    answer: "On every pull request: lint, unit tests and a build, fast enough to give feedback in minutes. On merge to the main branch: build the image once, tag it with the commit, scan it, and push it to a registry. Deploy that same image to staging, run integration or smoke tests, then promote it to production with a canary or rolling deployment that watches error rate and latency and rolls back automatically. Keep configuration per environment outside the image, give the pipeline short-lived, least-privilege credentials, and require review for production changes. Mention how long a change takes to reach production and how you would roll back.",
    followUps: ["Why build the artifact once instead of rebuilding it for each environment?", "Where would database migrations run?"],
    source: { title: "Martin Fowler — Continuous Integration", url: "https://martinfowler.com/articles/continuousIntegration.html" },
  },
  {
    group: "CI/CD & infrastructure as code",
    question: "What is GitOps, and how does it differ from a pipeline that pushes deployments?",
    answer: "In GitOps the desired state of the system is declared in a Git repository, and a software agent in the environment (such as Argo CD or Flux) continuously pulls it and reconciles the live state to match. In a push model, the CI pipeline runs kubectl or a deploy script with credentials to the cluster. GitOps keeps cluster credentials out of CI, makes every change a reviewed commit, gives rollback by reverting, and detects and corrects drift. The cost is another system to run and the discipline that nobody changes the cluster by hand.",
    source: { title: "OpenGitOps — GitOps principles", url: "https://opengitops.dev/" },
  },
  {
    group: "CI/CD & infrastructure as code",
    question: "What is Terraform state, and why do teams store it remotely with locking?",
    answer: "State is Terraform's record of which real resources correspond to which resources in your code, along with their attributes, so a plan can work out what to create, change or destroy. Kept on a laptop it gets lost and cannot be shared. A remote backend (for example an object storage bucket or HCP Terraform) lets the team and CI use one copy, and locking stops two applies from running at once and corrupting it. State can contain secrets in plain text, so restrict access and enable encryption on the backend. OpenTofu works the same way.",
    followUps: ["Someone changed a resource in the console. What will the next plan show?"],
    source: { title: "Terraform Docs — State", url: "https://developer.hashicorp.com/terraform/language/state" },
  },
  {
    group: "CI/CD & infrastructure as code",
    question: "Review this Terraform plan for a change that only renames a database. Would you approve it?",
    answer: "No. The -/+ marker and \"must be replaced\" mean Terraform will destroy the existing database and create a new, empty one, because the AWS provider cannot change a database instance's initial database name (db_name) in place. Approving this would delete the data. Check which attribute forces replacement, decide whether the rename is needed at all, and if it is, plan a migration. (If only the resource's name in the code changed, a moved block avoids any replacement.) Protect stateful resources with lifecycle prevent_destroy and deletion protection, and always read a plan for destroys and replacements before applying.",
    code: `  # aws_db_instance.orders must be replaced
-/+ resource "aws_db_instance" "orders" {
      ~ db_name = "orders" -> "orders_main" # forces replacement
        # (40 unchanged attributes hidden)
    }

Plan: 1 to add, 0 to change, 1 to destroy.`,
    followUps: ["How would you make a plan like this fail CI automatically?"],
    source: { title: "Terraform Docs — The lifecycle meta-argument (prevent_destroy)", url: "https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle" },
  },

  // ----- Reliability & incidents -----
  {
    group: "Reliability & incidents",
    question: "Define SLIs and SLOs for a checkout API.",
    answer: "Pick indicators that reflect what users experience, measured as good events over valid events. Availability: the share of checkout requests that return a non-5xx response. Latency: the share of requests served under a threshold, such as 99% under 500 ms, measured at the load balancer rather than averaged. Then set targets over a window, for example 99.9% availability over 28 days, which allows an error budget of 0.1% of requests: about 40 minutes of complete outage in 28 days if traffic were steady. Set the target from what users need and what the system achieves today, not 100%; alert on the rate the budget is being spent, and agree what happens when it runs out, such as pausing risky releases.",
    followUps: ["Why not set the SLO to 100%?", "How would you alert on an SLO without paging on every blip?"],
    source: { title: "The Site Reliability Workbook — Implementing SLOs", url: "https://sre.google/workbook/implementing-slos/" },
  },
  {
    group: "Reliability & incidents",
    question: "You are paged because the error rate has jumped. Walk through how you respond.",
    answer: "Acknowledge the page and confirm the impact from user-facing metrics. Declare an incident if it is serious and assign roles: an incident commander to coordinate, someone to communicate with stakeholders, and responders working on the problem. Mitigate first: if a recent deploy or config change lines up with the start, roll it back; otherwise shift traffic, add capacity or disable the failing feature. Keep a timeline of what was seen and done, give regular status updates, and only after users are no longer affected look for the root cause. Close with a blameless postmortem.",
    followUps: ["When would you escalate or bring in more people?"],
    source: { title: "The Site Reliability Workbook — Incident Response", url: "https://sre.google/workbook/incident-response/" },
  },
  {
    group: "Reliability & incidents",
    question: "What makes a good postmortem?",
    answer: "It is blameless: it assumes people acted reasonably with the information they had and looks for the system and process gaps that allowed the failure. It records the impact (who was affected, for how long), a timeline, how the problem was detected and mitigated, the root cause and contributing factors, what went well and what did not, and action items with owners and priorities. It is written soon after the incident, reviewed and shared. A postmortem whose action items are never done has little value.",
    source: { title: "Site Reliability Engineering — Postmortem Culture: Learning from Failure", url: "https://sre.google/sre-book/postmortem-culture/" },
  },
  {
    group: "Reliability & incidents",
    question: "Estimate the servers and storage needed to ingest and keep 30 days of application logs: 2 million log lines per second, 500 bytes each.",
    answer: "State your assumptions and do the arithmetic aloud. 2 million lines x 500 bytes is 1 GB per second, about 86 TB per day and about 2.6 PB for 30 days before compression. With 5x compression that is about 520 TB; with three replicas, about 1.6 PB of raw disk. If one ingestion server handles about 100 MB per second, you need about 10 servers for average load; plan for the peak (say 2x) and for losing a zone, so about 30 across three zones. Then refine: is the 30-day retention needed for all logs, can old data move to cheaper object storage, and how will you know the estimates are wrong?",
    followUps: ["How does the design change if traffic doubles every year?", "What breaks first if one zone fails?"],
    source: { title: "The Site Reliability Workbook — Introducing Non-Abstract Large System Design", url: "https://sre.google/workbook/non-abstract-design/" },
  },
  {
    group: "Reliability & incidents",
    question: "What are RPO and RTO, and how do they decide a disaster recovery strategy?",
    answer: "The recovery point objective (RPO) is how much data, measured in time, you can afford to lose; the recovery time objective (RTO) is how long the service can be down. Tighter objectives cost more. Backup and restore is cheapest but takes hours to recover. A pilot light keeps data replicated and core systems ready to scale up; warm standby keeps a smaller full copy running; active-active serves traffic from several regions and recovers almost immediately at the highest cost and complexity. Whichever you choose, backups only count if you regularly test restoring them.",
    followUps: ["How would you test a disaster recovery plan without causing an outage?"],
    source: { title: "AWS Whitepaper — Disaster recovery options in the cloud", url: "https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html" },
  },

  // ----- Cloud & networking -----
  {
    group: "Cloud & networking",
    question: "A service needs to read files from one storage bucket. How do you grant access with least privilege?",
    answer: "Give the service its own identity (a role or service account), not a user's keys. Attach a policy that allows only the read actions it needs on that one bucket (s3:GetObject on its objects; s3:ListBucket on the bucket itself only if it must list), not a wildcard action or resource, and add conditions where useful. Remember that an explicit deny in any applicable policy overrides an allow. Let the platform deliver temporary credentials to the workload instead of storing access keys. Then review: use access logs or tools such as IAM Access Analyzer to find unused permissions and remove them, and make sure nothing else grants broader access to the bucket.",
    code: `{
  "Effect": "Allow",
  "Action": ["s3:GetObject"],
  "Resource": "arn:aws:s3:::reports-bucket/*"
}`,
    followUps: ["What is the difference between an identity-based and a resource-based policy?"],
    source: { title: "AWS Docs — Security best practices in IAM", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html" },
  },
  {
    group: "Cloud & networking",
    question: "How should a CI pipeline authenticate to a cloud provider to deploy?",
    answer: "Avoid storing long-lived cloud access keys as CI secrets. Use OpenID Connect federation: the CI system issues a short-lived signed token describing the run (repository, branch, environment), the cloud provider trusts that issuer, and exchanges the token for temporary credentials for one role. Restrict the trust to the specific repository and branch or environment, give the role only the permissions the deploy needs, and the credentials expire on their own. Kubernetes workloads use the same idea through workload identity.",
    source: { title: "GitHub Docs — OpenID Connect", url: "https://docs.github.com/en/actions/concepts/security/openid-connect" },
  },
  {
    group: "Cloud & networking",
    question: "Service A cannot connect to service B. How do you work out where the problem is?",
    answer: "Go layer by layer from A. Does B's name resolve (dig or nslookup), and to the address you expect? Is anything listening on B's port (ss -tlnp on B), and is B healthy? Can A reach the port at all: curl or nc from A distinguishes \"connection refused\" (usually reached the host with nothing listening, though a firewall that rejects also causes it) from a timeout (usually a firewall, security group, network ACL or network policy dropping packets). Check the rules on both sides: security groups are stateful, while network ACLs are stateless and need return traffic allowed too. In Kubernetes, also check the Service selector matches B's pods and that the Service has endpoints, and check NetworkPolicies: once any policy selects B's pods for ingress, only the traffic it allows gets in (enforced only if the network plugin supports policies). Finally check TLS and authentication errors once the connection succeeds.",
    code: `dig +short b.internal
curl -v --max-time 5 http://b.internal:8080/health
kubectl get endpointslices -l kubernetes.io/service-name=b`,
    followUps: ["Why does a timeout point somewhere different from a connection refused?"],
    source: { title: "Kubernetes Docs — Debug Services", url: "https://kubernetes.io/docs/tasks/debug/debug-application/debug-service/" },
  },
];

export default questions;
