# Open Questions

This file tracks unresolved questions. Do not convert an open question into a factual claim without evidence.

## Cross-project

- [ ] Define precisely what “balances” means in the scenario: total bank balance sheet, account balance, token balance, or unrelated positions.
- [ ] Establish which transaction details each counterparty must see to validate and settle the trade.
- [ ] Compare the operator and infrastructure trust assumptions across all three architectures.
- [ ] Distinguish technical privacy from legal, contractual, and governance controls.
- [ ] Verify the failure and rollback behavior of each DvP flow.

## Canton Network

- [ ] Verify the precise visibility model for buyer, seller, asset issuer/registrar, payment provider, synchronizer, and any observers.
- [ ] Verify the DvP flow and atomicity from current primary documentation or code.
- [ ] Establish what the synchronizer can and cannot observe.
- [ ] Record any assumptions or limitations around transaction metadata and participant identity.

## R3 Corda

- [ ] Verify the exact data-sharing model for the selected Corda version.
- [ ] Verify the roles and visibility of the buyer, seller, participants, and notary.
- [ ] Establish how transaction resolution/backchain sharing affects historical data visibility.
- [ ] Verify the DvP flow and notary behavior from versioned documentation or code.

## Rayls

- [ ] Identify the exact Enygma Sovereign and private DvP components relevant to the scenario.
- [ ] Trace the DvP contract and settlement flow in the official repository.
- [ ] Verify the current supported token standards and asset/payment combinations.
- [ ] Verify what is visible on the Hub, to counterparties, and to the Private Network operator.
- [ ] Verify current auditor capabilities; do not assume DvP-specific auditor support.
- [ ] Determine whether a reproducible testnet transaction can be executed and what it would prove.
- [ ] Record the distinction between Enygma Sovereign and Enygma Public testnet pilot.

## Closure rule

Close a question only when the supporting evidence is recorded in FINDINGS_REGISTER.csv and SOURCE_REGISTER.csv. If evidence cannot be obtained, retain the item as UNKNOWN and disclose the limitation in the article.
