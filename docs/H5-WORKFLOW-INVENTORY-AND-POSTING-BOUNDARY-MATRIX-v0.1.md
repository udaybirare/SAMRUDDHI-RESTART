# H5 Workflow Inventory and Posting Boundary Matrix — v0.1

**Date:** 31 December 2026  
**Status:** WORKING DESIGN INVENTORY — NOT APPROVED; H5 remains OPEN  
**Purpose:** Establish a source-traceable workflow inventory as the first step of workflow-by-workflow H5 design.  
**Implementation authorization:** NOT AUTHORIZED  
**Owner adoption:** NOT REQUESTED

## 1. Authority and interpretation

This inventory is based only on Owner directions and review artifacts currently verified in the repository and available H5/OJS Library material. It is a design-work register, not a new financial policy.

The governing constraints are:
- Exactly three application roles: Platform Owner, Group Admin and Group Member.
- No person may approve a Financial Request they initiated.
- Group Admin authority is limited to assigned Group scope.
- Monetary thresholds are workflow-specific; each numeric threshold requires explicit Owner approval. The ₹5,000 limit applies only to an individual Expense.
- Canonical system timestamps are stored in UTC, displayed to India users in Asia/Kolkata (IST), and Transaction Date remains a separate business-date value.
- Operational transaction lifecycle and journal lifecycle remain separate. Operational commit does not itself prove journal approval or posting.
- Where applicable, the durable Outbox event belongs in the same atomic transaction as the operational financial effect. An Outbox event does not itself approve or post a journal.

These constraints are taken from `docs/GOVERNANCE.md`, the consolidated Q1–Q6 Owner Decision record, OAR-17, OAR-18, H5 OJS v0.5 and the H5 consistency review. The H5 OJS v0.5 and F09/F10/F11 are Library sources, not files recovered into this repository.

## 2. Status labels

- **OWNER-DIRECTED:** a specific direction is recorded in an Owner decision or repository governance.
- **REVIEW BASELINE:** a direction exists as a review baseline but is not a final adopted technical rule.
- **OPEN — H5 DESIGN:** operational/journal boundary or lifecycle details are not yet resolved.
- **OPEN — DEPENDENCY:** requires another design or formal review, such as H17, H18, H9/J3 or OAR-16.
- **NOT ESTABLISHED:** no supported rule was found in the sources reviewed; do not infer one.

## 3. Workflow inventory

| ID | Financial workflow / event family | Source-backed direction currently known | H5 operational boundary question | Journal / posting design still required | Status |
|---|---|---|---|---|---|
| WF-01 | Member savings contribution / manual UPI claim | H8-OD-01 to OD-04 establish UTR optionality, Group Admin routine verification, escalation and resubmission. Verification is distinct from posting. | Is claim submission only evidence intake? At what separately approved point does a financial contribution become operationally committed/confirmed? | Define receipt/collection recognition, journal trigger, evidence linkage and duplicate/replay handling; do not treat Verified as a receipt or posting. | OPEN — H5 / H8 / H9-J3 |
| WF-02 | Savings contribution through other channels | No complete channel-specific Owner decision or canonical workflow source was available in the inspected repository. | Identify each supported channel and its authoritative confirmation/commit event. | Define per-channel event and posting boundary only after source/requirements verification. | NOT ESTABLISHED / OPEN |
| WF-03 | Savings withdrawal request | CP-029 direction: Group Admin verifies withdrawal requests; Platform Owner gives final approval. OAR-18 says no numeric threshold is approved. | Distinguish request, verification, final approval, payout execution/confirmation and operational completion. | Define journal trigger and treatment only after H9/J3 and H5 review. | OWNER-DIRECTED authority; OPEN — H5 / H9-J3 / OAR-18 |
| WF-04 | Loan application and approval | CP-030 direction: Group Admin verifies/recommends Loan Applications; Platform Owner gives final approval. | Distinguish application, review/recommendation, final approval, acceptance and any later disbursement event. | Approval must not be confused with disbursement or journal posting; define disbursement as a separate workflow/event if supported. | OWNER-DIRECTED authority; OPEN — H5 |
| WF-05 | Loan disbursement | No complete disbursement lifecycle or exact posting trigger was verified in the inspected repository sources. | Identify authorization, payment execution, confirmation and completion events. | Determine recognition and journal treatment in separate Formal Accounting Review; no assumption that approval equals disbursement. | NOT ESTABLISHED / OPEN — H5 / H9-J3 |
| WF-06 | Loan repayment / extra principal payment | CP-023: extra repayment follows Member's explicit instruction; extra principal part-payment is allocated directly to Principal; unclear instructions are held for clarification. | Distinguish payment claim/receipt, allocation instruction, confirmed collection and completed repayment. | Define repayment allocation journal and correction/reversal handling after accounting review. | OWNER-DIRECTED allocation direction; OPEN — H5 / H9-J3 |
| WF-07 | Expense request and approval | Q4: Group Admin may approve an individual Expense up to and including ₹5,000 within assigned Group; above ₹5,000 requires Platform Owner approval; initiator cannot approve own Expense. | Distinguish request, evidence review, approval, payment execution/confirmation and operational completion. | Approval must not be treated as proof of payment or journal posting; define accounting trigger and expense evidence mapping. | OWNER-DIRECTED authority; OPEN — H5 / OAR-07 / H9-J3 |
| WF-08 | Opening balance entry | OAR-17 review matrix records Group Admin entry with evidence and independent Platform Owner approval; OAR-18 records no numeric threshold. | Define whether an opening balance is an initial operational record, a migration/import event or a controlled financial request. | Opening-balance account treatment and journal structure require Formal Accounting Review; no threshold inferred. | REVIEW BASELINE / OPEN — H5 / OAR-09 / H9-J3 |
| WF-09 | Transaction correction | CP-031: correction requires independent approval; initiator cannot approve; period-locked corrections remain subject to H17. | Define request, validation, approval and operational correction/reversal boundary; preserve original lineage. | Define whether correction changes, reverses or replaces prior journal entries and how links are retained. | OWNER-DIRECTED control; OPEN — H5 / H17 |
| WF-10 | Refund | CP-032: Group Admin verifies Refunds; Platform Owner gives final approval. OAR-18 says refund/withdrawal capability is not authorized without a separate explicit Owner Decision in the context of savings adjustment/refund/withdrawal accounting. The precise relationship must be reconciled before treating capability as enabled. | Determine whether a refund is a request, approved liability, payout or completed return; source ambiguity must be resolved. | Accounting treatment, original transaction linkage and journal trigger require OAR-24 / H9-J3 review. | OWNER-DIRECTED verification/approval direction; capability/accounting OPEN |
| WF-11 | Group closure and final balance | CP-006: Group Admin verifies final balance for Savings Plan closure; Platform Owner approves closure. CP-033: Group Admin prepares/reviews Group Closure requests; Platform Owner gives final approval. | Distinguish closure request, final balance verification, approval, settlement/distribution and terminal closure. | Determine how any final settlement, residual balance or reversal is journaled; do not infer a payout rule. | OWNER-DIRECTED authority; OPEN — H5 / H9-J3 |
| WF-12 | Period close and reopening | OAR-17 review matrix: Group Admin prepares close; Platform Owner approves and locks. Reopening request/approval must be independent; H17 remains open. | Define operational lock event, effective period, pending transactions and treatment of in-flight journal events. | Define posting prohibition, controlled reopen, correction chronology and audit lineage only after H17/H5 reconciliation. | REVIEW BASELINE / OPEN — H5 / H17 |
| WF-13 | Journal entry creation, approval and posting | OAR-17 review matrix uses Maker–Checker with distinct authorized persons; exact role permission assignments remain OPEN. | Define source event, journal draft creation and when it becomes eligible for review. | Define journal header/lines, balancing, approval, posting status and transitions; CoA/debit-credit mappings remain subject to Formal Accounting Review. | REVIEW BASELINE / OPEN — H5 / H9-J3 |
| WF-14 | Monthly Group-wise UPI reconciliation | H8-OD-05: Group Admin prepares monthly reconciliation; Platform Owner independently signs off or returns it. Sign-off does not itself create/alter a receipt, ledger entry or journal. OAR-16 detail remains open. | Define reconciliation as a control event, not a substitute for transaction commit or posting. | Define operational-to-journal matching, evidence, tolerances, unmatched items and correction references under OAR-16. | OWNER-DIRECTED cadence/roles; OPEN — OAR-16 / H5 |

## 4. Common lifecycle skeleton — review framework only

The following is a vocabulary for analysing each workflow. It is **not** a universal mandatory sequence; some stages may not apply to a particular workflow, and exact transitions remain OPEN.

1. **Initiated / Submitted** — a request, instruction or evidence claim is received.
2. **Validated** — required data, authority, scope and applicable policy checks are evaluated.
3. **Reviewed / Verified** — an authorized person performs the workflow-specific review; verification is not automatically approval.
4. **Approved / Rejected / Needs clarification** — an independent decision is recorded where required. No self-approval.
5. **Operationally committed** — the authoritative operational financial effect occurs at the workflow-specific approved boundary.
6. **Outbox event durable** — where applicable, the event is committed atomically with the operational effect.
7. **Journal processing** — a journal draft/event is processed idempotently; background processing cannot bypass required approval.
8. **Journal approved** — required independent approval is recorded.
9. **Journal posted** — posting occurs only after required approval and applicable period controls.
10. **Reconciled** — operational and journal records are matched under the approved reconciliation policy.
11. **Corrected / Reversed** — any later correction preserves original and corrective lineage and follows independent approval and H17 period rules.

A workflow-specific design must explicitly say which stages apply, their order, the durable commit point, and the consequence of failure/rejection at each stage.

## 5. Cross-cutting design questions to answer for every workflow

For each WF row, a subsequent detailed design must answer:

- Who may initiate, submit, verify, approve and execute, mapped only to the three application roles?
- What is the exact assigned-Group scope?
- What is the authoritative source of amount, Member, Group and business date?
- Which event is the operational commit point?
- Does the workflow create an Outbox event? If yes, what event identity and data boundary are required?
- What happens if validation, approval, operational commit, Outbox persistence, journal creation, journal approval or journal posting fails?
- What happens if a Checker rejects after operational commit? This must be decided per workflow; neither retain-and-correct nor operational correction/reversal is selected here.
- What idempotency scope and duplicate behavior apply at each boundary?
- What concurrent requests must be serialized or otherwise protected?
- What are the Transaction Date, Posting Date and canonical timestamp semantics?
- What happens during a locked period or after period close?
- How are corrections, reversals and audit lineage represented?
- What reconciliation evidence and exception handling are required?
- Which details require Owner decision, Formal Accounting Review or another dependency?

## 6. Explicitly excluded assumptions

This inventory does not:
- decide that every workflow follows the same lifecycle;
- equate approval, payment execution, receipt confirmation, operational completion and journal posting;
- select a database isolation level, lock, sequence, idempotency key format, retry count or dead-letter mechanism;
- create a new role or permission assignment;
- create new monetary thresholds or reuse the Expense threshold for another workflow;
- adopt a CoA, debit/credit mapping or accounting recognition rule;
- resolve H17 period lock, H18 technical timestamp design or OAR-16 reconciliation details;
- authorize financial implementation, schema/API/RLS/Edge Function changes, test execution or production operations.

## 7. Source limitations and next step

The repository bootstrap does not contain the canonical adopted Requirements Baseline, full RTM v0.6, Closure Planning Register, CAP, Cross-Document Audit or the FTA v1.4 source/adoption package. Therefore this inventory is not yet a complete requirements traceability map. The listed CP/OAR references are limited to the repository-level decision and review documents inspected.

**Next design unit:** WF-01 — Savings contribution / manual UPI claim, because H8 decisions explicitly separate evidence verification from financial posting and therefore expose the H5 boundary clearly. WF-01 must be designed without changing H8 policy or assuming that a Verified claim is a receipt, ledger entry or journal posting.

**End of working inventory — not approved; H5 remains OPEN.**
