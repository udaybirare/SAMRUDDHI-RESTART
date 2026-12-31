# P1-05 — Monetary Approval Authority Reconciliation v0.1

**Document ID:** SAM-P1-05-MON-AUTH-001  
**Date:** 31 December 2026  
**Status:** WORKING RECONCILIATION — NOT OWNER-APPROVED  
**Related references:** CP-004, CP-015, Q3/OAR-17, Q4/OAR-07, Q5/OAR-18  
**Scope:** Documentation-only reconciliation of monetary approval authority. This paper does not assign permissions to users or authorize implementation.

## 1. Purpose

Reconcile CP-004 and CP-015 with the adopted three-role model and the current workflow-specific threshold direction, while preserving CP-004 and CP-015 as distinct requirements.

This paper is not a replacement for the canonical Requirements Baseline, Closure Planning Register, RTM, Owner Decision Register, or adopted Owner decisions. It does not change any CP, RTM, OAR, Gate 1, or FIND-07 status.

## 2. Evidence basis and limitations

The Phase 1 Documentation Audit v0.1 records the following distinction:

- **CP-004:** Owner-granted monetary limits for Admin financial approvals.
- **CP-015:** specific limits for Admin savings/loan approvals.

The audit directs that the two requirements be reconciled together in one monetary-authority decision brief, while retaining both distinct requirement rows.

The full canonical source package and complete detailed CP-004/CP-015 requirement text are not present in the currently inspected repository materials. Accordingly, this work paper uses only the above recorded descriptions and the available adopted decisions / working matrices. It does not infer the original wording, scope, or intended threshold units beyond those records.

## 3. Governing Owner decisions and role model

### 3.1 Three application roles — Q3 / OAR-17

Exactly three application roles are permitted:

1. Platform Owner — global platform authority.
2. Group Admin — assigned-Group scope, subject to Owner-defined permissions and limits.
3. Group Member — own profile and own financial/activity records only.

Accounting, verification, approval, period-control, and audit duties are permissions or controlled workflows within these roles. They are not additional application roles. Labels such as Accountant, Finance Reviewer, Finance Approver, Period Controller, and Auditor must not be introduced as role values.

Q3 settles the role count and structure. It does not, by itself, allocate every financial permission or decide every workflow approver.

### 3.2 Expense authority — Q4 / OAR-07

The existing Owner-directed Expense rule is specific to an individual Expense:

- Up to and including ₹5,000: Group Admin may approve within assigned-Group scope, provided the Group Admin did not initiate the Expense.
- Above ₹5,000: Platform Owner approval is required.
- Self-approval is prohibited.

This threshold must not be reused for savings, loans, opening balances, journal entries, corrections, reversals, period reopening, or other workflows.

### 3.3 Workflow-specific thresholds — Q5 / OAR-18

Thresholds are workflow-specific. Every numeric threshold requires explicit Owner approval. There is no universal monetary threshold. An unapproved threshold must not be inferred from another workflow or supplied as a software default.

## 4. Separate requirement reconciliation

### 4.1 CP-004 — Owner-granted monetary limits for Admin financial approvals

**Known requirement description:** Owner-granted monetary limits apply to Admin financial approvals.

**Reconciliation:**
- “Admin” must be interpreted within the current three-role model as Group Admin, not as a separate Main Admin or Assistant Admin application role.
- Group Admin authority is limited to assigned Group(s) and to permissions/limits explicitly granted by the Owner.
- CP-004 is a general authority/limit requirement description. It must not be treated as a single universal threshold for all financial workflows.
- Each financial workflow needs its own definition of action, eligible approver, amount basis, scope, escalation, and independence control.
- The Expense rule is already specifically decided under Q4 and is not a general CP-004 threshold.
- Any other numeric limit remains unapproved unless supported by a separate explicit Owner decision.

**Unresolved:** The canonical CP-004 detail is required to confirm the complete set of financial approval actions covered, whether limits are per request or cumulative, and the exact intended relationship to CP-015. No such detail is invented here.

**Status:** PARTIAL — Owner-granted limits and workflow mapping remain unresolved.

### 4.2 CP-015 — Admin savings/loan approval limits

**Known requirement description:** Group Admin savings/loan approvals are permitted only within Owner-granted limits; the specific limits are undefined.

**Reconciliation:**
- CP-015 is narrower than CP-004 and must remain a distinct requirement for savings and loan approvals.
- No numeric savings or loan approval threshold is currently approved in the available OAR-18 matrix.
- The ₹5,000 Expense boundary does not apply to savings or loans.
- The current savings amount of ₹1,500 is a contribution amount, not an Admin approval threshold; it must not be repurposed as one.
- Group Admin authority, if granted, remains limited to the assigned Group and to explicit Owner-approved permissions and limits.
- The approval workflow must preserve applicable self-approval and conflict-of-interest restrictions. OAR-17 specifically records that a Group Admin cannot approve their own loan application; Platform Owner is the required approver for that specific exception.
- This exception does not establish a universal Platform Owner approval rule for every savings or loan request.

**Unresolved:** Separate savings and loan authority limits, limit units/aggregation basis, eligible request types, and any further exception/escalation rules require explicit Owner decisions supported by the canonical requirements.

**Status:** PARTIAL — specific Owner-granted savings/loan limits remain undefined.

## 5. Combined authority view without merging requirements

| Requirement / workflow | Current authority direction | Numeric limit | Status |
|---|---|---:|---|
| CP-004 — Admin financial approvals generally | Group Admin only within Owner-granted permission and assigned-Group scope; workflow-specific authority required | Not established generally | PARTIAL |
| CP-015 — Savings approvals | Group Admin only within separately Owner-granted savings limits | Not approved | OPEN |
| CP-015 — Loan approvals | Group Admin only within separately Owner-granted loan limits; Group Admin cannot approve own loan application; Platform Owner handles that specific exception | Not approved | OPEN |
| Routine Expense | Group Admin within assigned Group, if not initiator | Up to and including ₹5,000 per individual Expense | OWNER-DIRECTED |
| High-value Expense | Platform Owner approval; initiator cannot approve own Expense | Above ₹5,000 per individual Expense | OWNER-DIRECTED |
| Other financial workflows | Follow their own existing direction and separately approved authority; do not borrow thresholds | Not inferred | OPEN as applicable |

The table is a reconciliation aid. It does not create or approve authority beyond the recorded directions.

## 6. Required decision specification for any future limit

Before a numeric limit is treated as an operative rule, the Owner decision should identify, for each workflow separately:

1. Application role permitted to act (one of the three existing roles).
2. Exact action permitted (initiate, verify, approve, execute, or another clearly defined step).
3. Workflow and request category covered.
4. Numeric amount, if any, and currency.
5. Limit unit and aggregation basis (for example, per request, Member, day, month, or Group).
6. Group / Plan / Member scope, where relevant.
7. Escalation authority and handling when the limit is exceeded or unavailable.
8. Self-approval, conflict-of-interest, and independent-check requirements.
9. Effective date and treatment of pending and historical requests.
10. Required evidence and audit record.

A single decision may address multiple workflows only if each workflow's authority and limit is separately stated. Silence for one workflow must not be interpreted as adopting another workflow's limit.

## 7. Controls and non-inferences

- No new application role is introduced.
- No universal monetary threshold is introduced.
- The ₹5,000 threshold remains exclusive to an individual Expense.
- The ₹1,500 current savings amount is not an approval limit.
- No savings or loan limit is inferred from Expense, opening-balance, journal, or other thresholds.
- No authority is inferred merely from a job title or from the historical five-role accounting proposal.
- Group Admin scope remains assigned-Group only.
- Self-approval prohibitions remain in force.
- No new approval, posting, disbursement, refund, withdrawal, or financial execution behavior is authorized by this paper.

## 8. Dependencies and evidence required

1. Recover and verify the complete canonical CP-004 and CP-015 source text and their exact RTM mappings.
2. Reconcile each requirement against the canonical Owner Decision Register and any detailed workflow requirements.
3. Complete OAR-17 permission assignment and independence/fallback rules without adding roles.
4. Complete OAR-18 workflow-specific threshold and aggregation decisions.
5. Resolve relevant workflow dependencies before implementation, including H5/H17 and applicable savings/loan policy requirements.
6. Obtain explicit Owner decisions for any numeric limits not already decided.
7. Update traceability through a controlled, separately reviewed documentation change; do not alter source requirements by implication.

## 9. Recommended next action

Recover the authoritative CP-004 and CP-015 source text, then present a focused Owner decision brief only for genuinely undecided savings/loan limits and any other workflow-specific limits confirmed by those sources. Do not ask the Owner to re-approve the three-role model or the existing Expense threshold.

## 10. Governance statement

This is a working reconciliation only and is NOT OWNER-APPROVED. It does not close CP-004, CP-015, OAR-17, OAR-18, Gate 1, or FIND-07. It does not amend the RTM or canonical requirements, assign real-user permissions, change code/database/schema/SQL/migrations/RLS/API/Edge Functions, execute tests, alter financial records, authorize financial operations, or approve production deployment.

---

**End of working reconciliation — v0.1**
