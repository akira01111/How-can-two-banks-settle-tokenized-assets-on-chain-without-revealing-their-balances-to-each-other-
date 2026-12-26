# How can two banks settle tokenized assets on-chain without revealing their balances to each other?

Two banks can settle a tokenized asset against payment without exposing all of their unrelated ledger balances by sharing only the transaction data needed to validate the trade and committing the delivery and payment legs at a defined atomic settlement boundary. The qualification matters: each counterparty still learns the identity and terms it needs to validate, while infrastructure operators and auditors may see more depending on the network design, keys and permissions.

The phrase *without revealing their balances* needs a precise meaning. A settlement system can prevent Bank A from querying Bank B’s unrelated token holdings or transaction history. That is different from hiding the amount Bank B is paying in this trade, concealing the identity of the counterparty, or protecting every account and off-ledger position on the bank’s balance sheet. The evidence reviewed here supports privacy for transaction-relevant ledger information; it does not establish secrecy of a bank’s entire legal-entity balance sheet, nostro accounts or liquidity books.

This is not only a theoretical design problem. The Bank for International Settlements’ Project Agorá prototype demonstrated atomic, multi-currency wholesale settlement using tokenized commercial-bank deposits alongside tokenized central-bank reserves. The BIS also identified privacy at both balance and transaction levels, while maintaining regulatory compliance, as part of the design objective. Agorá is useful institutional context, not evidence that Canton, Corda or Rayls implements the same system. ([BIS Project Agorá report](https://www.bis.org/publications/project-agora-shared-programmable-platform-wholesale-cross-border-payments); [BIS findings release, 27 May 2026](https://www.bis.org/media-releases/20260527-project-agora-shows-how-tokenisation-can-improve-wholesale-cross-border-payments-work-will))

## The basic design: disclose the trade, not the whole ledger

A bilateral delivery-versus-payment (DvP) trade has two linked obligations: one party delivers an asset and the other delivers payment. A sound design should make the final exchange all-or-nothing, so one side does not complete while the other side fails. The privacy mechanism then determines which state, amount, proof or metadata each role receives.

A typical workflow has five parts:

1. The banks agree the asset, payment amount, recipient, settlement conditions and expiry or deadline.
2. Each side identifies or locks only the asset and payment states needed for that trade. A ledger may use selected UTXO states, net allocations or private coins.
3. The system checks authority, ownership, validity and double-spend protection. Depending on the architecture, this may involve validators, a notary, a Synchronizer, a Hub operator or a zero-knowledge proof.
4. Both legs are committed at the defined DvP boundary. If the transaction is atomic, both legs settle or neither does.
5. Any preparation, reassignment, deposit, withdrawal or recovery step outside that boundary must be analysed separately. “Atomic DvP” does not automatically mean the entire cross-chain lifecycle is one atomic transaction.

The critical control is not simply whether data is encrypted. It is who is allowed to see which part of the transaction, and whether the parties can verify settlement without receiving unrelated ledger information.

## Canton Network: private party views, with an executor trust boundary

Canton’s privacy model is based on distributing transaction information to the parties who need it. Participants receive party-specific projections of the ledger rather than an unrestricted copy of every transaction. The official ledger privacy specification shows how two parties can receive different views of an asset exchange: a party may see the parts in which it is an informee without seeing unrelated actions elsewhere in the transaction. The same specification also describes *shape-revealing projection*: observing Synchronizer communications can reveal structural clues about a transaction and the parties involved, even when the transaction contents remain confidential. ([Canton ledger privacy](https://docs.canton.network/overview/reference/ledger-model/privacy))

For a cash-versus-securities example, Canton documents a cross-Synchronizer DvP workflow. Cash and securities may initially sit on different Synchronizers. Both contracts are first reassigned to a common settlement Synchronizer; a single Daml transaction then exchanges the cash and securities contracts. At that final settlement step, both transfers commit or neither does. The reassignment operations are separate two-phase steps. A contract can temporarily remain in a pending-assignment state if the assignment step cannot complete. Reassignment therefore prepares the assets for atomic settlement; it is not itself the atomic exchange. ([Canton cross-Synchronizer DvP example](https://docs.canton.network/overview/reference/cross-sync-dvp-example))

Canton’s Digital Asset Registry V2 documentation adds a more concrete allocation model. Each trading party creates an allocation for each relevant account and instrument administrator. The allocation records the account’s incoming and outgoing transfer legs, but normally locks only the net amount that account must send. For example, an account receiving 3 units and sending 5 units of the same instrument locks 2 units, not the gross 5. The visibility rule is explicit: the executors see all settlement legs; each trading party and instrument administrator sees only the legs in which it participates. ([Registry settlement guide](https://docs.digitalasset.com/registry/guides/settlement); [Registry settlement concepts](https://docs.digitalasset.com/registry/reference/settlement-concepts))

That privacy model has a corresponding trust boundary. The executor is typically the trading venue. In V2, the parties trust the executors to settle the allocations together. When a settlement spans several instrument administrators, the relevant batches must be settled in the same transaction to preserve all-or-nothing behaviour. If batches are settled separately, one side of a trade can settle without the other, creating principal risk. Canton therefore offers a useful separation between counterparty visibility and executor visibility, but the executor’s role and governance are material design decisions.

The Synchronizer should not be described as having no visibility whatsoever. Canton documentation says it handles encrypted message envelopes and metadata used for routing and ordering; the ledger privacy specification separately explains that on-wire communication can reveal transaction shape. The exact metadata wording is not perfectly consistent across all Canton documentation pages, so a careful article should describe the boundary rather than claim that every form of metadata is either visible or hidden. ([Canton Synchronizer overview](https://docs.canton.network/overview/reference/synchronizer-overview); [Canton privacy model differences](https://docs.canton.network/appdev/modules/m2-privacy-differences))

## R3 Corda 5.2: selected states and a choice about the notary

Corda 5.2 uses a UTXO ledger. A transaction consumes selected input states and creates output states; those states can represent different financial instruments, including cash or bonds. A transaction is atomic: either all proposed changes are accepted or none are. The Token Selection API can claim the specific unconsumed states needed to reach a target amount, rather than requiring a participant to expose its entire vault. But the inputs and outputs in the proposed transaction still matter: the counterparty must validate and sign the transaction it is being asked to accept. Depending on the denomination and change outputs, those selected states can reveal information about the amount being used in this particular trade. ([Corda 5.2 transactions](https://docs.r3.com/en/platform/corda/5.2/developing-applications/ledger/transactions.html); [Corda 5.2 Token Selection API](https://docs.r3.com/en/platform/corda/5.2/developing-applications/api/ledger/utxo-ledger/token-selection.html))

The notary protocol changes who sees what. Under the non-validating notary protocol, the notary checks that input states have not already been consumed. Its documented view is limited: input-state references and output count, plus the time window, notary identity and transaction metadata; commands and signer identities, and signatures, are hidden. The participants still resolve the relevant transaction backchain to establish state validity. That can expose the history of a token to a virtual node that receives it, even though the notary’s own view is narrow. ([Corda 5.2 non-validating notary protocol](https://docs.r3.com/en/platform/corda/5.2/developing-applications/ledger/notaries/non-validating-notary.html))

Corda’s Transaction Privacy Enhancements change this trade-off. Participants can receive filtered input transactions with Merkle proofs, so they see the relevant outputs and notary metadata rather than every part of the predecessor transactions. In return, the contract-verifying notary must process the full transaction content to verify it. That can improve privacy between participants while increasing trust in, and disclosure to, the notary operator. R3’s documentation also makes clear that the contract-verifying notary needs a network-specific package containing the relevant contract code; the tutorial’s selection of a notary service alone does not prove which protocol a particular deployment uses. ([Corda 5.2 Transaction Privacy Enhancements](https://docs.r3.com/en/platform/corda/5.2/developing-applications/ledger/enhanced-ledger-privacy.html); [Corda notary CorDapps](https://docs.r3.com/en/platform/corda/5.2/developing-applications/ledger/notaries/notary-cordapps.html))

A practical limit on the comparison is the available example: the Corda 5.2 tutorial redeems an AppleStamp voucher against a BasketOfApples in one transaction. It demonstrates transaction composition and signatures, not an institutional cash-versus-tokenized-security deployment. The tutorial also selects its configured notary service but does not identify whether that service runs the non-validating or contract-verifying protocol. ([Corda 5.2 CorDapp flow tutorial](https://docs.r3.com/en/platform/corda/5.2/developing-applications/basic-cordapp/flows.html); [notary CPB configuration](https://docs.r3.com/en/platform/corda/5.2/developing-applications/ledger/notaries/notary-cordapps.html))

There is an important version caveat. This comparison is specifically about Corda 5.2 documentation and examples, not every Corda release. R3’s published schedule lists Corda 5.2’s end of maintenance, end of security and end of support as April 2026. That date has passed as of this article’s 26 December 2026 review, so readers evaluating a live Corda deployment should check the release and support status of the version they actually intend to operate. ([R3 Corda 5.2 platform support schedule](https://docs.r3.com/en/platform/corda/5.2/release-notes/support.html))

## Rayls Enygma: private DvP coins, not an invisible operator

Rayls takes a different route. In a Rayls Private Network, institutions operate their own Rayls Sovereign chains connected through a Private Network Hub. For the documented Enygma private-DvP design, banks can issue tokenized bonds on their own chains and exchange those bonds against Enygma cash through the Hub. The documented scope includes Enygma tokens against ERC-721 assets and fungible ERC-1155 token IDs; it does not describe a universal DvP rail for every token type or every payment asset. ([Rayls Private Network design options](https://docs.rayls.com/docs/private-network-design-options); [Rayls DvP supported scope](https://docs.rayls.com/docs/delivery-vs-payment-on-rayls-private-networks.md))

An important technical distinction is easy to miss: Enygma’s ordinary private payments and its DvP coin vaults are not the same balance model. Ordinary Enygma payment balances use Pedersen commitments. Enygma DvP uses discrete coins in per-asset Hub vaults. Each DvP coin is represented by a Poseidon commitment; spending it requires a zero-knowledge proof of ownership and a nullifier that marks the input as spent without revealing which coin it was. The Hub swap consumes both input coins and creates new coins for their new owners. ([Rayls cryptographic foundations](https://docs.rayls.com/docs/cryptographic-foundations-of-enygma); [How Enygma works](https://docs.rayls.com/docs/how-enygma-works); [Private DvP with Enygma](https://docs.rayls.com/docs/enygma-private-dvp))

The atomic boundary is specific. The exchange step is one Hub transaction: both sides’ coins change hands or neither does. Depositing assets into the DvP vault and withdrawing the resulting coins back to each institution’s chain are separate cross-chain steps. A pending swap can be cancelled or expire; the documented default validity is two days, with a permitted range greater than five hours and less than fourteen days. On cancellation or expiry, the initiator’s locked coin is replaced by a coin of the same value. ([Rayls Private DvP with Enygma](https://docs.rayls.com/docs/enygma-private-dvp))

The privacy boundary is just as important as the proof system. Other network members do not see Enygma transfer amounts or recipients from the Hub commitments alone, but they can see participant-set and event metadata, commitments, nullifiers, encrypted messages, token and timing information, and public mint/burn details. With only two participants, each knows who the other participant is; amount privacy is not counterparty anonymity. ([Rayls privacy and auditing](https://docs.rayls.com/docs/enygma-privacy-and-auditing))

The Private Network operator has broader access. Participants provide view-key material to the operator as part of network registration. The operator can decrypt Enygma activity and messages that cross the Hub, although the view key cannot spend funds; spending requires a separate spend key held by the institution. The Auditor Explorer displays decrypted cross-chain transfers and DvP details, including amounts and the two legs of a swap. The documented model has no scoped auditor view or separate auditor key: a regulator granted access sees the same network-wide data as other users of the Explorer. Activity confined to a participant’s own Sovereign chain does not cross the Hub and is outside this Hub-level operator view. ([Rayls privacy and auditing](https://docs.rayls.com/docs/enygma-privacy-and-auditing); [Private Network Auditor Explorer](https://docs.rayls.com/docs/private-network-auditor-explorer); [Private Network design options](https://docs.rayls.com/docs/private-network-design-options))

That is where the phrase **“shielded from the public, not from the auditor”** needs its operational meaning. On Rayls Sovereign, the network operator has network-wide visibility over Hub-crossing activity; the organization operating the network and the people it authorizes to use the audit tooling are therefore part of the trust model. The view key is read-only, but broad read access is still broad read access.

Rayls also documents a separate Sovereign cross-chain DvP flow in which an NFT is locked on the seller’s chain, a relayer coordinates a payment lock on the buyer’s chain, and successful completion burns and mints the NFT while releasing payment. A timeout or failed response triggers cancellation and recovery steps. This should not be conflated with Enygma’s private Hub coin-swap design: they are separate documented flows with different settlement steps and evidence boundaries. ([Rayls Sovereign internal DvP](https://docs.rayls.com/docs/rayls-sovereign-internal-dvp))

Finally, Enygma Public is a separate product edition and must be described as a **testnet pilot**, not as the production Sovereign Private Network. Rayls’ institutional privacy guide lists the Public testnet pilot as using test tokens and identifies the Rayls Foundation as holding its viewing key; the Sovereign edition instead describes the Private Network operator as the supervisor. These are different deployment and auditor arrangements. ([Rayls on-chain privacy guide, updated 23 December 2026](https://www.rayls.com/learn/onchain-privacy); [Rayls Enygma Public pilot announcement](https://www.rayls.com/blog/rayls-enygma-dvp-testnet))

## What the comparison actually tells a bank

| Question | Canton | Corda 5.2 | Rayls Enygma Sovereign |
|---|---|---|---|
| What is selectively disclosed? | Party-specific ledger projections and allocation legs | Selected UTXO inputs, outputs and relevant backchain or filtered inputs | Trade terms to the counterparty; DvP coin ownership is proved without exposing the coin’s amount in the Hub proof |
| What does the infrastructure role see? | Synchronizer routing/order metadata and transaction shape; a Registry executor sees all settlement legs | Non-validating notary sees a narrow uniqueness payload; contract-verifying notary sees full transaction content | Hub members see metadata and commitments; the Private Network operator can decrypt Hub-crossing Enygma traffic |
| Who may audit? | Application observers and executor arrangements depend on the application | Application/network observer arrangements depend on deployment | Operator-controlled network-wide Auditor Explorer; no built-in scoped auditor key in the documented model |
| Where is atomicity? | The final Daml transaction on a common Synchronizer; Registry V2 must settle all admin batches together | The committed UTXO transaction | The Hub coin exchange; deposits and withdrawals are separate |
| Main caveat | Shape leakage and executor trust | Notary protocol determines the privacy/trust trade-off; Corda 5.2 support has ended | Operator sees Hub-crossing activity; two participants do not hide each other’s identities |

The systems are not interchangeable. Canton’s strongest example here is role-based distribution and allocation settlement. Corda’s key design choice is how much history participants see versus how much transaction content the notary receives. Rayls’ documented Enygma DvP uses a proof-and-coin-vault model, but it deliberately gives the network operator broad audit visibility. None of these findings establishes that every bank deployment has the same role configuration, legal controls or production behaviour.

## What a compliance officer should ask before deployment

A bank should not approve a “private” DvP design based on the word *private* alone. It should ask:

- Which exact balance is protected: tokenized holdings in the network, unrelated ledger states, or the institution’s broader balance sheet?
- What does the counterparty see, including selected inputs, change, amounts, token IDs, timing and transaction shape?
- Which infrastructure operator, executor, notary or Synchronizer can see transaction data or metadata?
- Who controls auditor keys and access to audit tools? Is access per transaction, per participant or network-wide? Can the auditor spend, freeze or only read?
- Which step is atomic, and which deposits, reassignment, withdrawals, timeouts or recovery actions occur outside it?
- What happens if one side is locked but the other side never completes? Is the remedy a timeout, cancellation, compensating transaction or ledger repair?
- Which software release, verifier, circuit and key set are actually deployed, and are they supported and independently checked?

The last question matters for privacy systems that depend on cryptographic proofs. Rayls’ 23 December 2026 institutional guide states that Enygma Public and Sovereign use Groth16 over BN254 today and that migration away from BN254 is underway under audit; the roadmap does not give a committed delivery date. That is a vendor statement about current cryptography and planned work, not evidence that a replacement has shipped or that a specific production deployment has been upgraded. A bank should verify the exact deployed version and its associated circuit and verifier before relying on a roadmap statement. ([Rayls on-chain privacy guide](https://www.rayls.com/learn/onchain-privacy); [Ethereum Foundation BN254 advisory, 6 December 2026](https://blog.ethereum.org/en/2026/12/06/bn254-security-warning))

## What I checked

I inspected the pinned Rayls Sovereign Contracts source at commit [`ed8863885c8ed5d5d317d47a34c063907192687a`](https://github.com/raylsnetwork/rayls-sovereign-contracts/tree/ed8863885c8ed5d5d317d47a34c063907192687a), focusing on `Dvp.sol`. The `completeSwap` path validates the swap state and the two proof messages, then calls the paired settlement path that inserts new commitments into both asset vaults, nullifies the two old coin inputs and emits the settlement event. This is a source-code check of the contract’s intended settlement path, not a live DvP transaction or proof of production deployment.

A separate read-only inspection of the preserved local Private Network Hub found registered Factory, Creator, Registry and DvP runtime code and checked the Factory’s Registry and Creator pointers. The local event scan covered blocks 0–18,404 for the inspected Factory and Creator addresses and returned no matching creation events. Because the Registry is keyed by `resourceId` and does not expose a complete enumeration method, that scan does not prove that no integration exists through another address or deployment path. No local DvP transaction was executed, and no production network was inspected. ([Local PNH runtime report](https://github.com/akira01111/How-can-two-banks-settle-tokenized-assets-on-chain-without-revealing-their-balances-to-each-other-/blob/main/evidence/phase-5/PNH_ENYGMA_FACTORY_RUNTIME_CHECK_20261225.md); [pinned DvP source](https://github.com/raylsnetwork/rayls-sovereign-contracts/blob/ed8863885c8ed5d5d317d47a34c063907192687a/src/rayls-protocol/Enygma/Enygma-DVP/Dvp.sol))

## Conclusion

Two banks do not need to expose their entire ledger balances to settle a tokenized asset against payment. They need a settlement design that reveals the minimum trade-specific information to the counterparty, gives the infrastructure and oversight roles only the access the institutions have agreed to, and makes the final exchange atomic at a clearly defined boundary.

Canton, Corda and Rayls show three different ways to draw that boundary. Canton distributes party-specific views and can use allocation settlement, but its executor may see all legs. Corda selects UTXO states and can reduce participant backchain visibility with a contract-verifying notary, but that shifts trust and visibility toward the notary. Rayls Enygma DvP uses private coins and proofs for the Hub exchange, while its Private Network operator can audit Hub-crossing activity network-wide. The right choice is therefore not the platform with the strongest privacy slogan. It is the architecture whose disclosure, operator, auditor, recovery and legal-finality model matches the institutions’ actual requirements.

---

## Primary sources

### Canton Network
- [Cross-Synchronizer DvP example](https://docs.canton.network/overview/reference/cross-sync-dvp-example)
- [Ledger model privacy](https://docs.canton.network/overview/reference/ledger-model/privacy)
- [Synchronizer overview](https://docs.canton.network/overview/reference/synchronizer-overview)
- [Privacy Model Differences](https://docs.canton.network/appdev/modules/m2-privacy-differences)
- [Digital Asset Registry settlement guide](https://docs.digitalasset.com/registry/guides/settlement)
- [Digital Asset Registry settlement concepts](https://docs.digitalasset.com/registry/reference/settlement-concepts)

### R3 Corda 5.2
- [Transactions](https://docs.r3.com/en/platform/corda/5.2/developing-applications/ledger/transactions.html)
- [Token Selection API](https://docs.r3.com/en/platform/corda/5.2/developing-applications/api/ledger/utxo-ledger/token-selection.html)
- [Non-Validating Notary Protocol](https://docs.r3.com/en/platform/corda/5.2/developing-applications/ledger/notaries/non-validating-notary.html)
- [Transaction Privacy Enhancements](https://docs.r3.com/en/platform/corda/5.2/developing-applications/ledger/enhanced-ledger-privacy.html)
- [Notary CorDapps and CPB configuration](https://docs.r3.com/en/platform/corda/5.2/developing-applications/ledger/notaries/notary-cordapps.html)
- [Platform support schedule](https://docs.r3.com/en/platform/corda/5.2/release-notes/support.html)

### Rayls
- [DvP on Rayls Private Networks](https://docs.rayls.com/docs/delivery-vs-payment-on-rayls-private-networks.md)
- [Private DvP with Enygma](https://docs.rayls.com/docs/enygma-private-dvp)
- [Enygma privacy and auditing](https://docs.rayls.com/docs/enygma-privacy-and-auditing)
- [Private Network Auditor Explorer](https://docs.rayls.com/docs/private-network-auditor-explorer)
- [Private Network design options](https://docs.rayls.com/docs/private-network-design-options)
- [Cryptographic foundations of Enygma](https://docs.rayls.com/docs/cryptographic-foundations-of-enygma)
- [How Enygma works](https://docs.rayls.com/docs/how-enygma-works)
- [Rayls Sovereign internal DvP](https://docs.rayls.com/docs/rayls-sovereign-internal-dvp)
- [On-chain privacy for institutions](https://www.rayls.com/learn/onchain-privacy)
- [Enygma Public testnet pilot](https://www.rayls.com/blog/rayls-enygma-dvp-testnet)
- [PQAI roadmap, 23 December 2026](https://www.rayls.com/blog/rayls-post-quantum-roadmap)

### Independent institutional context
- [BIS Project Agorá report](https://www.bis.org/publications/project-agora-shared-programmable-platform-wholesale-cross-border-payments)
- [BIS Project Agorá findings release](https://www.bis.org/media-releases/20260527-project-agora-shows-how-tokenisation-can-improve-wholesale-cross-border-payments-work-will)
- [BIS CPMI: Tokenisation in the context of money and other assets](https://www.bis.org/publications/tokenisation-context-money-and-other-assets-concepts-and-implications-central-banks)
- [Ethereum Foundation BN254 advisory, 6 December 2026](https://blog.ethereum.org/en/2026/12/06/bn254-security-warning)

*Research cutoff for this draft: 26 December 2026. This is a documentation and source-code comparison, not a production bank-settlement validation. Apply the quest Writing Guide and Self-check prompt before submission.*