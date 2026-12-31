# SAMRUDDHI — H8 Owner Decision Record: Monthly Reconciliation and Sign-off

**Decision ID:** H8-OD-05  
**Document ID:** SAM-OD-H8-005  
**Decision date:** 31 December 2026  
**Decision authority:** Project Owner / Platform Owner  
**Status:** OWNER DECISION RECORDED  
**Related policy:** SAM-POL-PAY-001 — Manual UPI Evidence and Admin Verification Policy v0.1  
**Governing direction:** FTA v1.4, H8; OR-CA-06; OAR-16

## 1. Decision question

What is the routine reconciliation frequency and responsibility/sign-off arrangement for manual UPI claims?

## 2. Owner selection

**Selected option: Option A — Monthly reconciliation prepared by Group Admin and independently signed off by Platform Owner.**

## 3. Decision effect

1. Each Group Admin prepares a monthly reconciliation for their assigned Group, comparing manual UPI claims and their verification outcomes with available receiving-side bank/UPI records and the Group payment register.
2. The reconciliation record must identify the period, preparation date, preparer, matched items/totals, unmatched items/totals, identified differences, and follow-up status.
3. The Platform Owner independently reviews and records monthly sign-off or returns the reconciliation for correction/clarification.
4. Unmatched items and differences must remain visible and tracked until resolved; they must not be hidden or forced to match through silent changes to claims or accounting records.
5. The sign-off is a control review of the reconciliation report. It does not itself create, approve, or alter a receipt, ledger entry, journal, or financial posting.

## 4. Boundaries and dependencies

- Reconciliation is performed Group-wise; Group Admin access remains limited to assigned Groups.
- Platform Owner sign-off is independent of the Group Admin's preparation.
- Detailed tolerances, evidence standards, accounting treatment, and any additional reconciliation controls remain subject to OAR-16 and the H5 posting/journal design. This decision sets the monthly cadence and role responsibility only.
- H18 timestamp/time-zone design and H20 record-class retention remain unresolved dependencies.
- No new application role is created.

## 5. Scope limitation

This resolves only H8-OD-05 at the policy level. It does not close OAR-16, approve a detailed reconciliation specification, resolve H5/H20/H18, or authorize implementation, database, RLS, API, production, or live financial-data changes.

## 6. Traceability

| Artifact | Effect |
|---|---|
| H8-OD-01 | UTR/reference remains optional when visible and not mandatory when unavailable |
| H8-OD-02 | Group Admin verifies routine claims; Platform Owner reviews conflicts |
| H8-OD-03 | Defined high-risk and unresolved exceptions must be escalated |
| H8-OD-04 | Up to two resubmissions within seven calendar days |
| CP-020 / CP-034 / CP-035 / CP-036 | Reconciliation cadence and responsibility component clarified; no CP status is changed by this record |
| OAR-16 | Remains open for detailed controls, evidence, tolerances and sign-off specification |
| SAM-POL-PAY-001 v0.1 | Update reconciliation section to reflect monthly Group Admin preparation and Platform Owner sign-off |

## 7. Approval evidence

The Project Owner explicitly selected Option A for H8-OD-05 in the SAMRUDDHI project conversation on 31 December 2026 and requested formal recording.

## 8. Change control

No prior Owner Decision or adopted baseline is overwritten. No CP, RTM, OAR, OR-CA, or Gate 1 status is changed. No implementation, database, RLS, API, production, or live financial-data change is authorized.

---

**End of Owner Decision Record — H8-OD-05**
