# H5 WF-02 — Other Savings Contribution Channels: Source Recovery and Design Readiness — v0.1

**Date:** 31 December 2026  
**Status:** SOURCE-RECOVERY WORKING PAPER — NOT APPROVED; H5 remains OPEN  
**Implementation authorization:** NOT AUTHORIZED  
**Owner adoption:** NOT REQUESTED

## 1. Purpose

WF-02 covers savings contributions through channels other than the manual UPI evidence-claim process in WF-01. The currently verified source set does not establish a complete channel inventory or channel-specific authoritative confirmation and posting events. This paper records the gap and prevents WF-01 rules from being generalized to other channels.

## 2. What is known and what is not

Known governing invariants:
- Exactly three application roles: Platform Owner, Group Admin and Group Member.
- Group Admin scope is limited to assigned Group(s).
- No person may approve their own initiated Financial Request.
- Operational financial effects and journal processing are separate lifecycles.
- Where applicable, Outbox event is durable atomically with the operational effect; it does not approve or post a journal.
- UTC timestamp storage, Asia/Kolkata display and separate Transaction Date; H18 details remain OPEN.

Not established by the reviewed source material:
- Supported non-manual-UPI channels.
- Whether each channel is cash, bank transfer, cheque, payment gateway, direct bank/UPI integration or another method.
- Authoritative receiving-side confirmation source for each channel.
- Who initiates, verifies, approves or executes each channel-specific event.
- Channel-specific evidence and exception rules.
- Operational commit point and Outbox event identity.
- Duplicate/replay, reversal, refund and reconciliation behavior.
- Journal recognition and posting trigger.

The above channel examples are questions only, not a claim that SAMRUDDHI supports them.

## 3. Why WF-01 cannot be copied

H8-OD-01 through OD-05 address manual UPI evidence claims and monthly UPI reconciliation. UTR/reference optionality, resubmission limits, manual evidence verification and UPI exception categories must not be automatically applied to a different payment channel. Each channel needs its own source-backed confirmation and failure model.

## 4. Required source recovery

Before detailed design, recover and verify canonical requirements or Owner-approved policy for:
1. Exact list of supported contribution channels.
2. Member initiation and payment instruction for each channel.
3. Authoritative confirmation evidence and who controls it.
4. Verification/approval responsibility within the three-role model.
5. Handling of pending, failed, reversed, partial and duplicate payments.
6. Whether channel integration is manual or automated.
7. Business date and timestamp semantics.
8. Existing accounting and reconciliation requirements.

Do not reconstruct missing documents or infer channels from common industry practice.

## 5. Design questions after source recovery

For each verified channel, define:
- Request/evidence intake and validation.
- Independent review/approval where required.
- Authoritative payment-confirmation event.
- Exact operational financial commit point.
- Outbox atomicity and event identity where applicable.
- Idempotency key, uniqueness scope and replay outcome.
- Journal draft, Maker–Checker, approval and posting boundary.
- Failure/retry/recovery and correction/reversal lineage.
- Period-lock and reconciliation interaction.

## 6. Disposition

**WF-02: NOT ESTABLISHED — SOURCE RECOVERY REQUIRED BEFORE DETAILED H5 DESIGN.** This paper does not enable any contribution channel, create a receipt, change a balance, post a journal or authorize implementation.

## 7. Governance statement

No code, database, SQL, migration, API, RLS, Edge Function, test design/execution, deployment, live financial operation, archive modification, PR merge, Gate 1 closure, FIND-07 closure or H5 closure is authorized.

**End of document.**
