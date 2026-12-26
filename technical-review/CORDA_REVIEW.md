# R3 Corda Technical Review

## Review status

INITIAL Corda 5.2 DOCUMENTATION REVIEW COMPLETE — checked 2026-12-24. No Corda source-code or runtime test was completed in this pass.

## Version boundary

This review is specifically about **Corda 5.2** documentation. The first-pass GitHub metadata recorded `corda/corda-runtime-os` default branch `release/os/5.3`; that branch is not used as implementation evidence for these 5.2 findings. Corda 4.15 is a separate codebase/version and is not mixed into this review.

## Verified observations

- **F-006 — Non-validating notary protocol:** the notary checks input uniqueness and signs. Virtual nodes resolve the backchain to issuance to verify state provenance and can see the history of tokens they receive. The same protocol's privacy table shows that the notary itself receives a narrower set of fields (for example, input references and output count) while commands/signers and signatures are hidden.
- **F-007 — Transaction Privacy Enhancements:** the contract-verifying notary processes full transaction content. Participants can receive filtered transactions with Merkle proofs that reveal relevant output states and notary metadata. This increases privacy between participants but shifts trust and visibility to the notary operator.
- **F-008 — Atomicity:** a Corda 5.2 UTXO transaction is documented as atomic: all proposed changes are accepted or none are. The docs also permit multiple financial-instrument states (for example cash and bonds) in one transaction.
- **F-017 — Tutorial DvP flow:** the official Corda 5.2 CorDapp tutorial includes a voucher-for-apples scenario. The RedeemApplesFlow builds one redemption transaction with the AppleStamp voucher and BasketOfApples as inputs, an updated basket owned by the buyer as output, an AppleCommands.Redeem command, and both issuer and buyer as signatories. It initiates a counterparty session and calls finalize; the responder receives, verifies, signs and records the finality. The contract requires exactly two inputs—one voucher and one basket—and checks that the voucher issuer matches the farm. Voucher issuance and basket preparation occur in separate earlier transactions.

## Evidence and provenance

- `S-COR-002`: Transaction Privacy Enhancements, Corda 5.2.
- `S-COR-003`: Non-Validating Notary Protocol, Corda 5.2.
- `S-COR-004`: Notaries, Corda 5.2.
- `S-COR-005`: Transactions, Corda 5.2.
- `S-COR-006`: Write Flows, Corda 5.2 CorDapp tutorial.
- `S-COR-007`: Write Contracts, Corda 5.2 CorDapp tutorial.
- `S-COR-008`: Building Your First CorDapp, Corda 5.2.

The official R3 documentation pages were reviewed in the browser. Direct `curl` downloads from Codespaces returned HTTP 403; this was a documentation-fetch restriction, not evidence that the pages or features are unavailable.

## Interpretation boundaries

1. Distinguish notary visibility from virtual-node backchain visibility. They are not the same recipient or disclosure surface.
2. Privacy depends on the selected notary protocol. Do not combine non-validating and contract-verifying models into one description.
3. The documented AppleStamp/BasketOfApples tutorial demonstrates a sample redemption transaction, not production tokenized cash-versus-security DvP or an institutional deployment.
4. The exact deployed notary protocol, application flow, and bank-role topology remain unverified.

## Remaining verification scope

- Map buyer, seller, notary and other participant visibility in the same tutorial DvP flow; the tutorial selects a notary and finalizes a transaction but does not identify whether the network uses a validating or non-validating notary protocol.
- Verify a financial-instrument application that exchanges tokenized cash/deposit against a tokenized asset; the apple voucher example is only a tutorial analogue.
- Establish the tutorial's failure/rollback path and whether it is application-managed or protocol-level.


## Title-answer investigation update — 2026-12-26

- **F-045:** DvP can use selected asset/payment inputs and recipient/change outputs; counterparty sees the transaction it signs. Non-validating notary checks uniqueness while participants resolve backchain. TPE/contract-verifying notary limits participant predecessor visibility through filtered transactions/Merkle proofs but gives notary full content (S-COR-010/011).
- **Notary protocol remains unknown:** AppleStamp/BasketOfApples selects the sole notary service via NotaryLookup but does not identify its CPB/protocol (F-038).
- **F-046:** ledger repair recovers a node that failed to persist already notarised/finalised data; it is not reversal of committed transactions. R3 lists Corda 5.2 end of support at end-April 2026 (S-COR-012).

Remaining: financial-instrument cash/security CorDapp, named-network CPB/protocol, full failure traces.
