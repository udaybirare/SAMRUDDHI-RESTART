# SAMRUDDHI — Consolidated Owner Decision Record (Q1–Q6)

**Record date:** 31 December 2026  
**Repository:** udaybirare/SAMRUDDHI-RESTART  
**Record status:** OWNER DECISIONS RECORDED  
**Implementation status:** NOT AUTHORIZED BY THIS RECORD  
**Scope:** Six explicit selections supplied by the Project Owner in one response.

## 1. Owner selections

The Owner selected Option A for each of Q1–Q6.

| Question | Subject | Selected option | Recorded disposition |
|---|---|---|---|
| Q1 | J1 — FTA version supersession | A | FTA v1.4 is designated the governing version; prior versions are historical. |
| Q2 | J3/H9 — Chart of Accounts | A | Conduct a separate Formal Accounting Review first; CoA adoption remains a later, separate Owner decision. |
| Q3 | OAR-17 — Accounting Approval Authority Matrix | A | Retain exactly the three adopted application roles; define accounting responsibilities through permissions/workflows within those roles. |
| Q4 | OAR-07 — Expense approval threshold | A | Retain the existing ₹5,000 per-Expense Group Admin limit; above that requires Platform Owner approval; self-approval prohibited. |
| Q5 | OAR-18 — Monetary approval thresholds | A | Use workflow-specific thresholds rather than one universal threshold; every numeric threshold must receive explicit Owner approval. No new numeric limits are set by this decision. |
| Q6 | H18 — Canonical timestamp/timezone | A | Store canonical system timestamps in UTC and display to India users in Asia/Kolkata (IST); preserve Transaction Date as a separate business-date value. |

## 2. Decision details and boundaries

### Q1 — J1: FTA v1.4 governing version

The Owner now explicitly selects Option A: designate FTA v1.4 as the governing Financial Transaction Architecture and treat earlier versions as historical.

This is a new explicit Owner decision resolving the previously open J1 supersession question. It does not alter the adopted content of FTA v1.4.

Documentation follow-up: update the version-authority register and cross-document references so that the governing-version statement is consistent. Preserve historical files and their original contents.

### Q2 — J3/H9: Separate CoA review

The Owner selects a separate Formal Accounting Review before any Chart of Accounts adoption.

This does not approve account names, account codes, hierarchy, debit/credit mappings, journal templates, opening-fund treatment, or posting rules. Those remain subject to review and a later explicit Owner adoption decision.

### Q3 — OAR-17: Accounting approval authority

The Owner confirms that the application continues to have exactly three roles:
- Platform Owner
- Group Admin
- Group Member

Accounting duties and approval responsibilities must be expressed as permissions and controlled workflows within those roles. This decision does not create separate Accountant, Finance Reviewer, Finance Approver, Period Controller, or Auditor application roles.

Maker–Checker separation and the prohibition on self-approval remain applicable. Detailed permission mapping and workflow authority remain to be documented and reviewed.

### Q4 — OAR-07: Expense approval

The Owner retains the existing threshold:
- Group Admin: may approve an individual Expense up to and including ₹5,000, subject to assigned-Group scope.
- Platform Owner: approval required for an individual Expense above ₹5,000.
- A person may not approve their own initiated Expense request.

This records the Owner's confirmation of the existing threshold; it does not authorize any financial operation or implementation.

### Q5 — OAR-18: Monetary approval threshold framework

The Owner selects workflow-specific thresholds rather than a single universal monetary threshold.

Every numeric threshold must be separately specified, justified, and explicitly approved by the Owner before it is treated as an adopted rule. This decision sets no new numeric thresholds and does not silently extend the ₹5,000 Expense threshold to savings, loans, withdrawals, refunds, adjustments, or other workflows.

### Q6 — H18: Canonical timestamp and timezone

The Owner selects:
- Canonical system timestamp storage: UTC.
- India-facing display: Asia/Kolkata (IST).
- Transaction Date remains a separate business-date value and must not be replaced by a timestamp-derived date.

Technical design must still specify timestamp precision, database representation/type, capture points, event ordering, delayed processing, retry behavior, and period-lock/correction interactions. This decision alone does not close H18 or approve a schema or implementation.

## 3. Items not resolved by this record

The following remain open and must not be represented as closed by these selections:
- J3/H9 CoA content and accounting mapping adoption.
- OAR-17 detailed permission and workflow matrix.
- OAR-18 individual numeric thresholds for each workflow.
- OAR-16 reconciliation evidence, tolerances, matching rules, ageing, escalation, and sign-off mechanics.
- H18 detailed technical design and verification.
- H5, H17, H19, H20, OAR-15 and all other unrelated open work.
- CP-039–041 historical approval provenance and independent verification.
- Gate 1 and FIND-07 closure conditions.

## 4. Governance boundary

This record documents Owner decisions only. It does not itself authorize:
- Production deployment or release.
- Paid infrastructure or cloud-resource creation.
- Access to or modification of existing/live financial data.
- Payment gateway/provider selection or integration.
- Database schema, SQL, migrations, RLS, API, Edge Function, or application implementation.
- Test execution or production financial operations.

Any such activity remains subject to the applicable separate authorization and design gates.

## 5. Revision history

| Version | Date | Change |
|---|---|---|
| v1.0 | 31 Dec 2026 | Initial consolidated record of Owner selections Q1–Q6. |

**End of record.**
