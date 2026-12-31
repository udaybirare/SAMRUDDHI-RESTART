# H5 WF-03 — Savings Withdrawal Request and Posting Boundary Design — v0.1

**Date:** 31 December 2026  
**Status:** WORKING WORKFLOW DESIGN — NOT APPROVED; H5 remains OPEN  
**Workflow:** WF-03 — Savings withdrawal request  
**Dependencies:** CP-029; Q3 / OAR-17; Q5 / OAR-18; H5 OJS v0.5; H17; H18; OAR-24; H9/J3  
**Implementation authorization:** NOT AUTHORIZED  
**Owner adoption:** NOT REQUESTED

## 1. Purpose and decision boundary

This work paper separates the recorded verification/final-approval authority for a Savings Withdrawal request from the unresolved question of whether, when and how a withdrawal capability may be enabled and financially completed.

It is a source-traceable design review artifact. It does not create a new withdrawal entitlement, authorize a payout, approve a numeric threshold, define a ledger/journal entry, or authorize implementation.

## 2. Verified direction and controlling constraints

| Source | Verified direction | WF-03 consequence |
|---|---|---|
| CP-029, Owner decision reconciliation | Group Admin verifies Savings Withdrawal requests; Platform Owner gives final approval. | Verification and final approval are distinct steps. Group Admin acts only within assigned Group(s). |
| Q3 / OAR-17 | Exactly three application roles: Platform Owner, Group Admin and Group Member. | No separate finance/accounting role may be introduced. |
| Governance | No person may approve a Financial Request they initiated. | Initiator and final approver must be different persons. |
| Q5 / OAR-18 | Every numeric threshold requires explicit Owner approval; no universal threshold. | No amount limit, minimum, maximum, percentage or aggregation rule may be inferred. |
| OAR-18 §3 | Savings adjustment / refund / withdrawal: no refund/withdrawal capability is authorized without a separate explicit Owner Decision; accounting authority remains separately governed. | CP-029's verification/approval direction must not be misread as enabling the capability or authorizing payout. This is a material unresolved authority dependency. |
| H5 OJS v0.5 | Operational transaction and journal processing are separate lifecycles; operational commit does not itself establish journal approval/posting. | Approval, payout, operational completion and journal posting cannot be treated as one event. |
| Q6 / H18 | System timestamps stored UTC; India display Asia/Kolkata; Transaction Date is a separate business-date value. | Detailed event timestamp and date-field design remains subject to H18. |

## 3. Scope

**Included**
- A Member-originated withdrawal request as a workflow concept.
- Group Admin verification/review.
- Platform Owner final approval direction recorded in CP-029.
- Separation of approval from payout execution, operational completion and journal processing.
- Unresolved capability authorization and posting-boundary questions.

**Excluded**
- Enabling or implementing withdrawal functionality.
- Defining eligibility, available-balance calculation, purpose restrictions, payout channel, payee validation or required evidence.
- Defining numeric thresholds or approval bands.
- CoA selection, debit/credit mapping, journal structure, accounting recognition or posting.
- Bank/UPI integration, payment execution, production financial operations or changes to live balances.

## 4. Known authority sequence — limited to CP-029

The following is the extent of the supported authority direction; it is not a complete executable lifecycle.

| Stage | Actor | Source-backed position | Boundary / unresolved point |
|---|---|---|---|
| Request initiation | Group Member is the expected requester for a request concerning their own savings; detailed initiation rules are not established by CP-029 alone. | Workflow concept only. | Confirm whether other initiation cases exist and the authoritative source for Member/Group/balance. |
| Verification | Group Admin for the assigned Group. | OWNER-DIRECTED by CP-029. | Verification checklist, evidence, eligibility and conflict handling are not specified here. |
| Final approval | Platform Owner. | OWNER-DIRECTED by CP-029. | Must be independent of the initiator. Approval does not itself prove payout or operational completion. |
| Payout execution | NOT ESTABLISHED. | No executor or payment channel is assigned by CP-029. | Do not infer that the Group Admin or Platform Owner executes the payout. |
| Payout confirmation | NOT ESTABLISHED. | No authoritative confirmation source is specified. | Required confirmation evidence and failure handling remain open. |
| Operational completion / commit | NOT ESTABLISHED. | No durable financial-effect event is selected. | H5 must not infer a commit point from request verification or approval. |
| Journal processing / posting | OPEN. | Governed by separate H5 journal lifecycle and accounting review. | Approval or payout evidence does not itself constitute journal approval/posting. |

## 5. Critical authorization ambiguity — OAR-18 / OAR-24

There are two source statements that must be preserved together:

1. CP-029 records an authority direction: Group Admin verifies Savings Withdrawal requests and Platform Owner gives final approval.
2. OAR-18 §3 and §7 states that refund/withdrawal capability is not authorized without a separate explicit Owner Decision, while savings adjustment/refund/withdrawal accounting remains open under OAR-24.

The first statement must not be treated as silently overriding the second. The available sources do not establish whether CP-029 is:
- only an approval-authority design for a future capability;
- an approval of request-review roles while capability enablement remains separately gated; or
- intended to authorize a defined withdrawal capability subject to further accounting design.

**No interpretation is selected in this work paper.** Until the conflict/relationship is formally reconciled, this document does not represent withdrawal functionality as enabled or authorized. A separate explicit Owner clarification is required before any capability-enable decision can be inferred.

## 6. H5 operational and journal boundary

The following distinctions are mandatory in further design:

- **Request submitted** is not approval.
- **Group Admin verified** is not final approval.
- **Platform Owner approved** is not proof that funds were paid.
- **Payout initiated** (if later authorized) is not necessarily payout confirmed.
- **Payout confirmed** is not automatically the same as the selected operational commit point; the authoritative event must be defined.
- **Operationally committed** does not itself mean the journal is approved or posted.
- **Journal approved** and **journal posted** remain distinct journal lifecycle states.

No automatic journal creation, Outbox event, receipt record, balance reduction, or posting trigger is selected here. The design must later identify the exact atomic operational effect and any durable Outbox event, consistent with H5 OJS v0.5.

## 7. Failure, exception and replay questions

| Scenario | Invariant to preserve | Decision still required |
|---|---|---|
| Request submitted with missing/invalid information | No financial effect merely from submission. | Required fields, validation and clarification/rejection outcomes. |
| Group Admin has a conflict or initiated the request | No self-approval; independent review. | Exact conflict detection and reassignment/escalation process. |
| Platform Owner is the requester | Initiator cannot approve own request. | No fallback approver is established; must not invent one. |
| Request approved but payout not initiated | Approval must not be represented as completed withdrawal. | Approval validity/expiry and cancellation/withdrawal of approval. |
| Payout initiated but confirmation unavailable | No false completion or duplicate payout. | Authoritative confirmation, pending state, investigation and retry rules. |
| Payout fails or is returned | Preserve evidence and avoid duplicate financial effect. | Retry, cancellation, return and correction lifecycle. |
| Duplicate/replayed request or payout instruction | One real-world payout must not create duplicate operational effects. | Idempotency key, uniqueness scope and replay response. |
| Payout succeeds but journal processing fails | Preserve operational/journal lifecycle separation and traceability. | Pending-journal handling, alerting, recovery and final reconciliation. |
| Later dispute or correction | Preserve original event and linked corrective lineage. | Independent approval and H17 period-lock interaction. |
| Period is locked | Do not bypass H17. | Whether request, approval, payout and journal posting are allowed across a locked period. |

## 8. Amount, dates, evidence and audit

### 8.1 Amount and threshold
No numeric withdrawal threshold is approved in the reviewed sources. The ₹5,000 Expense threshold does not apply. No minimum, maximum, daily/monthly limit, Member-level cap, Group-level cap, percentage or aggregation rule may be inferred.

### 8.2 Date and time
The eventual design must distinguish:
- Transaction Date as a business-date value;
- canonical system event timestamps stored in UTC;
- India display in Asia/Kolkata (IST);
- any separately defined payout/settlement date, if such a field is approved.

H18 remains the controlling technical dependency; this work paper does not finalize field names, data types or event-time semantics.

### 8.3 Evidence and audit
The detailed evidence catalogue is OPEN. The eventual audit trail must be able to distinguish request, verification, final approval/rejection, payout instruction (if authorized), payout confirmation/failure, operational commit, journal processing and later correction. Exact fields, reason codes, retention and immutable-record design are not invented here and remain subject to their governing reviews.

## 9. Open decisions and dependencies

1. **Owner clarification required:** reconcile CP-029 approval authority with OAR-18's separate explicit Owner Decision requirement for withdrawal capability.
2. **OAR-24:** complete savings adjustment/refund/withdrawal accounting review; no accounting treatment is selected here.
3. **Workflow policy:** define eligibility, request data, evidence, available-balance authority, limits (if any), and cancellation/expiry.
4. **Permission design:** map initiation, verification, final approval and payout execution only to the three roles; preserve assigned-Group scope and self-approval prohibition.
5. **H5:** select operational commit point, Outbox boundary, journal handoff, failure recovery and idempotency.
6. **H17:** resolve period-lock interaction.
7. **H18:** complete timestamp/date technical design.
8. **H9/J3 and Formal Accounting Review:** define recognition, journal structure, CoA and posting treatment.

## 10. Current disposition

**WF-03 status: AUTHORITY DIRECTION RECORDED; CAPABILITY AUTHORIZATION AMBIGUOUS; H5 POSTING BOUNDARY OPEN.**

This work paper must not be used as authorization to enable or execute a Savings Withdrawal. No financial request, payout, ledger entry, journal or production balance may be created or changed on its basis.

## 11. Governance statement

Working review artifact only. Owner adoption is not requested. No code, database, SQL, migration, API, RLS, Edge Function, test design/execution, production deployment, live financial operation, archive modification, PR merge, Gate 1 closure, FIND-07 closure or H5 closure is authorized.

**End of document.**
