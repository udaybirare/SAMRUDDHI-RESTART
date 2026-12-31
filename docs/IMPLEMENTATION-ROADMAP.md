# Implementation roadmap

## Stage 0 — repository and engineering foundation
- [x] Initialize repository documentation and CI workflow.
- [ ] Add application workspace after J6 proof-of-concept compatibility validation.
- [x] Review current official framework, Supabase SSR, Cloudflare Workers and Capacitor documentation (J6 research review; see `docs/J6-FRAMEWORK-HOSTING-COMPATIBILITY-REVIEW-2026-12-31.md`).
- [ ] Execute disposable non-production compatibility proof of concept; J6 remains OPEN until this passes.
- [ ] Add formatter, lint, typecheck, unit-test and dependency-audit gates.
- [ ] Establish environment and secret-management policy.

## Stage 1 — domain and security foundations
- [ ] Verify adopted requirements clause-by-clause against the canonical source package (source package not yet present in this repository).
- [ ] Resolve identity mapping and detailed data architecture decisions.
- [ ] Complete permission mapping and RLS policy design for exactly three roles: Platform Owner, Group Admin and Group Member. Do not create separate accounting/control roles.
- [ ] Complete Group isolation threat model and security verification plan.

## Stage 2 — non-financial foundation modules
- [ ] Authentication and session management.
- [ ] Customer/family and Member identity lifecycle.
- [ ] Groups and membership workflows.
- [ ] Admin and permission-management workflows within the three-role model.
- [ ] Audit and evidence foundations.

## Stage 3 — financial domain design and implementation
- [ ] Complete H18 technical specification and verification against the Owner-selected UTC storage / Asia-Kolkata display direction.
- [ ] Close H5, H8, H9/J3, H15, H17, H19, H20 and remaining OAR dependencies.
- [ ] Complete approved chart of accounts and posting model.
- [ ] Implement savings and loan workflows only against approved designs.
- [ ] Add atomic, idempotent, concurrency-safe posting and reversal operations.
- [ ] Independently verify calculation and journal invariants.

## Stage 4 — remaining product modules
- [ ] Payments and reconciliation.
- [ ] Expenses, reports, dashboards and notifications.
- [ ] Document/evidence management.
- [ ] Marathi and English localization.
- [ ] Capacitor Android packaging.

## Stage 5 — verification and release
- [ ] Unit, integration, contract, RLS, security and end-to-end suites.
- [ ] Financial scenario, duplicate request, concurrency and failure-recovery tests.
- [ ] Backup/restore and disaster-recovery exercise in non-production.
- [ ] Performance, accessibility and compatibility verification.
- [ ] Resolve all release-blocking findings; obtain final Owner release approval.

This roadmap tracks work; it does not close Owner decisions or itself authorize production operations.
