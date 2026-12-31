# SAMRUDDHI — H8 Owner Decision Record: Exception Escalation

**Decision ID:** H8-OD-03  
**Document ID:** SAM-OD-H8-003  
**Decision date:** 31 December 2026  
**Decision authority:** Project Owner / Platform Owner  
**Status:** OWNER DECISION RECORDED  
**Related policy:** SAM-POL-PAY-001 — Manual UPI Evidence and Admin Verification Policy v0.1  
**Governing direction:** FTA v1.4, H8; OR-CA-06

## 1. Decision question

Which manual UPI payment-claim exceptions must be escalated from the Group Admin to the Platform Owner?

## 2. Owner selection

**Selected option: Option A — Defined high-risk and unresolved exceptions are escalated to the Platform Owner.**

## 3. Decision effect

The assigned Group Admin must refer a claim to the Platform Owner for independent review when any of the following applies:

1. Suspected duplicate payment or evidence reuse.
2. Amount mismatch or beneficiary / receiving-account mismatch.
3. Receiving-side confirmation is unavailable and the claim cannot be reliably verified.
4. The Member disputes a rejection or unresolved verification outcome.
5. The Group Admin is the claimant, beneficiary, or otherwise has a conflict of interest.
6. Evidence appears suspicious, altered, inconsistent, or raises a reasonable fraud concern.
7. The claim remains unresolved after the permitted clarification/resubmission process.

Until the exception is resolved, the claim remains unverified and must not be treated as a confirmed collection. The Platform Owner records the independent review outcome and reason, preserving the full audit trail. Referral does not itself mean rejection or acceptance.

## 4. Boundaries

- Group Admin continues to verify routine claims within the assigned Group.
- Group Admin must not bypass an escalation trigger to close a claim as Verified.
- Platform Owner review must be evidence-based and auditable.
- A Verified claim is still not a final receipt, ledger entry, or journal posting. H5 remains controlling for financial posting.
- This decision does not create additional application roles.

## 5. Scope limitation

This resolves only H8-OD-03. It does not set resubmission limits (H8-OD-04), reconciliation frequency/tolerances/sign-off (H8-OD-05 / OAR-16), H5 posting mechanics, H20 retention, or authorize code/database/RLS/API/production changes.

## 6. Traceability

| Artifact | Effect |
|---|---|
| H8-OD-01 | UTR/reference remains optional when visible and not mandatory when unavailable |
| H8-OD-02 | Group Admin verifies routine claims; conflict-of-interest cases receive independent Platform Owner review |
| CP-020 / CP-034 / CP-035 / CP-036 | H8 escalation component clarified; no CP status is changed by this record |
| SAM-POL-PAY-001 v0.1 | Update exception handling to reflect this decision; policy remains draft pending remaining gates |
| OAR-16 / H5 / H20 | Remain separate dependencies; not closed by this decision |

## 7. Approval evidence

The Project Owner explicitly selected Option A for H8-OD-03 in the SAMRUDDHI project conversation on 31 December 2026 and requested formal recording.

## 8. Change control

No prior Owner Decision or adopted baseline is overwritten. No CP, RTM, OAR, OR-CA, or Gate 1 status is changed. No implementation, database, RLS, API, production, or live financial-data change is authorized.

---

**End of Owner Decision Record — H8-OD-03**
