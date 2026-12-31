# P1-06 — Guarantor Consent Policy Source Availability and Readiness Review v0.1

**Document ID:** SAM-P1-06-GUAR-001  
**Date:** 31 December 2026  
**Status:** WORKING REVIEW — NOT OWNER-APPROVED  
**Related reference:** CP-008  
**Scope:** Documentation-only review and policy outline. No guarantor workflow, financial logic, schema, API, RLS, or production change is authorized.

## 1. Purpose

Assess the available CP-008 direction and identify what can safely be documented for a Plan-configurable guarantor consent policy without inventing eligibility rules, limits, mandatory-guarantor conditions, or loan approval behavior.

This review does not replace the canonical Requirements Baseline, RTM, Closure Planning Register, Owner Decision Register, or any adopted source document. It does not change CP-008, RTM, Gate 1, or FIND-07 status.

## 2. Source availability

The Phase 1 Documentation Audit v0.1 records:

> CP-008 — Guarantor consent

- Guarantor requirements are Plan-specific.
- Details and consent workflow are not yet specified.
- Required outcome: draft a Plan-configurable guarantor policy covering when a guarantor is required, eligibility/limits (only where supported by approved Plan rules), consent capture, evidence, withdrawal/change of consent, verification, audit history, and exceptions.
- A guarantor must not be assumed mandatory for every loan.

The current repository tree does not contain a separately identifiable canonical CP-008 source document, complete CP-008 clause text, Plan rule catalogue, or detailed guarantor decision record. The full source package therefore remains necessary to verify exact requirement wording and traceability.

## 3. Confirmed direction versus unresolved matters

### 3.1 Supported by the available audit

1. Guarantor requirements are Plan-specific.
2. The policy must be configurable by Plan.
3. The policy must address when a guarantor is required.
4. Eligibility and limits may be specified only where supported by approved Plan rules.
5. Consent capture, evidence, withdrawal/change, verification, audit history, and exceptions are required policy topics.
6. A guarantor is not automatically mandatory for every loan.

These are the limits of the current source-supported direction. They do not define the actual business rules for any Plan.

### 3.2 Not established by available sources

The following must remain undecided until authoritative source recovery and/or an explicit Owner decision:

- Which Plans require a guarantor, and under what loan conditions.
- Whether a Plan permits zero, one, or multiple guarantors.
- Guarantor eligibility criteria, relationship restrictions, age/capacity criteria, residency, membership, or other qualifications.
- Exposure limits, guarantee amount, percentage, cap, or aggregate obligations.
- Whether guarantor approval is required before loan submission, approval, disbursement, or another event.
- The exact consent method and evidence standard (for example, in-person, electronic, OTP, signed record, or other mechanism).
- Whether consent can be withdrawn after submission, after loan approval, or after disbursement, and the effect at each stage.
- Whether a replacement guarantor is permitted and the approval steps.
- How partial, expired, disputed, revoked, or unverifiable consent is handled.
- Notifications, time limits, reminders, and escalation paths.
- Data access, privacy, retention periods, and disclosure to the Member/guarantor.
- Any fees, penalties, financial liability allocation, or enforcement terms.

No item in this list is resolved by this review.

## 4. Controlled policy outline for later drafting

Once source requirements and Plan rules are recovered, the policy should contain the following sections. This is an outline only, not an adopted workflow.

| Policy section | Required content | Current status |
|---|---|---|
| Plan applicability | Plan-level rule identifying whether and when a guarantor is required | OPEN — source/Owner rule needed |
| Trigger conditions | Loan types, amounts, or circumstances that invoke guarantor requirement | OPEN — do not infer |
| Eligibility | Criteria supported by approved Plan rules | OPEN |
| Count and limits | Number of guarantors and any exposure limits, only if approved | OPEN |
| Consent capture | Consent action, identity association, date/time, and version of terms | OPEN |
| Evidence | Accepted evidence types, authenticity checks, and evidence linkage | OPEN |
| Verification | Authorized verifier, independent checks, and exception handling | OPEN |
| Change or withdrawal | Permitted stages, effective point, replacement, and impact | OPEN |
| Exceptions and disputes | Unavailable, incomplete, disputed, inconsistent, or suspected invalid consent | OPEN |
| Audit history | Actor, event, timestamp, decision, reason, evidence reference, and history preservation | OPEN |
| Privacy and retention | Access scope, disclosure, retention trigger/period, legal basis, and disposal/hold | OPEN |
| Loan workflow boundary | Exact dependency between guarantor status and loan submission/approval/disbursement | OPEN; must not be inferred |

## 5. Three-role and financial-control alignment

Any eventual workflow must fit the existing three application roles only:

1. Platform Owner.
2. Group Admin.
3. Group Member.

No Guarantor, Guarantor Admin, Loan Officer, or other additional application role is created by this review. Whether a guarantor is represented as a Member, a related person, or another data subject is not established by available CP-008 evidence and must be resolved from authoritative requirements and privacy design.

The workflow must not imply that consent itself is loan approval, disbursement authorization, or a financial posting event. These must remain distinct where the approved loan workflow requires them.

Existing controls remain applicable:
- Group Admin scope is limited to assigned Group(s).
- Financial decisions remain server-authoritative.
- Self-approval is prohibited where the applicable workflow requires independent approval.
- No unapproved eligibility or monetary limit may be inferred.
- No financial schema or posting behavior is authorized by this review.

## 6. Dependencies

1. Recover the complete canonical CP-008 text and exact RTM row/mapping.
2. Recover the approved Plan rules that determine guarantor applicability, eligibility, and limits.
3. Identify any existing Owner decisions specifically governing guarantors; do not infer one from general loan approval rules.
4. Reconcile consent timing and withdrawal effects with the detailed loan lifecycle and approval workflow.
5. Reconcile evidence, identity, privacy, access, audit, and retention requirements with the applicable governance baselines.
6. Keep financial posting and loan disbursement dependencies separate; no guarantor policy should bypass the relevant financial workflow gates.

## 7. Recommended next action

Recover the authoritative CP-008 source text and Plan-specific guarantor rules. Then prepare a policy draft that fills only source-supported requirements and presents genuine policy gaps for Owner decision. Do not ask the Owner to approve a universal guarantor requirement or invent default eligibility/limit values.

## 8. Status and governance statement

**P1-06 remains PARTIAL — SOURCE AND PLAN RULES REQUIRED. CP-008 remains open.**

This is a working review only and is NOT OWNER-APPROVED. It does not close CP-008, Gate 1, or FIND-07; change RTM status; adopt any Plan rule; define guarantor eligibility, count, limit, or consent method; create a guarantor workflow; assign real-user permissions; authorize code/database/schema/SQL/migrations/RLS/API/Edge Function changes; execute tests; alter financial records; authorize financial operations; or approve production deployment.

---

**End of working review — v0.1**
