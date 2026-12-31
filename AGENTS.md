# Repository working rules

- Read README.md and docs/GOVERNANCE.md before changing behavior.
- The adopted Requirements Baseline and formal Owner decisions outrank draft architecture documents.
- Do not infer unresolved business, financial, accounting, approval or evidence policies.
- No direct client-side privileged writes.
- Never expose service-role credentials in browser or mobile bundles.
- Every Group-scoped query must have explicit authorization and, once designed, database-enforced isolation.
- Financial calculations and postings must be trusted-server/database authoritative, atomic, idempotent, concurrency-safe and auditable.
- Add tests with every behavior change. Do not weaken or delete tests to make CI green.
- Do not label a feature complete until tests and review evidence exist.
- Avoid production resources and live financial data in development/testing.
- Make small, reviewable changes and preserve history.
