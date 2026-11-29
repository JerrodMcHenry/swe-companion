# Restricted beta readiness (updated 2026-11-28, LP6)

Internal. Tick items as they are done; owner decisions are marked **Owner**. Release states:

- **Development complete** — approved functionality and architecture implemented; final technical verification passes. **Status: met (LP6, 2026-11-28).**
- **Restricted beta ready** — priority content risks handled well enough for a limited, clearly disclosed test; real-device checks, deployment restrictions and known limitations handled. **Status: not yet — see "Beta blockers".**
- **Public release ready** — human expert review, legal and brand review, real-device testing and user validation complete. **Status: not met.**

## 1. Technical verification (done in LP6)
- [x] Clean `npm run build`: type check, content checks, static export — 309 routes, 307 HTML pages including 404.
- [x] Content integrity: 14 careers, 28 published paths (0 drafts), 101 topics (0 orphans, all with video), 726 library resources, 29 question sets, 664 questions, 94 problems (21 Core), 20 employers, 7 guides; every topic has a free route.
- [x] Internal links: 0 broken. External links: 916 URLs — 870 reachable, 22 redirected to the intended page, 24 blocked to scripts (checked earlier by browser or page-reading tools), 0 removed (`research/learning-paths-2026-11/lp6-verification.md`).
- [x] No horizontal overflow on any page at 320, 390, 768 and 1440 px; one h1 per page; every control has an accessible name; visible focus on every Tab stop for 13 page types (browser emulation only).
- [x] Static export privacy scan: no research, review packets, drafts, credentials or tracking.
- [ ] Before each beta build: rerun the build and link check (`maintenance-policy.md`).

## 2. Content risk (beta: disclose; public: resolve)
- [ ] Qualified human review of Priority 1 items in `research/human-review/packet.md` (138 answers, 21 topics) — **beta blocker for the highest-risk items: security, auth, cryptography, concurrency, embedded memory/interrupts** (or keep them clearly labelled as not expert-reviewed during the beta).
- [ ] Remaining answers and learning recommendations — public-release blocker.
- [x] Automated audits completed and recorded; never described as human review.

## 3. Employer evidence (keep caveats on pages)
- Meta front-end posting minimums unverified (no front-end-titled posting found 2026-11-28); Amazon AI-assisted assessment scope unknown; Solutions/FDE formats largely third-party; Google SRE interview guidance dates from 2018 (role evidence current); Citadel Securities and HRT block scripts.

## 4. Brand and legal
- [ ] **Owner**: legal review using `research/release/legal-brand-checklist.md` — public-release blocker. Neutral monograms only; no logos.

## 5. Real devices
- [ ] Run `research/release/real-device-testing.md` on an iPhone (Safari), an Android phone (Chrome), desktop Chrome and desktop Safari — **beta blocker**.

## 6. Repository privacy
- Repository stays private; `research/` (including human-review records) is never deployed. Deploying publishes only `out/`.

## 7. Restricted deployment (**Owner**, not done here)
- [ ] Choose a static host that serves extensionless `.html` routes and `404.html` (Cloudflare Pages, Netlify or similar; check current terms).
- [ ] Restrict access at the host level (for example Cloudflare Access or host password protection) — no authentication in the app.
- [ ] Prevent indexing during the beta: `robots: { index: false }` in root metadata and/or an `X-Robots-Tag: noindex` header at the host, plus a disallow-all `robots.txt` (decide before deploying; not added yet).
- [ ] Tell beta users that answers and recommendations have not had human expert review and how to report errors (a shared email address; no feedback system in the app).

## 8. Feedback, errors and corrections
- Collect reports by email; triage weekly; fix content with the procedures in `maintenance-policy.md` ("Correcting and replacing content"); record human review in `research/human-review/log.md`.

## 9. User validation
- [ ] Run `research/phase-e/user-validation-checklist.md` with 10–20 candidates. Fix issues that block tasks or recur. No outcome claims without evidence.

## Beta blockers
1. **Owner**: host, restricted access, no-index decision.
2. Real-device checks (`research/release/real-device-testing.md`).
3. Disclosure to beta users plus an error-reporting address.
4. Human review of the highest-risk Priority 1 items, or explicit disclosure that they are unreviewed.

## Public-release blockers
1. Human expert review of Priority 1, then remaining content.
2. Legal and brand review.
3. User validation results addressed.
4. Re-check fast-changing employer, AI-policy and resource evidence (3-month cycle).
