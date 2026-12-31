# H5 WF — Expense Request, Approval and Payment — v0.1

**Date:** 31 December 2026  
**Status:** WORKING WORKFLOW DESIGN — NOT APPROVED; H5 remains OPEN  
**Dependencies:** Q4 / OAR-07; Q3 / OAR-17; Q5 / OAR-18; H5 OJS v0.5; H17; H18  
**Implementation authorization:** NOT AUTHORIZED  
**Owner adoption:** NOT REQUESTED

## Purpose
Record source-backed workflow direction and isolate unresolved H5 operational and journal posting decisions. This is a review draft, not a new financial policy.

## 1. Verified Owner direction
For one individual Expense: Group Admin may approve an amount up to and including ₹5,000 within assigned Group scope, provided the Group Admin is not the initiator. Above ₹5,000, Platform Owner approval is required. Self-approval is prohibited. This threshold is not transferable to another workflow.

## 2. Separate stages
Expense request and evidence; review/validation; approval; payment instruction/execution; payment confirmation; operational financial commit; Outbox event where applicable; journal creation/approval/posting; reconciliation. Approval is not proof of payment or journal posting.

## 3. Roles
Only Platform Owner, Group Admin and Group Member. Group Admin's authority is limited to assigned Group(s). The initiator cannot approve their own Expense. Exact initiation eligibility, payment executor and accounting-entry permissions remain OPEN.

## 4. Threshold interpretation
₹5,000 is per individual Expense. Related-Expense aggregation, anti-splitting, recurring expenses, daily/monthly budgets, currency conversion and aggregation windows are not decided. No software behavior may be inferred for these cases. Do not create another threshold.

## 5. Operational / journal boundary
No exact operational commit point or Outbox event payload is selected. Approval must not automatically create a paid Expense, reduce cash/bank balance or post a journal. Define the authoritative payment confirmation and atomic financial effect before implementation.

## 6. Failure and recovery
Rejected/returned expense; approval followed by non-payment; duplicate payment; partial payment; evidence mismatch; approver conflict; journal rejection/failure after payment; correction/reversal; locked-period expense. Idempotency, retries, final statuses and H17 behavior remain OPEN.

## 7. Evidence, date and accounting
Evidence catalogue, tax treatment, expense categories, CoA and debit/credit mapping remain subject to OAR-07 and Formal Accounting Review. Transaction Date distinct from Posting Date and UTC event timestamps; H18 remains OPEN.

## 8. Disposition
**WF-07: APPROVAL THRESHOLD / AUTHORITY RECORDED; PAYMENT AND POSTING BOUNDARY OPEN.** No expense payment, accounting entry or implementation is authorized by this draft.

## Governance statement
This working review artifact does not authorize code, database, SQL, migration, API, RLS, Edge Function, test design or execution, deployment, live financial operations, archive modification, PR merge, Gate 1 closure, FIND-07 closure or H5 closure.

**End of document.**
