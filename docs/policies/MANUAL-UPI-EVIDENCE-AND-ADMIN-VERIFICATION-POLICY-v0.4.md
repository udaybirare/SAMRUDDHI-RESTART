# SAMRUDDHI — Manual UPI Evidence and Admin Verification Policy

**Document ID:** SAM-POL-PAY-001  
**Version:** 0.4  
**Date:** 31 December 2026  
**Status:** DRAFT FOR OWNER REVIEW — NOT APPROVED  
**Supersedes for review purposes:** v0.3 (preserved unchanged)  
**Related requirements:** CP-020 / REQ-08-041; CP-034 / REQ-03-057; CP-035 / REQ-04-029; CP-036 / REQ-06-015  
**Governing direction:** FTA v1.4, H8; OR-CA-06  
**Implementation:** NOT AUTHORIZED BY THIS DRAFT

## 1. Purpose

Define the manual UPI evidence-submission, Group Admin verification, reconciliation and exception-handling policy required by H8.

This version makes two status-label corrections identified by the H8 v0.2 consistency review: it labels the H8-OD-02 applicable reason/note and audit-history requirement, and the H8-OD-05 required reconciliation record fields, as recorded Owner Decisions. It is an editorial revision only, not a new Owner Decision, policy approval, or implementation authorization.

The current planned UPI collection arrangement is manual UPI ID and QR code, with the Member paying through their own UPI application. This policy does not assume an automated UTR/reference workflow.

## 2. Confirmed baseline and decision status

### 2.1 Confirmed baseline

1. Manual UPI ID and QR code are the current planned UPI collection arrangement.
2. The Member pays using their own UPI application.
3. Evidence submission and Admin verification details are specified under H8.
4. No mandatory UTR/reference workflow is assumed.
5. An unverified payment claim must not be treated as a confirmed collection.

### 2.2 Recorded Owner Decisions

H8-OD-01 through H8-OD-05 are recorded Owner Decisions. Their specific effects are incorporated in this draft and identified at the relevant sections. The decisions resolve only their stated questions; they do not approve this complete policy or authorize implementation.

### 2.3 Status labels used in this document

- **OWNER DECISION RECORDED:** a rule selected and recorded by the Project Owner in the cited decision record.
- **PROPOSED — NOT APPROVED:** a policy or operational detail included for review but not separately approved as an Owner Decision.
- **OPEN DEPENDENCY:** a matter that remains for its own controlled policy or technical process.

## 3. Roles and responsibility boundaries

The application retains exactly the three approved application roles. This policy does not create additional roles.

| Role | Responsibility in this policy | Boundary |
|---|---|---|
| Group Member | Submit a payment claim and evidence for their own payment; respond to clarification | Cannot verify their own claim or post a financial receipt |
| Group Admin | Verify routine claims for the assigned Group; prepare monthly Group reconciliation | Must refer own-claim, beneficiary and conflict-of-interest cases; verification is not financial posting |
| Platform Owner | Independently review referred exceptions and conflict cases; review/sign off monthly reconciliation | Must preserve evidence, reasons and audit history; does not bypass posting controls |

**H8-OD-02 — OWNER DECISION RECORDED (Option A):** The assigned Group Admin verifies routine manual UPI payment claims for that Group. If the Group Admin is the claimant, beneficiary, or has a conflict of interest, the claim must be referred to the Platform Owner for independent review. Verification is separate from financial posting; H5 remains controlling for receipt and journal posting.

**PROPOSED — NOT APPROVED:** The application should derive Group and Member identity from the authenticated session wherever possible and enforce authorization server-side. Client-supplied identity values must not be trusted as authority.

## 4. Evidence submission

### 4.1 Proposed submission fields — NOT APPROVED

The Member payment-claim form is proposed to request:

- Group and Member identity (derived from the authenticated session wherever possible);
- related obligation or payment request, where one exists;
- amount paid;
- payment date and approximate time;
- payment channel: manual UPI ID or QR;
- payer display name, if available;
- payee/beneficiary display information shown by the payment application, where available;
- evidence attachment, such as a payment confirmation image or receipt; and
- optional note.

Do not request or store UPI PIN, OTP, passwords, full banking credentials, or other authentication secrets.

### 4.2 UTR/reference number

**H8-OD-01 — OWNER DECISION RECORDED (Option B):** UTR/reference is optional when visible in the Member's payment confirmation. It is not mandatory when it is not visible or is not provided by the payment application. Absence of a reference alone must not automatically cause rejection; the other evidence and controls must still be reviewed.

## 5. Verification workflow

1. Member submits a payment claim and evidence.
2. **PROPOSED — NOT APPROVED:** The system records the claim as **Submitted — Unverified**. Uploading evidence alone must not increase collected-payment totals or create a final financial posting.
3. The assigned Group Admin reviews the submitted fields and evidence against expected payment details and available receiving-side records. A Group Admin conflict-of-interest case is referred to the Platform Owner under H8-OD-02.
4. For a routine claim, the Group Admin records one outcome:
   - **Verified** — evidence sufficiently matches the payment and receiving-side information;
   - **Rejected** — evidence does not support the claim; or
   - **Needs clarification** — evidence is incomplete or ambiguous.
5. **H8-OD-02 — OWNER DECISION RECORDED:** The Group Admin records the applicable reason/note and audit history with the verification outcome. **PROPOSED — NOT APPROVED:** A standardized reason-code catalogue may be considered separately; no mandatory reason-code taxonomy is established by H8-OD-02. The Member cannot verify their own claim.
6. Where clarification is requested, the Member may provide additional or corrected evidence in accordance with the recorded H8-OD-04 decision in §6.
7. A verified claim proceeds only to the separately controlled payment-posting process. Verification and accounting posting remain distinct events unless H5 explicitly designs and approves a controlled atomic boundary.

A Group Admin's **Verified** outcome is not itself a final receipt, journal posting, or ledger posting. The precise posting boundary, journal creation and failure handling remain subject to H5. This draft does not define journal mechanics.

## 6. Member evidence resubmission and incomplete-evidence closure

**H8-OD-04 — OWNER DECISION RECORDED (Option A):** Up to two resubmissions are permitted within seven calendar days, in addition to the original submission.

1. When evidence is incomplete or ambiguous, the reviewer may set the claim to **Needs clarification** and state what additional information is required.
2. The Member may submit additional or corrected evidence up to **two times** within **seven calendar days** of the clarification request.
3. The seven-calendar-day period begins when the clarification request is issued to the Member through the application's recorded notification channel.
4. Each resubmission must be retained as a separate auditable event/version. Earlier evidence must not be silently overwritten or deleted.
5. The system design must retain the clarification-request timestamp, notification event, response timestamps, evidence versions and any closure reason.
6. If no adequate response is received within the seven-calendar-day period, the claim may be closed as **Closed — Incomplete Evidence**, with a reason and audit record. This closure is not a finding that the payment was fraudulent.
7. A later attempt may be submitted as a new claim or handled through an appeal/review route, with a reference to the closed claim to support duplicate checking.
8. Suspected fraud, mismatch, duplicate, conflict-of-interest, disputed rejection, or any other H8-OD-03 escalation trigger must still be referred to the Platform Owner. Resubmission does not remove an escalation requirement.

**OPEN DEPENDENCY:** This decision does not define notification delivery guarantees or technical clock/time-zone mechanics; H18 remains applicable.

## 7. Duplicate, mismatch and exception handling

### 7.1 Proposed review checks — NOT APPROVED

Before verification, the reviewer should check for:

- the same evidence image or reference submitted more than once;
- amount mismatch;
- date mismatch;
- wrong receiving account or beneficiary;
- evidence already associated with another Member, Group or obligation; and
- missing or unreadable confirmation.

A possible duplicate should be held for review, not automatically treated as a second payment. Automated duplicate detection may assist but should not be the sole basis for rejection.

### 7.2 Exception escalation

**H8-OD-03 — OWNER DECISION RECORDED (Option A):** The assigned Group Admin must refer the claim to the Platform Owner for independent review when any of the following applies:

- suspected duplicate payment or evidence reuse;
- amount mismatch or beneficiary / receiving-account mismatch;
- receiving-side confirmation is unavailable and the claim cannot be reliably verified;
- the Member disputes a rejection or unresolved verification outcome;
- the Group Admin is the claimant, beneficiary, or otherwise has a conflict of interest;
- evidence appears suspicious, altered, inconsistent, or raises a reasonable fraud concern; or
- the claim remains unresolved after the permitted clarification/resubmission process.

Until resolution, the claim remains unverified and must not be treated as a confirmed collection. Referral is not automatic rejection or acceptance. The Platform Owner review outcome and reasons must be recorded in the audit history.

## 8. Audit and evidence handling

**PROPOSED — NOT APPROVED:** The audit record should include:

- claim ID and related Group/Member/obligation identifiers;
- submitted amount, payment date/time and channel;
- evidence file identifier, upload timestamp, file hash and access history;
- reviewer identity and role;
- verification outcome, reason code and reviewer note;
- each status transition with timestamp;
- clarification requests and Member responses;
- escalation and resolution references; and
- links to any resulting receipt/posting record.

Evidence should be access-controlled and available only to roles with a legitimate operational or audit need. Evidence should not be silently overwritten; replacement evidence should create a new version or attachment event while retaining history.

**OPEN DEPENDENCY — H20/OAR-15:** Retention must follow the approved record-class retention schedule. This draft does not set a retention duration.

## 9. Monthly reconciliation

**H8-OD-05 — OWNER DECISION RECORDED (Option A):** Reconciliation is performed monthly for each Group. The assigned Group Admin prepares the monthly reconciliation, comparing manual UPI claims and verification outcomes with available receiving-side bank/UPI records and the Group payment register. The Platform Owner independently reviews and records monthly sign-off or returns the reconciliation for correction/clarification. Unmatched items and differences remain visible until resolved. Sign-off does not itself create, approve, or alter a receipt, ledger entry, journal, or financial posting.

**H8-OD-05 — OWNER DECISION RECORDED:** The reconciliation record must identify the period, preparation date, preparer, matched items/totals, unmatched items/totals, identified differences and follow-up status. These are the fields expressly required by H8-OD-05. Any additional report fields beyond this list remain **PROPOSED — NOT APPROVED** unless separately approved.

**OPEN DEPENDENCY — OAR-16 / H5:** Detailed evidence standards, matching keys, tolerances, unmatched ageing/escalation, corrections, sign-off evidence and operational-to-journal reconciliation remain open. Monthly sign-off does not resolve those details.

## 10. Owner Decision register

| Decision ID | Selected option | Recorded decision | Status |
|---|---|---|---|
| H8-OD-01 | B | UTR/reference optional when visible; not mandatory when unavailable | OWNER DECISION RECORDED |
| H8-OD-02 | A | Assigned Group Admin verifies routine claims; conflict-of-interest cases go to Platform Owner; verification is separate from posting | OWNER DECISION RECORDED |
| H8-OD-03 | A | Defined high-risk and unresolved exceptions escalate to Platform Owner | OWNER DECISION RECORDED |
| H8-OD-04 | A | Up to two resubmissions in addition to original, within seven calendar days from recorded notification issuance; separate evidence versions/events; incomplete-evidence closure is not a fraud finding | OWNER DECISION RECORDED |
| H8-OD-05 | A | Monthly Group-wise reconciliation prepared by Group Admin and independently signed off by Platform Owner | OWNER DECISION RECORDED |

The five decisions clarify only their listed questions. They do not by themselves approve the complete policy, close H8, change CP/RTM status, or authorize implementation.

## 11. Dependencies and exclusions

- **H5:** financial posting boundary and journal mechanics — remains separate and unresolved.
- **H18:** canonical timestamp, time-zone and notification timing mechanics — detailed design remains open.
- **H20 / OAR-15:** record-class retention schedule — remains unresolved.
- **OAR-16:** detailed reconciliation evidence, matching, tolerances, exception handling and sign-off controls — remains open.
- Group isolation and server-side authorization require later technical design; this policy draft does not implement access controls.
- This policy does not authorize bank/UPI API integration, automated payment confirmation, production data access, schema changes, database migrations, RLS, API/Edge Function changes, code, or production operations.
- No additional application role is created by this policy.

## 12. Review readiness and acceptance criteria

This v0.4 is submitted as a consolidated editorial review draft only. It is **not approved**. Before formal adoption and any later implementation, the following must be addressed through their own controlled processes:

1. Evidence fields and submission steps are reviewed.
2. Group Admin routine verification, conflict-of-interest boundaries and Platform Owner escalation are reviewed.
3. UTR/reference treatment is represented as recorded.
4. Verification outcomes, reason handling and H8-OD-04 resubmission/closure rules are represented accurately.
5. Monthly reconciliation preparation and sign-off responsibilities are represented; OAR-16 detailed controls remain open.
6. Audit, evidence access and retention dependencies are addressed; H20/OAR-15 remains open.
7. H5 posting boundary/journal mechanics and H18 timestamp/time-zone design are resolved separately.
8. Owner approval of the complete policy and controlled CP/RTM mapping are completed before implementation.

---

**End of policy draft — v0.3. DRAFT FOR OWNER REVIEW — NOT APPROVED.**
