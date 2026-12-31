# Idempotency and Duplicate Prevention Design — New Draft v0.1

**Status:** DRAFT — FOR TECHNICAL REVIEW  
**Original-source status:** The previously referenced `SAM-IDEM-DS-001` was not recovered. This is a new draft, not a recovered or reproduced original.  
**Implementation authorization:** NOT AUTHORIZED  
**Owner adoption:** NOT REQUESTED  
**Date:** 31 December 2026

## 1. Purpose

Identify the idempotency and duplicate-prevention rules that must be designed for operational financial workflows, Outbox events and journal processing. This draft deliberately leaves implementation choices open.

## 2. Context established by verified H5 material

H5 OJS v0.5 separates operational transaction processing from journal processing. Where applicable, the operational effect and durable Outbox event are intended to be committed atomically. Outbox delivery does not approve or post a journal and does not bypass Maker–Checker approval. Corrections and reversals must remain traceable.

F10 v1.1 also identifies idempotency, retry, duplicate prevention, auditability and reconciliation as controls around downstream processing. It does not provide a complete adopted idempotency specification.

## 3. Idempotency domains to design

The design must separately assess:
1. repeated client submission of the same business request;
2. repeated processing of the same operational command;
3. repeated Outbox publication or delivery;
4. repeated consumption of an Outbox event;
5. repeated journal creation attempts;
6. repeated approval or rejection commands;
7. repeated correction or reversal requests;
8. replay during recovery after partial failure.

A single global key must not be assumed to cover all these domains.

## 4. Decisions required

| Ref | Decision | Status |
|---|---|---|
| IDEM-01 | Which workflows require idempotency at request ingress? | OPEN |
| IDEM-02 | What is the business scope of a request key? | OPEN |
| IDEM-03 | How are keys generated, supplied, validated and retained? | OPEN |
| IDEM-04 | What constitutes the same request versus a legitimate new transaction? | OPEN |
| IDEM-05 | How are concurrent duplicate requests serialized or detected? | OPEN |
| IDEM-06 | What response is returned for a duplicate already completed request? | OPEN |
| IDEM-07 | What happens when the first request is still pending? | OPEN |
| IDEM-08 | How are Outbox event IDs made unique and consumed once effectively? | OPEN |
| IDEM-09 | How are journal creation and approval commands protected from replay? | OPEN |
| IDEM-10 | How are corrections and reversals distinguished from duplicates? | OPEN |
| IDEM-11 | What is the retention period and expiry behaviour for idempotency records? | OPEN |
| IDEM-12 | How are conflicts, mismatched payloads and replay attempts audited? | OPEN |

## 5. Minimum scenario catalogue for future review

- Same key, same payload, first request completed.
- Same key, same payload, first request still processing.
- Same key, different payload.
- Different keys, same apparent business intent.
- Concurrent requests arriving before either commits.
- Outbox event delivered more than once.
- Consumer crashes before completing processing.
- Consumer completes processing but acknowledgement is lost.
- Journal creation is retried after timeout.
- Approval command is replayed.
- Legitimate correction or reversal references an earlier transaction.
- Recovery occurs after an operational commit but before journal completion.

Expected outcomes must be specified per scenario before implementation.

## 6. Controls that the future design must address

- deterministic request/event identity within a defined scope;
- atomic persistence of the business effect and its idempotency evidence where required;
- unique constraints or equivalent concurrency-safe enforcement, subject to design review;
- payload mismatch handling;
- safe retry and replay behaviour;
- durable processing outcome;
- traceability to original transaction, journal, correction or reversal;
- audit events and reconciliation of unresolved processing.

These are design topics, not approval of a specific database or code mechanism.

## 7. Dependencies

- H5 OJS v0.5 — operational/journal separation and Outbox boundary.
- F09 v1.1 — concurrency control work paper; no mechanism selected.
- F10 v1.1 — lifecycle and recovery work paper.
- New H5 transaction-boundary draft v0.1.
- Applicable workflow requirements and Owner decisions, which must be traced before any final rule is adopted.

## 8. Governance boundary

No key format, database schema, uniqueness constraint, retry count, retention period, API contract or implementation mechanism is approved by this draft. No code, database, API, RLS, Edge Function, migration, test execution or deployment is authorized. This draft does not close H5, FIND-07 or Gate 1.

**Current disposition: OPEN — DESIGN INCOMPLETE.**


## 10. Mandatory role and separation-of-duty guardrails

The application role model is exactly **Platform Owner, Group Admin and Group Member**. Accounting, Maker, Checker, approval, period-control and audit duties are permissions or workflow assignments within these three roles; this draft must not create additional application roles. No person may approve a Financial Request they initiated. Group Admin authority remains limited to assigned Group scope. Exact role-to-permission assignments remain OPEN unless already explicitly directed by an Owner decision.

The adopted H18 direction must also be preserved wherever timestamps are discussed: canonical system timestamps are stored in UTC, India-facing display uses Asia/Kolkata (IST), and Transaction Date remains a separate business-date value. Precision, database representation, event ordering, capture points and retry timestamp semantics remain technical design questions; this draft does not decide them.
