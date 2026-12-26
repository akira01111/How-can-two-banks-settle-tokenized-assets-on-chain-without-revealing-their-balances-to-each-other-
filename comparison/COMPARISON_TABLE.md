# Comparative Assessment

## Status

PARTIAL — VERIFIED DOCUMENTATION/STATIC SOURCE REVIEW PLUS A LOCAL-DEMO READ-ONLY PNH LOOKUP, checked 2026-12-24. No DvP transaction was executed and no production PNH bytecode parity was checked. “To verify” means the property is not established by the evidence recorded so far, not that the platform lacks it.

| Dimension | Canton Network | R3 Corda 5.2 | Rayls Enygma Sovereign |
|---|---|---|---|
| Architecture / network model | Party/participant ledger views connected through Synchronizers; party topology determines data distribution. | UTXO ledger and virtual nodes; a notary service provides input uniqueness and time-window checks. | Institution-specific Sovereign chains connected through a Private Network Hub; Enygma DvP uses Hub vaults and commitments. |
| Privacy mechanism | Stakeholder/party data distribution; Synchronizer cannot decrypt payload. Detailed docs enumerate routing/ordering metadata visible, but the page has an internal metadata wording discrepancy (F-016). | Protocol-dependent: non-validating backchain resolution versus contract-verifying notary with filtered transactions/Merkle proofs. | Commitments and zero-knowledge proofs for Enygma amounts; terms encrypted to counterparty; operator view-key access. Rayls' 2026-12-23 guide says both Enygma editions still use Groth16/BN254 and are moving off BN254 under audit. |
| Balance confidentiality | Party-level privacy is documented; institution-wide or aggregate bank-balance confidentiality for a concrete deployment is To verify. | Token history may be visible to virtual nodes through backchain; aggregate account/bank balance confidentiality is To verify. | Enygma balances/amounts hidden from other network members; this is not a claim about every bank asset/account. Operator can read Hub-crossing Enygma activity. |
| Transaction amount visibility | Synchronizer cannot see amounts/terms in transaction content; detailed docs list metadata fields it can see, but exact metadata scope needs clarification. | Depends on protocol and role: filtered inputs for participants under enhanced privacy; full transaction content to contract-verifying notary. | Enygma amount hidden from other network members; operator can decrypt Hub-crossing activity. ERC-721 deposits/withdrawals and lifecycle events are visible on Hub. |
| Direct counterparty visibility | Performance-driver sample makes counterparty observer of proposal and controller of acceptance; production bank topology is To verify. | Participants receive transaction and required filtered inputs under enhanced privacy; exact DvP application topology is To verify. | Trade terms are encrypted for the counterparty; participant sees terms addressed to it, not other members' balances. |
| Operator / infrastructure visibility | Synchronizer receives encrypted messages and can see enumerated metadata fields; a validator hosting a party sees that party's ledger data. Summary-table metadata wording discrepancy remains open. | Non-validating notary receives a limited protocol field set; contract-verifying notary sees full transaction content; virtual-node backchain visibility differs. | Private Network operator can read Hub-crossing Enygma activity using participant view keys; view key is not a spend key. |
| Auditor / regulator access | To verify for the concrete bank deployment. | To verify for the concrete bank deployment. | DvP-specific auditors are listed as unavailable. Do not equate operator visibility with an external auditor model. |
| DvP mechanism | A DAML asset-exchange sample exists in the performance-driver; not evidence of a production DvP product/payment-token flow. | Corda 5.2 tutorial sample redeems an AppleStamp voucher against a BasketOfApples in one transaction; not a production tokenized cash/security application. | Documented Enygma DvP supports Enygma against ERC-721 and fungible ERC-1155 token IDs across two chains. |
| Atomicity / failure handling | Synchronizer mediating participates in two-phase commit; sample-level DvP atomicity and failure handling remain To verify. | The tutorial's redemption transaction consumes voucher and basket together and transfers the basket atomically; production financial-instrument DvP and failure/rollback behavior remain To verify. | The exchange is one atomic Hub transaction; deposits/withdrawals are separate cross-chain steps. Pending swap cancellation/expiry restores initiator value. |
| Asset and payment support | To verify for an institutional cash/tokenized-asset DvP deployment. | Documentation allows multiple financial-instrument states (for example cash and bonds); a concrete DvP workflow is To verify. | Enygma ↔ ERC-721 and Enygma ↔ fungible ERC-1155 supported in documented scope. Non-fungible ERC-1155, PvP, non-Enygma cross-chain payment tokens and program steps unavailable. |
| Evidence strength | Official docs and pinned DAML performance-driver sample; no runtime test. | Official Corda 5.2 docs including a tutorial flow; no source-repository pin or runtime DvP test in this pass. | Official docs plus pinned Sovereign Solidity/proof-API source inspection and a local-demo PNH read-only lookup. Seven local runtime hashes differ from pinned-build artifacts; three verifier implementation source files differ from the pinned checkout. No DvP transaction or production bytecode parity check. |
| Known limitations | Sample code is not a production product claim; exact Synchronizer metadata wording and party/validator topology need precision. | Notary protocol changes privacy/trust boundary; tutorial DvP exists but is an apple voucher example, not proof of an institutional cash/security workflow. | Two participants do not hide counterparty identity; operator can read Hub-crossing Enygma activity; DvP-specific auditors unavailable. Rayls' 2026-12-23 guide says both editions still use BN254 while migration is under audit; Sovereign verifier and proof-API public source snapshots checked still use BN254 (F-019 to F-024). |

## Separate adjacent pilot: Rayls Enygma Public

Rayls' November 27, 2026 announcement describes DvP on the Enygma Public **testnet pilot**, with a different published visibility model from the Enygma Sovereign Private Network column above: public observers see offer/deadline/lifecycle status but not parties, token types or amounts; the direct counterparty sees the terms and maker; the Rayls Foundation-held pilot auditor key can see both parties, tokens and amounts. This is a vendor-described pilot using test accounts, not an independent runtime verification and not a substitute for the Private Network evidence.

**Current cryptography status (2026-12-23):** Rayls' latest guide says both Enygma Public and Enygma Sovereign still use Groth16 on BN254 and that the migration is underway under audit, with a full update planned for early 2027. The Public edition remains a testnet pilot; this status must not be confused with the Sovereign edition's permissioned Private Network deployment. The inspected public Enygma, Sovereign contracts and Sovereign proof-API code snapshots still show BN254, but the exact deployed versions have not been checked. Each Private Network has its own Hub registry; the pinned deployment source wires Dvp → DvpVerifierAggregator → three specialised verifier proxies. A target-network RPC and registry address are required to establish actual deployed bytecode (F-025). The local .env example address is not a production endpoint. See F-019 to F-025.

## Interpretation rule

Compare equivalent roles and information categories. A system that hides data from unrelated network participants is not necessarily hiding it from a direct counterparty or infrastructure operator. State deployment assumptions and evidence strength alongside each conclusion.

## Verified finding links

- Canton: F-001 to F-005 and F-016
- Corda 5.2: F-006 to F-008 and F-017
- Rayls: F-009 to F-015 and F-018 to F-025


## Title-answer checkpoint — 2026-12-26

All six priorities remain **PARTIALLY ANSWERED**. Findings F-043–F-049 supplement the comparison; they do not establish a production runtime.

| Dimension | Canton | Corda 5.2 | Rayls Enygma Sovereign |
|---|---|---|---|
| Settlement object | Allocation/holding and party-specific projection; V2 net allocation limits party/admin view while executor sees all legs. | Selected UTXO inputs and recipient/change outputs in one transaction; notary uniqueness distinct from validity. | DvP-specific Hub coin vault; Poseidon commitments, ZK proof and nullifier, not ordinary Enygma account-balance model. |
| Counterparty view | Own informee projection; input/change may leak if disclosed. | Proposed inputs/outputs/change; backchain depends on notary/TPE. | Trade terms; identity apparent in a two-member network. |
| Infrastructure view | Hosting validator sees hosted parties' data; executor all legs; Synchronizer shape/metadata. | Non-validating notary narrow uniqueness view; contract-verifying notary full content. | Hub members see metadata/commitments; operator decrypts all Hub-crossing Enygma traffic. |
| Oversight | Observer visibility app/contract-scoped; no universal auditor key established. | App observer and network governance specific. | Operator-granted network-wide view; no scoped auditor key in documented Sovereign design. |
| Atomicity boundary | Final Daml settlement atomic; reassignment separate and can remain pending. | UTXO transaction all-or-none; recovery after finality is repair, not rollback. | Hub swap atomic; deposit/withdraw separate. |
| Main leakage | Informee/input/change, Synchronizer shape/timing. | Input selection/change denominations, backchain or notary full-content trust. | Mint/burn, NFT deposit/withdraw, lifecycle sharedId, timing and participant set k≤6. |
| Evidence level | Official docs/protocol examples; no matched production runtime. | Corda 5.2 docs/tutorial; actual CPB and institutional cash/security DvP unknown; support ended April 2026. | Official docs/pinned source; local PNH has no identified integration instance or executed DvP; no production tx independently verified. |

Atomicity describes the final exchange/commit step, not necessarily preparation, reassignment, lock, withdrawal and recovery lifecycle.
