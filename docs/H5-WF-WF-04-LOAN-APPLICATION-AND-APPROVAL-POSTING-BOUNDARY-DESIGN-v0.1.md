# H5 WF — Loan Application and Approval — v0.1

**Date:** 31 December 2026  
**Status:** WORKING WORKFLOW DESIGN — NOT APPROVED; H5 remains OPEN  
**Dependencies:** CP-030; Q3 / OAR-17; Q5 / OAR-18; H5 OJS v0.5; H18; H9/J3  
**Implementation authorization:** NOT AUTHORIZED  
**Owner adoption:** NOT REQUESTED

## Purpose
Record source-backed workflow direction and isolate unresolved H5 operational and journal posting decisions. This is a review draft, not a new financial policy.

## 1. Verified direction
- CP-030: Group Admin verifies/recommends Loan Applications; Platform Owner gives final approval.
- Exactly three roles: Platform Owner, Group Admin, Group Member.
- Group Admin is restricted to assigned Group(s).
- Initiator cannot approve their own Financial Request.
- No numeric loan approval threshold is established; ₹5,000 applies only to an individual Expense.

## 2. Boundary analysis
Application submission, validation, Group Admin review/recommendation, Platform Owner approval/rejection, Member acceptance (if required), disbursement authorization, actual disbursement, operational commit and journal posting are distinct candidate events. CP-030 only establishes the review/recommendation and final approval authority. It does not define the other events or their ordering.

Approval of an application must not be represented as funds disbursed, loan receivable recognized, cash/bank movement completed, or journal posted.

## 3. Actor and permission boundaries
- Group Member: own application initiation is a workflow concept; exact eligibility and application fields remain OPEN.
- Assigned Group Admin: verifies/recommends; cannot approve own initiated request.
- Platform Owner: final approval direction under CP-030; must be independent of the initiator.
- No additional application role is introduced. Exact permission catalogue and delegation rules remain OPEN.

## 4. H5 operational / journal boundary
No operational commit point, Outbox event, loan account creation event, journal trigger, CoA mapping or debit/credit treatment is selected. Application approval is not the operational financial effect. Disbursement is separately inventoried as WF-05 and must not be inferred from this approval.

## 5. Failure and exception questions
- Missing or inconsistent application data: validation, clarification and rejection outcomes OPEN.
- Group Admin conflict or initiator: independent reassignment/escalation process OPEN.
- Platform Owner is initiator: no fallback approver established; do not invent one.
- Approval followed by no acceptance/disbursement: expiry/cancellation rules OPEN.
- Duplicate/replayed application: idempotency key and uniqueness scope OPEN.
- Approval changed after downstream processing: correction/reversal lineage OPEN.
- Journal processing failure after later operational commit: recovery and reconciliation OPEN.
- Period lock interaction: H17 dependency OPEN.

## 6. Amount, date, evidence and audit
No loan amount threshold, tenure limit, interest rule, collateral rule or approval band is established by CP-030. Interest calculation/recognition and loan accounting require separate approved policy and Formal Accounting Review. Transaction Date remains distinct from UTC event timestamps; India display is Asia/Kolkata under Q6, with detailed H18 design OPEN. Required evidence, audit fields and retention are not finalized here.

## 7. Open dependencies
H5 posting boundary; WF-05 disbursement; OAR-17 permission assignments; OAR-18 thresholds; H17 period controls; H18 timestamp design; H9/J3 and Formal Accounting Review for accounting recognition, CoA and journal treatment.

## 8. Disposition
**WF-04: REVIEW / FINAL-APPROVAL AUTHORITY RECORDED; APPLICATION LIFECYCLE AND POSTING BOUNDARY OPEN.** This draft does not authorize loan approval, disbursement, financial posting, implementation or production operations.

## Governance statement
This working review artifact does not authorize code, database, SQL, migration, API, RLS, Edge Function, test design or execution, deployment, live financial operations, archive modification, PR merge, Gate 1 closure, FIND-07 closure or H5 closure.

**End of document.**
