# SAMRUDDHI — H8 Owner Decision Record: UTR / Reference Number

**Decision ID:** H8-OD-01  
**Document ID:** SAM-OD-H8-001  
**Decision date:** 31 December 2026  
**Decision authority:** Project Owner / Platform Owner  
**Status:** OWNER DECISION RECORDED  
**Related policy:** SAM-POL-PAY-001 — Manual UPI Evidence and Admin Verification Policy v0.1  
**Related requirements:** CP-020 / REQ-08-041; CP-034 / REQ-03-057; CP-035 / REQ-04-029; CP-036 / REQ-06-015  
**Governing direction:** FTA v1.4, H8; OR-CA-06

## 1. Decision question

How should SAMRUDDHI handle a UTR / payment reference number when a Member submits evidence for a manual UPI payment?

## 2. Owner selection

**Selected option: Option B — Optional when visible.**

The Member may provide the UTR / payment reference number when it is visible in the payment confirmation. The reference number is not mandatory when it is not visible or is not provided by the payment application.

## 3. Decision effect

1. The manual UPI evidence submission workflow may include an optional UTR / reference field.
2. The field must not be treated as universally mandatory.
3. Absence of a UTR / reference number alone must not automatically cause rejection when the payment application does not expose one; verification must use the other evidence and controls approved in the H8 policy.
4. This decision does not itself establish that a payment is genuine or verified.
5. This decision does not approve any automated UPI integration, bank API, payment gateway, or automatic payment confirmation.

## 4. Scope limitation

This decision resolves **only** H8-OD-01 (UTR / reference field treatment).

It does not approve the complete H8 policy and does not resolve:
- routine verification authority and final approval boundaries;
- exception escalation authority;
- Member resubmission limits or deadlines;
- reconciliation frequency, tolerances or sign-off;
- H5 posting boundary, journal mechanics or accounting treatment;
- H20 record-class retention schedule or OAR-16 reconciliation design.

Those items remain open until separately resolved through the applicable Owner decision, policy or technical-design process.

## 5. Traceability

| Requirement / artifact | Effect |
|---|---|
| CP-020 / REQ-08-041 | H8 policy detail partly clarified; CP status is not changed by this record |
| CP-034 / REQ-03-057 | UTR/reference component clarified; remaining H8 policy components remain open |
| CP-035 / REQ-04-029 | Workflow may use an optional reference field; remaining verification workflow remains open |
| CP-036 / REQ-06-015 | Evidence capture may store an optional reference; remaining evidence/reconciliation policy remains open |
| SAM-POL-PAY-001 v0.1 | Must be revised to reflect this decision and preserve all other open questions |
| FTA v1.4 H8 | Direction is supplemented only on the UTR/reference question; no other H8 item is closed |

## 6. Approval evidence

The Owner explicitly selected Option B in the SAMRUDDHI project conversation on 31 December 2026 and requested that it be recorded as an Owner Decision. This record captures that explicit selection. The repository commit provides the versioned record location.

## 7. Change control

- No prior Owner Decision or adopted baseline is overwritten.
- No CP, RTM, OAR, OR-CA or Gate 1 status is changed by this record.
- The decision is limited to the question stated in Section 1.
- No implementation, database, RLS, API, production, or live financial-data change is authorized by this record.

---

**End of Owner Decision Record — H8-OD-01**
