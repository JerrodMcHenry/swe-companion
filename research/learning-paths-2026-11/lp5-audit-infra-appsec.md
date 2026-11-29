# LP5 audit — infrastructure-reliability and application-security question sets

Automated review (Claude), 2026-11-28, not a human expert review. Independent of the LP4 author. Scope: the 24 answers in `content/questions/infrastructure-reliability.ts` and the 23 in `content/questions/application-security.ts`. Group names unchanged.

Method: every answer `source` (46 unique URLs) fetched with curl (all HTTP 200), converted to text and searched for the supporting passage. Additional pages fetched to check claims: Kubernetes blog "Ingress NGINX Retirement" (2025-11-11), Kubernetes node-pressure eviction, Network Policies, Virtual IPs and Service Proxies, and the AWS provider source `internal/service/rds/instance.go` (main branch). Code run with Python 3.13.5 (`python3 -I`) and Pydantic 2.10.3 in the scratchpad; `echo` stood in for `ping` in the command-injection test. `npx tsc --noEmit` passes.

## infrastructure-reliability.ts (24)

| Q | Verdict | Change | Supporting text found | Not independently verified |
|---|---|---|---|---|
| Slow Linux server | OK | — | Gregg USE Linux checklist: per-resource utilization/saturation/errors with vmstat, iostat, sar, dmesg | — |
| Load average | Corrected | Exponentially weighted average of tasks (threads), D state can also be NFS or locks; "points to disk" softened to "usually … disk, storage or NFS waits", vmstat b/wa | uptime(1): "runnable or uninterruptible state … waiting for disk" | Exponential weighting and thread counting from kernel knowledge, not the man page |
| Disk full | OK | — | lsof(8): "+L1 will select open files that have been unlinked" | — |
| OOM kill | Corrected | "largest by its score" → highest OOM score (mostly memory use, adjusted by oom_score_adj); cgroup OOM message distinguished | kernel vm.html: overcommit_memory, oom_kill_allocating_task, panic_on_oom | oom_score wording is from proc(5) knowledge, not the cited page |
| Service will not start | OK | — | journalctl(1) `-u`, `--since` | — |
| CrashLoopBackOff | Corrected | "rather than raising the restart limits" (no such Kubernetes setting) → "deleting the pod or loosening the probe only hides it" | Pod lifecycle: backoff "capped at 300 seconds" | — |
| Pending | Caveat added | If the pod already has a node, the wait is image pull or volume mount (Pending phase also covers that) | Debug Pods: "stuck in Pending … can not be scheduled"; Pod lifecycle phase definition includes image download | — |
| Probes | OK | — | Probes task page | — |
| Requests and limits | Corrected | Memory-limit kill is reactive; added node-pressure eviction order (usage above requests first) and QoS classes | Resource management: "memory limits are enforced reactively … may not be immediately killed"; node-pressure eviction: "BestEffort or Burstable pods where the usage exceeds requests" evicted first | — |
| Service and external traffic | Corrected | "only ready pods are included" → EndpointSlices + kube-proxy (or CNI replacement) programs rules to ready pods | Virtual IPs page: kube-proxy "watches … Service and EndpointSlice objects"; Ingress page: "recommends using Gateway … Ingress API has been frozen"; K8s blog: maintenance halted and project retired March 2026 | Retirement date is from the blog, not the cited Ingress page |
| Review a Deployment | OK | — | Images: avoid `:latest` in production | — |
| Rolling/blue-green/canary | Corrected | Rolling "needs no extra capacity" → "little extra capacity (a surge)" (default maxSurge 25%) | Canarying chapter: canary definition, blue/green section | — |
| CI/CD pipeline | OK | — | Fowler CI (CI part; deployment stages editorial) | — |
| GitOps | OK | — | OpenGitOps: declarative, versioned, pulled, continuously reconciled | — |
| Terraform state | OK | — | Terraform State page | — |
| Review a Terraform plan | Corrected (defect) | Example used `identifier` as forcing replacement; current AWS provider renames `identifier` in place (`NewDBInstanceIdentifier` in ModifyDBInstance). Replaced with `db_name` (ForceNew: true) and reworded the explanation | provider source: `db_name` has `ForceNew: true`, `identifier` does not; lifecycle page: prevent_destroy | Older provider versions (pre-5.0) did force replacement on `identifier`; not run against a live plan |
| SLIs/SLOs | Caveat added | Error budget also expressed as ~40 min of full outage in 28 days at steady traffic (28×24×60×0.001 = 40.3) | Implementing SLOs: "error budget is 100% minus the SLO", "four-week rolling window" | — |
| Incident response | OK | — | Workbook incident response (IC, comms, ops roles) | — |
| Postmortem | OK | — | Postmortem culture chapter | — |
| Log capacity estimate | OK | Arithmetic rechecked: 1 GB/s, 86.4 TB/day, 2.59 PB, 518 TB at 5x, 1.56 PB ×3, 10→20→30 servers | NALSD chapter (method only; numbers invented and labelled as assumptions) | — |
| RPO/RTO | OK | — | AWS DR options whitepaper | — |
| Least-privilege bucket read | Corrected | Added s3:ListBucket on the bucket ARN only if listing is needed, and explicit-deny-overrides-allow | AWS IAM best practices (least privilege, Access Analyzer, temporary credentials) | Explicit-deny rule is from the IAM policy evaluation docs, not the cited page |
| CI to cloud auth | OK | — | GitHub OIDC concept page | — |
| Service A cannot reach B | Corrected | "Refused" can also be a rejecting firewall; added NetworkPolicy semantics (selected pods become isolated for ingress) and CNI enforcement caveat | Debug Services (endpoints); Network Policies: "isolated for ingress if there is any NetworkPolicy that both selects the pod…" | — |

## application-security.ts (23)

| Q | Verdict | Change | Supporting text found | Not independently verified |
|---|---|---|---|---|
| SSRF | Caveat added | Private-address check must cover IPv4, IPv6 and IPv4-mapped IPv6 | SSRF cheat sheet: "IP addresses (v4 and v6 to avoid bypasses)", redirects, IMDSv2 | — |
| Command injection snippet | OK | Verified: `shell=True` f-string runs the injected command; list form passes it as one argument; `ip_address` rejects `-c 99`, `1.1.1.1; id`, `0x7f.1` | OS Command Injection cheat sheet | Fix still allows any IP, including internal ones (acceptable for ping) |
| Path traversal snippet | Corrected (code) | Fix block now ends with `return send_file(path)`. Verified `os.path.join("/srv/reports","/etc/passwd")` = `/etc/passwd`; resolve + `is_relative_to` rejects `../../etc/passwd` and absolute paths | Path Traversal cheat sheet | — |
| pickle cookie | OK | Verified `__reduce__` payload executes on `pickle.loads` | Deserialization cheat sheet | — |
| Writing a finding | OK | — | WSTG v4.2 Reporting | WSTG has no explicit "steps to reproduce" field (LP4 note) |
| Threat modeling a feature | OK | — | Threat Modeling cheat sheet: four questions, STRIDE, mitigate/eliminate/transfer/accept | — |
| Forgot password | OK | — | Forgot Password cheat sheet: random, long, "Stored in a secure manner, as discussed in the Password Storage Cheat Sheet", single use, expiry, no lockout | — |
| File upload | OK | — | File Upload cheat sheet: extension allowlist, don't trust Content-Type, generated names, size limits, separate server | — |
| Multi-tenant | OK | — | Multi-Tenant cheat sheet: isolation models, RLS example, negative-path tests | — |
| Code review approach | OK | — | Secure Code Review cheat sheet | — |
| Reset token snippet | Corrected | "only a million" → 900,000 values; noted the check never expires/deletes; how to check a hashed token | Python secrets: 32 bytes "sufficient", compare_digest; `token_urlsafe(32)` gives 43 chars | — |
| AES-ECB + hard-coded key | OK | — | Cryptographic Storage cheat sheet | — |
| SAST triage | OK | — | Secure Code Review cheat sheet | — |
| BOLA vs BFLA | OK | — | API Top 10 2023 API1 | — |
| Mass assignment snippet | Corrected (code) | Fix showed only the model; added validate + `model_dump(exclude_unset=True)` loop. Ran with Pydantic 2.10.3: `role` ignored, `bio` untouched | API Top 10 2023 API3 | — |
| GraphQL | OK | — | GraphQL cheat sheet | — |
| Transitive CVE | OK | — | Vulnerable Dependency Management cheat sheet | — |
| Leaked API key | OK | — | GitHub Docs: revoke/rotate first | — |
| SLSA | OK | — | SLSA v1.2 Build track: L1 provenance, L2 signed by hosted platform, L3 hardened | — |
| Scanner placement/gating | OK | — | DevSecOps Guideline: secret scanning, SCA, SAST, IaC, DAST stages (gating advice editorial) | — |
| CVSS 9.8 vs 9.8 | OK | — | CVSS v4.0 User Guide: "CVSS Base (CVSS-B) … measure the severity … should not be used alone to assess risk" | EPSS 30-day wording from LP4's first.org/epss check, not re-fetched |
| Bug bounty | OK | — | Vulnerability Disclosure cheat sheet | — |
| Security champions | OK | — | Security Champions Guide (principles; rest editorial) | — |

## Counts

Reviewed 47. Corrected 15 (infra 11, appsec 4); caveat-only edits are counted as corrections here: infra Pending and SLO, appsec SSRF. Unchanged 32.

## Related topics

Checked the know lists and howToUse of the 15 named topics; no contradiction with the corrected answers. Nothing to change topic-side.

## Human expert review priorities

1. Terraform plan example (`db_name` ForceNew) against the provider version in use; confirm the wording "initial database name".
2. Requests/limits eviction and QoS sentence, and the kube-proxy/EndpointSlice sentence (CNI kube-proxy replacements behave differently).
3. NetworkPolicy and "refused vs timeout" diagnostics.
4. Load average and OOM-score wording.
5. Security code snippets (command injection, path traversal, mass assignment, reset token) as complete fixes for real frameworks.
6. CVSS/EPSS/KEV prioritisation answer and the bug-bounty readiness advice (editorial parts).
