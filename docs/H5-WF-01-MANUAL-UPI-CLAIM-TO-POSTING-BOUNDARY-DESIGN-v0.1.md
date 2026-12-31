# H5 WF-01 — Manual UPI Claim to Posting Boundary Design — v0.1

**Date:** 31 December 2026  
**Status:** WORKING WORKFLOW DESIGN — NOT APPROVED; H5 remains OPEN  
**Workflow:** WF-01 — Member savings contribution / manual UPI evidence claim  
**Dependencies:** H8-OD-01 through H8-OD-05; H5 OJS v0.5; H18; H9/J3; OAR-16; H20  
**Implementation authorization:** NOT AUTHORIZED  
**Owner adoption:** NOT REQUESTED

## 1. Purpose

Define the known evidence-verification lifecycle for a manual UPI payment claim and isolate the unresolved H5 financial posting boundary. This document must not turn a Member's claim or a Group Admin's Verified outcome into a receipt, collected-payment balance, ledger entry or journal posting by implication.

## 2. Governing rules and verified decisions

| Rule | Source-backed direction | Effect on WF-01 |
|---|---|---|
| UTR/reference | H8-OD-01 Option B | Optional when visible; absence alone is not automatic rejection. |
| Routine verification | H8-OD-02 Option A | Assigned Group Admin verifies routine claims within assigned Group scope. |
| Conflict / exception | H8-OD-02 and H8-OD-03 Option A | Group Admin conflict cases and defined high-risk/unresolved exceptions go to Platform Owner for independent review. |
| Resubmission | H8-OD-04 Option A | Up to two resubmissions in addition to original within seven calendar days from recorded notification issuance; retain versions/events. |
| Reconciliation | H8-OD-05 Option A | Group Admin prepares monthly Group-wise reconciliation; Platform Owner independently signs off or returns it. Sign-off does not itself create or alter financial posting. |
| Role model | Q3 / OAR-17 | Exactly Platform Owner, Group Admin and Group Member; no additional application roles. |
| Self-approval | Governance | No person may approve a Financial Request they initiated. Member cannot verify own claim. |
| Time | Q6 / H18 | Canonical system timestamps UTC; India display Asia/Kolkata; Transaction Date separate. Detailed timestamp design remains OPEN. |

## 3. Scope boundary

**Included:** Member submission of manual UPI evidence, routine verification, clarification/resubmission, escalation, verified/rejected outcomes, and the handoff question to the separately controlled posting process.

**Not included:** UPI API integration, bank-side confirmation automation, payment execution, CoA selection, receipt/journal structure, debit-credit mapping, final accounting recognition, H5 posting implementation, retention duration, or production data operations.

## 4. Workflow lifecycle — confirmed policy portion

The following steps reflect H8 decisions and the H8 policy review draft. They describe the evidence workflow only.

| Step | Actor | Event / outcome | Control |
|---|---|---|---|
| 1 | Group Member | Submits manual UPI claim and available evidence for their own Group/payment | Claim submission is evidence intake; it is not proof of collection or posting. |
| 2 | System | Records claim as Submitted — Unverified (draft policy terminology) | Submission must not increase collected-payment totals or create final financial posting. |
| 3 | Assigned Group Admin | Reviews routine claim against expected details and available receiving-side information | Assigned-Group scope; cannot verify own claim or a claim with conflict of interest. |
| 4A | Group Admin | Records Verified | Evidence verification only. Not a receipt, ledger entry, journal or final posting. |
| 4B | Group Admin | Records Rejected | Reason/note and audit history retained; disputed rejection escalates under H8-OD-03. |
| 4C | Group Admin | Records Needs clarification | Clarification request states what additional information is needed. |
| 5 | Group Member | Provides up to two resubmissions within seven calendar days | Separate evidence versions/events retained; original evidence is not silently overwritten. |
| 6 | Group Admin / Platform Owner | Escalates or independently reviews exceptions | Duplicate/reuse, amount/beneficiary mismatch, unavailable reliable receiving-side confirmation, dispute, conflict, suspicious/altered evidence or unresolved case escalates. |
| 7 | System / reviewer | May close as Closed — Incomplete Evidence when adequate response is not received within the allowed period | Closure is not a fraud finding; audit record and prior evidence retained. |
| 8 | Group Admin | Prepares monthly Group-wise reconciliation | Compare claims/outcomes with available receiving-side records and Group payment register. |
| 9 | Platform Owner | Independently signs off or returns reconciliation | Sign-off is a control review; it does not create, approve or alter receipt, ledger, journal or posting. |

The exact system status catalogue and transitions must be reconciled with the canonical H8 policy before implementation. The table is not authorization to create a schema or status enum.

## 5. H5 posting boundary — explicit separation

### 5.1 Events that must not be treated as financial posting

None of the following, by itself, is a final receipt, ledger entry, journal posting or increase to collected-payment totals:

- Member submits a claim or uploads evidence.
- Group Admin records Verified.
- Platform Owner completes an exception review.
- Member resubmits evidence.
- Group Admin prepares reconciliation.
- Platform Owner signs off the monthly reconciliation.

This is a direct preservation of the H8 decisions and policy boundaries.

### 5.2 Unresolved H5 handoff

After a claim is Verified, H8 says it proceeds only to a separately controlled payment-posting process. H5 must now determine the exact handoff and financial commit point.

The source material reviewed does **not** decide:
1. Whether a separate posting request is created automatically after verification or requires a distinct authorized action.
2. Which actor/permission may initiate that posting request within the three-role model.
3. What authoritative receiving-side evidence is sufficient for the posting process.
4. Whether the posting process first creates an operational receipt/collection record, a journal draft, or another controlled record.
5. Which event is the operational financial commit point.
6. Whether a durable Outbox event is required at that point and its exact payload/identity.
7. Whether journal approval is required before final receipt/ledger visibility, or whether the operational receipt exists independently while journal processing remains pending.
8. What happens if journal creation, approval or posting fails after the operational effect has committed.
9. What happens if the claim is later disputed or found to be duplicated after posting.
10. How the posting event links to the original claim, every evidence version, verification outcome and reconciliation record.

No option is selected in this document.

## 6. Proposed boundary model for review — not adopted

The following is a conceptual boundary for discussion, not an approved workflow decision:

- **Evidence workflow:** claim submission → review/verification/clarification/escalation.
- **Posting eligibility handoff:** a Verified claim may become eligible for a separately controlled posting workflow, but eligibility is not posting.
- **Financial workflow:** a distinct, authorized posting process establishes the operational financial effect and, where applicable, durable Outbox event.
- **Journal workflow:** journal processing, independent approval and posting remain a separate lifecycle.
- **Reconciliation:** links the claim, receiving-side evidence, operational financial record and journal record without silently changing any of them.

The exact records, actors, event names, transition rules and atomicity boundaries remain OPEN. This conceptual model must not be interpreted as a decision that a verified claim automatically triggers a financial effect.

## 7. Failure and exception matrix — questions only

| Scenario | Required invariant | WF-01/H5 decision still required |
|---|---|---|
| Claim submitted twice | Do not treat repeated submission as two payments | Define claim-level duplicate identity and review behavior. |
| Same evidence reused across claims | Preserve evidence lineage; possible duplicate is escalated | Define evidence reuse detection and cross-claim matching scope. |
| Amount/beneficiary mismatch | Claim remains unverified and is escalated | Define whether/when clarification is allowed alongside escalation. |
| Group Admin conflict | No conflicted verification | Define assignment and audit evidence for independent Platform Owner review. |
| Clarification deadline expires | Closed — Incomplete Evidence is not a fraud finding | Confirm exact time calculation using H18 and notification records. |
| Verification succeeds but posting request fails | Verification must not be rewritten as a posting | Define retry/recovery and visibility of the verified-but-unposted state. |
| Operational commit succeeds but journal processing fails | No silent loss or duplicate financial effect | Define Outbox recovery, journal retry, reconciliation and escalation. |
| Checker rejects after operational commit | Do not silently overwrite or erase original event | Owner/design decision required: retain operational record and correct/resubmit journal, or controlled operational correction/reversal. Neither path is selected. |
| Claim disputed after posting | Preserve original record and correction lineage | Define dispute, correction, reversal and period-lock handling under H5/H17. |
| Monthly reconciliation mismatch | Keep unmatched item/difference visible | OAR-16 must define matching keys, tolerances, ageing and resolution evidence. |

## 8. Idempotency and concurrency questions

The later idempotency and concurrency design must separately cover:
- Member claim submission replay;
- evidence attachment/resubmission replay;
- reviewer outcome submission replay;
- escalation/review replay;
- posting request replay;
- Outbox event delivery replay;
- journal creation/approval/posting replay; and
- concurrent claims referencing the same payment evidence.

A single universal idempotency key must not be assumed. Key scope, payload mismatch behavior, retention, concurrent duplicate response and recovery semantics remain OPEN. No database isolation, lock, unique constraint or retry count is selected here.

## 9. Time and audit evidence

Preserve the Owner-selected UTC storage / Asia-Kolkata display direction and separate Transaction Date. H18 still must decide precision, timestamp capture points, event ordering, notification chronology, delayed processing and retry timestamp semantics.

At minimum, the workflow review must retain traceability between:
- claim identifier and Group/Member;
- original submission and each evidence version;
- verification actor, outcome and reason/note;
- clarification request and recorded notification issuance;
- resubmission events and timestamps;
- escalation and independent review outcome;
- posting eligibility/handoff, if later approved;
- operational financial record and Outbox event, if later created;
- journal record and status transitions, if later created; and
- reconciliation period, matched/unmatched result and follow-up.

This list is a review traceability checklist, not an adopted exhaustive audit schema or retention schedule. H20 remains a dependency.

## 10. Dependencies and decisions required

| Dependency | What is needed before WF-01 can be finalized |
|---|---|
| H8 | Verify the final adopted policy version and ensure the detailed evidence workflow remains consistent with H8-OD-01 to OD-05. |
| H5 / OJS-01, 02, 07, 08 | Decide posting eligibility handoff, Maker–Checker boundary, journal statuses, rejection and recovery. |
| H9/J3 / Formal Accounting Review | Decide receipt/collection recognition, CoA and debit-credit accounting treatment before final journal mapping. |
| H18 | Decide timestamp precision, capture points, notification chronology and event ordering. |
| OAR-16 | Decide matching keys, tolerances, exception ageing and operational-to-journal reconciliation controls. |
| H20 / OAR-15 | Decide evidence and financial-record retention by record class. |
| OAR-17 | Complete permission assignments within exactly three roles. |
| OAR-18 | Do not invent or borrow monetary thresholds for this workflow. |

## 11. Review conclusion

The H8 evidence-verification lifecycle can be described from recorded Owner decisions. The H5 posting boundary after verification cannot yet be finalized from available sources. In particular, no evidence supports treating Verified as an operational financial commit, receipt or journal posting.

**WF-01 status: PARTIALLY SPECIFIED — EVIDENCE WORKFLOW KNOWN; H5 POSTING BOUNDARY OPEN.**

This document does not approve H8 policy adoption, CoA, journal mechanics, implementation, tests, database/API/RLS/Edge Function changes, production operations or live financial-data changes. H5, FIND-07 and Gate 1 remain OPEN.

**End of WF-01 working design — v0.1.**
