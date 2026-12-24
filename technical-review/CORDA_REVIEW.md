# R3 Corda Technical Review

## Review status

INITIAL Corda 5.2 DOCUMENTATION REVIEW COMPLETE — checked 2026-12-24. No Corda source-code or runtime test was completed in this pass.

## Version boundary

This review is specifically about **Corda 5.2** documentation. The first-pass GitHub metadata recorded `corda/corda-runtime-os` default branch `release/os/5.3`; that branch is not used as implementation evidence for these 5.2 findings. Corda 4.15 is a separate codebase/version and is not mixed into this review.

## Verified observations

- **F-006 — Non-validating notary protocol:** the notary checks input uniqueness and signs. Virtual nodes resolve the backchain to issuance to verify state provenance and can see the history of tokens they receive. The same protocol's privacy table shows that the notary itself receives a narrower set of fields (for example, input references and output count) while commands/signers and signatures are hidden.
- **F-007 — Transaction Privacy Enhancements:** the contract-verifying notary processes full transaction content. Participants can receive filtered transactions with Merkle proofs that reveal relevant output states and notary metadata. This increases privacy between participants but shifts trust and visibility to the notary operator.
- **F-008 — Atomicity:** a Corda 5.2 UTXO transaction is documented as atomic: all proposed changes are accepted or none are. The docs also permit multiple financial-instrument states (for example cash and bonds) in one transaction.

## Evidence and provenance

- `S-COR-002`: Transaction Privacy Enhancements, Corda 5.2.
- `S-COR-003`: Non-Validating Notary Protocol, Corda 5.2.
- `S-COR-004`: Notaries, Corda 5.2.
- `S-COR-005`: Transactions, Corda 5.2.

The official R3 documentation pages were reviewed in the browser. Direct `curl` downloads from Codespaces returned HTTP 403; this was a documentation-fetch restriction, not evidence that the pages or features are unavailable.

## Interpretation boundaries

1. Distinguish notary visibility from virtual-node backchain visibility. They are not the same recipient or disclosure surface.
2. Privacy depends on the selected notary protocol. Do not combine non-validating and contract-verifying models into one description.
3. Generic UTXO transaction atomicity is not proof of a complete bilateral DvP application or specific cash/asset settlement workflow.
4. The exact deployed notary protocol, application flow, and bank-role topology remain unverified.

## Remaining verification scope

- Inspect Corda 5.2 implementation and a concrete DvP flow without substituting Corda 5.3 or Corda 4 code.
- Map buyer, seller, notary and other participant visibility in the same end-to-end DvP application.
