# SAMRUDDHI — H8 Closure Dependency Review and Next-Work Register

**Document ID:** SAM-H8-DEP-REV-001  
**Version:** 0.1  
**Date:** 31 December 2026  
**Status:** DOCUMENTATION REVIEW — FOR OWNER / TECHNICAL REVIEW  
**Scope:** H8 manual UPI evidence policy and its dependencies on H5, H18, H20 and OAR-16  
**Implementation Authorization:** No implementation, schema, RLS, API, production or live financial-data change is authorized by this review.

## 1. Purpose

This review consolidates the five recorded H8 Owner Decisions and identifies the remaining policy and technical dependencies that must be resolved before the Manual UPI Evidence and Admin Verification Policy can be formally approved and H8 can be considered for closure.

This is a documentation and dependency assessment. It does not amend FTA v1.4, approve a new financial rule, close any finding, or authorize implementation.

## 2. H8 Owner Decision status

| Decision | Recorded selection | Current effect |
|---|---|---|
| H8-OD-01 | Option B | UTR/reference optional when visible; not mandatory when unavailable |
| H8-OD-02 | Option A | Assigned Group Admin verifies routine claims; conflict-of-interest cases go to Platform Owner; verification is separate from posting |
| H8-OD-03 | Option A | Defined high-risk and unresolved exceptions escalate to Platform Owner |
| H8-OD-04 | Option A | Up to two resubmissions within seven calendar days |
| H8-OD-05 | Option A | Monthly Group-wise reconciliation prepared by Group Admin and independently signed off by Platform Owner |

All five decisions are separately recorded under `docs/owner-decisions/`. The H8 policy draft v0.1 has been updated to reflect them. This does not constitute formal approval of the complete policy.

## 3. H5 — Posting boundary and journal mechanics

### 3.1 Verified source position

The available SAM-H5-OJS-001 v0.5 review draft identifies the following principles:

- Operational financial effects and the required durable journal-processing Outbox event are committed within the applicable atomic transaction.
- Journal processing is a distinct lifecycle; operational commit does not itself establish journal approval or posting.
- APPROVED and POSTED are distinct outcomes.
- Maker–Checker separation applies where required; a journal creator must not approve their own journal.
- Original financial/journal records must not be silently overwritten or deleted; corrections and reversals require traceable links.
- The final workflow-specific completion, rejection, correction, reversal, retry and recovery consequences remain open.

The same source classifies companion drafts SAM-H5-DDS-001, SAM-IDEM-DS-001 and SAM-CONC-DS-001 as unverified companion drafts, not governing references. They must not be relied upon as verified authority unless separately supplied and checked.

### 3.2 H5 work still required

| Work item | Required resolution | Status |
|---|---|---|
| OJS-01 | Workflow-specific operational completion and rejection consequences, including journal rejection after operational commit | OPEN |
| OJS-02 | Maker–Checker applicability and journal approval boundary | OPEN |
| OJS-03 | Journal header and line structure | OPEN |
| OJS-04 | Final CoA, Debit/Credit mapping and balancing rules | OPEN |
| OJS-05 | Transaction Date versus Posting Date and delayed posting treatment | OPEN |
| OJS-06 | Journal numbering and uniqueness | OPEN |
| OJS-07 | Final journal status and transition catalogue | OPEN |
| OJS-08 | Failed, pending, rejected, retry and recovery treatment | OPEN |
| OJS-11 | Operational-to-journal reconciliation and escalation design | OPEN |

**H8 boundary:** A manual UPI evidence claim marked Verified is not itself a receipt, journal approval, journal posting, or collected-balance update. H8 must hand off to the separately approved H5 boundary. H8-OD-05 monthly reconciliation sign-off does not close OJS-11 or OAR-16.

## 4. H18 — Canonical timestamp and timezone

### 4.1 Verified source position

F11 v1.1 confirms that the adopted requirement retains both Transaction Date and system Entry Timestamp. It distinguishes these from Posting Date and other lifecycle timestamps.

The following remain unresolved in F11:
- canonical timestamp representation;
- storage timezone convention;
- user-facing display timezone convention;
- conversion rules;
- required precision;
- ordering when timestamps are identical;
- preservation of original event chronology across retries, delays, corrections and reversals;
- relationship to period locking and Posting Date.

F11 explicitly does not select UTC, Asia/Kolkata or another timezone, and does not approve a database field type or precision.

### 4.2 H18 work still required

Prepare a separate technical decision/design paper covering:
1. canonical storage representation and timezone;
2. display timezone and conversion rules;
3. timestamp precision;
4. authoritative timestamp capture points;
5. event ordering for equal timestamps and concurrent workers;
6. retry/delay/correction chronology preservation;
7. Transaction Date and Posting Date separation;
8. period-lock and reconciliation interaction.

No timezone or database representation is selected by this review.

## 5. H20 / OAR-15 — Record-class retention schedule

### 5.1 Verified position

The current H8 policy draft refers to H20/OAR-15 and intentionally does not set an evidence-retention duration. The project baseline records an eight-year general financial-record retention direction, but the category-specific retention schedule remains pending.

The source search performed for this review did not locate a complete governing H20 record-class schedule. Therefore, no category-specific retention period, deletion rule, legal-hold rule or evidence-retention exception is invented here.

### 5.2 Required source and policy work

Locate and verify the governing H20/OAR-15 source and any existing Owner decisions. Then prepare a category matrix that separately addresses, at minimum:
- operational financial transaction records;
- accounting journals and supporting records;
- Member-submitted UPI evidence and attachments;
- verification, rejection, clarification and escalation history;
- reconciliation reports and supporting bank/UPI evidence;
- audit/access logs;
- notification and delivery evidence;
- backups and archived copies.

For each category, the Owner review must identify the retention trigger, duration, legal/investigation hold, access and retrieval rules, disposal authority, and whether immutable/audit-linked history must be retained. These are required questions, not decisions made by this document.

## 6. OAR-16 — Reconciliation controls

### 6.1 H8-OD-05 effect

H8-OD-05 establishes a monthly Group-wise reconciliation cadence, with the assigned Group Admin preparing the reconciliation and the Platform Owner independently signing off.

### 6.2 Still open under OAR-16

H8-OD-05 expressly does not decide:
- detailed evidence standards and authoritative receiving-side source;
- matching keys and matching methodology;
- tolerances or materiality thresholds;
- unmatched-item ageing and escalation deadlines;
- correction/reversal treatment;
- sign-off evidence and rejection/return workflow;
- reporting and audit retention;
- reconciliation of operational transactions against journal states and posted journals.

OAR-16 therefore remains OPEN. The monthly cadence and role assignment must be carried into the OAR-16 detailed design without marking OAR-16 closed.

## 7. Consolidated readiness assessment

| Area | Current assessment | Next required action |
|---|---|---|
| H8-OD-01 to H8-OD-05 | Owner decisions recorded | Maintain traceability |
| H8 policy v0.1 | Updated draft; not approved | Editorial/consistency review, then submit for formal Owner approval after dependencies are addressed |
| H5 | Detailed posting/journal design open | Resolve OJS-01 to OJS-08 and relevant OJS-11 boundary |
| H18 | Technical design open | Prepare separate timestamp/timezone design paper |
| H20 / OAR-15 | Category-specific retention schedule not located/verified | Locate governing source; then prepare retention matrix |
| OAR-16 | Open | Prepare detailed reconciliation controls using H8-OD-05 as policy input |
| Gate 1 / FIND-07 | No status change | Do not claim closure from this review |

## 8. Recommended sequence

1. **Source recovery:** Locate the authoritative H20/OAR-15 schedule and current OAR-16 source text; verify exact versions and authority.
2. **H5 review:** Use the verified OJS v0.5 and F09–F11 papers to create a structured open-item disposition register; do not invent missing posting rules.
3. **H18 design:** Prepare a separate technical design paper with explicit alternatives and implications; leave timezone choice for Owner decision.
4. **OAR-16 design:** Draft detailed monthly reconciliation controls, evidence, matching, tolerances, ageing, escalation and sign-off.
5. **H20 schedule:** Prepare a category-specific retention matrix only after source recovery and applicable professional/legal review.
6. **H8 policy consistency review:** Update cross-references and confirm the policy does not contradict H5/H18/H20/OAR-16.
7. **Formal adoption:** Present the complete H8 policy for explicit Owner approval only when the dependencies and acceptance criteria are satisfied.

## 9. Governance and authorization boundary

This review:
- records no new Owner Decision;
- does not change CP, RTM, OAR, OR-CA, FIND-07 or Gate 1 statuses;
- does not adopt H5, H18, H20 or OAR-16 designs;
- does not authorize schema, SQL, migrations, RLS, API, Edge Functions, code, test execution, deployment or production activity;
- does not modify or insert anything into the sealed FIND-07 v0.8 archive;
- does not treat unverified companion drafts as governing authority.

---

**End of H8 Closure Dependency Review v0.1**
