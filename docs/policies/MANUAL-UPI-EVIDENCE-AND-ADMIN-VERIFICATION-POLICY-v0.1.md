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

### 2.2 Proposals requiring Owner approval

All operational details below are proposals, not adopted policy. The Owner must approve or amend them before the policy is adopted and implemented.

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

**OPEN OWNER DECISION — do not assume mandatory collection.**

The existing requirement explicitly says no UTR/reference workflow is assumed. The Owner must decide whether:
- Option A: no UTR/reference field is required; evidence image and the other approved fields are used;
- Option B: UTR/reference is optional when visible in the Member's payment confirmation;
- Option C: UTR/reference is required whenever the payment application provides one.

Recommendation for review: Option B, because it may assist reconciliation without excluding a Member whose confirmation does not expose a reference. This is only a recommendation, not an adopted rule.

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

## 7. Proposed exception and dispute handling

| Situation | Proposed handling |
|---|---|
| Missing/unclear evidence | Mark Needs clarification; request additional evidence |
| Amount or beneficiary mismatch | Do not verify; record mismatch reason |
| Suspected duplicate | Hold for review; check prior claims and receipts |
| Member disputes rejection | Escalate under the approved dispute authority and preserve review history |
| Group Admin conflict of interest | Assign an independent reviewer; do not allow self-approval |
| Receiving-side confirmation unavailable | Keep claim unverified; escalate according to Owner-approved exception policy |

**Owner decision required:** Approve the escalation authority and whether Platform Owner review is required for all unresolved exceptions or only defined high-risk categories.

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

## 9. Reconciliation

Proposed control:
- compare verified manual UPI claims with receiving-side bank/UPI records and the relevant Group payment register;
- record reconciliation date, reviewer, matched/unmatched totals and exceptions;
- retain unresolved differences for follow-up;
- do not silently alter a payment claim or ledger entry to force a match.

The final reconciliation frequency, tolerances, sign-off and accounting treatment remain subject to the applicable Owner decisions and OAR review.

## 10. Decisions required from the Owner

| Decision ID | Question | Options / required clarification | Status |
|---|---|---|---|
| H8-OD-01 | UTR/reference field | Option B — optional when visible; not mandatory when unavailable | OWNER DECISION RECORDED |
| H8-OD-02 | Routine verification authority | Option A — assigned Group Admin verifies routine claims; conflict-of-interest claims go to Platform Owner; verification is distinct from H5 posting | OWNER DECISION RECORDED |
| H8-OD-03 | Exception escalation | Define which cases require Platform Owner review and final decision | OPEN |
| H8-OD-04 | Member resubmission | Define whether/how many clarification resubmissions are allowed and any deadline | OPEN |
| H8-OD-05 | Reconciliation sign-off | Confirm responsible role and frequency or refer to a separate approved reconciliation policy | OPEN |

H8-OD-01 and H8-OD-02 are recorded Owner Decisions. H8-OD-03 through H8-OD-05 remain open policy questions; no decision is implied for them.

## 11. Dependencies and exclusions

- **H5:** financial posting boundary and journal mechanics — remains separate and unresolved.
- **H20 / OAR-15:** record-class retention schedule — remains unresolved.
- **OAR-16:** reconciliation frequency, evidence, tolerances and sign-off — remains open.
- **Dispute authority:** follow the already recorded Owner decision and preserve review history; do not create a new role.
- **RLS/security design:** enforce Group isolation and server-side authorization in the later technical design; this policy draft does not implement access controls.
- This policy does not authorize bank/UPI API integration, automated payment confirmation, production data access, schema changes or code.

## 12. Acceptance criteria

The H8 policy can be submitted for formal adoption only when:
1. Each required evidence field and submission step is explicit.
2. Group Admin review responsibilities and boundaries are explicit.
3. UTR/reference treatment is explicitly decided by the Owner.
4. Verification outcomes and reason codes are defined.
5. Exception, dispute and reconciliation boundaries are defined.
6. Audit and evidence access requirements are explicit.
7. H5, H20 and OAR-16 dependencies are clearly referenced without being silently resolved.
8. Owner approval is recorded and CP-020/034/035/036 are mapped to the approved policy through the controlled RTM update process.

---

**End of draft — v0.1. NOT APPROVED.**


## 13. Decision update — 31 December 2026

H8-OD-01 Option B has been recorded as an Owner Decision in `docs/owner-decisions/H8-OD-01-UTR-REFERENCE-OPTIONAL.md`. The policy remains a draft and is not fully approved. Only the UTR/reference treatment is resolved; all other open H8 policy questions and dependencies remain open.


## 14. Decision update — H8-OD-02 — 31 December 2026

Option A is recorded in `docs/owner-decisions/H8-OD-02-ROUTINE-VERIFICATION-AUTHORITY.md`. The assigned Group Admin verifies routine manual UPI claims for the assigned Group. Claims involving a Group Admin conflict of interest are referred to the Platform Owner for independent review. Verification remains separate from financial posting; H5 is not resolved by this decision. The complete H8 policy remains a draft and is not approved.
