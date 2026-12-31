# SAMRUDDHI — Manual UPI Evidence and Admin Verification Policy

**Document ID:** SAM-POL-PAY-001  
**Version:** 0.1  
**Date:** 31 December 2026  
**Status:** DRAFT FOR OWNER REVIEW — PARTIALLY CLARIFIED; NOT APPROVED  
**Related requirements:** CP-020 / REQ-08-041; CP-034 / REQ-03-057; CP-035 / REQ-04-029; CP-036 / REQ-06-015  
**Governing direction:** FTA v1.4, H8; OR-CA-06  
**Implementation:** NOT AUTHORIZED BY THIS DRAFT

## 1. Purpose

Define the manual UPI evidence-submission, Group Admin verification, reconciliation and exception-handling policy required by H8.

This document is a policy proposal for Owner review. It does not change the adopted payment arrangement: the current baseline describes manual UPI ID and QR code, with the Member paying through their own UPI application. It does not assume an automated UTR/reference workflow.

## 2. Confirmed baseline versus proposed policy

### 2.1 Confirmed baseline

1. Manual UPI ID and QR code are the current planned UPI collection arrangement.
2. The Member pays using their own UPI application.
3. Evidence submission and Admin verification details remain to be specified under H8.
4. No UTR/reference workflow is assumed by the source wording.
5. The application must preserve auditable financial records and prevent an unverified payment claim from being treated as a confirmed collection.

### 2.2 Decision status

H8-OD-01 through H8-OD-05 have been separately recorded as Owner Decisions. Their exact effects are reflected below. This document remains a draft pending policy-level review and the unresolved H5, H20, H18 and OAR-16 dependencies; the decision records do not by themselves approve implementation.

## 3. Proposed roles and responsibility boundaries

| Role | Proposed responsibility | Boundary |
|---|---|---|
| Group Member | Submit payment claim and evidence for their own payment | Cannot mark a payment as verified or post a financial receipt |
| Group Admin | Verify routine evidence for the assigned Group and record Verified / Rejected / Needs clarification with reasons and audit history | Cannot verify a claim where the Admin is claimant, beneficiary, or has a conflict of interest; cannot alter a posted financial record |
| Platform Owner | Independently review claims referred because of a Group Admin conflict of interest; review escalated exceptions under H8-OD-03 when decided; oversee policy/audit access | Must not bypass evidence or audit controls |

**H8-OD-02 OWNER DECISION RECORDED — Option A:** The assigned Group Admin verifies routine manual UPI payment claims for that Group and records the verification outcome. The Member cannot verify their own claim. A Group Admin must refer a claim for independent Platform Owner review if the Admin is the claimant, beneficiary, or has a conflict of interest. This verification outcome is separate from financial posting; H5 remains controlling for receipt / journal posting. The complete exception categories remain subject to H8-OD-03.

## 4. Proposed evidence submission

### 4.1 Proposed minimum fields

The Member payment-claim form should request:
- Group and Member identity (derived from the authenticated session wherever possible, not trusted from client-supplied IDs);
- related obligation or payment request (where one exists);
- amount paid;
- payment date and approximate time;
- payment channel: manual UPI ID or QR;
- payer display name (optional if unavailable);
- payee/beneficiary display information shown by the payment application, where available;
- evidence attachment, such as a payment confirmation image or receipt;
- optional note.

Do not request or store UPI PIN, OTP, passwords, full banking credentials, or other authentication secrets.

### 4.2 UTR/reference number

**H8-OD-01 OWNER DECISION RECORDED — Option B:** UTR/reference is optional when visible in the Member's payment confirmation. It is not mandatory when it is not visible or is not provided by the payment application. Absence of a reference alone must not automatically cause rejection; the other evidence and controls must still be reviewed. See `docs/owner-decisions/H8-OD-01-UTR-REFERENCE-OPTIONAL.md`.

## 5. Proposed verification workflow

1. Member submits a payment claim and evidence.
2. System records the claim as **Submitted — Unverified**. It must not increase collected-payment totals or create a final financial posting merely because evidence was uploaded.
3. The assigned Group Admin reviews the submitted fields and evidence against the expected payment details and the Group's available receiving-side records. If the Admin has a conflict of interest, the claim is referred to the Platform Owner for independent review.
4. Group Admin records one outcome:
   - **Verified** — evidence sufficiently matches the payment and receiving-side information;
   - **Rejected** — evidence is invalid, mismatched, duplicated, or does not support the claim;
   - **Needs clarification** — evidence is incomplete or ambiguous.
5. Rejection or clarification must include a reason code and explanatory note. The Member cannot verify their own claim.
6. Member is notified of the outcome and may submit additional evidence where allowed by the approved policy.
7. A verified claim proceeds to the separately approved payment-posting process. Verification and accounting posting must remain distinct events unless H5 explicitly designs and approves a controlled atomic boundary. A Group Admin's Verified outcome is not itself a final receipt or ledger posting.

**Important:** The precise posting boundary, journal creation and failure handling remain subject to H5. This draft does not define journal mechanics.

## 6. Proposed duplicate and mismatch controls

Before verification, the reviewer should check for:
- same evidence image or reference submitted more than once;
- amount mismatch;
- date mismatch;
- wrong receiving account/beneficiary;
- evidence already associated with another Member, Group or obligation;
- missing or unreadable confirmation.

A possible duplicate must be held for review, not automatically treated as a second payment. Automated duplicate detection may assist but must not be the sole basis for rejection.

## 7. Exception and dispute handling — H8-OD-03

**H8-OD-03 OWNER DECISION RECORDED — Option A:** The assigned Group Admin must refer the claim to the Platform Owner for independent review when any of the following applies:
- suspected duplicate payment or evidence reuse;
- amount mismatch or beneficiary / receiving-account mismatch;
- receiving-side confirmation is unavailable and the claim cannot be reliably verified;
- the Member disputes a rejection or unresolved verification outcome;
- the Group Admin is the claimant, beneficiary, or otherwise has a conflict of interest;
- evidence appears suspicious, altered, inconsistent, or raises a reasonable fraud concern;
- the claim remains unresolved after the permitted clarification/resubmission process.

Until resolution, the claim remains unverified and must not be treated as a confirmed collection. Referral is not automatic rejection or acceptance. Platform Owner review outcome and reasons must be recorded in the audit history. See `docs/owner-decisions/H8-OD-03-EXCEPTION-ESCALATION.md`.

## 8. Audit and evidence requirements

Proposed audit record fields:
- claim ID and related Group/Member/obligation identifiers;
- submitted amount, payment date/time and channel;
- evidence file identifier, upload timestamp, file hash and access history;
- reviewer identity and role;
- verification outcome, reason code and reviewer note;
- each status transition with timestamp;
- clarification requests and Member responses;
- escalation and resolution references;
- links to any resulting receipt/posting record.

Evidence should be access-controlled and available only to roles with a legitimate operational or audit need. Evidence must not be silently overwritten; replacement evidence should create a new version or attachment event while retaining history.

Retention must follow the approved record-class retention schedule under H20/OAR-15. This draft does not set a retention duration.

## 9. Reconciliation — H8-OD-05

**H8-OD-05 OWNER DECISION RECORDED — Option A:** Reconciliation is performed monthly for each Group. The assigned Group Admin prepares the monthly reconciliation, comparing manual UPI claims and verification outcomes with available receiving-side bank/UPI records and the Group payment register. The report records the period, preparation date, preparer, matched and unmatched items/totals, identified differences, and follow-up status.

The Platform Owner independently reviews and records monthly sign-off or returns the reconciliation for correction/clarification. Unmatched items and differences remain visible until resolved; they must not be hidden or forced to match through silent changes. Sign-off does not itself create, approve, or alter a receipt, ledger entry, journal, or financial posting.

Detailed tolerances, evidence standards, accounting treatment and additional controls remain subject to OAR-16 and H5. OAR-16 remains open. See `docs/owner-decisions/H8-OD-05-MONTHLY-RECONCILIATION-SIGNOFF.md`.

## 10. Decisions required from the Owner

| Decision ID | Question | Options / required clarification | Status |
|---|---|---|---|
| H8-OD-01 | UTR/reference field | Option B — optional when visible; not mandatory when unavailable | OWNER DECISION RECORDED |
| H8-OD-02 | Routine verification authority | Option A — assigned Group Admin verifies routine claims; conflict-of-interest claims go to Platform Owner; verification is distinct from H5 posting | OWNER DECISION RECORDED |
| H8-OD-03 | Exception escalation | Option A — defined high-risk and unresolved exceptions escalate to Platform Owner | OWNER DECISION RECORDED |
| H8-OD-04 | Member resubmission | Option A — maximum 2 resubmissions within 7 calendar days | OWNER DECISION RECORDED |
| H8-OD-05 | Reconciliation sign-off | Option A — monthly; Group Admin prepares, Platform Owner independently signs off | OWNER DECISION RECORDED |

H8-OD-01 through H8-OD-05 are recorded Owner Decisions. Their decisions clarify the listed policy questions only; H5, H20, H18 and OAR-16 dependencies remain open as stated in this document.

## 11. Dependencies and exclusions

- **H5:** financial posting boundary and journal mechanics — remains separate and unresolved.
- **H20 / OAR-15:** record-class retention schedule — remains unresolved.
- **OAR-16:** reconciliation frequency, evidence, tolerances and sign-off — remains open.
- **Dispute authority:** follow the already recorded Owner decision and preserve review history; do not create a new role.
- **RLS/security design:** enforce Group isolation and server-side authorization in the later technical design; this policy draft does not implement access controls.
- This policy does not authorize bank/UPI API integration, automated payment confirmation, production data access, schema changes or code.

## 12. Acceptance criteria

The H8 policy may be submitted for formal adoption review because H8-OD-01 through H8-OD-05 are now recorded. Before implementation, the remaining policy and technical dependencies must still be resolved through their own controlled processes:
1. Evidence fields and submission steps are explicit and reviewed.
2. Group Admin routine verification, conflict-of-interest boundaries and Platform Owner escalation are explicit.
3. UTR/reference treatment is recorded.
4. Verification outcomes, reason codes and resubmission/closure rules are explicit.
5. Monthly reconciliation preparation and sign-off responsibilities are explicit; OAR-16 detailed controls remain open.
6. Audit, evidence access and retention dependencies are addressed; H20/OAR-15 remain open.
7. H5 posting boundary/journal mechanics and H18 timestamp/time-zone design are resolved separately.
8. Owner approval of the complete policy and controlled CP/RTM mapping are completed before implementation.

---

**End of draft — v0.1. NOT APPROVED.**


## 13. Decision update — 31 December 2026

H8-OD-01 Option B has been recorded as an Owner Decision in `docs/owner-decisions/H8-OD-01-UTR-REFERENCE-OPTIONAL.md`. The policy remains a draft and is not fully approved. Only the UTR/reference treatment is resolved; all other open H8 policy questions and dependencies remain open.


## 14. Decision update — H8-OD-02 — 31 December 2026

Option A is recorded in `docs/owner-decisions/H8-OD-02-ROUTINE-VERIFICATION-AUTHORITY.md`. The assigned Group Admin verifies routine manual UPI claims for the assigned Group. Claims involving a Group Admin conflict of interest are referred to the Platform Owner for independent review. Verification remains separate from financial posting; H5 is not resolved by this decision. The complete H8 policy remains a draft and is not approved.


## 13. Owner Decision Register — 31 December 2026

| Decision ID | Selected option | Recorded decision | Record |
|---|---|---|---|
| H8-OD-01 | B | UTR/reference optional when visible; not mandatory when unavailable | `docs/owner-decisions/H8-OD-01-UTR-REFERENCE-OPTIONAL.md` |
| H8-OD-02 | A | Assigned Group Admin verifies routine claims; conflict-of-interest cases go to Platform Owner; verification is separate from posting | `docs/owner-decisions/H8-OD-02-ROUTINE-VERIFICATION-AUTHORITY.md` |
| H8-OD-03 | A | Defined high-risk and unresolved exceptions escalate to Platform Owner | `docs/owner-decisions/H8-OD-03-EXCEPTION-ESCALATION.md` |
| H8-OD-04 | A | Up to two resubmissions within seven calendar days | `docs/owner-decisions/H8-OD-04-MEMBER-EVIDENCE-RESUBMISSION.md` |
| H8-OD-05 | A | Monthly Group-wise reconciliation prepared by Group Admin and independently signed off by Platform Owner | `docs/owner-decisions/H8-OD-05-MONTHLY-RECONCILIATION-SIGNOFF.md` |

All five H8 Owner Decision records are recorded. This does not mean the complete policy is approved or that H8 is fully closed. H5 posting/journal mechanics, H20 record-class retention, H18 time mechanics and OAR-16 detailed reconciliation controls remain separate dependencies. No implementation authorization is created by these records.
