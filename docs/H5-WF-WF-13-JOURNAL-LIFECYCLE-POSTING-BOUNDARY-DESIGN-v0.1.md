# H5 WF — Journal Entry Creation, Approval and Posting — v0.1

**Date:** 31 December 2026  
**Status:** WORKING WORKFLOW DESIGN — NOT APPROVED; H5 remains OPEN  
**Dependencies:** H5 OJS v0.5; OAR-17; OAR-18; H17; H18; H9/J3  
**Implementation authorization:** NOT AUTHORIZED  
**Owner adoption:** NOT REQUESTED

## Purpose
Record source-backed workflow direction and isolate unresolved H5 operational and journal posting decisions. This is a review draft, not a new financial policy.

## 1. Review baseline
OAR-17 calls for Maker–Checker with distinct authorized persons; exact role-to-permission assignments remain OPEN. Journal posting follows required approval. Only three application roles exist: Platform Owner, Group Admin and Group Member.

## 2. Journal lifecycle questions
Source event; journal draft creation; validation; Maker submission; independent Checker review; approval/rejection; posting eligibility; posting; reversal/correction; reconciliation. Exact final status catalogue, transition guards and terminal states remain OPEN.

## 3. Header and line structure
Journal header/line schema, required references, currency, account, debit/credit, dimensions, narration, source transaction, evidence links and balancing validation are not finalized. CoA and debit/credit mappings require Formal Accounting Review. Do not invent schema fields or account codes.

## 4. Operational separation and Outbox
Operational financial commit and journal processing are separate lifecycles. Where applicable, durable Outbox event is committed atomically with operational effect. Outbox delivery does not approve or post a journal; background workers cannot bypass Maker–Checker. Checker rejection after operational commit remains unresolved: retain-and-correct/resubmit versus controlled operational correction/reversal has not been selected.

## 5. Numbering and uniqueness
Journal numbering format, sequence scope, allocation timing, uniqueness and gap handling remain OPEN. Idempotency and concurrency must prevent duplicate journal creation/posting without inventing an implementation strategy.

## 6. Failure / recovery
Source event duplicated; journal draft invalid; Maker/Checker conflict; rejected journal; posting failure; worker retry; partial persistence; period closes during processing; reversal after posting; stale or duplicate event. Retry, recovery, final statuses and audit lineage remain OPEN.

## 7. Dates / periods
Transaction Date, Posting Date and canonical event timestamps are distinct concepts. UTC storage and Asia/Kolkata display are Owner-directed; detailed H18/F11 rules remain OPEN. H17 controls period lock/reopen behavior.

## 8. Disposition
**WF-13: MAKER–CHECKER PRINCIPLE RECORDED; JOURNAL STRUCTURE, PERMISSIONS, STATUS MACHINE AND POSTING MECHANICS OPEN.** No schema, journal, posting or implementation authorized.

## Governance statement
This working review artifact does not authorize code, database, SQL, migration, API, RLS, Edge Function, test design or execution, deployment, live financial operations, archive modification, PR merge, Gate 1 closure, FIND-07 closure or H5 closure.

**End of document.**
