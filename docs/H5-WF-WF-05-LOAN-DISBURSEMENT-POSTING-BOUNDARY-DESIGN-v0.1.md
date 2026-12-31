# H5 WF — Loan Disbursement — v0.1

**Date:** 31 December 2026  
**Status:** WORKING WORKFLOW DESIGN — NOT APPROVED; H5 remains OPEN  
**Dependencies:** WF-04; H5 OJS v0.5; Q3 / OAR-17; Q5 / OAR-18; H17; H18; H9/J3  
**Implementation authorization:** NOT AUTHORIZED  
**Owner adoption:** NOT REQUESTED

## Purpose
Record source-backed workflow direction and isolate unresolved H5 operational and journal posting decisions. This is a review draft, not a new financial policy.

## 1. Source position
The reviewed repository sources do not establish a complete loan-disbursement lifecycle, executor, payment channel, authoritative confirmation source or exact posting trigger. Loan application approval under CP-030 must not be treated as disbursement.

## 2. Candidate events requiring explicit design
Loan approval; Member acceptance (if applicable); disbursement instruction; payment execution; receiving-side confirmation; operational financial commit; Outbox persistence; journal creation; independent journal approval; journal posting; reconciliation. These are analysis stages only, not an adopted sequence.

## 3. Roles and authority
Only Platform Owner, Group Admin and Group Member exist as application roles. Group Admin scope is assigned Group(s). No executor or disbursement permission is established by the inspected source. No person may approve a request they initiated. Exact Maker/Checker assignments remain OPEN.

## 4. Operational and journal boundary
No disbursement commit point or Outbox event is selected. Payment instruction is not proof of payment; approval is not payment execution; payment confirmation is not automatically journal posting. H5 OJS requires operational and journal lifecycles to remain separate. The atomic operational effect and any durable Outbox event must be defined before implementation.

## 5. Failure / recovery questions
Failed or returned payment; uncertain confirmation; partial or duplicate payout; replayed instruction; provider timeout; operational commit with failed Outbox persistence; journal creation/approval/posting failure; later reversal/correction; period lock; retry and reconciliation. Idempotency, concurrency, retry policy and final statuses remain OPEN.

## 6. Accounting / amount / date
No amount threshold is approved; do not borrow the ₹5,000 Expense threshold. CoA, debit/credit, recognition date, loan receivable and cash/bank treatment require Formal Accounting Review. Transaction Date, Posting Date and UTC timestamps require H18/H11 reconciliation.

## 7. Dependencies and disposition
WF-04, H5 OJS, F09 concurrency, F10 lifecycle, F11 date/time, H17, H18, H9/J3, OAR-17 and OAR-18. **WF-05: NOT ESTABLISHED / DESIGN OPEN.** This draft does not authorize a disbursement capability, payment, posting or implementation.

## Governance statement
This working review artifact does not authorize code, database, SQL, migration, API, RLS, Edge Function, test design or execution, deployment, live financial operations, archive modification, PR merge, Gate 1 closure, FIND-07 closure or H5 closure.

**End of document.**
