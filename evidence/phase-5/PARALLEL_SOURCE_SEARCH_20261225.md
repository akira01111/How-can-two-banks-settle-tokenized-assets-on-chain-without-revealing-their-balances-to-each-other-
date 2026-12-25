# Parallel Source Search — 2026-12-25

**Purpose:** close evidence gaps for the fixed article question: *How can two banks settle tokenized assets on-chain without revealing their balances to each other?*

**Method:** one batched web-search pass across Canton, Corda 5.2, Rayls and independent institutional context, followed by primary-document inspection and targeted GitHub code/repository searches. Search terms covered cross-synchronizer cash/securities DvP, ledger/subtransaction privacy, Synchronizer metadata, Corda 5.2 notary and DvP flows, Rayls Enygma bank/bond/cash topology, and Auditor Explorer access. Primary official documentation and repositories were preferred; general search snippets and unrelated community repositories were not accepted as evidence.

## New findings

| Finding | What the new source establishes | Boundary |
|---|---|---|
| F-036 — Canton cash/securities DvP | Official worked example: cash and securities begin on separate synchronizers, move to a common Settlement Synchronizer, then settle in one atomic Daml transaction. Reassignment steps are separate two-phase transactions and can leave contracts pending if assignment fails. | Documentation example, not an executed transaction or named production bank deployment. |
| F-037 — Canton bank-specific projections | Official ledger privacy specification shows Bank 1 and Bank 2 receiving different transaction projections and not learning what the buyer/seller exchanged their assets for. It also explains transaction-shape leakage through synchronizer communications. | This is a separate privacy example from F-036, not a single tested topology. |
| F-038 — Corda 5.2 notary selection | The AppleStamp/BasketOfApples flow selects the sole configured notary returned by `NotaryLookup` and sets its name. It does not reveal whether the installed service uses the non-validating or contract-verifying protocol. | Exact notary CPB/network configuration remains unknown. |
| F-039 — Rayls bank/bond/cash topology | Official reference design explicitly describes banks issuing bonds, a cash issuer issuing Enygma tokens, and private DvP with both legs settling in one Hub transaction. | Design option only; no named bank deployment or runtime settlement was verified. |
| F-040 — Rayls audit visibility | Auditor Explorer can display both DvP sides and decrypted trade data. Auditors/regulators see the same network-wide view as the operator when granted access; there is no scoped auditor key/view in the documented production design. | The operator controls deployment access. This is not a separate DvP auditor role or proof of legal access rights. |

## Project-by-project outcome

### Canton Network

**Newly answered:** the official Cross-Synchronizer DvP example is a concrete cash-versus-securities workflow. Cash is assigned to a Payments Synchronizer; securities to a Securities Synchronizer. Both are reassigned to a common Settlement Synchronizer and exchanged in a single atomic transaction. Reassignment and settlement are not the same atomic boundary: reassignments are separate two-phase operations; only the final exchange is one all-or-nothing transaction.

The separate official Ledger Model Privacy page explains subtransaction-level views and gives Bank 1/Bank 2 examples. Each bank sees the parts for which it is an informee, while the example says they do not learn what Alice and Bob are exchanging their asset for. It also warns that synchronizer communication can expose transaction shape, such as informees, encoded node size and required confirmers.

**Still open:** whether a named production deployment uses this topology; a single combined visibility matrix for buyer, seller, PaymentBank, SecuritiesDepository, validators and synchronizers; and clarification of the wording conflict in the separate Privacy Model Differences developer page (high-level table says metadata is encrypted entirely, detailed section enumerates visible metadata).

### R3 Corda 5.2

**Newly answered:** the Corda 5.2 tutorial flow does not choose the notary protocol. It obtains the one configured notary via `NotaryLookup.notaryServices.single()` and uses the notary's name in the transaction. The network's installed notary service/CPB determines the protocol.

**Still open:** the exact CPB configured by the tutorial network, an institutional tokenised cash/deposit-versus-securities DvP CorDapp, and application-level failure/rollback semantics. Search hits for older Corda/Stella work and Corda 4-era trader examples were not used to fill the Corda 5.2 gap.

### Rayls Enygma Sovereign

**Newly answered:** official architecture documentation explicitly models banks issuing tokenised bonds on separate Rayls Sovereign chains, a cash issuer providing Enygma tokens, and private DvP between bonds and cash. The documented settlement step is one Hub transaction or neither leg settles; terms are encrypted for the counterparty. ERC-721 bond deposits/withdrawals remain visible on the Hub.

The Auditor Explorer is a network-wide oversight path: the governance listener decrypts cross-chain activity using operator-held view-key access, and the Explorer can show both sides of DvP swaps, including token/amount/address/status and transaction hash/timestamp fields. There is no scoped auditor key/view in the documented production design. A regulator or auditor can receive access through the operator and then sees the same network-wide data.

**Still open after the follow-up check:** identification of an EnygmaDvpIntegration instance and its resourceId; deployed integration/version parity; a private DvP transaction trace and failure/reversal trace; deployment parity of verifier/circuit/proving-key material; and the real-world legal/contractual access arrangement. The follow-up local PNH inspection confirmed EnygmaFactory, its integration Creator, EnygmaRegistry and Dvp runtime code, and verified the Factory's Registry/Creator immutable pointers. A complete scan through block 18404 found no Factory `Created` or Creator `IntegrationCreated` events at those addresses (F-041). Since Registry mappings are keyed by resourceId and not enumerable, this does not prove that no integration exists through another path (F-042). The Explorer documentation does not turn a design option into evidence of a live bank deployment.

## Excluded or non-qualifying search results

- Older Bank of Japan/Stella Corda DvP documentation was not used to fill Corda 5.2 because the searched evidence did not establish that it applies to Corda 5.2.
- Older R3 CBDC/DvP marketing material was not treated as Corda 5.2 implementation proof.
- Community forks, copied tutorial code, unrelated GitHub notes and vendor claims without primary technical support were not promoted to findings.
- BIS Project Agorá remains independent context only: its July 2026 real-value test demonstrates wholesale payments using tokenised reserves and deposits, including PvP scenarios; it does not prove a named Canton, Corda or Rayls implementation or tokenised-securities DvP.

## Updated decision

The article can now present all three systems with concrete architecture-level settlement material, but with unequal evidence depth:

- **Canton:** the strongest newly found cash-versus-securities DvP workflow plus a separate bank-level subtransaction privacy example.
- **Corda 5.2:** a valid atomic tutorial exchange and documented notary privacy trade-off, but not a matching institutional DvP implementation.
- **Rayls:** the most explicit bank/bond/cash reference topology and clearest network-wide operator/auditor visibility model, but still no locally executed PNH DvP trace.

No winner or production-adoption conclusion is supported. The next work should be limited to the remaining deployment/configuration checks, not more general background searching.

## Addendum — local PNH Factory/Creator runtime check (2026-12-25)

A follow-up read-only inspection of the local PNH (chain ID 1337) found runtime code at the registered EnygmaFactory, integration Creator, EnygmaRegistry and Dvp addresses. Factory `registryAdd()` and `integrationCreatorAdd()` matched the registered Registry and Creator addresses. A complete event scan from block 0 through block 18404 returned zero `Created(bytes32,address,address,address,address)` events at the Factory and zero `IntegrationCreated(address,address,bytes32)` events at the Creator, with no terminal range errors.

This narrows the remaining runtime question: the presence and correct wiring of the Factory/Creator pair is confirmed on this local demo, but no Enygma creation through those two addresses is evidenced in the scanned history. It does not establish that no integration exists via another address or path. The Registry's `resourceId` mappings are not enumerable, and Dvp exposes no integration-list getter. See F-041/F-042, `evidence/phase-5/PNH_ENYGMA_FACTORY_RUNTIME_CHECK_20261225.md`, and `evidence/phase-5/scan_pnh_factory_events.mjs`.

**Raw evidence custody:** the JSON event-scan artifact is still in the originating Codespaces workspace. Its reported SHA-256 is recorded in the capture manifest and Source Register, but the file bytes have not yet been mirrored into the main repository.