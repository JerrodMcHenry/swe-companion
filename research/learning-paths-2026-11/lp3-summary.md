# LP3 summary (2026-11-28)

Internal. Twenty Entry-level and Advanced paths published for the ten existing careers, built from 73 shared topics and 483 library resources. Per-group verification records: `lp3-languages.md`, `lp3-foundations.md`, `lp3-backend-web.md`, `lp3-production.md`, `lp3-ai.md`, `lp3-ml.md`, `lp3-frontend.md`, `lp3-data.md`, `lp3-customer-systems.md` (plus `lp2-verification.md` for the three LP2 topics).

## Counts
- Resources: 483 (149 videos, 16 playlists, 27 courses, 105 docs, 71 articles, 81 exercises, 8 repos, 26 books). Access: 437 Free, 22 Free with account, 9 Partly free, 15 Paid (books only, all optional).
- Topics with at least one video: 71 of 73. Documented `noVideo` exceptions: frontend-system-design, full-stack-apps (strong free written and practical routes instead).
- Every metadata value was re-checked with `ytmeta.py`; 476 of 483 URLs returned HTTP 200 on 2026-11-28. The other 7 (LeetCode, Cloudflare Learning, GreatFrontEnd ×3, O'Reilly ×2) block scripts (403/429) and were checked in a browser by the topic agents.

## Verification depth (videos)
- Captions sampled (C) on roughly 35 videos, including the start video of most consequential topics: auth, security fundamentals, frontend security, concurrency, caching and messaging (delivery semantics), distributed systems, database transactions and internals, observability (SLOs, incidents), AI evals, AI security, ML fundamentals, deep learning, model evaluation, MLOps, low-latency C++.
- Not reached: the streaming start video (Confluent Kafka 101 playlist) stayed at T after two failed browser attempts (player never loaded in a background tab). Recheck in a foreground browser or by a person.
- All other videos: A (metadata) + T (topic from description or chapters). No video was watched in full. Sampled captions do not establish technical accuracy. No human expert review.

## Known gaps (stated in each topic's howToUse)
- No credible free video: frontend system design interviews; complete full-stack builds.
- Weak or narrow video coverage: cloud fundamentals (a 13-hour exam course, used by named chapters), AI system design (one representative mock), customer discovery and demos (representative mocks from a course seller), shipping AI apps (no neutral serving video).
- Written gaps: systematic test-design technique (only a paid book), escalation and objection handling, FIX protocol introduction, backtesting infrastructure, feature stores, deploying into customer-managed environments.
- Java: no free modern (17/21) video course covering streams and generics; Dev.java covers it in writing.

## Interview preparation gaps noticed (for later review, no questions added)
- No question group on cloud fundamentals, Kubernetes or observability beyond backend deployment.
- No Java or C# language question sets (deferred by the approved plan).
- Data engineering streaming and Spark questions are few.
