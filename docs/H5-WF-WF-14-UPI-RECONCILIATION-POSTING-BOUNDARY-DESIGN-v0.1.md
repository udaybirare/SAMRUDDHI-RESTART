# H5 WF — Monthly Group-wise UPI Reconciliation — v0.1

**Date:** 31 December 2026  
**Status:** WORKING WORKFLOW DESIGN — NOT APPROVED; H5 remains OPEN  
**Dependencies:** H8-OD-05; OAR-16; H5 OJS v0.5; H18  
**Implementation authorization:** NOT AUTHORIZED  
**Owner adoption:** NOT REQUESTED

## Purpose
Record source-backed workflow direction and isolate unresolved H5 operational and journal posting decisions. This is a review draft, not a new financial policy.

## 1. Verified Owner direction
H8-OD-05: Group Admin prepares monthly Group-wise reconciliation; Platform Owner independently signs off or returns it. Sign-off is not itself a receipt, ledger entry, journal or posting.

## 2. Control boundary
Reconciliation is a comparison/control process, not a substitute for payment confirmation, operational commit, journal approval or posting. It must not silently create, alter or clear financial records.

## 3. Roles and independence
Only Platform Owner, Group Admin and Group Member. Assigned Group Admin prepares the Group reconciliation; Platform Owner independently signs off or returns it. The preparer cannot provide the independent final sign-off. Exact substitute/reassignment rules remain OPEN.

## 4. Matching scope
OAR-16 remains OPEN. Source accounts/statements, evidence completeness, matching keys, UTR optionality, amount/date tolerances, partial payments, duplicate evidence, unmatched items, fees, reversals, timing differences and dispute categories require detailed design. H8-OD-01 says UTR/reference is optional when visible and absence alone is not automatic rejection.

## 5. Exception and correction boundary
Unmatched or discrepant items must be surfaced, not silently posted or modified by reconciliation. Any correction, refund or reversal must use its separate authorized workflow and preserve original lineage. No universal monetary tolerance or escalation threshold is inferred.

## 6. H5 interaction
Define links among claim/evidence, receiving-side records, operational collection records and journals. Reconciliation sign-off does not itself create an Outbox event or journal posting. Exact operational-to-journal matching and discrepancy resolution remain OPEN.

## 7. Date / audit
Monthly period definition and cut-off, timezone display, Transaction Date and Posting Date treatment require OAR-16/H18/F11 reconciliation. Retain reviewer, preparer, decision, evidence references and discrepancy history according to separately approved audit/retention requirements; do not invent field schema.

## 8. Disposition
**WF-14: MONTHLY CADENCE AND ROLE DIRECTION RECORDED; MATCHING / TOLERANCE / EXCEPTION DESIGN OPEN.** No reconciliation posting or production operation authorized.

## Governance statement
This working review artifact does not authorize code, database, SQL, migration, API, RLS, Edge Function, test design or execution, deployment, live financial operations, archive modification, PR merge, Gate 1 closure, FIND-07 closure or H5 closure.

**End of document.**
