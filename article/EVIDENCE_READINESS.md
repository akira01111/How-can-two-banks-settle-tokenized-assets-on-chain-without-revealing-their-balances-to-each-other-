# Article Evidence Readiness Review

**Review date:** 2026-12-26 (updated after parallel source-search pass)  
**Basis:** current repository scope, methodology, comparison table, three technical reviews, finding/source registers, open questions and submission checklist. This is an editorial readiness assessment, not a new runtime audit.

## Executive verdict

The research has enough verified material to write a fair, technically specific comparative article about how the three architectures limit disclosure around a particular tokenised-asset settlement. It does **not** support a blanket claim that any of the systems hides a bank's entire balance sheet from every other party.

The current article at `article/DRAFT.md` is still an **outline only**. It has placeholders in every substantive section. The first two sentences contain a working answer, but should be tightened to distinguish broader unrelated balances from the trade-specific information that counterparties and infrastructure roles need to process settlement.

## Editorial status by article section

| Article section | Status | What can be included now | Boundary / missing evidence |
|---|---|---|---|
| Interbank settlement problem | READY WITH QUALIFIER | Explain that the two banks need to disclose trade-specific data to settle the asset/payment exchange, but that this need not expose unrelated balances. Use the BIS/IMF context on tokenised wholesale settlement. | Define “balances” explicitly. The research does not model total balance sheets, liquidity books, nostro positions or every account in a bank. |
| Balance privacy vs transaction privacy | READY | Distinguish balance confidentiality, transaction confidentiality, counterparty identity, operator visibility, auditor/regulator access and atomicity. This distinction is already central to the methodology. | Do not state that transaction participants cannot see trade amounts. In normal DvP, the counterparty must know enough trade terms to validate the exchange. |
| Canton Network | READY WITH QUALIFIER | Official Cross-Synchronizer DvP example covers cash and securities on separate synchronizers, reassignment to a common settlement synchronizer, atomic all-or-nothing settlement and pending reassignment behavior (F-036). A separate protocol privacy example shows distinct Bank 1/Bank 2 transaction projections and shape-level metadata leakage (F-037). Existing party/validator/Synchronizer roles remain usable (F-001–F-005, F-016). | These are separate official examples, not one runtime-tested bank topology. No named production deployment is established. The Synchronizer metadata wording conflict remains open and exact visibility for every role in the cash/securities example is not mapped. |
| R3 Corda 5.2 | READY WITH QUALIFIER | Compare non-validating notary and contract-verifying notary models; explain backchain visibility, filtered transactions/Merkle proofs, full content visibility to a contract-verifying notary, UTXO atomicity and the AppleStamp/BasketOfApples sample (F-006–F-008, F-017). The tutorial flow selects the sole configured notary via `NotaryLookup`; it does not identify the selected notary protocol (F-038). | Keep the tutorial explicitly labelled as an educational sample. The configured notary server CPB, an institutional tokenised cash/deposit-versus-security DvP app, and application-level failure/rollback remain unverified. This review is on Corda 5.2, not 5.3 or Corda 4.15. |
| Rayls Enygma Sovereign / Private DvP | READY WITH QUALIFIER | Official reference design explicitly models banks issuing tokenised bonds and trading them against Enygma cash in a private DvP workflow (F-039). The exchange is atomic on the Hub, terms are encrypted for the counterparty, ERC-721 bond deposits/withdrawals are visible, and the registrar/operator can inspect decrypted DvP swaps through the network-wide Auditor Explorer (F-009–F-015, F-039–F-040). | The reference design is not proof of a named production deployment or executed settlement. There is no separate DvP auditor key, scoped view or role in the documented production design; auditor/regulator visibility is granted by the operator and is network-wide. The cross-chain lifecycle still includes separate deposit/withdrawal steps. A local PNH does contain a configured EnygmaFactory and Creator, but no creation events through those addresses were found through block 18404; an integration instance and DvP execution remain unestablished (F-041–F-042). |
| Enygma Public | OPTIONAL, SEPARATE SIDEBAR | Mention only as a separate testnet pilot and, if useful, summarise the vendor-described public-pilot visibility model (F-018). | Keep it outside the Enygma Sovereign column. The visibility model comes from a vendor announcement and was not independently reproduced. |
| Participant visibility matrix | PARTIAL | Canton now has party-specific projections and a separate Bank 1/Bank 2 example (F-037); Corda has protocol-specific notary visibility; Rayls has counterparty, member and operator visibility plus network-wide Auditor Explorer access for users granted access by the operator (F-040). | A complete apples-to-apples matrix for buyer, seller, issuer, payment provider, each infrastructure operator, auditor and regulator in one comparable topology is still not supported. Use “not established” where exact role mappings are missing. |
| Atomicity and failure handling | PARTIAL | Canton now has a documented cash/securities example with a single atomic settlement transaction and separate two-phase reassignment steps that may remain pending (F-036). Corda has UTXO atomicity and an educational DvP sample. Rayls has atomic Hub exchange plus cancellation/expiry, with separate deposit/withdrawal lifecycle steps. | Equivalent runtime-tested end-to-end application failure semantics across all three are not established. Canton reassignment pending handling is documented, but not a production incident/rollback trace; Corda's tutorial failure path is still open; Rayls has no executed local DvP trace. |
| Technical risks and limitations | READY WITH QUALIFIER | Discuss operator trust, metadata leakage, protocol-specific notary trust, auditor access limits, supported asset combinations, and BN254 status/migration statements (F-019–F-024). Independent context can be added from BIS, CPMI, IMF and FSB. | Rayls' post-BN254 replacement system, audit scope, exact deployed circuit/verifier/proving-key parity and later migration status must remain open unless re-verified. Do not frame the BN254 review as proof of an exploitable live deployment. |
| Local original verification | OPTIONAL METHODS BOX | Explain that a local read-only PNH lookup resolved Dvp → verifier aggregator → three specialised verifier proxy/implementation paths (F-026), and separately confirmed deployed EnygmaFactory/Creator runtime code with correctly matched immutable Registry/Creator pointers (F-041). A complete scan through block 18404 found no Factory.Created or Creator.IntegrationCreated events at those addresses (F-041). | Local-demo evidence only. Seven earlier verifier runtime hashes did not match pinned-build artifacts; metadata-stripped parity remains open. The zero-event result does not prove no integration exists by another address/path because resourceId mappings and Dvp integration registration are not enumerable (F-042). No DvP transaction was executed. |
| Historical withdraw-credit binding gap | NOT CORE ARTICLE CONTENT | A short technical note could say public source history contains a pre-fix proof-to-receipt binding gap and an upstream fix, and that the cached image contains the pre-fix source (F-030, F-033). | Keep out of the central comparison unless there is a clear reason to include a separate versioning case study. The later deployment log is Privacy Node B, not PNH; a pre-fix EnygmaDvpIntegration instance on PNH has not been established. Do not describe this as a live vulnerability. |
| Conclusion | READY TO DRAFT, NOT FINAL | Answer: privacy-preserving settlement can keep broader unrelated balances from being disclosed to counterparties, while exposing necessary trade terms to counterparties and potentially broader data to infrastructure or oversight roles depending on architecture/configuration. | No single winner is supported. The conclusion must remain role- and deployment-specific. |

## Safe wording for the core answer

Suggested framing to replace the current broad working answer:

> Two banks can use a privacy-preserving ledger design and a Delivery-versus-Payment (DvP) workflow to exchange a tokenised asset for payment without giving each other unrestricted access to their broader, unrelated balances. They still need to share the trade-specific information required for the exchange, and the network operator, validator, notary, synchronizer or authorised oversight parties may have different levels of visibility depending on the architecture and deployment.

This is an evidence-led framing, not a claim that all three platforms provide identical privacy guarantees.

## What is not yet established

Keep these items out of the article as factual claims until the evidence changes:

1. **Whole-bank balance secrecy:** no project was tested against a defined, institution-wide balance-sheet model. The scenario currently concerns unrelated balances/positions outside the trade.
2. **A complete cross-platform visibility matrix:** the full buyer, seller, issuer, payment provider, network operator, validator/notary/synchronizer, auditor and regulator view is not mapped for a single comparable institutional topology.
3. **Canton production DvP:** an official cross-synchronizer cash-versus-securities DvP worked example is now documented (F-036), but it is not a runtime-verified bank deployment. The separate Bank 1/Bank 2 subtransaction privacy example is not the same topology (F-037). The Synchronizer metadata wording discrepancy remains open.
4. **Corda institutional DvP:** the AppleStamp/BasketOfApples tutorial is an educational sample. Its flow selects the sole configured notary but does not identify the notary protocol (F-038). The network's notary CPB and the exact failure/rollback path remain unestablished.
5. **Rayls end-to-end runtime:** the local PNH chain 1337 has deployed EnygmaFactory/Creator code with matching immutable Registry/Creator pointers, but no Factory.Created or Creator.IntegrationCreated events were found through block 18404 (F-041). The integration instance/resourceId and any private DvP transaction, transaction hash, finality/rollback trace or production PNH remain unestablished; the registry's resourceId mappings cannot be exhaustively enumerated (F-042).
6. **Rayls deployed cryptographic parity:** exact deployed verifier bytecode, circuit release and loaded Proofs API proving-key identity are not established. The runtime/artifact mismatches and old/fixed source pairing are not fully resolved.
7. **Pre-fix Enygma deployment exposure:** the image contained pre-fix source and was used by a partial Privacy Node B deployment attempt. That log is not the separate PNH deployment path. No pre-fix EnygmaDvpIntegration instance on PNH has been demonstrated.
8. **Regulator access:** Rayls documentation now establishes that a regulator/auditor granted access by the operator sees the same network-wide decrypted cross-chain data in Auditor Explorer, with no scoped auditor key/view (F-040). This does not establish the legal/regulatory access model or independent auditor governance of a real bank deployment.
9. **Production adoption:** no claim that any bank is currently using one of these exact configurations for live production settlement is supported by this evidence set.

## External-source target — approximately 10%

Interpretation: “10% Google sources” is treated as a target for **independent, web-discoverable institutional sources found through Google/web search**, not as Google being the publisher. Google is a discovery tool; the article must cite the original source page or DOI, not a Google results URL.

At the 2026-12-26 checkpoint, the register contains 62 source records, including five independent institutional/security records (S-EF-001 and S-EXT-001 through S-EXT-004), approximately 8.1% of the total. Recalculate against sources actually cited in the final article; do not pad the bibliography to hit a ratio.

| Source ID | External source | Intended use | Limit |
|---|---|---|---|
| S-EXT-001 | BIS, Project Agorá report and findings release (27 May 2026) | Independent wholesale-payment context; supports atomic settlement and the policy-level claim that balance- and transaction-level privacy can be safeguarded while supporting compliance. | A BIS/IIF prototype, not evidence about Canton, Corda or Rayls implementation. |
| S-EXT-002 | BIS/CPMI, Tokenisation in the context of money and other assets (21 October 2024) | Tokenisation, governance, risk management, central-bank-money and oversight context. | Policy framework, not a platform privacy test. |
| S-EXT-003 | IMF, Tobias Adrian, Tokenized Finance (2 April 2026) | Current institutional-finance framing; permissioned ledgers, atomic settlement, code governance, legal certainty and systemic-risk caveats. | General analysis, not a product-level proof. |
| S-EXT-004 | Financial Stability Board, The Financial Stability Implications of Tokenisation (22 October 2024) | Balanced discussion of liquidity, leverage, interconnectedness, operational fragilities and supervision. | 2024 policy report, not an implementation assessment. |

Use primary project documentation for claims about the internals of Canton, Corda and Rayls. Use the external 10% for context, policy, risk and independent framing. This is stronger than replacing vendor documentation with random secondary articles.

For discoverability and useful AI citations, cite canonical institutional pages, stable report titles, publishing organisations, publication dates and DOIs where available. Use direct inline citations near the claim being supported. Search visibility or AI citation inclusion cannot be guaranteed.

## Draft and submission readiness

- Exact title: already present in the draft.
- Direct answer in first two sentences: present as a working answer; tighten with the wording above.
- Relevant project names: present in the intended outline.
- Fair account of Rayls: evidence available; draft section not written.
- Source for every factual claim and number: not yet done because the article body is not written.
- Independently checked items: local PNH registry/DvP/verifier lookup plus EnygmaFactory/Creator immutable configuration and a complete zero-event scan through block 18404; describe the local-demo boundary and non-enumerable registry limitation clearly (F-026–F-029, F-041–F-042).
- “Shielded from the public, not from the auditor”: do not use as a universal slogan. Rayls has an operator-run, network-wide Auditor Explorer that can show decrypted DvP activity to people the operator grants access; it has no separate scoped auditor key/role, and the DvP-specific auditor feature remains unavailable (F-039–F-040). The Canton and Corda oversight models need their own deployment-specific qualification.
- Enygma Public testnet pilot: must be labelled separately.
- Writing Guide self-check, final formatting, publication and current deadline check: not done.

## Recommended writing order

1. Draft the opening and define “balances” as broader/unrelated positions, not an entire legal-entity balance sheet.
2. Write short, parallel sections for Canton, Corda 5.2 and Rayls using the same template: mechanism → what counterparty sees → what infrastructure sees → DvP/atomicity → limitations.
3. Add a visibility matrix with explicit “not established” cells where evidence is incomplete; do not merge Canton's two independent examples into one tested deployment.
4. Add one short independent context section supported by S-EXT-001 to S-EXT-004.
5. Add a concise methods/verification note on the local PNH runtime lookup; keep the historical withdraw-binding investigation out of the core argument unless a separate technical sidebar is justified.
6. Close only the remaining deployment/configuration questions: Canton exact role/metadata interpretation, Corda notary CPB and financial-instrument DvP, and Rayls resourceId/integration-instance identification plus a reproducible private DvP runtime settlement.
7. Write a comparative conclusion, attach inline source links, then run the quest Writing Guide and deadline checks.

**Editorial verdict:** enough to begin a responsible full draft; not enough to publish a definitive product ranking or a claim of end-to-end production bank settlement.


## Title-answer checkpoint — 2026-12-26

All six priorities remain **PARTIALLY ANSWERED**. See `research/TITLE_ANSWER_GAP_INVESTIGATION_20261226.md`; new findings F-043–F-049.

Before drafting: define balances as unrelated ledger-level positions, not whole-bank balance sheet; state the counterparty knows identity and trade terms; distinguish Canton V2 executor view and unresolved metadata discrepancy; distinguish Corda non-validating from contract-verifying notary and disclose Corda 5.2 support ended April 2026; distinguish Rayls DvP Poseidon coin vaults from ordinary Pedersen account balances and its operator's Hub-crossing view; tie atomicity to each exact final transaction boundary. No platform is a production-verified winner.

Article is ready to draft with qualifiers, not ready for definitive ranking or production-verified bank settlement claims.
