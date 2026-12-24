# Canton Network Technical Review

## Review status

INITIAL SOURCE REVIEW COMPLETE — official documentation and static DAML sample review, checked 2026-12-24. No runtime test was performed.

## Verified observations

- **F-001 — Synchronizer functions:** sequencing and mediating are separate functions. The Mediator aggregates stakeholder confirmations as part of two-phase commit.
- **F-002 — Synchronizer visibility:** the Synchronizer cannot decrypt transaction payloads, but it can see encrypted envelopes and routing/ordering metadata. Do not write that it sees nothing.
- **F-003 — Party hosting validator:** the validator hosting a party sees that party's ledger data. This is a party-scoped statement, not proof about a bank's entire legal-entity balance sheet.
- **F-004/F-005 — DAML sample:** the Canton performance-driver contains an asset-exchange example. The counterparty is an observer of the proposal and controls acceptance; the acceptance logic checks both asset owners and exercises both transfer-accept choices. The Asset and AssetTransfer templates specify their own signatory, observer and controller roles.

## Evidence and provenance

- Synchronizer documentation: `S-CAN-002`, source commit `b2faf0559f2781ec39cca9b3c4769027d5e9af08`.
- DAML Trade sample: `S-CAN-003`, same commit, `Dvp/Trade.daml:5-41`.
- DAML Asset sample: `S-CAN-004`, same commit, `Dvp/Asset.daml:5-72`.
- Official privacy documentation: `S-CAN-005`, accessed 2026-12-24.

## Interpretation boundaries

1. The Synchronizer's inability to decrypt payloads does not mean the absence of metadata visibility.
2. Party data confidentiality depends on the party/validator and stakeholder topology. The hosting validator sees its party's data.
3. The DvP code reviewed is in `community/performance-driver`. It is a sample, not proof of a production Canton DvP product or a deployed bank-vs-bank payment-token flow.
4. No bank aggregate balance model, complete production DvP deployment, or runtime settlement was tested in this pass.

## Remaining verification scope

- Map buyer, seller, issuer/registrar, payment-provider and hosting-validator roles for a concrete bank settlement topology.
- Verify a production-relevant DvP workflow and its failure/finality behavior before making a product-level claim.
