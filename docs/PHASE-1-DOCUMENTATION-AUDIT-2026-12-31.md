# SAMRUDDHI — Phase 1 Documentation Audit and Work Queue

**Document ID:** SAM-P1-DOC-AUD-001  
**Version:** 0.1  
**Date:** 31 December 2026  
**Status:** WORKING AUDIT — NOT OWNER-APPROVED  
**Scope:** Read-only reconciliation of currently available closure-planning and adopted-governance evidence.  
**Implementation:** No financial, database, API, RLS, or production changes are made by this document.

## 1. Purpose

This document starts Phase 1 by consolidating the known documentation/policy items into a controlled work queue. It is not a replacement for the canonical Requirements Traceability Matrix (RTM), Closure Planning Register, Owner Decision Register, or adopted source documents.

No CP, RTM, OAR, OR-CA, Gate 1, or other governing status is changed by this audit.

## 2. Evidence reviewed

1. Gate 1 Closure Planning Register content covering CP-001–CP-041, including the 41-row planning table, detailed CP-001–CP-020 entries, CP-034–CP-041, and closure acceptance criteria.
2. FTA v1.4 Formal Owner Adoption Record dated 25 December 2026.
3. OR-CA-08 Repayment Allocation Provenance Investigation v0.1 dated 26 December 2026.
4. Existing Owner decisions and governance context already recorded for SAMRUDDHI.

The reviewed Closure Planning Register content states that it is a planning register and that its dispositions do not themselves change RTM status. FTA v1.4 adoption is limited to governance documentation and expressly preserves H5, H8, H9, H15, H17, H18, H19 and J6 work as unresolved/direction items.

## 3. Current findings

### 3.1 H8 / CP-034–CP-036 and CP-020

**Finding:** The manual UPI arrangement is described as manual UPI ID and QR code, with the Member paying through their own UPI application. Detailed evidence submission and Admin verification remain policy work.

The policy work must explicitly cover:
- evidence fields and submission steps;
- Admin verification responsibilities and permitted actions;
- whether a UTR/reference workflow is included or expressly excluded (do not assume one);
- reconciliation, exception, failure and dispute boundaries;
- audit/evidence fields, access and retention linkage.

**Required outcome:** One coordinated H8 policy draft mapped to CP-020, CP-034, CP-035 and CP-036, preserving each distinct requirement row. Owner policy approval is required before these rows can be treated as closed.

**Not decided here:** Any new first-release UTR/reference requirement. Existing planning evidence says this question is NOT ESTABLISHED unless the Owner decides it.

### 3.2 CP-039–CP-041 / OR-CA-08

**Finding:** The adopted normal repayment allocation order remains **Interest → Penalty → Principal**. The outstanding issue is the original independent Owner-approval provenance, not the validity of the adopted rule.

The OR-CA-08 investigation reviewed 19 candidate records and reported that no record was classified as original Owner approval verified for the exact three-step order. It identified an earlier, narrower approval (“Interest first, then principal”) which does not establish the Penalty step.

**Required outcome:** Preserve the historical evidence gap. Do not recreate an approval, infer provenance from later adoption, or mark CP-039–CP-041 closed. Any further evidence search must identify actual source locations and be independently verified.

### 3.3 CP-013 / CP-018 / H20 / OAR-15

**Finding:** The general 8-year financial-record retention baseline is adopted, subject to applicable legal and category-specific requirements. The source material explicitly says that separate durations for each record class are not defined.

**Required outcome:** Prepare a record-class schedule for Owner and appropriate legal/policy review. Do not silently apply 8 years to every class or invent statutory retention periods. The schedule should identify record class, purpose, retention trigger, proposed period, legal/source basis, access during retention, disposal/hold rules, and approval status. Where legal basis is not established, mark it for verification.

### 3.4 CP-003 / CP-004 / CP-015

**Finding:** These are not one identical issue:
- CP-003 concerns the unspecified “applicable process” for Group transfer records.
- CP-004 concerns Owner-granted monetary limits for Admin financial approvals.
- CP-015 concerns specific limits for Admin savings/loan approvals.

**Required outcome:** Draft the Group-transfer process separately. Reconcile CP-004 and CP-015 together in one monetary-authority decision brief while retaining both distinct requirement rows. Do not invent thresholds. Reconcile with OAR-17 and OAR-18 and the current three-role model; remove obsolete Main Admin/Assistant Admin assumptions only through controlled traceability, not by rewriting source requirements.

### 3.5 CP-008 — Guarantor consent

**Finding:** Guarantor requirements are Plan-specific; details and consent workflow are not yet specified.

**Required outcome:** Draft a Plan-configurable guarantor policy covering when a guarantor is required, eligibility/limits (only where supported by approved Plan rules), consent capture, evidence, withdrawal/change of consent, verification, audit history, and exceptions. Do not assume a guarantor is mandatory for every loan.

### 3.6 CP-010 — Overdue and penalty workflow

**Finding:** The current adopted parameter is a fixed ₹100 penalty, maximum once per month, with zero-day grace, configurable by Plan as recorded in the existing decision context. CP-010 remains open because the detailed overdue and posting workflow is missing.

**Required outcome:** Document the event/trigger, due-date basis, monthly repeat control, payment allocation interaction, waiver/reversal/correction handling, notifications, audit and accounting-posting dependencies. H5 and OAR-23 must remain explicit dependencies. Do not alter the adopted penalty parameters in this workflow draft.

## 4. Phase 1 work queue

| Work ID | Related refs | Deliverable | Current state | Closure evidence |
|---|---|---|---|---|
| P1-01 | CP-034/035/036/020, H8 | Manual UPI evidence and Admin verification policy | OPEN — policy draft required | Complete policy + Owner approval + RTM mapping |
| P1-02 | CP-039/040/041, OR-CA-08 | Repayment allocation provenance evidence review | PENDING VERIFICATION | Original evidence, if found, + independent verification; otherwise documented search limitation |
| P1-03 | CP-013/018, H20, OAR-15 | Record-class retention schedule | OPEN — policy/legal review | Source-supported schedule + required review/approval |
| P1-04 | CP-003 | Group transfer process | PARTIAL — process detail missing | Owner-reviewed process + RTM mapping |
| P1-05 | CP-004/015, OAR-17/18 | Monetary approval authority reconciliation | PARTIAL — Owner limits missing | Owner decision with role, action, threshold, scope and escalation |
| P1-06 | CP-008 | Guarantor consent policy | PARTIAL — Plan detail missing | Approved policy and evidence workflow |
| P1-07 | CP-010, H12, OAR-23, H5 | Overdue and penalty workflow | PARTIAL — workflow/posting detail missing | Approved policy/design with posting dependency explicitly resolved |

## 5. Proposed execution order

1. Draft P1-01 H8 policy as one coordinated document; bring only genuine unresolved policy choices to the Owner.
2. Complete a bounded evidence inventory for P1-02. The existing investigation already reports the exact three-step original approval was not located in its inspected locations; do not repeat the same search without a new source location.
3. Draft P1-03 retention schedule with legal/source-basis column; flag categories whose applicable legal period requires qualified review.
4. Draft P1-04 Group transfer process and P1-06 guarantor consent policy.
5. Prepare P1-05 monetary-authority decision brief for Owner selection; do not create thresholds by inference.
6. Draft P1-07 overdue/penalty workflow, keeping accounting posting mechanics dependent on H5/OAR-23.

## 6. Owner-decision handling

When a genuine Owner decision is reached, present:
- the exact requirement and existing adopted baseline;
- why the decision is needed;
- concise options and consequences;
- a recommendation clearly labelled as a recommendation;
- the precise scope of the decision.

Do not ask the Owner to re-approve already adopted decisions. Do not treat a draft policy or technical recommendation as approved until approval is recorded.

## 7. Governance and status safeguards

- Gate 1 remains OPEN unless the adopted closure criteria are located and satisfied.
- The 41 CP dispositions are planning labels; this audit does not change their RTM statuses.
- FTA v1.4 remains formally adopted; its unresolved directions are not silently closed.
- The repayment allocation rule remains adopted; only its original approval provenance is pending.
- No financial posting logic, schema, API, RLS, production data, paid infrastructure or production deployment is changed by this audit.
- Any final retention periods, new monetary thresholds, payment evidence requirements or other policy choices requiring Owner authority must be presented for decision before adoption.

## 8. Next deliverable

Prepare **P1-01 — Manual UPI Evidence and Admin Verification Policy v0.1** for Owner review, using only the adopted H8 direction and documented requirements. Explicitly separate confirmed baseline from proposed policy choices requiring Owner approval.

---

**End of working audit — v0.1**
