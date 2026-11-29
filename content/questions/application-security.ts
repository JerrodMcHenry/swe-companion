import type { Question } from "../types";

const questions: Question[] = [
  {
    group: "Web vulnerabilities",
    question: "A feature fetches a URL the user supplies, for example a link preview or a webhook. What is SSRF, and how do you defend against it?",
    answer: "Server-side request forgery is making the server send a request the attacker chooses. Because the request comes from inside your network, it can reach internal services, admin endpoints or the cloud metadata endpoint (169.254.169.254) that hands out credentials. If the destinations are known, use an allowlist: accept a host or an id, not a full URL, and build the request yourself with a fixed scheme, port and path. If any external URL must be allowed, allow only http and https, resolve the name, reject private, loopback and link-local addresses (in both IPv4 and IPv6 forms, including IPv4-mapped IPv6), then connect to the address you checked so a second DNS lookup cannot change it. Disable automatic redirects, and add network controls so the fetching service cannot reach internal ranges at all. On AWS, require IMDSv2 as defence in depth. Blocklists are easy to bypass, so prefer allowlists.",
    followUps: ["How does DNS rebinding defeat a check that only validates the hostname?"],
    source: { title: "OWASP — Server Side Request Forgery Prevention Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html" },
  },
  {
    group: "Web vulnerabilities",
    question: "What is wrong with this endpoint, and how would you fix it?",
    answer: "Command injection: the host value goes into a shell command, so a value such as \"example.com; cat /etc/passwd\" runs a second command. Fixes, in order of preference: use a library instead of a shell command where one exists; otherwise pass arguments as a list without shell=True, so the input is one argument and is never parsed by a shell; and validate the input against an allowlist (here, parse it as an IP address or check it against a strict hostname pattern) so it also cannot start with \"-\" and be read as an option. Run the service with least privilege so a mistake does less damage.",
    code: `@app.post("/ping")
def ping():
    host = request.form["host"]
    result = subprocess.run(f"ping -c 1 {host}", shell=True, capture_output=True)
    return result.stdout

# Safer
def ping():
    host = str(ipaddress.ip_address(request.form["host"]))  # raises ValueError if not an IP
    result = subprocess.run(["ping", "-c", "1", host], capture_output=True)
    return result.stdout`,
    followUps: ["What is argument injection, and why does removing the shell not fully prevent it?"],
    source: { title: "OWASP — OS Command Injection Defense Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/OS_Command_Injection_Defense_Cheat_Sheet.html" },
  },
  {
    group: "Web vulnerabilities",
    question: "This endpoint lets users download their reports. What can an attacker do, and how do you fix it?",
    answer: "Path traversal: a file parameter such as ../../etc/passwd (or an absolute path, which makes os.path.join discard the base directory) reads any file the process can read, including configuration and secrets. The best fix is not to take file names from users: store reports under generated ids and look up the path, checking that the report belongs to the current user. If a name is unavoidable, validate it against an allowlist, resolve the full path and check that it is still inside the base directory, or use a helper that does this, such as Flask's send_from_directory.",
    code: `@app.get("/reports")
def download():
    name = request.args["file"]
    return send_file(os.path.join("/srv/reports", name))

# Safer: resolve, then check the result stays inside the base directory
BASE = Path("/srv/reports").resolve()
path = (BASE / name).resolve()
if not path.is_relative_to(BASE):
    abort(404)
return send_file(path)`,
    followUps: ["Why is stripping \"../\" from the input not a reliable fix?"],
    source: { title: "OWASP — Path Traversal Prevention Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Path_Traversal_Prevention_Cheat_Sheet.html" },
  },
  {
    group: "Web vulnerabilities",
    question: "A service stores session data in a cookie with pickle and loads it with pickle.loads. Why is that dangerous?",
    answer: "Unpickling can run arbitrary code: a pickle can instruct the loader to call any function during deserialization, so whoever controls the cookie can execute code on the server. The same class of bug exists in Java, .NET and PHP native serialization. Do not deserialize untrusted data with native formats. Use a data-only format such as JSON, validated against a schema, or keep the session on the server and put only a random session id in the cookie. If serialized data must travel through the client, sign it and reject anything with an invalid signature before deserializing; for YAML, use safe_load.",
    followUps: ["Why does signing help, and what does it not protect against?"],
    source: { title: "OWASP — Deserialization Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Deserialization_Cheat_Sheet.html" },
  },
  {
    group: "Web vulnerabilities",
    question: "You found a vulnerability during an authorized test. How do you write it up so it gets fixed?",
    answer: "Write for the engineer who has to fix it and the manager who has to prioritise it. Include a clear title, the affected component and version, and a short description of the flaw. Give exact steps to reproduce, with the requests (sensitive data masked). Describe the impact in terms of what an attacker could do to real data or users, then a severity rating with its likelihood and impact. Recommend a specific fix at the code or configuration level and how to verify it. Stay within the agreed scope, and report through the agreed channel rather than in a public ticket.",
    followUps: ["How would you rate a finding that is only exploitable by an authenticated administrator?"],
    source: { title: "OWASP Web Security Testing Guide v4.2 — Reporting", url: "https://wstg.owasp.org/v4.2/5-Reporting/" },
  },
  {
    group: "Secure design & threat modeling",
    question: "What is threat modeling, and how would you run one for a new feature?",
    answer: "Threat modeling is structured thinking about what can go wrong with a design, done before or while building it. One common structure is four questions. What are we working on? Draw a data-flow diagram of the feature: users, processes, data stores and flows, with trust boundaries where data crosses from less to more trusted parts. What can go wrong? Walk each element and boundary through STRIDE: spoofing, tampering, repudiation, information disclosure, denial of service and elevation of privilege. What are we going to do about it? Mitigate, eliminate the feature, transfer or accept each threat, prioritising by likelihood and impact, and turn mitigations into requirements and tests. Did we do a good enough job? Review it with the team and update it when the design changes.",
    followUps: ["Which STRIDE category does missing audit logging fall under?"],
    source: { title: "OWASP — Threat Modeling Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html" },
  },
  {
    group: "Secure design & threat modeling",
    question: "Threat model a \"forgot password\" feature. What can go wrong, and what controls do you require?",
    answer: "Threats and controls:\nAccount enumeration: return the same message and similar timing whether or not the account exists.\nGuessable or reusable tokens: generate them with a secure random generator, make them long, single use and short-lived, store them like passwords and tie each to one user.\nPoisoned reset links: build the link from a configured base URL, never the Host header, serve it over HTTPS and set Referrer-Policy: no-referrer on the reset page.\nEmail or SMS flooding: rate limit per account, without locking the account.\nAfter reset: do not log the user in automatically, notify them by email, and offer to end other sessions.",
    followUps: ["Why should a reset request not lock the account?"],
    source: { title: "OWASP — Forgot Password Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html" },
  },
  {
    group: "Secure design & threat modeling",
    question: "Users can upload profile pictures and documents. How would you design the upload securely?",
    answer: "Allow only the file types the feature needs, checking the extension against an allowlist and the content itself; never trust the Content-Type header. Generate the stored file name rather than using the user's, and limit size. Store files outside the web root, ideally in separate object storage, and serve them through the application or a separate domain so an uploaded HTML or SVG file cannot run script on your site. Require authentication and check who may read each file. Scan files for malware where the risk justifies it, and for formats such as images or PDFs consider re-encoding or content disarm and reconstruction.",
    followUps: ["Why is an SVG upload riskier than a PNG?"],
    source: { title: "OWASP — File Upload Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html" },
  },
  {
    group: "Secure design & threat modeling",
    question: "In a multi-tenant SaaS application, how do you make sure one customer can never see another customer's data?",
    answer: "Derive the tenant from the authenticated identity on the server and verify membership; treat any tenant id the client sends as a selector to check, never as proof. Choose an isolation model that fits the risk: a database or schema per tenant, or shared tables with a tenant column enforced by row-level security, with ORM filters only as an extra layer. Carry the same tenant context into caches (tenant in every cache key), background jobs and queues, re-checking it when the job runs. Then test it: automated tests that try cross-tenant reads and writes through the real code path and confirm they are denied.",
    followUps: ["Why is a session-level database setting for the tenant risky with connection pooling?"],
    source: { title: "OWASP — Multi-Tenant Security Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html" },
  },
  {
    group: "Code review",
    question: "How do you approach a security code review?",
    answer: "Prepare first: understand what the code does, its threat model and its most sensitive data. For a pull request, focus on what changed and what it touches; for a whole codebase, map the entry points. Then trace data from sources (request parameters, headers, files, messages, even database values) to dangerous sinks (queries, shell commands, file paths, HTML output, deserializers, outgoing requests) and check for validation or encoding on the way. Read authentication and authorization checks on every endpoint, cryptography, error handling and business logic such as state changes and limits, which tools miss. Run SAST to guide attention, not to replace reading. Report each issue with the risk, a concrete fix and a test.",
    followUps: ["Would you trace from sources forwards or from sinks backwards in a large unfamiliar codebase, and why?"],
    source: { title: "OWASP — Secure Code Review Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Secure_Code_Review_Cheat_Sheet.html" },
  },
  {
    group: "Code review",
    question: "Review this password reset token code.",
    answer: "The random module is not cryptographically secure: its output is predictable enough for an attacker to guess tokens, and six digits give only 900,000 possible values, which can be brute forced without rate limiting. The check also never expires or deletes the token. Use the secrets module with enough entropy (secrets.token_urlsafe(32)), store only a hash of the token, set an expiry and delete it after use; to check, hash the submitted token and look it up, rejecting expired ones. Compare secrets with a constant-time function such as secrets.compare_digest, although with a hashed lookup the comparison is on the hash.",
    code: `import random

def create_reset_token(user):
    token = str(random.randint(100000, 999999))
    db.save_token(user.id, token)
    return token

def check(user, submitted):
    return db.get_token(user.id) == submitted

# Safer
token = secrets.token_urlsafe(32)
token_hash = hashlib.sha256(token.encode()).hexdigest()
db.save_token(user.id, token_hash, expires_at=datetime.now(timezone.utc) + timedelta(minutes=30))`,
    followUps: ["Why store a hash of the token rather than the token itself?"],
    source: { title: "Python documentation — secrets", url: "https://docs.python.org/3/library/secrets.html" },
  },
  {
    group: "Code review",
    question: "A teammate encrypts customer data with AES in ECB mode using a key defined in the source code. What do you flag?",
    answer: "Three issues. The key is in source control, so anyone with repository access, a leaked copy or a build log can decrypt everything; keys belong in a key management service or secret store, with rotation and access control. ECB mode encrypts identical blocks to identical ciphertext, so patterns in the data leak, and it does not detect tampering. Use an authenticated mode such as AES-GCM with a unique nonce for every message, through a well-maintained library's high-level API rather than hand-assembled primitives. Also ask whether the data needs to be stored at all.",
    followUps: ["What happens if a nonce is ever reused with AES-GCM?"],
    source: { title: "OWASP — Cryptographic Storage Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html" },
  },
  {
    group: "Code review",
    question: "A static analysis tool reports a possible SQL injection. How do you triage it?",
    answer: "Read the flagged code path rather than the rule name. Is the value attacker-controlled: does it trace back to a request, a file or another untrusted source, or is it a constant or a server-generated value? Is the code reachable from an entry point? Is there a control the tool did not see, such as parameterization further down or strict validation? If it is real, rate it, fix it with a parameterized query and add a test. If it is a false positive, record why in the tool (with a suppression comment or status that has a reason) so it is not re-triaged, and if one rule keeps producing the same false positive, tune the rule. If the fix is cheap and the code is fragile, fix it anyway.",
    followUps: ["What kinds of vulnerabilities do static analysis tools usually miss?"],
    source: { title: "OWASP — Secure Code Review Cheat Sheet (Tools and techniques)", url: "https://cheatsheetseries.owasp.org/cheatsheets/Secure_Code_Review_Cheat_Sheet.html" },
  },
  {
    group: "API & supply chain",
    question: "What are broken object level authorization (BOLA) and broken function level authorization (BFLA)?",
    answer: "BOLA, the top API risk, is a missing check that the caller may access the specific object they asked for: changing /api/orders/1001 to 1002 returns someone else's order. It is the API name for IDOR. BFLA is a missing check on the operation itself: a regular user calls an admin function, for example DELETE /api/users/7 or a /admin route, because the server only hid it in the UI. Fix BOLA by checking ownership or permission on every object access, using the identity from the session or token, never from a client-supplied user id. Fix BFLA with deny-by-default authorization for every function, enforced on the server in one central place. Random ids make guessing harder but are not authorization.",
    followUps: ["How would you test an API for BOLA with two accounts?"],
    source: { title: "OWASP API Security Top 10 2023 — API1: Broken Object Level Authorization", url: "https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/" },
  },
  {
    group: "API & supply chain",
    question: "What is wrong with this profile update endpoint?",
    answer: "Mass assignment: every field in the request body is copied onto the user, so a user can send {\"role\": \"admin\"} or {\"email_verified\": true} and change fields they should never control. This is part of broken object property level authorization in the API Top 10, which also covers returning more fields than the client needs. Fix it by accepting only an explicit allowlist of fields, ideally through a separate input model or DTO, and by returning an explicit output model rather than the whole database object.",
    code: `@app.patch("/api/users/me")
def update_me():
    user = current_user()
    for key, value in request.json.items():
        setattr(user, key, value)
    db.commit()
    return user.to_dict()

# Safer: an explicit input model
class ProfileUpdate(BaseModel):
    display_name: str | None = None
    bio: str | None = None

changes = ProfileUpdate.model_validate(request.json)  # unknown fields such as role are ignored
for key, value in changes.model_dump(exclude_unset=True).items():
    setattr(user, key, value)`,
    followUps: ["Why is returning user.to_dict() also a risk?"],
    source: { title: "OWASP API Security Top 10 2023 — API3: Broken Object Property Level Authorization", url: "https://owasp.org/API-Security/editions/2023/en/0xa3-broken-object-property-level-authorization/" },
  },
  {
    group: "API & supply chain",
    question: "What security concerns are specific to GraphQL APIs?",
    answer: "One endpoint accepts arbitrary queries, so the usual per-route controls do not apply. Limit query depth, complexity or cost and set timeouts, because deeply nested queries can exhaust the server. Limit batching and aliases, which let one request try many passwords or ids and bypass per-request rate limits. Enforce authorization in the resolvers for each object and field, not only at the endpoint. Consider disabling introspection in production and turn off detailed error messages, but do not rely on hiding the schema. Validate inputs as with any API, since injection works through resolvers too.",
    followUps: ["How would aliases be used to bypass a login rate limit?"],
    source: { title: "OWASP — GraphQL Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/GraphQL_Cheat_Sheet.html" },
  },
  {
    group: "API & supply chain",
    question: "Dependency scanning reports a critical CVE in a transitive dependency. What do you do?",
    answer: "First check whether it matters here: is the vulnerable function or feature actually used and reachable with attacker input, and is the vulnerability known to be exploited? If a fixed version exists, upgrade, usually by updating the direct dependency that pulls it in, run the tests and ship. If you cannot upgrade yet, apply a workaround or disable the affected feature, document it and suppress the alert for that CVE only, with a review date. If no fix is coming, plan to replace the dependency or patch it yourself. Risk acceptance is a decision for the risk owner, not something to do silently.",
    followUps: ["Why is overriding the transitive dependency's version directly sometimes risky?"],
    source: { title: "OWASP — Vulnerable Dependency Management Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Vulnerable_Dependency_Management_Cheat_Sheet.html" },
  },
  {
    group: "API & supply chain",
    question: "A developer pushed an API key to a public repository. What are your first steps?",
    answer: "Revoke or rotate the key first and assume it is already compromised: anyone may have copied it, and deleting the commit does not remove it from clones, forks or caches. Then check the provider's logs for use of the key since it was pushed and investigate anything suspicious. After that, decide whether to rewrite history to remove it, which disrupts collaborators and may not be needed once the key is dead. Prevent a repeat with secret scanning and push protection, and a secret store so keys never live in code.",
    followUps: ["Why is rewriting Git history not enough on its own?"],
    source: { title: "GitHub Docs — Removing sensitive data from a repository", url: "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository" },
  },
  {
    group: "API & supply chain",
    question: "What is SLSA, and how does build provenance help secure a software supply chain?",
    answer: "SLSA (Supply-chain Levels for Software Artifacts) is an OpenSSF framework of increasing guarantees about how an artifact was built. Build L1 means provenance exists: a record of what source, build process and dependencies produced the artifact. L2 means the provenance is generated and signed by a hosted build platform. L3 means a hardened build platform that prevents builds from tampering with each other or with the signing. Consumers verify the provenance and signature before deploying, so an artifact built on a developer laptop or altered after the build is rejected. Signing tools such as Sigstore's Cosign make the signing and verification practical. It complements dependency scanning and SBOMs; it does not prove the code itself is safe.",
    followUps: ["What does an SBOM tell you that provenance does not?"],
    source: { title: "SLSA v1.2 — Build track basics", url: "https://slsa.dev/spec/v1.2/build-track-basics" },
  },
  {
    group: "AppSec program",
    question: "Where do SAST, DAST, SCA and secret scanning fit in a CI/CD pipeline, and which should block a merge?",
    answer: "Secret scanning runs earliest, ideally as push protection or a pre-commit hook, because a pushed secret is already exposed. SAST (static analysis of source) and SCA (known vulnerabilities in dependencies) run on every pull request, since they need only the code. DAST tests a running application, so it runs against a deployed test environment, often on a schedule or before release. Block merges only on high-confidence, high-severity findings, such as a verified secret or a critical vulnerable dependency with a fix available, and report the rest for triage; a gate that fails on noise gets bypassed. Start small and tighten the rules as false positives fall. The pipeline itself needs protection too: least-privilege tokens and pinned third-party actions.",
    followUps: ["How would you introduce a new scanner to a large codebase with thousands of existing findings?"],
    source: { title: "OWASP DevSecOps Guideline", url: "https://owasp.org/www-project-devsecops-guideline/" },
  },
  {
    group: "AppSec program",
    question: "Two vulnerabilities both have a CVSS score of 9.8. How do you decide which to fix first?",
    answer: "A CVSS Base score measures technical severity, not risk to your organisation, so add context. Threat: is it being exploited in the wild (for example listed in CISA's Known Exploited Vulnerabilities catalog) or likely to be (EPSS estimates the probability of exploitation in the next 30 days)? Environment: is the affected system internet-facing, does it hold sensitive data, and is the vulnerable code reachable, or do existing controls block it? Fix the one that is exploitable and exposed first, and record the reasoning. CVSS v4.0 includes Threat and Environmental metrics for this purpose.",
    followUps: ["Who should be allowed to accept the risk of not fixing a critical vulnerability?"],
    source: { title: "FIRST — CVSS v4.0 User Guide", url: "https://www.first.org/cvss/v4-0/user-guide" },
  },
  {
    group: "AppSec program",
    question: "The company wants to launch a bug bounty programme. What needs to be in place first, and how do you handle incoming reports?",
    answer: "A bug bounty needs a mature disclosure process behind it. First publish a clear way to report (a security contact and a security.txt file), and a policy with the scope, which systems and vulnerability types are in and out, the rewards and safe harbor terms for good-faith research. Make sure the team has capacity to triage, because duplicates and low-quality reports are common, and that engineering will fix what is confirmed. A disclosure programme without rewards is a reasonable first step. For each report: acknowledge it quickly, reproduce and rate it, keep the researcher informed of the timeline, fix it, ask them to retest where useful, then publish an advisory and credit them where appropriate.",
    followUps: ["How would you handle a report that is out of scope but real?"],
    source: { title: "OWASP — Vulnerability Disclosure Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Vulnerability_Disclosure_Cheat_Sheet.html" },
  },
  {
    group: "AppSec program",
    question: "Security teams are usually much smaller than engineering. How do you get vulnerabilities fixed and secure practices adopted at scale?",
    answer: "Make the secure way the easy way: shared libraries, secure framework defaults and templates (paved roads) remove whole classes of bugs better than findings do. Put checks where developers already work, in pull requests and CI, with low false-positive rates and clear fix guidance. Agree remediation timelines by severity with engineering leadership and track them, so fixing is part of normal planning. Build a security champions programme: engineers in each team with time, training, recognition and a community, who bring security into design reviews and act as the first point of contact. Be a partner rather than a gate, explain the risk in business terms, and measure outcomes such as time to fix, not the number of findings.",
    followUps: ["How would you respond when a team says a security fix will delay a launch?"],
    source: { title: "OWASP Security Champions Guide", url: "https://securitychampions.owasp.org/" },
  },
];

export default questions;
