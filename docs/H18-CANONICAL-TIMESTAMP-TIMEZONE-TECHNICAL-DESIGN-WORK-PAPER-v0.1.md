# H18 — Canonical Timestamp and Timezone Technical Design Work Paper v0.1

**Date:** 31 December 2026  
**Status:** WORKING DESIGN — NOT APPROVED; H18 remains OPEN  
**Related Owner decision:** Q6 / H18, Option A, recorded in `docs/owner-decisions/CONSOLIDATED-OWNER-DECISIONS-Q1-Q6-2026-12-31.md`

## 1. Purpose and authority

This work paper translates the Owner's Q6 direction into a technical design review checklist. It is not an approved technical specification and does not close H18.

The adopted direction is:
- Canonical system timestamp storage: UTC.
- India-facing display: Asia/Kolkata (IST).
- Transaction Date: a separate business-date value, not a substitute for the canonical system timestamp.

No database representation, timestamp precision, event-ordering rule, capture-point inventory, or correction/period-lock behavior is approved by Q6.

## 2. Confirmed direction versus unresolved design

| Topic | Current position | Status |
|---|---|---|
| Canonical system timestamp | Store in UTC | Owner decision recorded |
| India-facing display | Render using Asia/Kolkata | Owner decision recorded |
| Transaction Date | Keep as a separate business-date value | Owner decision recorded |
| Timestamp precision | Not selected | OPEN |
| Database type / representation | Not selected | OPEN |
| Capture points | Full event inventory not approved | OPEN |
| Event ordering | Tie-break and ordering semantics not selected | OPEN |
| Delayed/offline processing | Handling and chronology not selected | OPEN |
| Retries / duplicate events | Timestamp semantics not selected | OPEN |
| Period lock and corrections | Interaction with H17 not designed | OPEN |
| Historical data migration | No migration approach approved | OPEN |

## 3. Design questions requiring resolution

### H18-DQ-01 — Precision
Specify the required precision and consistency across API contracts, application runtime, database columns, event payloads, logs, exports, and audit records. Do not assume precision from a framework or database default.

### H18-DQ-02 — Database representation
Evaluate an unambiguous UTC-capable representation and document serialization, parsing, validation, and round-trip behavior. The final database type and schema remain unselected.

### H18-DQ-03 — Timestamp capture points
Inventory which events require a system timestamp, including request receipt, authorization/approval, financial effect, durable event/outbox creation, journal processing, reconciliation, correction, and audit activity. This list is a design-review checklist, not an assertion that every listed event needs a separate persisted timestamp.

### H18-DQ-04 — Event ordering
Define whether ordering is based on timestamps, sequence/version identifiers, database commit order, or a combination. Define tie handling and clock-skew considerations. UTC timestamps alone must not be assumed to establish a total order.

### H18-DQ-05 — Delayed and offline processing
Specify how original business date, client-captured time (if any), server receipt time, and processing time are distinguished. No client-provided timestamp may silently replace the authoritative server timestamp. Any use of client time requires a separately approved purpose and trust model.

### H18-DQ-06 — Retries and duplicate processing
Specify whether a retry retains the original event timestamp, receives a new processing timestamp, or records both. Align this with idempotency and durable event handling; do not treat a timestamp as a duplicate-prevention key.

### H18-DQ-07 — Period lock and correction chronology
Define how original transaction date, original system timestamp, correction request time, approval time, reversal/replacement posting time, and period-lock state are represented. This must be reconciled with H17 and H5 before financial implementation.

### H18-DQ-08 — Display and export
Define the Asia/Kolkata display convention for user interfaces, notifications, reports, downloads, and audit views. Preserve canonical UTC values in machine interfaces where required by the eventual API contract. Date-only business values must not shift because of timezone conversion.

### H18-DQ-09 — Historical records
Determine how existing records with missing, local, ambiguous, or mixed timezone values are handled. Do not silently convert or rewrite existing/live financial data. Any migration or correction requires a separately reviewed and authorized plan.

## 4. Proposed verification scenarios (not test authorization)

The eventual design should be reviewable against at least these scenarios:
1. UTC timestamp round-trips without unintended value change.
2. Asia/Kolkata display is deterministic for the same canonical instant.
3. Transaction Date remains unchanged across timezone display conversion.
4. Events near an India calendar-date boundary display the correct local date while retaining the same UTC instant.
5. Two events with equal timestamps have a deterministic ordering rule, once approved.
6. Delayed processing preserves distinct business date and server processing chronology.
7. Retry behavior preserves the approved relationship between original event and processing timestamps.
8. Corrections after period lock preserve original and corrective chronology and approval evidence.
9. Exports and audit views do not mislabel UTC values as IST or vice versa.
10. Historical ambiguous values are flagged or handled only under an approved migration policy.

These are design verification scenarios only. No test cases have been executed or authorized by this work paper.

## 5. Dependencies and boundaries

- **H17:** period lock, reopening, and correction mechanics remain open.
- **H5 / OJS:** operational posting, durable event, and journal synchronization boundaries remain open.
- **H8:** evidence and verification workflow must preserve event chronology; this work paper does not change H8 policy status.
- **OAR-19:** audit immutability and timestamp detail remains open.
- **API and database design:** no schema, migration, API, RLS, Edge Function, or application changes are authorized by this work paper.

## 6. Required review outputs before H18 closure

1. Approved timestamp field/event inventory.
2. Approved precision and database representation.
3. Approved capture-point and event-ordering rules.
4. Approved delayed-processing and retry semantics.
5. Approved period-lock/correction chronology aligned with H17 and H5.
6. Approved UI/report/export timezone conventions.
7. Historical-data handling decision, if applicable.
8. Traceability from the above decisions to requirements and verification evidence.

## 7. Governance statement

This document is a working design artifact only. It does not approve implementation, test execution, production deployment, paid infrastructure, changes to existing/live financial data, or financial operations. H18 remains OPEN until its detailed design and required evidence are reviewed and formally accepted through the applicable governance process.
