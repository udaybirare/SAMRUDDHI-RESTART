# H5 WF — Opening Balance Entry and Approval — v0.1

**Date:** 31 December 2026  
**Status:** WORKING WORKFLOW DESIGN — NOT APPROVED; H5 remains OPEN  
**Dependencies:** OAR-17; OAR-18; CP-017; OAR-09; H5 OJS v0.5; H17; H18  
**Implementation authorization:** NOT AUTHORIZED  
**Owner adoption:** NOT REQUESTED

## Purpose
Record source-backed workflow direction and isolate unresolved H5 operational and journal posting decisions. This is a review draft, not a new financial policy.

## 1. Review baseline
OAR-17 records Group Admin entry with supporting evidence and independent Platform Owner approval. OAR-18 confirms no numeric threshold is approved. This remains a review baseline and does not settle accounting treatment or permission implementation.

## 2. Boundary questions
Determine whether each opening balance represents migration/import, initial Group setup, Member-level brought-forward balance or a controlled adjustment. Establish authoritative source, effective date, Member/Group scope, evidence and reconciliation. These types must not be conflated.

## 3. Roles and separation
Only Platform Owner, Group Admin and Group Member. Group Admin enters within assigned Group(s); Platform Owner independently approves. Initiator cannot approve own entry. Exact verification and posting permissions remain OPEN.

## 4. Operational / journal boundary
Entry and approval do not by themselves decide when an opening financial balance becomes operationally effective. Define controlled import/commit, duplicate prevention, Outbox (if applicable), journal draft, independent approval and posting. Do not assume opening balance is a cash receipt or income.

## 5. Failure / correction
Incorrect source balance; duplicate import; partial batch; approval rejection; mismatch after commit; correction after period lock; journal failure; re-import/replay. Preserve source lineage and original values; exact correction/reversal and recovery rules remain OPEN.

## 6. Amount / date / accounting
No numeric threshold; ₹5,000 Expense limit does not apply. CoA and opening-balance offset account treatment require Formal Accounting Review. Transaction Date, Posting Date, effective date and UTC timestamps must be distinguished under H18/H11.

## 7. Disposition
**WF-08: ENTRY / INDEPENDENT APPROVAL REVIEW DIRECTION RECORDED; SOURCE CLASSIFICATION AND POSTING DESIGN OPEN.** No opening balance may be created or altered on this draft's authority.

## Governance statement
This working review artifact does not authorize code, database, SQL, migration, API, RLS, Edge Function, test design or execution, deployment, live financial operations, archive modification, PR merge, Gate 1 closure, FIND-07 closure or H5 closure.

**End of document.**
