# Repository working rules

- Read README.md and docs/GOVERNANCE.md before changing behavior.
- The adopted Requirements Baseline and formal Owner decisions outrank draft architecture documents.
- **The entire SAMRUDDHI application must have exactly three roles and no others: Platform Owner, Group Admin and Group Member. This is a project-wide invariant for every module, API, database authorization policy, UI, workflow, report and future feature.**
- Do not create or introduce additional named roles, including Accountant, Finance Reviewer, Finance Approver, Period Controller, Auditor, Super Admin, Manager or similar. Do not use alternate role labels for the same authority.
- Any required separation of duties, maker-checker, review, approval, period control or audit must be implemented as permission checks and workflow constraints within the three approved roles—not as additional roles. Enforce self-approval prohibition.
- Before adding or changing permissions, map them to one of the three approved roles and preserve Group scope and Owner-defined limits.
- Do not infer unresolved business, financial, accounting, approval or evidence policies.
- No direct client-side privileged writes.
- Never expose service-role credentials in browser or mobile bundles.
- Every Group-scoped query must have explicit authorization and, once designed, database-enforced isolation.
- Financial calculations and postings must be trusted-server/database authoritative, atomic, idempotent, concurrency-safe and auditable.
- Add tests with every behavior change. Do not weaken or delete tests to make CI green.
- Do not label a feature complete until tests and review evidence exist.
- Avoid production resources and live financial data in development/testing.
- Make small, reviewable changes and preserve history.
