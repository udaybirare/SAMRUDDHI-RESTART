# Governance and implementation boundaries

## Governing decisions

- Requirements Baseline: formally adopted 24 December 2026 (eight source documents).
- FTA v1.4: formally adopted 25 December 2026 and explicitly designated by the Owner on 31 December 2026 as the governing Financial Transaction Architecture; prior versions are historical.
- Consolidated Accounting Architecture v0.5: adopted as a conceptual accounting baseline; it does not finalize chart of accounts, journal/posting mechanics or account mappings.
- Stage 2 Technical Architecture Baseline v1.0: Owner-approved planning baseline.
- Owner and Platform Owner are the same person.
- **Application role model: exactly three roles only — Platform Owner, Group Admin and Group Member. No additional application roles are permitted at this stage.**
- Accounting/control responsibilities (entry creation, review, approval, period control and audit) are permissions or controlled workflows within the three roles, not separate roles (Owner Decision Q3 / OAR-17, 31 December 2026). The labels Accountant, Finance Reviewer, Finance Approver, Period Controller and Auditor must not be implemented as additional roles.
- Group Admin permissions are scoped to their own Group and limited by Owner-defined permission rules.
- Group Member access is limited to their own personal activities and records, subject to Group rules.
- Self-approval rule: no person may approve a Financial Request they initiated.
- Expense approval (Owner Decision Q4 / OAR-07): Group Admin may approve an individual Expense up to and including ₹5,000 within assigned-Group scope; above ₹5,000 requires Platform Owner approval.
- Monetary thresholds (Owner Decision Q5 / OAR-18): thresholds are workflow-specific; each numeric threshold requires explicit Owner approval. No universal threshold or additional numeric limits are implied.
- Canonical system timestamps (Owner Decision Q6 / H18): store in UTC and display to India users in Asia/Kolkata (IST); Transaction Date remains a separate business-date value. Detailed H18 technical design remains open.
- Financial year: 1 November through 31 October.
- Current savings amount: ₹1,500, configurable by Owner according to Plan.

## Required platform direction

Next.js + TypeScript, Capacitor Android, Supabase Auth/PostgreSQL/Data API/Edge Functions/Storage, RLS plus trusted server-side authorization, Cloudflare Workers hosting target with compatibility gate, and encrypted independent Cloudflare R2 backup target.

## Mandatory unresolved design/policy gates

Do not implement the affected workflows until their requirements and designs are formally resolved:

- H5: detailed posting boundary and journal mechanics.
- H8: UPI evidence and Admin verification policy.
- H9/J3 and OAR-01/02/03: Chart of Accounts, debit/credit mapping, journal structure and accounting treatment.
- H15: remaining Plan-specific savings details.
- H17: period lock and reopening rules.
- H18: canonical timestamps and timezone rules.
- H19: backup and recovery design details.
- J6: verify official, current framework, Supabase, Cloudflare and adapter references.
- OAR-07/09/17/18: expense approvals, opening balances, accounting approvers and monetary thresholds.
- Evidence governance F55/F56 candidate EGR requirements remain drafts and are not approved implementation requirements.

The project may build isolated, non-financial scaffolding and developer tooling while these gates are addressed. Do not create financial schema/posting logic, RLS policies, production infrastructure or execute money-related tests against live data until the relevant designs and authorization are complete.

## Data and security invariants

1. A Customer represents a family; each person has a distinct Member identity.
2. A Group has its own Savings Pool and ledger; no inter-Group transfers/funding by default.
3. A trusted backend/database path is authoritative for permissions and financial outcomes; clients are untrusted.
4. Enforce Group isolation at the database boundary and again in trusted server-side authorization.
5. Never permit self-approval.
6. Preserve financial records; corrections/reversals must retain original lineage.
7. Keep request, approval, disbursement, confirmation, verification, correction and reversal as distinct events where required.
8. Never place secrets in source control or client bundles.

## Release principle

A release is blocked by any unresolved critical/high defect in financial correctness, authorization, data isolation, audit integrity, or data recovery. A green build alone is not release approval.
