# Article Evidence Readiness Review

**Review date:** 2026-12-25  
**Basis:** current repository scope, methodology, comparison table, three technical reviews, finding/source registers, open questions and submission checklist. This is an editorial readiness assessment, not a new runtime audit.

## Executive verdict

The research has enough verified material to write a fair, technically specific comparative article about how the three architectures limit disclosure around a particular tokenised-asset settlement. It does **not** support a blanket claim that any of the systems hides a bank's entire balance sheet from every other party.

The current article at `article/DRAFT.md` is still an **outline only**. It has placeholders in every substantive section. The first two sentences contain a working answer, but should be tightened to distinguish broader unrelated balances from the trade-specific information that counterparties and infrastructure roles need to process settlement.

## Editorial status by article section

| Article section | Status | What can be included now | Boundary / missing evidence |
|---|---|---|---|
| Interbank settlement problem | READY WITH QUALIFIER | Explain that the two banks need to disclose trade-specific data to settle the asset/payment exchange, but that this need not expose unrelated balances. Use the BIS/IMF context on tokenised wholesale settlement. | Define “balances” explicitly. The research does not model total balance sheets, liquidity books, nostro positions or every account in a bank. |
| Balance privacy vs transaction privacy | READY | Distinguish balance confidentiality, transaction confidentiality, counterparty identity, operator visibility, auditor/regulator access and atomicity. This distinction is already central to the methodology. | Do not state that transaction participants cannot see trade amounts. In normal DvP, the counterparty must know enough trade terms to validate the exchange. |
| Canton Network | READY WITH QUALIFIER | Synchronizer sequencing/mediating roles; documented distinction between encrypted transaction content and visible routing/ordering metadata; hosting validator sees the data for its party; DAML performance-driver asset-exchange sample and its signatory/observer/controller relationships (F-001–F-005). | The Canton privacy page has a real wording discrepancy about Synchronizer metadata (F-016). The sample is not a production bank cash-versus-security DvP. Exact buyer/seller/issuer/payment-provider deployment topology and production atomicity/failure behavior remain open. |
| R3 Corda 5.2 | READY WITH QUALIFIER | Compare non-validating notary and contract-verifying notary models; explain the backchain visibility distinction, filtered transactions/Merkle proofs, full content visibility to a contract-verifying notary, UTXO atomicity and the AppleStamp/BasketOfApples sample (F-006–F-008, F-017). | Keep the tutorial explicitly labelled as a sample. The selected notary model for that tutorial, a tokenised cash/deposit-versus-security institutional DvP app, and the sample's failure/rollback path remain unverified. This review is on Corda 5.2, not 5.3 or Corda 4.15. |
| Rayls Enygma Sovereign / Private DvP | READY WITH QUALIFIER | Documented Enygma ↔ ERC-721 and fungible ERC-1155 support; the atomic Hub exchange step; separate deposit/withdrawal lifecycle steps; cancellation/expiry path; encrypted trade terms; Hub operator view-key visibility; two-member counterparty-identification limitation; DvP-specific auditor not listed as supported (F-009–F-015). | Do not claim the entire cross-chain lifecycle is one atomic transaction. Do not say all bank assets or the whole balance sheet are hidden. Do not equate operator visibility with a separate auditor model. No full DvP transaction has been executed in this review. |
| Enygma Public | OPTIONAL, SEPARATE SIDEBAR | Mention only as a separate testnet pilot and, if useful, summarise the vendor-described public-pilot visibility model (F-018). | Keep it outside the Enygma Sovereign column. The visibility model comes from a vendor announcement and was not independently reproduced. |
| Participant visibility matrix | PARTIAL | Show the roles for which evidence is explicit: Canton party/hosting validator/Synchronizer; Corda participant/notary protocol; Rayls counterparty/network member/Hub operator. | A complete apples-to-apples matrix for buyer, seller, issuer, payment provider, each infrastructure operator, auditor and regulator is not yet supported. Use “not established” instead of guessing. |
| Atomicity and failure handling | PARTIAL | Canton two-phase commit mechanism; Corda UTXO transaction atomicity; Rayls single-Hub exchange atomicity and cancellation/expiry. | These are different layers and examples. Equivalent end-to-end application-level failure handling is not established for Canton and Corda. Avoid ranking them as if the same test was run. |
| Technical risks and limitations | READY WITH QUALIFIER | Discuss operator trust, metadata leakage, protocol-specific notary trust, auditor access limits, supported asset combinations, and BN254 status/migration statements (F-019–F-024). Independent context can be added from BIS, CPMI, IMF and FSB. | Rayls' post-BN254 replacement system, audit scope, exact deployed circuit/verifier/proving-key parity and later migration status must remain open unless re-verified. Do not frame the BN254 review as proof of an exploitable live deployment. |
| Local original verification | OPTIONAL METHODS BOX | Explain that a local read-only PNH lookup resolved Dvp → verifier aggregator → three specialised verifier proxy/implementation paths (F-026), and that source/runtime hash differences were observed and fingerprinted (F-027–F-029). | It is local-demo evidence only. Seven runtime hashes did not match pinned-build artifacts; metadata-stripped parity has not been closed. No DvP transaction was executed. |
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
3. **Canton production DvP:** the DAML performance-driver example is a source sample, not a production payment-token/security application. The Synchronizer metadata wording discrepancy remains open.
4. **Corda institutional DvP:** the AppleStamp/BasketOfApples tutorial is an educational sample. The notary protocol used in that tutorial and its exact failure/rollback path are not established.
5. **Rayls end-to-end runtime:** no private DvP transaction, transaction hash, finality/rollback trace or production PNH was checked.
6. **Rayls deployed cryptographic parity:** exact deployed verifier bytecode, circuit release and loaded Proofs API proving-key identity are not established. The runtime/artifact mismatches and old/fixed source pairing are not fully resolved.
7. **Pre-fix Enygma deployment exposure:** the image contained pre-fix source and was used by a partial Privacy Node B deployment attempt. That log is not the separate PNH deployment path. No pre-fix EnygmaDvpIntegration instance on PNH has been demonstrated.
8. **Regulator access:** documentation of operator view keys or DvP auditor limitations does not establish the legal/regulatory access model of a real bank deployment.
9. **Production adoption:** no claim that any bank is currently using one of these exact configurations for live production settlement is supported by this evidence set.

## External-source target — approximately 10%

Interpretation: “10% Google sources” is treated as a target for **independent, web-discoverable institutional sources found through Google/web search**, not as Google being the publisher. Google is a discovery tool; the article must cite the original source page or DOI, not a Google results URL.

Current source register before this addition: 41 entries, with one independent non-platform institutional/security source (Ethereum Foundation BN254 advisory). Four additional independent institutional references are now registered below, giving 5 of 45 entries (approximately 11.1%) that are independent of the three platform vendors. Recalculate the percentage against the sources actually cited in the final article; do not pad the bibliography merely to hit a ratio.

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
- Independently checked item: available as a local PNH runtime lookup and comparative table; describe limits clearly.
- “Shielded from the public, not from the auditor”: the required phrase is too broad if applied uniformly. The article should explain the actual viewer model and must not imply a separate auditor capability for Rayls DvP where docs say it is unavailable.
- Enygma Public testnet pilot: must be labelled separately.
- Writing Guide self-check, final formatting, publication and current deadline check: not done.

## Recommended writing order

1. Draft the opening and define “balances” as broader/unrelated positions, not an entire legal-entity balance sheet.
2. Write short, parallel sections for Canton, Corda 5.2 and Rayls using the same template: mechanism → what counterparty sees → what infrastructure sees → DvP/atomicity → limitations.
3. Add a visibility matrix with explicit “not established” cells where evidence is incomplete.
4. Add one short independent context section supported by S-EXT-001 to S-EXT-004.
5. Add a concise methods/verification note on the local PNH runtime lookup; keep the historical withdraw-binding investigation out of the core argument unless a separate technical sidebar is justified.
6. Write a comparative conclusion, attach inline source links, then run the quest Writing Guide and deadline checks.

**Editorial verdict:** enough to begin a responsible full draft; not enough to publish a definitive product ranking or a claim of end-to-end production bank settlement.
