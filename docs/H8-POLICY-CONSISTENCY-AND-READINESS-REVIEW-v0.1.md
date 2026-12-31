# SAMRUDDHI — H8 Policy Consistency and Readiness Review

**Document ID:** SAM-H8-POL-REV-001  
**Version:** 0.1  
**Date:** 31 December 2026  
**Status:** WORKING REVIEW — NOT OWNER-APPROVED  
**Policy reviewed:** SAM-POL-PAY-001 v0.1  
**Scope:** Consistency check against the five recorded H8 Owner Decisions and the H8 Closure Dependency Review.  
**Implementation:** No policy adoption, CP/RTM status change, schema, RLS, API, code, production or live financial-data change is made by this review.

## 1. Purpose

Check whether the current Manual UPI Evidence and Admin Verification Policy v0.1 reflects H8-OD-01 through H8-OD-05 without extending those decisions, and identify what remains necessary before the complete policy can be submitted for formal Owner approval.

This review does not replace the policy, the Owner Decision records, FTA v1.4, H5, H18, H20/OAR-15 or OAR-16.

## 2. Sources inspected

1. `docs/policies/MANUAL-UPI-EVIDENCE-AND-ADMIN-VERIFICATION-POLICY-v0.1.md`
2. `docs/owner-decisions/H8-OD-01-UTR-REFERENCE-OPTIONAL.md`
3. `docs/owner-decisions/H8-OD-02-ROUTINE-VERIFICATION-AUTHORITY.md`
4. `docs/owner-decisions/H8-OD-03-EXCEPTION-ESCALATION.md`
5. `docs/owner-decisions/H8-OD-04-MEMBER-EVIDENCE-RESUBMISSION.md`
6. `docs/owner-decisions/H8-OD-05-MONTHLY-RECONCILIATION-SIGNOFF.md`
7. `docs/H8-CLOSURE-DEPENDENCY-REVIEW-2026-12-31.md`
8. `docs/PHASE-1-DOCUMENTATION-AUDIT-2026-12-31.md`

## 3. Owner Decision coverage

| Decision | Required adopted effect | Policy v0.1 review result |
|---|---|---|
| H8-OD-01 | UTR/reference optional when visible; not mandatory when unavailable; absence alone is not automatic rejection. | Reflected in §4.2 and decision register. |
| H8-OD-02 | Assigned Group Admin verifies routine claims in assigned Group; conflict cases go to Platform Owner; verification is not posting. | Reflected in §3 and §5. |
| H8-OD-03 | Seven specified exception categories are referred to Platform Owner; claim remains unverified pending resolution. | Reflected in §7. |
| H8-OD-04 | Up to two resubmissions, in addition to original submission, within seven calendar days from issued clarification notification; evidence versions retained; overdue/no adequate response may close as Closed — Incomplete Evidence. | Partially reflected: the decision register records two resubmissions within seven days, but the operative workflow in §5 does not fully state the start event, count semantics, separate evidence-version events, or the defined closure outcome. |
| H8-OD-05 | Monthly Group-wise reconciliation; Group Admin prepares; Platform Owner independently signs off or returns; unmatched items remain visible; sign-off is not posting. | Reflected in §9. |

## 4. Specific consistency and editorial findings

### H8-RV-01 — H8-OD-04 operational detail is incomplete in the operative workflow

The policy decision register names the two-resubmission/seven-day outcome, but the workflow section does not fully carry forward the Owner Decision's operational details:
- two resubmissions are additional to the original submission;
- seven-calendar-day window starts when the clarification request is issued through the application's recorded notification channel;
- each response is a separately retained auditable evidence version/event;
- if no adequate response is received in the window, the claim may be closed as **Closed — Incomplete Evidence**, with reason and audit record;
- such closure is not a finding of fraud;
- a later attempt is a new claim or uses an appeal/review route referencing the closed claim;
- H8-OD-03 escalation triggers remain in force notwithstanding resubmission.

**Disposition:** Update a future controlled policy revision to state these adopted details in the operative workflow. Do not change the Owner Decision.

### H8-RV-02 — Policy section numbering is duplicated/out of order

The current draft contains a second §13 after §14. This is editorial, but should be corrected in a versioned revision so references remain stable and clear.

**Disposition:** Correct numbering only in a new version; preserve v0.1 unchanged.

### H8-RV-03 — “Proposed” wording needs a careful status pass

The draft uses “proposed” for evidence fields and workflow controls while also recording five Owner Decisions. A future revision should distinguish:
- Owner-decided requirements (must not be presented as merely proposed);
- policy design proposals not yet approved;
- technical controls dependent on H5/H18/H20/OAR-16.

**Disposition:** Clarify labels without elevating any proposal to an adopted rule.

### H8-RV-04 — No final policy adoption

The policy itself states DRAFT FOR OWNER REVIEW — PARTIALLY CLARIFIED; NOT APPROVED. The five decision records resolve only their specific questions. The H8 Closure Dependency Review continues to identify H5, H18, H20/OAR-15 and OAR-16 as separate dependencies.

**Disposition:** Do not mark the policy approved or H8 closed based solely on the five decisions.

## 5. Dependencies that remain outside this policy review

| Dependency | Required work still outstanding | Boundary |
|---|---|---|
| H5 | Posting boundary, journal lifecycle, rejection/retry/recovery and operational-to-journal reconciliation. | A Verified claim is not a receipt, journal approval, posting or collected-balance update. |
| H18 | Detailed timestamp representation, precision, capture points, event ordering, delayed/retry chronology and date separation. | Q6 selected UTC canonical storage and Asia/Kolkata display; detailed design remains open. |
| H20 / OAR-15 | Source-verified record-class retention schedule and applicable review/approval. | No category-specific evidence-retention period is set here. |
| OAR-16 | Matching keys, evidence standards, tolerances, unmatched ageing/escalation, correction treatment and sign-off evidence. | H8-OD-05 sets monthly cadence and role responsibility only. |

## 6. Recommended controlled next action

Prepare a separately versioned **SAM-POL-PAY-001 v0.2** editorial revision that:
1. carries the exact H8-OD-04 mechanics into the operative workflow;
2. corrects section numbering;
3. separates Owner-decided rules from unapproved policy proposals and technical dependencies;
4. preserves all existing boundaries and does not introduce new evidence mandates, rejection criteria, thresholds, retention periods, notification guarantees or posting behavior;
5. retains the status **DRAFT FOR OWNER REVIEW — NOT APPROVED**.

After that editorial revision, submit the complete policy for formal Owner review only when the required H5, H18, H20/OAR-15 and OAR-16 dependencies have been addressed through their own controlled processes.

## 7. Governance safeguards

- No CP, RTM, OAR, OR-CA, FIND-07 or Gate 1 status is changed.
- No Owner Decision is re-opened or broadened by this review.
- No new payment, evidence, reconciliation or retention rule is adopted.
- No implementation, test execution, database, RLS, API, Edge Function, production or live financial-data change is authorized.
- Historical policy v0.1 and all Owner Decision records must be preserved.

**End of working review — v0.1.**
