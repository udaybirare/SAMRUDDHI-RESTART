# H5 WF — Loan Repayment and Extra Principal Payment — v0.1

**Date:** 31 December 2026  
**Status:** WORKING WORKFLOW DESIGN — NOT APPROVED; H5 remains OPEN  
**Dependencies:** CP-023; H5 OJS v0.5; H17; H18; OAR-16; H9/J3  
**Implementation authorization:** NOT AUTHORIZED  
**Owner adoption:** NOT REQUESTED

## Purpose
Record source-backed workflow direction and isolate unresolved H5 operational and journal posting decisions. This is a review draft, not a new financial policy.

## 1. Verified direction
CP-023: extra repayment follows the Member's explicit instruction; an extra principal part-payment is allocated directly to Principal; unclear instructions are held for clarification. This allocation direction does not by itself define receipt confirmation, interest calculation, accounting recognition or journal posting.

## 2. Workflow separation
Distinguish payment instruction/claim, payment evidence, receiving-side confirmation, allocation instruction, operational receipt/collection commit, allocation application, Outbox event, journal lifecycle and reconciliation. The exact order and authoritative receipt event remain OPEN.

## 3. Roles and controls
Only Platform Owner, Group Admin and Group Member. Group Admin scope is assigned Group(s). CP-023 does not fully assign repayment verification, approval or payout/collection permissions. No self-approval; detailed Maker/Checker allocation remains OPEN.

## 4. Allocation boundary
Where the Member explicitly directs an extra principal part-payment, the amount is allocated directly to Principal. If the instruction is unclear, hold for clarification. Do not infer allocation for ordinary repayments, mixed principal/interest amounts, penalties, fees, overpayments or unapplied amounts; these require approved rules.

## 5. H5 posting boundary
A submitted instruction or evidence is not automatically a collected payment. No operational commit point, receipt record, Outbox event, journal trigger, CoA or debit/credit mapping is selected. Operational collection and journal approval/posting remain separate.

## 6. Failure and recovery
Duplicate/replayed payment; partial payment; wrong Member/loan; amount mismatch; unclear allocation; overpayment; payment reversal/return; allocation after period lock; concurrent repayment updates; journal failure after collection; correction and audit lineage. Idempotency, concurrency and recovery rules remain OPEN.

## 7. Amount, date and accounting
No repayment threshold is approved; ₹5,000 Expense threshold does not apply. Interest and penalty allocation/recognition need separate accounting policy. Transaction Date, Posting Date and UTC event timestamps require H18/H11 reconciliation. Monthly matching and discrepancy treatment depend on OAR-16.

## 8. Disposition
**WF-06: EXTRA-PRINCIPAL ALLOCATION DIRECTION RECORDED; RECEIPT / OPERATIONAL COMMIT / JOURNAL BOUNDARY OPEN.** No implementation or financial operation is authorized.

## Governance statement
This working review artifact does not authorize code, database, SQL, migration, API, RLS, Edge Function, test design or execution, deployment, live financial operations, archive modification, PR merge, Gate 1 closure, FIND-07 closure or H5 closure.

**End of document.**
