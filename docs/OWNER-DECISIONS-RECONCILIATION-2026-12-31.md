# Owner decision reconciliation — 31 December 2026

**Status:** Recorded in this repository as a decision-reconciliation note. This is not a replacement for the canonical Gate 1 RTM, Closure Planning Register, CAP, or Audit records.

## Authority and scope

The Project Owner authorized documentation, design, development, testing, and implementation (Option B). This authorization does not itself approve unresolved business rules, close Gate 1, approve production deployment, authorize paid infrastructure, or permit changes to existing financial data. Existing governance gates remain in force.

## Owner decisions recorded

The following selections were explicitly made by the Owner and accepted as Owner Decisions:

| Decision | Owner selection | Recorded outcome |
|---|---|---|
| CP-001 | A | Group Admin adds a later family member; approval follows CP-021. |
| CP-002 | A | Group Admin verifies a Primary Contact change; Platform Owner gives final approval. |
| CP-006 | A | Group Admin verifies the final balance for Savings Plan closure; Platform Owner approves closure. |
| CP-009 | A | An interest-formula change applies to existing loans only after explicit Owner approval of effective date and scope; no silent change to existing loans. |
| CP-011 | A | Group Admin reviews a dispute; Platform Owner decides unresolved/escalated disputes. |
| CP-016 | A | Same dispute authority as CP-011; this remains a separate requirement row. |
| CP-021 | A | Group Admin approves later family-member additions; Platform Owner handles special/exception cases; self-approval is prohibited. |
| CP-022 | A | Group Admin has routine permissions within their own Group; sensitive financial actions remain subject to separate approval limits. |
| CP-023 | A | Extra repayment follows the Member's explicit instruction. Extra principal part-payment is allocated directly to Principal; unclear instructions are held for clarification. |
| CP-024 | Previously decided | Financial year is 1 November through 31 October. |
| CP-025 | A | No separate Main Admin role. |
| CP-026 | A | No Assistant Admin role. |
| CP-027 | A | Group Admin approves Customer registration; Platform Owner handles exceptions. |
| CP-028 | A | Group Admin approves Member registration; Platform Owner handles exceptions. |
| CP-029 | A | Group Admin verifies Savings Withdrawal requests; Platform Owner gives final approval. |
| CP-030 | A | Group Admin verifies/recommends Loan Applications; Platform Owner gives final approval. |
| CP-031 | A | Transaction corrections require independent approval; self-approval is prohibited; period-locked corrections remain subject to H17. |
| CP-032 | A | Group Admin verifies Refunds; Platform Owner gives final approval. |
| CP-033 | A | Group Admin prepares/reviews Group Closure requests; Platform Owner gives final approval. |

| Q1 / J1 | A | FTA v1.4 designated governing version; prior versions treated as historical. |
| Q2 / J3-H9 | A | Conduct a separate Formal Accounting Review before any CoA adoption; CoA adoption remains a later Owner decision. |
| Q3 / OAR-17 | A | Retain exactly three application roles; accounting responsibilities are permissions/workflows within those roles. |
| Q4 / OAR-07 | A | Retain Group Admin expense approval up to ₹5,000 per Expense; above ₹5,000 requires Platform Owner approval; self-approval prohibited. |
| Q5 / OAR-18 | A | Use workflow-specific monetary thresholds; each numeric threshold requires explicit Owner approval. No new numeric amounts are set. |
| Q6 / H18 | A | Store canonical system timestamps in UTC and display to India users in Asia/Kolkata; Transaction Date remains separate. |

## Controls preserved

- The application has exactly three roles: Platform Owner, Group Admin, and Group Member.
- No person may approve a Financial Request they initiated.
- Group Admin authority is limited to their own Group.
- Unresolved financial, accounting, evidence, and technical design gates must not be guessed or bypassed.
- The decisions above do not close Gate 1 and do not establish that the canonical RTM or other governing registers have been updated. Q1 resolves the J1 version-authority question in this repository's decision record; formal cross-document version references still require controlled reconciliation. Q6 selects the timezone direction, but H18 detailed technical design remains open.

## Reconciliation still required

The canonical source package (including the full RTM v0.6, Closure Planning Register, CAP, Cross-Document Audit, and the adopted Requirements Baseline) must be available in this repository or otherwise verified in full before line-level reconciliation and versioned updates can be completed. The current repository bootstrap does not contain those canonical source files.

Next controlled work:
1. Obtain/verify the canonical source package and hashes.
2. Reconcile Q1–Q6 against the version-authority register, H18 design, OAR-07/OAR-17/OAR-18 and the relevant RTM rows.
2. Reconcile each decision above against its exact RTM and CP row, preserving distinct requirement IDs.
3. Reconcile the remaining CP-001–CP-041 dispositions, provenance conditions, independent verification findings, and Gate 1 evidence without inventing closure criteria.
4. Complete the permitted non-financial engineering foundation while keeping gated financial workflows blocked.
5. Record test and review evidence before marking any feature complete.

## Gate and release status

Gate 1 remains OPEN. IV-01, IV-02, and G1-S1-02 remain open unless and until their required evidence and Owner dispositions are recorded. Production deployment, paid infrastructure, and changes to existing financial data require separate explicit approval.
