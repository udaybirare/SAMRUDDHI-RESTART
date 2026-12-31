# H5 Consolidated Design Consistency Review — v0.1

**Date:** 31 December 2026  
**Status:** REVIEW WORK PAPER — NOT APPROVED; H5 remains OPEN  
**Scope:** Four new H5/OJS review drafts, verified H5 OJS v0.5 and available F09/F10/F11 work papers, repository governance, OAR-17, OAR-18 and H18.  
**Implementation authorization:** NOT AUTHORIZED BY THIS REVIEW  
**Owner adoption:** NOT REQUESTED

## 1. Executive result

**Disposition: NOT READY FOR H5 DESIGN APPROVAL OR CLOSURE.**

The four new drafts have been reviewed as a set and aligned with the mandatory three-role, no-self-approval and H18 direction. No direct contradiction was identified between their conceptual boundaries and the verified source context reviewed. However, they are framework-level review drafts, not complete workflow-specific technical designs. Important decisions and authoritative source dependencies remain open.

This review does not claim that missing historical documents have been recovered. The new drafts are new documents, not exact replacements or reproductions of the missing originals.

## 2. Documents reviewed

### 2.1 New drafts on this review branch

1. `docs/H5-NEW-REVIEW-DRAFTS/OJS-01-REVIEW-BASELINE-NEW-DRAFT-v0.1.md`
2. `docs/H5-NEW-REVIEW-DRAFTS/H5-TRANSACTION-BOUNDARY-DESIGN-NEW-DRAFT-v0.1.md`
3. `docs/H5-NEW-REVIEW-DRAFTS/IDEMPOTENCY-AND-DUPLICATE-PREVENTION-DESIGN-NEW-DRAFT-v0.1.md`
4. `docs/H5-NEW-REVIEW-DRAFTS/CONCURRENCY-AND-TRANSACTION-ISOLATION-DESIGN-NEW-DRAFT-v0.1.md`

### 2.2 Verified source context used

- H5 OJS v0.5 — Operational Posting & Accounting Journal Synchronization Design; available in the user's Library and previously source-read. It is a technical design draft for review, not an adopted implementation specification.
- F09 v1.1 — Concurrency Control and Transaction Isolation Design; available in the user's Library and previously source-read. It does not select isolation, locking, serialization, retry or SQL mechanisms.
- F10 v1.1 — Operational Transaction Lifecycle and State Transition Design; available in the user's Library and previously source-read. Workflow-specific completion, state transitions and post-commit rejection consequences remain open.
- F11 v1.1 — Transaction Date, Posting Date, Canonical Timestamp and Timezone Design; available in the user's Library and previously source-read. It does not finalize the technical timestamp representation or all date rules.
- Repository `docs/GOVERNANCE.md`.
- Repository `docs/OAR-17-THREE-ROLE-ACCOUNTING-PERMISSION-WORKFLOW-MATRIX-v0.1.md`.
- Repository `docs/OAR-18-WORKFLOW-SPECIFIC-MONETARY-THRESHOLD-MATRIX-v0.1.md`.
- Repository `docs/H18-CANONICAL-TIMESTAMP-TIMEZONE-TECHNICAL-DESIGN-WORK-PAPER-v0.1.md`.
- Consolidated Owner Decisions Q1–Q6 and the H8 Owner Decision records where relevant.

**Provenance limitation:** F09/F10/F11 and H5 OJS v0.5 were verified from Library material, not from the current repository tree. The original `SAM-OJS-01-REV-001 v0.3`, `SAM-H5-DDS-001 v0.1`, `SAM-IDEM-DS-001` and `SAM-CONC-DS-001` were not recovered from the searched sources. This report does not assert that they never existed.

## 3. Cross-document consistency findings

| Control / topic | Review finding | Disposition |
|---|---|---|
| Operational vs journal lifecycle | New H5 boundary draft preserves separate lifecycles and does not treat operational commit as journal approval/posting. | CONSISTENT |
| Outbox boundary | New H5 draft preserves atomic operational effect + durable Outbox event where applicable; Outbox is not approval or posting. | CONSISTENT |
| Maker–Checker | New drafts retain approval-boundary questions as OPEN and now expressly preserve independent approval. | CONSISTENT; detail OPEN |
| Role model | All four drafts now state exactly three roles: Platform Owner, Group Admin, Group Member; no new role labels. | ALIGNED |
| Self-approval | All four drafts now state that an initiator cannot approve their own Financial Request. | ALIGNED |
| Group scope | Group Admin authority remains assigned-Group scoped. | ALIGNED |
| Idempotency | New draft separates request, Outbox, consumer, journal and approval replay domains; no global key or implementation mechanism is assumed. | CONSISTENT; detail OPEN |
| Concurrency | New draft identifies concurrency scenarios and invariants without selecting an isolation or locking mechanism. | CONSISTENT; detail OPEN |
| F09 | New concurrency draft does not claim that F09 selected a database isolation or locking mechanism. | CONSISTENT |
| F10 | New lifecycle draft keeps workflow-specific transitions and checker rejection consequences unresolved. | CONSISTENT |
| F11 / H18 | New drafts preserve UTC storage, Asia/Kolkata display and separate Transaction Date; precision and technical representation remain OPEN. | ALIGNED |
| Monetary thresholds | No new amount or threshold is introduced; OAR-18's workflow-specific rule is preserved. | CONSISTENT |
| Accounting / CoA | No CoA, debit-credit mapping or accounting-recognition rule is invented; separate formal accounting review remains required. | CONSISTENT |
| Reconciliation | H8-OD-05 monthly preparation/sign-off direction is not treated as resolving OAR-16 or H5 operational-to-journal reconciliation mechanics. | CONSISTENT; detail OPEN |

## 4. Required H5/OJS coverage map

| OJS item | Subject | Current review position |
|---|---|---|
| OJS-01 | Operational posting boundary, completion and rejection consequences | New baseline and transaction-boundary drafts created; workflow-level decisions OPEN |
| OJS-02 | Maker–Checker applicability and approval boundary | Role and independence guardrails aligned; workflow assignments OPEN |
| OJS-03 | Journal header and line structure | OPEN — no approved complete structure in this review |
| OJS-04 | CoA, Debit/Credit mappings and balancing | OPEN — requires separate Formal Accounting Review and later Owner decisions |
| OJS-05 | Transaction Date vs Posting Date | F11/H18 direction acknowledged; final posting-date rules OPEN |
| OJS-06 | Journal numbering and uniqueness | OPEN — no numbering format or uniqueness mechanism selected |
| OJS-07 | Final journal status and transitions | OPEN — no complete approved state machine |
| OJS-08 | Failed, pending, rejected and recovery behaviour | New idempotency/concurrency drafts frame questions; workflow outcomes OPEN |
| OJS-09 | Period-lock interaction | OPEN — H17 dependency; no period-lock behavior selected here |
| OJS-10 | Canonical timestamp and timezone | Owner direction preserved: UTC storage, Asia/Kolkata display, separate Transaction Date; detailed H18 design OPEN |
| OJS-11 | Reconciliation frequency and escalation | H8-OD-05 monthly Group-wise cadence and responsibility recorded; H5/OAR-16 matching, evidence, tolerances and operational-journal reconciliation remain OPEN |
| OJS-12 | Accounting recognition and posting | OPEN — separate accounting review required; no recognition policy adopted by this review |

This map is a coverage and gap register, not a declaration that the OJS items are closed.

## 5. Material unresolved design questions

The following are blockers to H5 design approval:

1. Authoritative inventory of every in-scope financial workflow.
2. Exact operational commit and completion point for each workflow.
3. Whether each workflow uses an Outbox event and its exact event identity and payload boundary.
4. Post-operational-commit checker rejection outcome for each workflow. Neither retain-and-correct nor operational correction/reversal is selected.
5. Complete Maker, Checker, approver and executor permissions mapped only to the three application roles.
6. Journal header/line structure, CoA references, Debit/Credit mapping and balancing rules.
7. Journal numbering, uniqueness and collision handling.
8. Complete journal status catalogue and permitted transitions.
9. Idempotency key scope, payload mismatch handling, concurrent duplicate outcome, retention and replay behavior.
10. Concurrency invariants and final transaction isolation/locking/serialization strategy.
11. Retry, timeout, dead-letter/exception and manual recovery behavior.
12. Period-lock interaction and correction/reversal chronology under H17.
13. Transaction Date, Posting Date and timestamp capture/ordering rules under H18.
14. Reconciliation evidence, matching keys, tolerances, exception ageing and escalation under OAR-16.
15. Accounting recognition and posting rules under the separate Formal Accounting Review.

## 6. Source and provenance gaps

The following original sources remain unrecovered in the searched material:
- `SAM-OJS-01-REV-001 v0.3`;
- `SAM-H5-DDS-001 v0.1`;
- `SAM-IDEM-DS-001`;
- `SAM-CONC-DS-001`.

The four new drafts must remain clearly labelled as new drafts. They must not be backdated, relabelled, or represented as recovered historical versions. References to F09/F10/F11 do not establish that F01–F08 were recovered or that they are prior versions of F09.

## 7. Required next controlled work

1. Obtain an authoritative workflow inventory and map every workflow to the requirements baseline and Owner decisions.
2. Complete workflow-by-workflow operational and journal lifecycle tables.
3. Decide post-commit rejection, correction and reversal consequences per workflow through the applicable review and Owner process.
4. Complete the journal structure, numbering, status and approval design.
5. Complete idempotency and concurrency design together, then reconcile both with H5 and H18.
6. Reconcile H17 period-lock and OAR-16 reconciliation dependencies.
7. Conduct the separate Formal Accounting Review before any CoA adoption or final accounting recognition/mapping decision.
8. Produce a new H5 consolidated design specification only after the above dependencies are resolved and source traceability is verified.
9. Submit the completed design for explicit Owner review/adoption before any implementation authorization.

## 8. Governance and authorization boundary

This review and its companion drafts do not:
- recover or reproduce missing historical source documents;
- approve CoA, journal mechanics, accounting recognition or new monetary thresholds;
- create application roles beyond Platform Owner, Group Admin and Group Member;
- authorize code, database, API, RLS, Edge Function, migration, test execution, deployment or production financial activity;
- authorize changes to live financial data or project archives;
- change RTM, OAR, CP, FIND-07 or Gate 1 statuses;
- close H5, FIND-07 or Gate 1.

**Final disposition: H5 remains OPEN — NOT READY FOR DESIGN APPROVAL OR CLOSURE.**
