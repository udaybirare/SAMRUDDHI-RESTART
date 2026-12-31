# OAR-17 — Three-Role Accounting Permission and Workflow Matrix v0.1

**Date:** 31 December 2026  
**Status:** WORKING REVIEW MATRIX — NOT APPROVED; OAR-17 remains OPEN  
**Related Owner decision:** Q3 / OAR-17, Option A — exactly three application roles; accounting responsibilities are permissions/workflows within those roles.  
**Related governance source:** `docs/owner-decisions/CONSOLIDATED-OWNER-DECISIONS-Q1-Q6-2026-12-31.md`

## 1. Purpose and decision boundary

This work paper translates Q3 into a controlled matrix for further Owner review. It does not create separate Accountant, Finance Reviewer, Finance Approver, Period Controller, or Auditor application roles.

The only application roles are:
1. **Platform Owner** — global platform authority.
2. **Group Admin** — administration within assigned Group(s), subject to approved permissions and limits.
3. **Group Member** — access to own profile and own financial/activity records only.

Accounting, verification, approval, period-control, and audit duties must be represented as permissions and workflow assignments within these three roles. Q3 does not itself decide which individual receives each permission, nor does it settle all workflow approval authorities.

## 2. Status legend

- **OWNER-DIRECTED:** explicitly supported by a recorded Owner decision or accepted governance resolution.
- **REVIEW BASELINE:** accepted as a review recommendation; not a final accounting policy.
- **OPEN:** permission, assignment, limit, or detailed workflow is not yet decided.
- **PROHIBITED:** conflicts with an adopted control or explicit Owner direction.

## 3. Role boundary matrix

| Capability area | Platform Owner | Group Admin | Group Member | Status / limitation |
|---|---|---|---|---|
| Platform-wide administration | Global authority | No platform-wide authority | No | OWNER-DIRECTED |
| Group administration | Global oversight / exception authority | Assigned Group(s) only | No | OWNER-DIRECTED; exact admin permission list remains separately governed |
| Own profile and own records | As permitted for platform administration | As permitted within assigned Group and approved workflow | Own profile and own financial/activity records only | OWNER-DIRECTED |
| Other Group financial data | Global authority subject to approved controls | No access outside assigned Group(s) | No access | Group separation must be preserved |
| Accounting entry creation | Permission assignment OPEN | Permission assignment OPEN within assigned Group | No accounting-entry creation authority established | OPEN; no role assignment inferred |
| Accounting verification | Permission assignment OPEN | Existing workflows assign routine verification/review in specified areas | No verification authority established | OPEN outside explicit workflows below |
| Accounting approval | Permission assignment OPEN; specified final approvals apply | Only where explicitly allowed and independent of own initiation | No approval authority established | OPEN; workflow-specific |
| Period control | Final approval for closing/reopening under existing direction | Prepare closing; request reopening | No | REVIEW BASELINE / OWNER-DIRECTED components; H17 details remain OPEN |
| Audit access / observations | Detailed permission assignment OPEN | Detailed permission assignment OPEN | Own records only | Do not create an Auditor role; OAR-20 and OAR-19 dependencies remain |
| Permission administration | Global authority; exact change controls OPEN | No permission grant beyond explicitly delegated scope | No | OPEN |

## 4. Workflow authority matrix

This table distinguishes already-directed workflow steps from permission assignments that still require review. It must not be read as a final accounting approval matrix.

| Workflow | Initiate / prepare | Verify / review | Approve / authorize | Posting / completion boundary | Status |
|---|---|---|---|---|---|
| Journal Entry | Authorized Maker — role assignment OPEN | Different authorized Checker — role assignment OPEN | Different authorized approver — role assignment OPEN | Post only after required approval | REVIEW BASELINE; detailed H5 mechanics OPEN |
| Monthly / yearly period closing | Group Admin prepares under current direction | Detailed review step OPEN | Platform Owner approves and locks | Lock follows approval; detailed checklist/timing OPEN | OWNER-DIRECTED direction; H17 OPEN |
| Period reopening | Group Admin requests for assigned Group | Independent review step OPEN | Different authorized person; Platform Owner is fallback where no other eligible Group Admin is available | Request reason, approval identity, decision, and audit trail required | OWNER-ACCEPTED conflict resolution; H17 OPEN |
| Opening Balance | Group Admin enters with evidence | Independent verification step — detailed assignment OPEN | Platform Owner independently approves | Post only after required approval under review baseline | OWNER-DIRECTED component; detailed accounting design OPEN |
| Transaction correction | Group Admin may initiate/request within assigned Group | Different authorized person | Initiator cannot approve; another authorized person approves; Platform Owner fallback where no eligible Group Admin is available | Preserve reason, decision, approver identity, and audit trail; stricter reversal rules remain | OWNER-ACCEPTED conflict resolution; H17/H5 OPEN |
| Expense up to and including ₹5,000 per Expense | Expense initiator — role-specific permission remains subject to workflow | Group Admin routine verification/approval within assigned Group, if not initiator | Group Admin, not the initiator | ₹5,000 applies only to Expense | Q4 OWNER-DIRECTED; detailed expense workflow may remain open |
| Expense above ₹5,000 per Expense | Expense initiator — role-specific permission remains subject to workflow | Group Admin routine review where applicable | Platform Owner; initiator cannot approve own Expense | No universal threshold inference | Q4 OWNER-DIRECTED |
| Reconciliation | Group Admin prepares monthly Group-wise reconciliation under H8-OD-05 | Detailed evidence/matching controls OPEN | Platform Owner independently signs off | Discrepancy correction requires separate authorized workflow | H8-OD-05 OWNER DECISION; OAR-16 remains OPEN |
| Audit observations / findings | Authorized person may record observation; role assignment OPEN | Independent review / resolution assignment OPEN | Auditor-like duties must be permissions, not a new role; resolution authority OPEN | No person may resolve or approve own audit finding where independence applies | REVIEW BASELINE; OAR-19/OAR-20 OPEN |

## 5. Separation-of-duty controls

The following controls must be preserved in any later permission design:

1. A person must not approve a financial request or entry that the same person initiated, where the applicable Maker–Checker rule applies.
2. Journal Entry Maker and Checker must be different authorized persons; posting follows required approval.
3. Period closing approval is separate from preparation; Platform Owner approval and lock follow the current direction.
4. A Group Admin cannot approve their own loan application; Platform Owner is the required approver for that specific exception.
5. A correction requester cannot approve the same correction. A different eligible authorized person must approve; Platform Owner is fallback where no eligible Group Admin is available.
6. A period-reopening requester cannot approve the same request. A different eligible authorized person must approve; Platform Owner is fallback where no eligible Group Admin is available.
7. Expense initiator cannot approve own Expense. The Q4 threshold applies only to Expenses.
8. Group Admin permissions are scoped to assigned Group(s); Group Member visibility is own-record-only.
9. Platform Owner's global authority does not remove the need for explicit approval records, reasons, and audit trails.
10. Permission combinations for one person must be evaluated per workflow; combining duties must not defeat Maker–Checker independence.

## 6. Items deliberately not assigned by this work paper

The following remain OPEN and must not be inferred from job titles or from the former five-role proposal:

- Which of the three application roles may create draft journal entries.
- Which role may perform journal verification and final approval.
- Whether Group Admin receives any accounting-entry creation permission beyond the specifically directed workflows.
- Which role records and verifies each Opening Balance step, beyond the direction that Group Admin enters with evidence and Platform Owner independently approves.
- Detailed expense submission, evidence review, payment execution, and accounting-posting permissions.
- Audit-view and audit-observation permissions, including the exact Platform Owner and Group Admin visibility scopes.
- Permission administration, delegation, temporary access, suspension, and conflict-of-interest handling.
- Whether a second eligible Group Admin is available for independent correction/reopening approval and how eligibility is determined.
- Role-to-user assignment and any multi-Group Group Admin assignment.
- Exact permission names, API enforcement points, database representation, and audit-event schema.

## 7. Relationship to earlier five-role proposal

The five labels Accountant, Finance Reviewer, Finance Approver, Period Controller, and Auditor in the Consolidated Accounting Architecture v0.5 are retained only as historical review-proposal terminology. They are not application roles and must not appear as separate role values in the current SAMRUDDHI role model.

Their responsibilities, where ultimately approved, must be allocated as permissions/workflow duties within Platform Owner, Group Admin, and Group Member. This work paper does not decide all such allocations.

## 8. Dependencies

- **Q3 / OAR-17:** settles the three-role model only; detailed permission mapping remains open.
- **Q4 / OAR-07:** confirms the ₹5,000 per-Expense boundary and self-approval prohibition; it does not settle every expense workflow detail.
- **Q5 / OAR-18:** requires workflow-specific thresholds; no universal monetary threshold is introduced here.
- **H5:** journal posting boundary and mechanics remain open.
- **H17:** period close, reopening, and correction mechanics remain open.
- **OAR-16:** reconciliation evidence, tolerances, matching, and sign-off detail remain open.
- **OAR-19 / OAR-20:** audit immutability, access, export, and masking remain open.

## 9. Required review outputs before OAR-17 closure

1. Complete permission catalogue mapped only to the three application roles.
2. Per-workflow Maker, Verifier, Approver, Executor, and Viewer assignment rules, with no extra application roles.
3. Conflict-of-interest and independent-approver fallback rules.
4. Group scope and multi-Group assignment rules.
5. Audit visibility and observation permissions.
6. Traceability to adopted Owner decisions and unresolved H5/H17/OAR dependencies.
7. Formal Owner review/acceptance of the detailed matrix.

## 10. Governance statement

This is a working review artifact only. It does not formally adopt the complete Accounting Architecture, approve the CoA, assign permissions to real users, authorize code/database/API/RLS/Edge Function changes, authorize tests or production financial operations, or close OAR-17, H5, H17, Gate 1, or FIND-07.
