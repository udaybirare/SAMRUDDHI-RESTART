# SAMRUDDHI — H8 Owner Decision Record: Member Evidence Resubmission

**Decision ID:** H8-OD-04  
**Document ID:** SAM-OD-H8-004  
**Decision date:** 31 December 2026  
**Decision authority:** Project Owner / Platform Owner  
**Status:** OWNER DECISION RECORDED  
**Related policy:** SAM-POL-PAY-001 — Manual UPI Evidence and Admin Verification Policy v0.1  
**Governing direction:** FTA v1.4, H8; OR-CA-06

## 1. Decision question

How many times and within what period may a Member resubmit or supplement evidence after a clarification request for a manual UPI payment claim?

## 2. Owner selection

**Selected option: Option A — Up to two resubmissions within seven calendar days.**

## 3. Decision effect

1. When evidence is incomplete or ambiguous, the reviewer may set the claim to **Needs clarification** and state what additional information is required.
2. The Member may submit additional or corrected evidence up to **two times** within **seven calendar days** of the clarification request.
3. Each submission must be retained as a separate auditable event/version; earlier evidence must not be silently overwritten or deleted.
4. If no adequate response is received within the seven-calendar-day period, the claim may be closed as **Closed — Incomplete Evidence**, with a reason and audit record. Closure is not a finding that the payment was fraudulent.
5. A later attempt may be submitted as a new claim or handled through an appeal/review route, with a reference to the closed claim to support duplicate checking.
6. Suspected fraud, mismatch, duplicate, conflict-of-interest, disputed rejection, or other H8-OD-03 escalation triggers must be referred to the Platform Owner; resubmission does not remove an escalation requirement.

## 4. Clarifications

- The two resubmissions are in addition to the Member's original evidence submission.
- The seven-calendar-day window begins when the clarification request is issued to the Member through the application's recorded notification channel.
- System design must retain the request timestamp, notification event, response timestamps, evidence versions, and closure reason.
- This decision does not define notification delivery guarantees or technical clock/time-zone mechanics; H18 remains applicable.

## 5. Scope limitation

This resolves only H8-OD-04. It does not approve the complete H8 policy, decide H8-OD-05 reconciliation sign-off, resolve H5 posting mechanics, H20 retention, or authorize implementation or production changes.

## 6. Traceability

| Artifact | Effect |
|---|---|
| H8-OD-01 | UTR/reference remains optional when visible and not mandatory when unavailable |
| H8-OD-02 | Group Admin verifies routine claims; Platform Owner independently reviews conflict cases |
| H8-OD-03 | Defined high-risk and unresolved exceptions must be escalated |
| CP-020 / CP-034 / CP-035 / CP-036 | Resubmission component clarified; no CP status is changed by this record |
| SAM-POL-PAY-001 v0.1 | Update resubmission workflow and closure state to reflect this decision |
| H18 / H20 | Time mechanics and retention remain separate dependencies |

## 7. Approval evidence

The Project Owner explicitly selected Option A for H8-OD-04 in the SAMRUDDHI project conversation on 31 December 2026 and requested formal recording.

## 8. Change control

No prior Owner Decision or adopted baseline is overwritten. No CP, RTM, OAR, OR-CA, or Gate 1 status is changed. No implementation, database, RLS, API, production, or live financial-data change is authorized.

---

**End of Owner Decision Record — H8-OD-04**
