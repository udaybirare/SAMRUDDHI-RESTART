# H5 Detailed Transaction Boundary Design — New Draft v0.1

**Proposed document role:** Fresh successor review draft for the previously referenced `SAM-H5-DDS-001 v0.1`  
**Status:** DRAFT — FOR TECHNICAL REVIEW  
**Original-source status:** The historical v0.1 file was not recovered. This is a new draft and does not claim to reproduce or supersede its exact contents.  
**Implementation authorization:** NOT AUTHORIZED  
**Owner adoption:** NOT REQUESTED  
**Date:** 31 December 2026

## 1. Purpose

Describe the transaction-boundary questions that must be resolved before H5 can become implementation-ready. This draft uses verified H5 OJS v0.5 and F09/F10/F11 v1.1 work papers as context, without assuming that those papers are adopted specifications.

## 2. Established design boundaries

- Operational transaction processing and journal processing are separate lifecycles.
- The operational effect and durable Outbox event must be committed atomically where the workflow uses the Outbox pattern.
- Outbox delivery is a processing signal, not journal approval or posting.
- Background processing must not bypass required approval.
- Operational commit does not automatically mean journal approval or posting.
- Corrections and reversals must preserve traceability and must not silently overwrite prior records.

## 3. Transaction boundary model — conceptual only

| Stage | Concept | Design status |
|---|---|---|
| 1 | Request received | Workflow-specific details OPEN |
| 2 | Validation and authorization | Rules and failure outcomes OPEN |
| 3 | Operational transaction commit | Exact workflow commit conditions OPEN |
| 4 | Durable Outbox event creation in the same atomic transaction, where applicable | Boundary principle established; schema and mechanics OPEN |
| 5 | Journal processing | Separate lifecycle; detailed states OPEN |
| 6 | Maker–Checker review, where required | Applicability and exact boundary OPEN |
| 7 | Journal posting or rejection | Transition and consequences OPEN |
| 8 | Reconciliation and exception handling | Frequency and escalation OPEN |

This table is a conceptual sequence, not an approved state machine.

## 4. Critical unresolved scenario: checker rejection after operational commit

Two materially different approaches remain possible and neither is selected:

**Path A — retain operational transaction:** The operational transaction remains effective; the journal is corrected and resubmitted under controlled rules.

**Path B — controlled operational correction/reversal:** The operational transaction is corrected or reversed through a separately traceable operation linked to the journal correction/reversal.

A workflow-by-workflow decision is required. This draft does not choose between these paths.

## 5. Atomicity and consistency questions

The detailed design must specify:
- what data constitutes the operational effect;
- what Outbox record must be created atomically with it;
- what happens if the atomic transaction fails;
- how event identity is made durable and unique;
- how duplicate delivery is detected;
- how consumers handle retries and out-of-order events;
- how journal processing failure is surfaced without falsely changing operational status;
- how correction and reversal relationships are retained;
- how audit evidence supports reconstruction of each lifecycle.

No database isolation level, locking mechanism, schema, SQL constraint or retry count is selected here.

## 6. Required workflow matrix

For every workflow, complete and review the following fields:

| Field | Required content |
|---|---|
| Workflow identifier | Exact source-controlled identifier |
| Initiator | Permitted role and actor |
| Operational effect | Exact business effect |
| Commit boundary | Transactional condition |
| Outbox event | Event type and identity |
| Journal boundary | Creation / validation trigger |
| Approval | Maker–Checker requirement and eligible approver |
| Rejection | Operational and journal consequences |
| Correction | Permitted correction path |
| Reversal | Permitted reversal path and links |
| Idempotency | Key scope and duplicate outcome |
| Recovery | Retry, dead-letter / exception handling, manual intervention |
| Reconciliation | Evidence and exception ownership |

## 7. Dependencies and cross-checks

- H5 OJS v0.5: verified draft.
- F09 v1.1: concurrency and transaction-isolation work paper; mechanism not selected.
- F10 v1.1: operational lifecycle work paper; workflow-specific state transitions and rejection consequences remain open.
- F11 v1.1: date and timestamp work paper; detailed technical choices remain open.
- OJS-01 review baseline: separate new draft.
- Idempotency and concurrency companion drafts: separate new review drafts.

## 8. Acceptance criteria

H5 transaction-boundary design cannot be marked complete until:
1. workflow inventory is authoritative and complete;
2. each workflow's operational commit point is defined;
3. each workflow's Outbox event boundary is defined or explicitly marked not applicable with rationale;
4. post-commit checker rejection behaviour is decided per workflow;
5. correction and reversal paths are specified;
6. idempotency, concurrency, retry and recovery are mutually consistent;
7. period-lock and reconciliation interactions are specified;
8. all rules are traced to approved requirements and Owner decisions.

## 9. Governance boundary

This new draft is not the recovered historical `SAM-H5-DDS-001 v0.1`. It is not an Owner adoption record and does not authorize implementation, tests, migrations, deployment, project baseline changes, H5 closure, FIND-07 closure or Gate 1 closure.

**Current disposition: OPEN — NOT READY FOR DESIGN APPROVAL.**


## 10. Mandatory role and separation-of-duty guardrails

The application role model is exactly **Platform Owner, Group Admin and Group Member**. Accounting, Maker, Checker, approval, period-control and audit duties are permissions or workflow assignments within these three roles; this draft must not create additional application roles. No person may approve a Financial Request they initiated. Group Admin authority remains limited to assigned Group scope. Exact role-to-permission assignments remain OPEN unless already explicitly directed by an Owner decision.

The adopted H18 direction must also be preserved wherever timestamps are discussed: canonical system timestamps are stored in UTC, India-facing display uses Asia/Kolkata (IST), and Transaction Date remains a separate business-date value. Precision, database representation, event ordering, capture points and retry timestamp semantics remain technical design questions; this draft does not decide them.
