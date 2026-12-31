# Concurrency Control and Transaction Isolation Design — New Draft v0.1

**Status:** DRAFT — FOR TECHNICAL REVIEW  
**Original-source status:** The previously referenced `SAM-CONC-DS-001` was not recovered. This is a new draft, not a recovered or reproduced original.  
**Implementation authorization:** NOT AUTHORIZED  
**Owner adoption:** NOT REQUESTED  
**Date:** 31 December 2026

## 1. Purpose

Create a fresh review framework for concurrency hazards affecting operational financial transactions and their downstream journal processing.

## 2. Verified context

F09 v1.1 is a separate concurrency-control and transaction-isolation work paper. It explicitly does not select a database isolation level, locking mechanism, serialization strategy, retry policy, SQL constraint or implementation. Its revision history states that F01–F08 are not earlier versions of F09.

H5 OJS v0.5 establishes separation between operational and journal lifecycles and the atomic Outbox boundary where applicable. F10 v1.1 identifies downstream idempotency, retry, duplicate prevention, auditability and reconciliation as relevant controls.

## 3. Concurrency scenarios requiring analysis

1. Two users initiate conflicting operations against the same member or Group.
2. Two requests attempt to consume the same available financial state.
3. Concurrent updates target the same operational record.
4. The same request is submitted concurrently.
5. Two workers attempt to process the same Outbox event.
6. A retry overlaps with the original request still executing.
7. Approval and rejection actions race or are replayed.
8. Period close or lock overlaps with a pending operational or journal workflow.
9. Correction or reversal overlaps with processing of the original transaction.
10. Reconciliation runs while relevant transactions are still being processed.

## 4. Design decisions required

| Ref | Decision | Status |
|---|---|---|
| CONC-01 | Which business invariants must remain true under concurrent activity? | OPEN |
| CONC-02 | Which workflows require serialization? | OPEN |
| CONC-03 | What isolation guarantees are required for each workflow? | OPEN |
| CONC-04 | Which operations need optimistic concurrency checks? | OPEN |
| CONC-05 | Where is pessimistic locking justified, if anywhere? | OPEN |
| CONC-06 | How are deadlocks, serialization failures and timeouts handled? | OPEN |
| CONC-07 | What retry boundaries and limits are safe? | OPEN |
| CONC-08 | How is duplicate processing prevented across workers? | OPEN |
| CONC-09 | How do period locks coordinate with in-flight work? | OPEN |
| CONC-10 | What evidence is retained for conflicts and recovery? | OPEN |

## 5. Required invariant catalogue

For each financial workflow, identify and verify invariants such as:
- no duplicate effective operational transaction for the same accepted request;
- no lost update to a financial record;
- no invalid concurrent approval or state transition;
- no journal posting without the required approval;
- no Outbox event that is detached from the operational transaction it represents;
- no silent overwrite of an established financial record;
- correction and reversal remain linked to their source transaction;
- period-lock rules are consistently enforced.

The exact invariants must be validated against authoritative requirements and approved Owner decisions. This list is a review prompt, not a new financial policy.

## 6. Evaluation matrix

For each workflow and concurrency scenario, record:
- competing operations and actors;
- data rows or business resources affected;
- invariant at risk;
- acceptable outcome;
- required consistency guarantee;
- candidate control mechanisms;
- failure and retry behaviour;
- audit and reconciliation evidence;
- trade-offs and unresolved risks.

Candidate mechanisms may be compared during technical review, but none is selected by this draft.

## 7. Dependencies

- F09 v1.1 — verified concurrency work paper.
- F10 v1.1 — operational lifecycle work paper.
- H5 OJS v0.5 — operational/journal boundary.
- New H5 transaction-boundary draft v0.1.
- New idempotency and duplicate-prevention draft v0.1.
- Period-lock design and authoritative workflow requirements.

## 8. Governance boundary

This document does not select SQL Server isolation levels, row/table locking, optimistic concurrency tokens, distributed locks, unique indexes, retry counts or other implementation details. It does not authorize code, database, API, RLS, Edge Function, migration, tests or deployment. It does not close H5, FIND-07 or Gate 1.

**Current disposition: OPEN — DESIGN INCOMPLETE.**


## 10. Mandatory role and separation-of-duty guardrails

The application role model is exactly **Platform Owner, Group Admin and Group Member**. Accounting, Maker, Checker, approval, period-control and audit duties are permissions or workflow assignments within these three roles; this draft must not create additional application roles. No person may approve a Financial Request they initiated. Group Admin authority remains limited to assigned Group scope. Exact role-to-permission assignments remain OPEN unless already explicitly directed by an Owner decision.

The adopted H18 direction must also be preserved wherever timestamps are discussed: canonical system timestamps are stored in UTC, India-facing display uses Asia/Kolkata (IST), and Transaction Date remains a separate business-date value. Precision, database representation, event ordering, capture points and retry timestamp semantics remain technical design questions; this draft does not decide them.
