# Canton Network Technical Review

## Review status

INITIAL SOURCE REVIEW COMPLETE — official documentation and static DAML sample review, checked 2026-12-24. No runtime test was performed.

## Verified observations

- **F-001 — Synchronizer functions:** sequencing and mediating are separate functions. The Mediator aggregates stakeholder confirmations as part of two-phase commit.
- **F-002 — Synchronizer visibility:** the detailed official developer-doc section lists encrypted message blobs, message sizes, timestamps, confirmation results, validator IDs and party IDs as visible. It says transaction content, contract data, exercised choices, amounts and terms are not visible. The Canton repository Synchronizer overview describes encrypted envelopes and routing/ordering metadata.
- **F-003 — Party hosting validator:** the validator hosting a party sees that party's ledger data. This is a party-scoped statement, not proof about a bank's entire legal-entity balance sheet.
- **F-004/F-005 — DAML sample:** the Canton performance-driver contains an asset-exchange example. The counterparty is an observer of the proposal and controls acceptance; the acceptance logic checks both asset owners and exercises both transfer-accept choices. The Asset and AssetTransfer templates specify their own signatory, observer and controller roles.
- **F-016 — Documentation wording discrepancy:** the same Canton privacy page has a high-level table that says “Synchronizer sees nothing” and “Metadata encrypted entirely”, while its detailed section enumerates metadata fields visible to the Synchronizer. The discrepancy itself is verified; its exact semantic scope is not resolved.

## Evidence and provenance

- Synchronizer repository documentation: `S-CAN-002`, source commit `b2faf0559f2781ec39cca9b3c4769027d5e9af08`.
- DAML Trade sample: `S-CAN-003`, same commit, `Dvp/Trade.daml:5-41`.
- DAML Asset sample: `S-CAN-004`, same commit, `Dvp/Asset.daml:5-72`.
- Official privacy documentation: `S-CAN-005`, accessed 2026-12-24.

## Interpretation boundaries

1. Do not repeat the high-level phrase “Synchronizer sees nothing” without the detailed field-level qualifications.
2. The same page contains a metadata wording discrepancy. Keep message content, encrypted blobs, routing metadata and protocol metadata distinct; do not infer beyond the enumerated fields.
3. Party data confidentiality depends on party/validator and stakeholder topology. The hosting validator sees its party's data.
4. The DvP code reviewed is in `community/performance-driver`. It is a sample, not proof of a production Canton DvP product or deployed bank-vs-bank payment-token flow.
5. No bank aggregate balance model, complete production DvP deployment, or runtime settlement was tested in this pass.

## Remaining verification scope

- Resolve exact Synchronizer metadata semantics through protocol-level material or a precise clarification of the documentation discrepancy.
- Map buyer, seller, issuer/registrar, payment-provider and hosting-validator roles for a concrete bank settlement topology.
- Verify a production-relevant DvP workflow and its failure/finality behavior before making a product-level claim.


## Title-answer investigation update — 2026-12-26

- **F-043:** Registry settlement material describes V2 net allocation. Executor sees all settlement legs while party/admin views are limited to their own legs; this can reduce counterparty disclosure but retains an executor trust boundary. Source access limits are recorded in S-CAN-008.
- **F-044:** official ledger privacy documentation lists informees, encoded node/input size and required confirmers as possible shape disclosure while content remains confidential; full transaction graph is not thereby reconstructed (S-CAN-007/S-CAN-009).
- **F-036 boundary:** cross-synchronizer DvP final settlement is one atomic transaction, but reassignment steps are separate. The Bank 1/Bank 2 privacy example (F-037) is not a runtime visibility matrix for the same topology.
- **F-016 remains open:** summary “Synchronizer sees nothing/metadata encrypted entirely” conflicts with detailed metadata descriptions. No official clarification obtained.

Remaining: one coherent topology, controlled input/change and reassignment-failure tests, production DvP trace.
