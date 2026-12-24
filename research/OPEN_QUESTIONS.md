# Open Questions

This file tracks unresolved questions. Do not convert an open question into a factual claim without evidence. Items checked below were resolved only within the stated evidence boundary; remaining work is deliberately retained.

## Cross-project

- [ ] Define precisely what “balances” means in the scenario: total bank balance sheet, account balance, token balance, or unrelated positions.
- [ ] Establish which transaction details each counterparty must see to validate and settle the trade across all three architectures.
- [ ] Complete a like-for-like comparison of operator and infrastructure trust assumptions across all three architectures.
- [ ] Distinguish technical privacy from legal, contractual, and governance controls.
- [ ] Verify failure and rollback behavior for each project's concrete end-to-end DvP application. Rayls' documented Enygma DvP cancellation/expiry path is recorded; equivalent Canton and Corda application flows are not yet established.

## Canton Network

- [ ] Verify the precise visibility model for buyer, seller, asset issuer/registrar, payment provider, hosting validator, and any observers in a concrete institutional topology. Party-level and Synchronizer behavior are documented, but the full bank settlement mapping remains open.
- [ ] Verify a production-relevant DvP flow and atomicity from a primary application or deployment. A performance-driver DAML asset-exchange sample is verified, but is not treated as a production DvP implementation.
- [x] Establish what the Synchronizer can and cannot observe (payload versus encrypted envelope/routing metadata).
- [x] Record documented assumptions around participant/party validator visibility. The hosting validator sees its party's data.

## R3 Corda

- [x] Verify the Corda 5.2 data-sharing models for non-validating and contract-verifying notary protocols.
- [x] Verify documented notary roles and protocol-specific visibility.
- [x] Establish how transaction resolution/backchain sharing affects historical data visibility in Corda 5.2.
- [ ] Verify a concrete Corda 5.2 DvP application flow and its notary behavior. Generic UTXO transaction atomicity is not sufficient to close this question.

## Rayls

- [x] Identify the Enygma Sovereign and private DvP components relevant to the scenario.
- [x] Trace the Enygma DvP contract settlement path in the pinned official repository commit.
- [x] Verify documented supported token standards and asset/payment combinations.
- [x] Verify documented Hub, counterparty, and Private Network operator visibility.
- [x] Verify the documented DvP-specific auditor boundary: DvP-specific auditors are listed as unavailable. This does not resolve all deployment-level audit/API access questions.
- [ ] Execute a reproducible testnet transaction and record exactly what it establishes.
- [x] Record the distinction between Enygma Sovereign and Enygma Public; the latter is a separate testnet edition and must be called a testnet pilot in this research.

## Closure rule

Close a question only when supporting evidence is recorded in FINDINGS_REGISTER.csv and SOURCE_REGISTER.csv. If evidence cannot be obtained, retain the item as OPEN and disclose the limitation in the article.
