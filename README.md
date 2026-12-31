# SAMRUDDHI — Restarted Application

SAMRUDDHI is a bilingual (Marathi/English) web and Android application for family/customer identity, members, Groups, savings, loans, payments, accounting, reporting, permissions and auditability.

## Current status

- Repository bootstrap and governance documentation only.
- No production database, Supabase project, secrets, migrations or financial posting functions are created by this commit.
- Financial and security implementation must follow the adopted Requirements Baseline, FTA v1.4, Owner decisions and the approved technical design gates.
- Open design/policy matters are explicitly tracked; do not guess business rules.

## Role model — Owner decision

SAMRUDDHI has exactly three application roles:

1. **Platform Owner** — controls the overall platform. Project Owner and Platform Owner are the same person.
2. **Group Admin** — administers their own Group and performs only the approvals permitted by the Owner-defined permission rules.
3. **Group Member** — accesses their own savings, loans, repayments and other personal activities.

No additional application roles are to be created at this stage. Accounting and control responsibilities (such as creating, reviewing, approving, period control and audit) must be implemented, where required, as permissions/workflows within these three roles—not as separate roles such as Accountant, Finance Reviewer, Finance Approver, Period Controller or Auditor. The self-approval prohibition remains mandatory.

## Planned platform

- Web: Next.js + TypeScript
- Android packaging: Capacitor
- Backend: Supabase (Auth, PostgreSQL, Data API, Edge Functions and Storage)
- Web hosting target: Cloudflare Workers, subject to the required compatibility gate
- Independent encrypted backup target: Cloudflare R2
- Environments: local development, separate testing/staging, production

## First implementation stages

1. Establish reproducible local development and CI.
2. Verify current official framework/adapter compatibility (J6) before selecting exact deployment adapter.
3. Translate adopted requirements into traceable domain contracts.
4. Complete security/RLS design before enabling privileged data access.
5. Complete financial transaction and accounting posting designs before implementing money-moving workflows.
6. Build modules incrementally with automated tests and independent review.
7. Release only when mandatory quality and security gates pass.

## Quality policy

No critical/high security, authorization, data isolation, or financial-integrity defect may be accepted for release. Financial operations must be server-authoritative, atomic, duplicate-safe, auditable and concurrency-safe. Every material change must pass automated checks and appropriate regression tests.

A claim of "zero bugs" cannot be guaranteed; the project uses evidence-based verification, explicit release gates and controlled remediation instead.

## Source of truth

The Owner-approved Requirements Baseline and formal Owner decisions govern business behavior. FTA v1.4 governs financial transaction architecture. Stage 2 Technical Architecture Baseline v1.0 is the approved planning direction, not a substitute for the detailed design gates.

See `docs/GOVERNANCE.md` and `docs/IMPLEMENTATION-ROADMAP.md`.
