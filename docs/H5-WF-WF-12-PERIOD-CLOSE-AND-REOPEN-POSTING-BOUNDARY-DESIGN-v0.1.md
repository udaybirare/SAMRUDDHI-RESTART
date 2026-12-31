# H5 WF — Period Close and Reopening — v0.1

**Date:** 31 December 2026  
**Status:** WORKING WORKFLOW DESIGN — NOT APPROVED; H5 remains OPEN  
**Dependencies:** OAR-17; OAR-18; H17; H5 OJS v0.5; H18  
**Implementation authorization:** NOT AUTHORIZED  
**Owner adoption:** NOT REQUESTED

## Purpose
Record source-backed workflow direction and isolate unresolved H5 operational and journal posting decisions. This is a review draft, not a new financial policy.

## 1. Review baseline
OAR-17: Group Admin prepares period close; Platform Owner approves and locks. Reopening: Group Admin requests; requester cannot approve own request; a different eligible approver, with Platform Owner fallback where no eligible Group Admin is available. H17 mechanics remain OPEN.

## 2. Distinct period-control events
Close preparation; completeness/reconciliation checks; independent review; Platform Owner approval; lock activation; reopen request; independent approval; controlled unlock; correction/posting; re-close. These are candidate stages, not a finalized state machine.

## 3. Roles
Exactly Platform Owner, Group Admin and Group Member. Group Admin is scoped to assigned Group(s). No self-approval. Detailed role permission and multi-Group behavior remain OPEN.

## 4. H5 interaction
Define treatment of in-flight operational transactions, durable Outbox events, pending journal drafts, unapproved journals, failed workers and transactions with Transaction Date inside a closed period. Define whether Posting Date can differ and how late-arriving events are handled. Do not infer a universal block rule beyond approved H17.

## 5. Failure and concurrency
Close/reopen race; concurrent posting; delayed event; retry after lock; duplicate close command; unauthorized unlock; incomplete reconciliation; journal rejection. Atomic lock enforcement, concurrency control, idempotency and recovery remain OPEN.

## 6. Accounting / dates
No numeric threshold is approved for period controls. Financial year is 1 November–31 October. Transaction Date and Posting Date are distinct; timestamps UTC with Asia/Kolkata display. Exact date semantics and field design remain H18/F11 dependencies.

## 7. Disposition
**WF-12: ROLE / APPROVAL DIRECTION RECORDED; PERIOD STATE MACHINE AND POSTING INTERACTION OPEN.** No period lock/unlock or financial posting implementation authorized.

## Governance statement
This working review artifact does not authorize code, database, SQL, migration, API, RLS, Edge Function, test design or execution, deployment, live financial operations, archive modification, PR merge, Gate 1 closure, FIND-07 closure or H5 closure.

**End of document.**
