# SAMRUDDHI — P1-04 Group Transfer Process: Source Availability and Boundary Review

**Document ID:** SAM-P1-GTP-001  
**Version:** 0.1  
**Date:** 31 December 2026  
**Status:** WORKING REVIEW — NOT OWNER-APPROVED  
**Related refs:** CP-003; Group isolation governance; FTA v1.4  
**Implementation:** No transfer workflow, financial posting, database, API, RLS, or production changes are authorized.

## 1. Purpose

This work paper advances Phase 1 item P1-04 by establishing the currently evidenced boundaries for Group transfer records and identifying what is missing before a detailed process can safely be drafted.

It does not define or approve a Group transfer policy, financial movement, inter-Group transfer, or posting behavior.

## 2. Evidence available in the current repository

The current repository contains the following governing statements:

1. Each Group has its own Savings Pool and ledger.
2. Inter-Group funding/transfers are not permitted by default.
3. Group Admin authority is limited to assigned Group(s).
4. Group Member access is limited to their own records.
5. Financial outcomes must be server-authoritative, atomic, duplicate-safe, auditable, and concurrency-safe.
6. Corrections and reversals must preserve original record lineage.
7. The Phase 1 Documentation Audit describes CP-003 as concerning the unspecified “applicable process” for Group transfer records and explicitly lists a separate Group-transfer process as the required outcome.

The canonical Requirements Baseline source package and the detailed CP-003 source text are not present in the current repository tree. The precise meaning of “Group transfer records” therefore cannot be established from repository evidence alone.

## 3. Critical distinction requiring source confirmation

The phrase “Group transfer” may refer to materially different business events, including (without asserting that any is in scope):

- a change in a Member’s Group affiliation;
- an administrative transfer of a Member record between Groups;
- a correction to an incorrectly assigned Group;
- a transfer of funds between Groups; or
- a record/document transfer with no financial movement.

These events have different authority, accounting, consent, data-isolation, and audit implications. This work paper does not select one meaning or merge them into a single workflow.

The existing baseline that no inter-Group funding/transfers occur by default remains in force. No financial movement between Group Savings Pools is authorized by this document.

## 4. Boundary matrix

| Area | Current evidenced boundary | Status |
|---|---|---|
| Group ownership of Savings Pool and ledger | Separate per Group | ESTABLISHED BASELINE |
| Inter-Group funding | Not permitted by default | ESTABLISHED BASELINE |
| Group Admin scope | Assigned Group(s) only | ESTABLISHED BASELINE |
| Member data access | Own records only, subject to Group rules | ESTABLISHED BASELINE |
| Meaning of CP-003 transfer | Detailed source text not present in repository | OPEN — SOURCE RECOVERY |
| Initiator and eligible requester | Not established | OPEN |
| Receiving Group consent/acceptance | Not established | OPEN |
| Effective date and treatment of pending requests | Not established | OPEN |
| Historical financial-record ownership and lineage | Must be preserved; exact process not established | OPEN |
| Savings Pool / loan / repayment handling | No movement or reallocation rule established | OPEN — FINANCIAL DESIGN |
| Approval authority and thresholds | No CP-003-specific authority/threshold established | OPEN — OWNER DECISION |
| Evidence, notifications, dispute and reversal | Not established | OPEN |
| Audit events and access after transfer | Not established | OPEN |

## 5. Required source recovery

Before drafting a detailed process, recover and verify:

1. The exact CP-003 requirement text and its source-document reference.
2. The relevant Requirements Baseline clause(s) and any Owner decision affecting Group transfer.
3. Any existing Group/member lifecycle policy, transfer form, or historical approved workflow.
4. Any rule governing the relationship between a Member’s Group affiliation and that Member’s historical financial records.
5. Any explicit Owner decision concerning inter-Group financial movement, if such a capability is claimed to be required.

Record exact source title, version/date, location, authority/status, and the proposition it supports. Do not infer missing policy from a label in the planning register.

## 6. Safe drafting approach after source recovery

Once the requirement meaning is confirmed, prepare separate workflows where necessary rather than combining unrelated events. At minimum, evaluate:

- request and eligibility;
- source and destination Group authority;
- Member notice and consent where required by the authoritative requirement;
- pending loan, repayment, savings, or other obligations;
- effective date and treatment of historical records;
- audit lineage and access boundaries before and after the event;
- rejection, cancellation, correction, and appeal;
- independent approval and self-approval prevention; and
- explicit prohibition or separate approval gate for any financial movement between Groups.

These are review topics, not requirements adopted by this document.

## 7. Governance and status

P1-04 remains **OPEN — SOURCE RECOVERY REQUIRED**.

This work paper does not change CP-003 or RTM status, authorize inter-Group funding, define Member transfer rights, assign approval roles, set monetary thresholds, authorize financial posting or data migration, close Gate 1/FIND-07, or authorize implementation.

---

**End of working review — v0.1. NOT OWNER-APPROVED.**
