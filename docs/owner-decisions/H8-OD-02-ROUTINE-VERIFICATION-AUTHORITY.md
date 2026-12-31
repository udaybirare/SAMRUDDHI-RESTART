# SAMRUDDHI — H8 Owner Decision Record: Routine Manual UPI Verification Authority

**Decision ID:** H8-OD-02  
**Document ID:** SAM-OD-H8-002  
**Decision date:** 31 December 2026  
**Decision authority:** Project Owner / Platform Owner  
**Status:** OWNER DECISION RECORDED  
**Related policy:** SAM-POL-PAY-001 — Manual UPI Evidence and Admin Verification Policy v0.1  
**Related requirements:** CP-020 / REQ-08-041; CP-034 / REQ-03-057; CP-035 / REQ-04-029; CP-036 / REQ-06-015  
**Governing direction:** FTA v1.4, H8; OR-CA-06

## 1. Decision question

Who is authorized to verify routine manual UPI payment evidence submitted by a Member for a Group?

## 2. Owner selection

**Selected option: Option A — Group Admin verifies routine payments.**

The Group Admin assigned to the relevant Group is responsible for reviewing routine manual UPI payment claims and recording the verification outcome for that Group.

## 3. Decision effect and boundaries

1. The assigned Group Admin may review the Member-submitted payment claim and evidence against the expected payment details and available receiving-side information.
2. The Group Admin may record one of the policy workflow outcomes: **Verified**, **Rejected**, or **Needs clarification**, with the applicable reason/note and audit history.
3. This authority is limited to Groups within that Group Admin's assigned scope. It does not grant access to another Group's payment evidence or records.
4. A Group Admin must not verify a claim where the Admin is the claimant, beneficiary, or otherwise has a conflict of interest. Such a claim must be referred for independent review by the Platform Owner.
5. Unresolved, disputed, suspicious, mismatched, or otherwise exceptional cases remain subject to the separately defined H8-OD-03 escalation decision. This decision does not define the complete exception taxonomy.
6. **Evidence verification is not financial posting.** A Verified outcome does not by itself authorize creation or finalization of a receipt, ledger entry, journal, or collected-payment balance. The H5 posting boundary and journal mechanics remain controlling dependencies and are not resolved by this decision.
7. The Member cannot verify their own submitted payment claim.

## 4. Role model

This decision uses the existing three application roles only:

- **Group Member:** submits their own payment claim and evidence; cannot verify it.
- **Group Admin:** verifies routine claims for the assigned Group, subject to the conflict-of-interest and scope boundaries above.
- **Platform Owner:** independently reviews claims referred because of a Group Admin conflict of interest and retains the authority for exception handling as will be further specified under H8-OD-03.

No new application role is created by this decision.

## 5. Scope limitation

This decision resolves **only** H8-OD-02 (routine manual UPI verification authority).

It does not:
- approve the complete H8 policy;
- define the full list of escalation categories or final exception decisions (H8-OD-03);
- set Member resubmission limits or deadlines (H8-OD-04);
- decide reconciliation frequency, tolerances, or sign-off (H8-OD-05 / OAR-16);
- resolve H5 posting boundary, journal mechanics, or accounting treatment;
- resolve H20 record-class retention requirements;
- authorize code, database, RLS, API, production, or live financial-data changes.

## 6. Traceability

| Requirement / artifact | Effect |
|---|---|
| CP-020 / REQ-08-041 | Routine verification authority clarified for H8 policy; CP status is not changed by this record |
| CP-034 / REQ-03-057 | Group Admin routine evidence-review responsibility clarified; other H8 components remain open |
| CP-035 / REQ-04-029 | Routine manual UPI claim verification authority clarified; posting remains subject to H5 |
| CP-036 / REQ-06-015 | Verification responsibility for submitted evidence clarified; remaining evidence/reconciliation controls remain open |
| H8-OD-01 | Remains in force; UTR/reference is optional when visible and not mandatory when unavailable |
| SAM-POL-PAY-001 v0.1 | Must be revised to reflect this decision without implying full policy approval |
| FTA v1.4 H8 | Supplemented only for routine verification authority; other H8 items remain open |

## 7. Approval evidence

The Project Owner explicitly selected **Option A** for H8-OD-02 in the SAMRUDDHI project conversation on 31 December 2026 and requested formal recording. This versioned record captures that selection.

## 8. Change control

- H8-OD-01 and previously adopted baselines are not overwritten.
- No CP, RTM, OAR, OR-CA, or Gate 1 status is changed by this record.
- H8-OD-03, H8-OD-04, and H8-OD-05 remain open.
- No implementation, database, RLS, API, production, or live financial-data change is authorized by this record.

---

**End of Owner Decision Record — H8-OD-02**
