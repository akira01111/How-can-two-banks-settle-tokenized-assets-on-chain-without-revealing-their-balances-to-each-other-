# Comparative Assessment

## Status

PARTIAL — VERIFIED DOCUMENTATION AND STATIC SOURCE REVIEW, checked 2026-12-24. No runtime DvP test has been performed. “To verify” means the property is not established by the evidence recorded so far, not that the platform lacks it.

| Dimension | Canton Network | R3 Corda 5.2 | Rayls Enygma Sovereign |
|---|---|---|---|
| Architecture / network model | Party/participant ledger views connected through Synchronizers; party topology determines data distribution. | UTXO ledger and virtual nodes; a notary service provides input uniqueness and time-window checks. | Institution-specific Sovereign chains connected through a Private Network Hub; Enygma DvP uses Hub vaults and commitments. |
| Privacy mechanism | Stakeholder/party data distribution; Synchronizer cannot decrypt payload. Detailed docs enumerate routing/ordering metadata visible, but the page has an internal metadata wording discrepancy (F-016). | Protocol-dependent: non-validating backchain resolution versus contract-verifying notary with filtered transactions/Merkle proofs. | Commitments and zero-knowledge proofs for Enygma amounts; terms encrypted to counterparty; operator view-key access. |
| Balance confidentiality | Party-level privacy is documented; institution-wide or aggregate bank-balance confidentiality for a concrete deployment is To verify. | Token history may be visible to virtual nodes through backchain; aggregate account/bank balance confidentiality is To verify. | Enygma balances/amounts hidden from other network members; this is not a claim about every bank asset/account. Operator can read Hub-crossing Enygma activity. |
| Transaction amount visibility | Synchronizer cannot see amounts/terms in transaction content; detailed docs list metadata fields it can see, but exact metadata scope needs clarification. | Depends on protocol and role: filtered inputs for participants under enhanced privacy; full transaction content to contract-verifying notary. | Enygma amount hidden from other network members; operator can decrypt Hub-crossing activity. ERC-721 deposits/withdrawals and lifecycle events are visible on Hub. |
| Direct counterparty visibility | Performance-driver sample makes counterparty observer of proposal and controller of acceptance; production bank topology is To verify. | Participants receive transaction and required filtered inputs under enhanced privacy; exact DvP application topology is To verify. | Trade terms are encrypted for the counterparty; participant sees terms addressed to it, not other members' balances. |
| Operator / infrastructure visibility | Synchronizer receives encrypted messages and can see enumerated metadata fields; a validator hosting a party sees that party's ledger data. Summary-table metadata wording discrepancy remains open. | Non-validating notary receives a limited protocol field set; contract-verifying notary sees full transaction content; virtual-node backchain visibility differs. | Private Network operator can read Hub-crossing Enygma activity using participant view keys; view key is not a spend key. |
| Auditor / regulator access | To verify for the concrete bank deployment. | To verify for the concrete bank deployment. | DvP-specific auditors are listed as unavailable. Do not equate operator visibility with an external auditor model. |
| DvP mechanism | A DAML asset-exchange sample exists in the performance-driver; not evidence of a production DvP product/payment-token flow. | Concrete application-level DvP flow is To verify. | Documented Enygma DvP supports Enygma against ERC-721 and fungible ERC-1155 token IDs across two chains. |
| Atomicity / failure handling | Synchronizer mediating participates in two-phase commit; sample-level DvP atomicity and failure handling remain To verify. | A UTXO transaction is atomic; application-level two-leg DvP and its failure flow remain To verify. | The exchange is one atomic Hub transaction; deposits/withdrawals are separate cross-chain steps. Pending swap cancellation/expiry restores initiator value. |
| Asset and payment support | To verify for an institutional cash/tokenized-asset DvP deployment. | Documentation allows multiple financial-instrument states (for example cash and bonds); a concrete DvP workflow is To verify. | Enygma ↔ ERC-721 and Enygma ↔ fungible ERC-1155 supported in documented scope. Non-fungible ERC-1155, PvP, non-Enygma cross-chain payment tokens and program steps unavailable. |
| Evidence strength | Official docs and pinned DAML performance-driver sample; no runtime test. | Official Corda 5.2 docs; no aligned 5.2 source-code or runtime test in this pass. | Official docs plus pinned Solidity/relayer static source inspection; no runtime test. |
| Known limitations | Sample code is not a production product claim; exact Synchronizer metadata wording and party/validator topology need precision. | Notary protocol changes privacy/trust boundary; DvP application flow remains unverified. | Two participants do not hide counterparty identity; operator can read Hub-crossing Enygma activity; DvP-specific auditors unavailable. |

## Interpretation rule

Compare equivalent roles and information categories. A system that hides data from unrelated network participants is not necessarily hiding it from a direct counterparty or infrastructure operator. State deployment assumptions and evidence strength alongside each conclusion.

## Verified finding links

- Canton: F-001 to F-005 and F-016
- Corda 5.2: F-006 to F-008
- Rayls: F-009 to F-015
