# How can two banks settle tokenized assets on-chain without revealing their balances to each other?

Two banks can settle a tokenized asset against payment without giving each other unrestricted access to unrelated ledger balances. They do this by sharing the trade-specific information needed for the exchange and making the asset and payment legs settle together through delivery-versus-payment (DvP).

The privacy boundary depends on the architecture and its roles. A counterparty, network operator, executor, notary, Synchronizer, and authorized auditor may each receive different information. This research does not claim that any design hides an institution's entire balance sheet from every party.

## Published work

- **[Read the article on Medium](https://medium.com/@0xalshaby/how-can-two-banks-settle-tokenized-assets-on-chain-without-revealing-their-balances-to-each-other-29543186784b)**
- **[Watch the YouTube explainer](https://www.youtube.com/watch?v=kIN6gbZxhEI)**

The article and video are the public-facing summaries. This repository preserves the supporting research, source provenance, technical reviews, test records, and limitations.

## Research scope

The comparison focuses on three approaches:

- **Canton Network** — party-specific ledger views, Synchronizer roles, cross-Synchronizer reassignment, and allocation-based settlement.
- **R3 Corda 5.2** — selected UTXO states, backchain visibility, and the privacy differences between non-validating and contract-verifying notary protocols.
- **Rayls Enygma Sovereign** — private DvP coin vaults, Poseidon commitments, zero-knowledge proofs, nullifiers, Hub settlement, and operator visibility.

**Enygma Public is treated separately.** It is a testnet pilot with a different visibility and auditor arrangement. It is not the same deployment model as Enygma Sovereign.

The analysis distinguishes balance confidentiality, transaction confidentiality, counterparty identity, infrastructure visibility, auditor access, and atomicity. These are related but different properties.

## Main findings

### What the designs have in common

Each approach can limit disclosure of unrelated ledger information while still exposing the trade-specific data required to validate and settle an exchange. None should be described as hiding every aspect of a transaction from every participant.

### Where the trust boundaries differ

- **Canton:** party-specific views limit what participants receive. In the Registry V2 allocation model, the executor can see all settlement legs while trading parties and instrument administrators see the legs in which they participate. Synchronizer metadata and transaction-shape visibility require careful qualification.
- **Corda 5.2:** the notary's visibility depends on the protocol. A non-validating notary has a narrower view, while a contract-verifying notary processes the full transaction content. A selected-state transaction does not mean every role sees the same filtered data.
- **Rayls Enygma Sovereign:** the Hub DvP exchange uses a dedicated private-coin model. The Hub swap is atomic, while deposits and withdrawals are separate lifecycle steps. The Private Network operator has view-key access to Enygma activity and messages crossing the Hub. This is a material part of the trust model.

These are documented design comparisons, not a production deployment ranking. The repository records where the evidence is incomplete or where examples belong to different deployment topologies.

## Independent checks

### Enygma Public testnet pilot

On **26 December 2026**, one private offer was accepted on the Enygma Public testnet pilot:

- **Exchange:** 100 RLS for 0.1 USDr.
- **Wallet receipt:** 100 RLS sent, 0.1 USDr received, and a final fee of 143.79 shielded RLS.
- **Explorer observation:** successful `relay` transaction at block 30,357,630, with 31 confirmations visible in the recording at capture.
- **[Transaction in the Rayls testnet explorer](https://testnet-explorer.rayls.com/tx/0x8e17a29c349c99b9fa31acac579a79eb404c254a54f449e5b79583893402b19f)**

The wallet receipt, recording and explorer fields are documented in the [Phase 7 acceptance report](evidence/phase-7/ENYGMA_PUBLIC_DVP_TESTNET_ACCEPTANCE_20261226.md).

This is evidence of one successful testnet-pilot acceptance. It is not a production settlement between banks. Both resulting balances were not independently decoded, and the test did not establish end-to-end production deployment or failure-path atomicity.

### Sovereign contract source review

The `completeSwap` path in [Dvp.sol](https://github.com/raylsnetwork/rayls-sovereign-contracts/blob/ed8863885c8ed5d5d317d47a34c063907192687a/src/rayls-protocol/Enygma/Enygma-DVP/Dvp.sol) was inspected at commit `ed8863885c8ed5d5d317d47a34c063907192687a`. The reviewed path validates the swap state and proof messages, inserts new commitments into both asset vaults, nullifies the old coin inputs, and emits the settlement event. This is a pinned source-code observation, not proof of production deployment.

### Local Private Network Hub inspection

A separate read-only inspection covered a preserved local PNH on **chain ID 1337**. Factory, Creator, Registry and DvP runtime code and the Factory's Registry/Creator pointers were checked. The bounded event scan covered blocks 0–18,404 and found no matching creation events at the inspected Factory and Creator addresses.

The Registry uses `resourceId` mappings that cannot be exhaustively enumerated. The scan therefore does not prove that no integration exists through another address or path. No local PNH DvP transaction was executed, and no production PNH was inspected. See the [Phase 5 runtime report](evidence/phase-5/PNH_ENYGMA_FACTORY_RUNTIME_CHECK_20261225.md).

## Research inventory

At the **26 December 2026** checkpoint, the repository contains **51 findings** and **62 source records**.

| Resource | Purpose |
|---|---|
| [Findings register](research/FINDINGS_REGISTER.csv) | Finding status, evidence class, source location, and limitations |
| [Source register](research/SOURCE_REGISTER.csv) | Source provenance, versions, access dates, and evidence notes |
| [Comparison table](comparison/COMPARISON_TABLE.md) | Cross-project assessment of privacy, visibility, DvP, atomicity, and evidence strength |
| [Canton review](technical-review/CANTON_REVIEW.md) | Canton privacy and settlement assessment |
| [Corda review](technical-review/CORDA_REVIEW.md) | Corda 5.2 UTXO and notary assessment |
| [Rayls review](technical-review/RAYLS_DVP_REVIEW.md) | Enygma DvP, lifecycle, and operator-visibility assessment |
| [Open questions](research/OPEN_QUESTIONS.md) | Unresolved items and follow-up priorities |
| [Submission checklist](submission/SUBMISSION_CHECKLIST.md) | Quest requirements and publication checks |

## Evidence and limitations

Evidence is classified by what was actually established:

- **Official claim:** a statement made by a project or authorized representative.
- **Documentation observation:** a behavior or design described in official documentation.
- **Source-code observation:** behavior visible in a pinned source version.
- **Configuration observation:** a property established from configuration artifacts.
- **Runtime observation:** behavior observed through an executed test or live system.
- **Inference:** a reasoned conclusion supported by evidence, but not directly stated or tested.
- **Unknown:** not established by the available evidence.

A verified documentation or source-code observation is not automatically runtime verification, independent security assurance, or proof of production deployment.

Current limits include the lack of a matched production-bank topology across all three platforms, no production DvP execution in this research, no independently decoded post-settlement balances for the Enygma Public pilot, and no confirmation of production bytecode parity for a specific Sovereign deployment. The exact access model must be checked against the relevant deployment rather than inferred from a product name.

## Repository map

| Path | Contents |
|---|---|
| `METHODOLOGY.md` | Research objective, evidence classes, source hierarchy, and verification procedure |
| `research/` | Scope, findings, source register, open questions, and title-answer analysis |
| `comparison/` | Cross-project comparison |
| `technical-review/` | Project-specific technical reviews |
| `evidence/phase-2` – `evidence/phase-7` | Phase reports, raw records, source audits, runtime checks, and testnet-pilot report |
| `evidence/<project>/raw/` | Source pointers and provenance records |
| `submission/` | Quest compliance checklist |
| `article/EVIDENCE_READINESS.md` | Archived pre-publication editorial assessment dated 26 December 2026; it is not the published article or the current publication status |

The published article is maintained on Medium and linked above. No copy of the article draft is stored in this repository.

## Research method

The work follows an evidence-first process. Each material claim is tied to a source, version or commit where relevant, date, and evidence class. Raw captures and provenance are kept separate from interpretation and comparative conclusions. Where a role's visibility, deployment status, or runtime behavior is not established, it is marked as unknown rather than inferred.

See [METHODOLOGY.md](METHODOLOGY.md) for the full procedure.
