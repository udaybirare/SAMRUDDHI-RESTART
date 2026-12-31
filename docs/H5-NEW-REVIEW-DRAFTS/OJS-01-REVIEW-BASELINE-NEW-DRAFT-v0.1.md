# OJS-01 Review Baseline — New Draft v0.1

**Document classification:** New review draft; reconstructed from currently verified companion material  
**Status:** DRAFT — FOR OWNER / TECHNICAL REVIEW  
**Original-source status:** The previously referenced `SAM-OJS-01-REV-001 v0.3` was not recovered. This file is not that original and does not claim historical continuity.  
**Implementation authorization:** NOT AUTHORIZED  
**Owner adoption:** NOT REQUESTED  
**Date:** 31 December 2026

## 1. Purpose

Establish a fresh review baseline for H5/OJS-01 by collecting only the currently verified design boundaries and explicitly recording unresolved decisions. This draft is not a substitute for an approved transaction-boundary specification.

## 2. Verified governing context

1. H5 OJS v0.5 is a technical design draft for review, not an adopted implementation specification.
2. Operational financial transaction processing and journal processing are separate lifecycles.
3. Where applicable, the operational effect and durable journal-processing Outbox event are intended to be committed atomically.
4. An Outbox event does not approve or post a journal and cannot bypass Maker–Checker approval.
5. Operational commit does not by itself establish journal approval or journal posting.
6. Corrections and reversals must remain traceable; silent overwrites are not acceptable.
7. Workflow-specific completion and rejection consequences remain unresolved.
8. F09, F10 and F11 are separate technical work papers. Their contents must not be represented as prior versions of one another.

## 3. Scope

This review baseline covers:
- operational transaction boundary;
- separation of operational and journal lifecycles;
- Outbox event boundary;
- Maker–Checker interaction;
- post-commit checker rejection;
- correction and reversal linkage;
- failure, retry and recovery boundaries;
- transaction date, posting date and timestamps;
- reconciliation and period-lock dependencies.

## 4. Explicitly unresolved design points

The following must remain OPEN until separately reviewed and decided:

| Ref | Open question | Current treatment |
|---|---|---|
| OJ1 | For each workflow, what event constitutes operational completion? | OPEN |
| OJ2 | If journal checking rejects after operational commit, does the operational transaction remain effective while the journal is corrected, or is a controlled operational correction/reversal required? | OPEN; neither path selected |
| OJ3 | Which workflow-specific actions require Maker–Checker, and at what boundary? | OPEN |
| OJ4 | What are the complete journal states and permitted transitions? | OPEN |
| OJ5 | What are the exact retry, duplicate-prevention and recovery rules? | OPEN |
| OJ6 | What is the period-lock interaction for already committed operational transactions and pending journals? | OPEN |
| OJ7 | What reconciliation frequency, ownership and escalation apply? | OPEN |
| OJ8 | What are the final date and timestamp rules consistent with the Owner's UTC-storage / Asia-Kolkata-display direction? | Technical design OPEN |

## 5. Required workflow-level analysis

Before this design can be considered complete, each financial workflow must have a separate lifecycle table containing:
- initiating action and actor;
- validation boundary;
- operational commit point;
- operational completion condition;
- Outbox event identity and creation boundary;
- journal creation and validation;
- Maker–Checker applicability and approver eligibility;
- checker approval or rejection outcome;
- correction / reversal linkage;
- idempotency key and duplicate handling;
- retry and recovery behaviour;
- audit events and reconciliation evidence.

No workflow-specific values or transitions are invented in this draft.

## 6. Dependencies

- H5 OJS v0.5 — verified technical design draft.
- F09 v1.1 — concurrency control and transaction isolation work paper; no isolation or locking mechanism selected.
- F10 v1.1 — operational transaction lifecycle work paper; workflow-specific transitions remain open.
- F11 v1.1 — date, posting date and timestamp work paper; final technical treatment remains open.
- H5-DDS, IDEM and CONC companion documents: originals not recovered; see separate new drafts / recovery status.

## 7. Exit criteria for review

This draft may proceed to a further design review only after:
1. every workflow in scope is enumerated from an authoritative requirements source;
2. workflow-specific operational completion and post-commit rejection consequences are decided;
3. journal state transitions are defined;
4. concurrency, idempotency and recovery rules are cross-reviewed;
5. period-lock, reconciliation and date/timestamp dependencies are resolved;
6. traceability to the governing requirements and Owner decisions is verified.

## 8. Governance boundary

This document does not:
- reproduce or replace the missing historical v0.3 source;
- adopt any new financial policy or accounting rule;
- authorize code, database, API, RLS, Edge Function, migration, test or deployment work;
- close H5, FIND-07 or Gate 1;
- change any Owner decision, RTM status, OAR status or project baseline.

## 9. Review disposition

**Current status: NOT READY FOR DESIGN APPROVAL.**  
The missing original source is not treated as recovered. This new draft is a transparent starting point for a fresh review.


## 10. Mandatory role and separation-of-duty guardrails

The application role model is exactly **Platform Owner, Group Admin and Group Member**. Accounting, Maker, Checker, approval, period-control and audit duties are permissions or workflow assignments within these three roles; this draft must not create additional application roles. No person may approve a Financial Request they initiated. Group Admin authority remains limited to assigned Group scope. Exact role-to-permission assignments remain OPEN unless already explicitly directed by an Owner decision.

The adopted H18 direction must also be preserved wherever timestamps are discussed: canonical system timestamps are stored in UTC, India-facing display uses Asia/Kolkata (IST), and Transaction Date remains a separate business-date value. Precision, database representation, event ordering, capture points and retry timestamp semantics remain technical design questions; this draft does not decide them.
