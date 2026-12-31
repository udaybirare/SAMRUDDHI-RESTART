# P1-07 — Overdue and Penalty Workflow Source Availability and Readiness Review v0.1

**Document ID:** SAM-P1-07-ODP-001  
**Date:** 31 December 2026  
**Status:** WORKING REVIEW — NOT OWNER-APPROVED  
**Related references:** CP-010, H12, OAR-23, H5  
**Scope:** Read-only documentation review. No overdue/penalty workflow, financial posting logic, schema, API, RLS, Edge Function, test, or production change is authorized.

## 1. Purpose

Assess whether the available repository evidence is sufficient to draft a source-faithful overdue and penalty workflow. Identify established parameters, dependencies, and missing decisions without inventing financial behavior.

This review does not replace the canonical Requirements Baseline, RTM, Closure Planning Register, Owner Decision Register, FTA v1.4, or detailed H5/OAR-23 design. It does not change CP-010, H12, OAR-23, H5, RTM, Gate 1, or FIND-07 status.

## 2. Sources inspected and availability

1. `docs/PHASE-1-DOCUMENTATION-AUDIT-2026-12-31.md` — §3.6 records the CP-010 baseline and required workflow topics.
2. `docs/GOVERNANCE.md` — confirms the three-role model, no self-approval, trusted server-side financial authority, preservation of financial lineage, and unresolved H5 posting mechanics.
3. `docs/IMPLEMENTATION-ROADMAP.md` — states that financial domain implementation depends on closing H5 and other unresolved design/policy gates.
4. Current repository `docs/` listing — no separately identifiable CP-010 canonical source, H12 detailed source, or OAR-23 specification was located by the relevant filenames/terms.

The full canonical Requirements Baseline and Closure Planning Register source package is not present as a complete, independently inspectable source in the repository. The Phase 1 audit is therefore the available summary evidence for CP-010, not a substitute for the canonical clause.

## 3. Confirmed baseline

The Phase 1 Documentation Audit records the following existing adopted parameter context for CP-010:

- Fixed penalty: **₹100**.
- Maximum frequency: **once per month**.
- Grace period: **zero days**.
- Configurable by Plan.

These parameters are recorded as the current adopted baseline. This review does not change them, reinterpret their calculation, or define any additional threshold or exception.

The audit explicitly says CP-010 remains open because the detailed overdue and posting workflow is missing.

The adopted normal repayment allocation order remains **Interest → Penalty → Principal**. The separate original-approval provenance issue under CP-039–CP-041 / OR-CA-08 is not resolved by this review and must not be conflated with the workflow design.

## 4. Workflow topics and readiness assessment

### 4.1 Overdue event and trigger

**Required by the Phase 1 audit:** Document the event/trigger.

**Not established in available repository sources:** The precise event that creates an overdue state; whether it is based on a scheduled instalment, a Plan-defined due obligation, or another approved obligation; the authoritative event timestamp; handling of partial payment before/after the due date; and whether a due date falling on a non-working day changes treatment.

No trigger or overdue-state transition is specified here.

### 4.2 Due-date basis and zero-day grace

The audit records a zero-day grace parameter. It does not provide the authoritative due-date calculation, timezone/business-date rule for due-date evaluation, treatment of a due date at day boundary, or the exact moment at which the zero-day grace condition is evaluated.

Owner Decision Q6 establishes UTC system timestamps and Asia/Kolkata display, with Transaction Date separate from timestamp. H18 detailed design remains open. This does not by itself settle the overdue business-date calculation. H12 and H18 source/design reconciliation is required.

### 4.3 Monthly repeat control

The audit records a maximum of one ₹100 penalty per month. The exact definition of “month” for this control, the event key/idempotency boundary, whether a penalty is tied to a Member, loan, instalment, or another obligation, and the treatment of multiple overdue obligations in the same month are not established.

Do not infer calendar month versus Plan cycle or create a repeat-control key without the authoritative source/design.

### 4.4 Payment allocation interaction

The adopted normal repayment allocation order is Interest → Penalty → Principal. This review preserves that order and does not create alternate allocation rules.

The detailed interaction remains unresolved: how the amount due is determined at allocation time; how partial payments are applied; how an already assessed but unpaid penalty is represented; how payment timing interacts with overdue assessment; and how excess/extra principal payments interact with the normal order.

The CP-039–CP-041 provenance investigation remains a separate evidence issue. Do not reopen or silently change the adopted allocation order in this work paper.

### 4.5 Waiver, reversal and correction

The Phase 1 audit requires waiver/reversal/correction handling to be documented, but no authoritative waiver grounds, approving authority, thresholds, reason codes, evidence requirements, timing rules, or accounting entries are present in the inspected sources.

Governance requires preservation of financial records and original lineage for corrections/reversals, and prohibits self-approval. These are safeguards, not a complete waiver or reversal workflow.

No waiver authority, automatic waiver, penalty cancellation, or journal treatment is defined by this review.

### 4.6 Notifications

The audit requires notifications to be addressed. Available sources do not establish notification triggers, channels, delivery guarantees, timing, templates, retries, recipient rules, or the legal/business effect of failed delivery.

Do not treat a notification as proof of delivery, payment, approval, or posting unless a governing source expressly establishes that effect.

### 4.7 Audit and evidence

Governance requires audit integrity and preservation of financial records. The available sources do not define the complete penalty-specific evidence set, event history, actor attribution, timestamps, source references, correction lineage, or retention class.

These fields and retention rules must be reconciled with the approved evidence governance and H20/OAR-15 retention work. Do not invent a retention period for penalty evidence.

### 4.8 Accounting posting dependency

H5 detailed posting boundary and journal mechanics and OAR-23 remain explicit dependencies. The repository does not contain a separately identifiable OAR-23 specification sufficient to establish penalty assessment, accrual, collection, waiver, reversal, or correction journal mechanics.

The ₹100 parameter does not authorize a posting design. Assessment, amount-due display, payment allocation, collected amount, and journal posting must not be collapsed into one event without approved design.

No account, debit/credit mapping, journal structure, posting trigger, or financial state transition is approved by this review.

## 5. Role and control boundaries

The project governance baseline permits exactly three application roles: Platform Owner, Group Admin, and Group Member. No additional accounting role is to be introduced.

Group Admin authority is limited to the assigned Group and Owner-defined permissions. No person may approve a Financial Request they initiated. Workflow-specific monetary thresholds require explicit Owner approval; the ₹5,000 Expense threshold must not be reused for penalty waivers or other workflows.

The available evidence does not establish the precise role permissions for overdue assessment, penalty waiver, reversal, correction, or posting. Those permissions must be resolved through H5/OAR-23 and the applicable Owner authority decisions, not inferred from the three-role names.

## 6. Dependency and source recovery register

| Dependency | What is needed | Current result |
|---|---|---|
| CP-010 | Canonical clause and source evidence | Audit summary available; canonical clause not independently located |
| H12 | Authoritative overdue/due-date requirements and decisions | Detailed source not located in repository |
| OAR-23 | Penalty workflow, approval and accounting treatment | Specification not located in repository |
| H5 | Posting boundary, journal mechanics, event separation | Explicitly unresolved |
| H18 | UTC/IST and business-date design for due-date evaluation | Owner direction exists; detailed design open |
| H20/OAR-15 | Penalty evidence record-class retention | Category-specific schedule unresolved |
| CP-039–CP-041 / OR-CA-08 | Original repayment-allocation approval provenance | Separate pending evidence issue; do not conflate |

## 7. Recommended next actions

1. Recover the canonical CP-010 clause and authoritative H12/OAR-23 source documents, including any referenced Owner decisions.
2. Reconcile exact due-date and overdue trigger language with the adopted zero-day grace and Plan-configurable parameter.
3. Obtain the authoritative definition of the monthly repeat-control period and its scope before specifying idempotency behavior.
4. Complete the payment allocation, waiver, reversal, correction, notification, audit and role-permission requirements without altering adopted parameters.
5. Resolve H5 posting mechanics and OAR-23 accounting treatment before any financial implementation.
6. Map the resulting approved requirements to CP-010 and the canonical RTM through controlled change; do not update status based only on this review.

## 8. Status and governance statement

**P1-07 remains PARTIAL — SOURCE AND WORKFLOW/POSTING DESIGN REQUIRED. CP-010 remains OPEN. H5 and OAR-23 remain explicit unresolved dependencies.**

This is a working review only and is NOT OWNER-APPROVED. It does not close CP-010, H12, OAR-23, H5, Gate 1, or FIND-07; change RTM status; alter the ₹100 / once-per-month / zero-day-grace / Plan-configurable baseline; approve a due-date formula, monthly period definition, waiver authority, notification rule, or posting treatment; authorize code/database/schema/SQL/migrations/RLS/API/Edge Function changes; execute tests; alter financial records; authorize financial operations; or approve production deployment.

---

**End of working review — v0.1**
