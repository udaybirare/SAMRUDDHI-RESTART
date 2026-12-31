# OAR-18 — Workflow-Specific Monetary Threshold and Escalation Matrix v0.1

**Date:** 31 December 2026  
**Status:** WORKING REVIEW MATRIX — NOT APPROVED; OAR-18 remains OPEN  
**Related Owner decision:** Q5 / OAR-18, Option A — workflow-specific monetary thresholds; every numeric threshold requires explicit Owner approval.  
**Related Owner decision:** Q4 / OAR-07 — Expense approval up to and including ₹5,000 per Expense by Group Admin within assigned Group; above ₹5,000 by Platform Owner; self-approval prohibited.

## 1. Purpose and governing rules

This work paper organizes monetary-threshold decisions by workflow. It does not create or approve new numeric thresholds.

The governing constraints are:
1. Thresholds are workflow-specific. There is no single universal monetary threshold.
2. Every numeric threshold must receive explicit Owner approval before it is treated as a rule.
3. The ₹5,000 threshold applies only to an individual Expense, not to opening balances, journal corrections, reversals, period reopening, savings, loans, or any other workflow.
4. Existing approval and Maker–Checker controls remain in force. A person must not approve their own initiated request where self-approval is prohibited.
5. An unknown or unapproved threshold must not be filled by inference, by a threshold from another workflow, or by a software default.

## 2. Status legend

- **OWNER-DIRECTED:** explicitly selected by a recorded Owner decision.
- **OPEN — OWNER DECISION:** numeric threshold or authority has not been approved.
- **OPEN — WORKFLOW DESIGN:** supporting evidence, workflow stages, or detailed escalation mechanics remain to be designed.
- **NOT INFERRED:** no amount or threshold is supplied by this document.

## 3. Workflow-specific threshold matrix

| Workflow | Current threshold position | Authority / escalation direction | Status |
|---|---|---|---|
| Routine Expense | Up to and including ₹5,000 per individual Expense | Group Admin within assigned Group; initiator cannot approve own Expense | OWNER-DIRECTED (Q4) |
| High-value Expense | Above ₹5,000 per individual Expense | Platform Owner approval; initiator cannot approve own Expense | OWNER-DIRECTED (Q4) |
| Opening Balance | No numeric threshold approved | Group Admin enters with supporting evidence; Platform Owner independently approves under current direction | Authority direction recorded; numeric threshold OPEN |
| Journal Entry / Journal Correction | No numeric threshold approved | Maker–Checker; different authorized Checker/approver; detailed authority and escalation matrix OPEN | OPEN |
| Reversal | No numeric threshold approved | Authorized request, independent verification/approval, original record preserved; detailed authority and escalation matrix OPEN | OPEN |
| Period Reopening | No numeric threshold approved | Group Admin requests; requester cannot approve own request; different eligible approver, Platform Owner fallback where no eligible Group Admin is available | Authority direction recorded; numeric threshold OPEN |
| Savings adjustment / refund / withdrawal | No numeric threshold approved | No refund/withdrawal capability is authorized without a separate explicit Owner Decision; adjustment authority remains separately governed | OPEN / capability restriction preserved |
| Loan / savings approvals by Group Admin | No numeric threshold approved | Group Admin approvals only within Owner-granted limits; limits remain to be explicitly defined | OPEN |
| Other financial requests | No numeric threshold approved | Do not borrow thresholds from another workflow; identify a separate Owner decision requirement | NOT INFERRED |

## 4. Expense threshold — exact scope

The ₹5,000 boundary is interpreted as follows:

- Amount **₹5,000 or less**: Group Admin approval may apply within the assigned Group, provided the Group Admin is not the Expense initiator.
- Amount **above ₹5,000**: Platform Owner approval is required.
- The unit is **one Expense request**. This work paper does not define aggregation windows, split-Expense detection, related-Expense aggregation, recurring Expense treatment, or budget thresholds; those details remain open.
- The ₹5,000 boundary is not a general financial approval limit and must not be reused for any other transaction type.

## 5. Escalation and control rules

1. A workflow must identify its own threshold, approver, evidence, and escalation path.
2. If a workflow's threshold is not approved, the application must not silently select a number or apply the Expense threshold. The permitted interim handling for each workflow requires an explicit policy decision; no universal hold/reject behavior is created here.
3. An approver must be independent of the request initiator where the applicable Maker–Checker or self-approval prohibition applies.
4. Platform Owner escalation is used only where an existing direction or later Owner decision establishes it; it is not automatically the approver for every workflow.
5. Threshold checks must be based on the authoritative amount and workflow definition eventually approved; client-supplied role, amount, Group, or Member values must not be treated as authority.
6. Threshold changes require a separately recorded Owner decision, effective date, scope, and controlled documentation update. Historical transactions must not be silently reclassified.

## 6. Items deliberately not decided

This work paper does not decide:
- any new numeric amount for Opening Balance, Journal Entry, Correction, Reversal, Period Reopening, Savings, Loan, or any other workflow;
- whether limits are per transaction, per day, per month, per Member, per Group, or cumulative, except that the current Expense decision is stated per individual Expense;
- aggregation and anti-splitting rules for related Expenses;
- currency conversion or multi-currency handling;
- whether any workflow uses amount bands, fixed limits, percentage limits, or dual approval;
- detailed evidence requirements, exception categories, or emergency escalation;
- who may initiate each workflow beyond existing decisions; or
- any software enforcement or implementation behavior.

## 7. Dependencies

- **Q4 / OAR-07:** Expense approval boundary is recorded; detailed expense workflow may still require reconciliation.
- **Q5 / OAR-18:** workflow-specific threshold model is recorded; numeric thresholds remain Owner decisions.
- **Q3 / OAR-17:** role permissions and detailed workflow assignments remain under review.
- **CP-015:** Group Admin savings and loan approvals only within Owner-granted limits; those specific limits remain undefined.
- **CP-017 / OAR-09:** opening-balance authority and evidence requirements remain subject to detailed reconciliation.
- **H5 / H17:** journal posting, correction, reversal, period-lock and reopening mechanics remain open.
- **OAR-06 / OAR-12 / OAR-13:** expense evidence/budget, correction and reversal categories and detailed approval controls remain open.
- **OAR-24:** savings adjustment/refund/withdrawal accounting remains open; refund/withdrawal capability is not authorized without a separate explicit Owner Decision.

## 8. Required review outputs before OAR-18 closure

1. Owner-approved numeric threshold for each workflow where a threshold is required.
2. Explicit threshold unit and aggregation basis for each workflow.
3. Approver and escalation assignment mapped only to the three application roles.
4. Maker–Checker and conflict-of-interest controls for each workflow.
5. Evidence and exception rules.
6. Effective-date and historical-transaction treatment for threshold changes.
7. Traceability to the relevant Owner decisions and policy/technical dependencies.

## 9. Governance statement

This is a working review artifact only. It does not approve any new numeric threshold, modify existing financial records, authorize refund/withdrawal capability, adopt the full Accounting Architecture, or authorize code, database, SQL, migration, RLS, API, Edge Function, testing, production deployment, or financial operations. OAR-18 remains OPEN.
