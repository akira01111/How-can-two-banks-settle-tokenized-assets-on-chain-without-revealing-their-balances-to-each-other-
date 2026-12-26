# How can two banks settle tokenized assets on-chain without revealing their balances to each other?

Two banks can use privacy-preserving ledger mechanisms and atomic Delivery-versus-Payment (DvP) to settle a tokenized-asset trade while keeping unrelated balances and positions outside that transaction from being disclosed to the other bank. The trade-specific information visible to each counterparty and to infrastructure or oversight roles depends on the architecture and deployment permissions.

## Research objective

Assess how institutional blockchain architectures can coordinate tokenized-asset settlement while limiting disclosure of each bank's broader balance and transaction information.

## Scope

- **Canton Network:** stakeholder-based transaction privacy, Synchronizer roles, and a DAML asset-exchange sample.
- **R3 Corda 5.2:** peer-to-peer transaction data sharing, transaction privacy enhancements, backchain resolution, and notary model.
- **Rayls:** Sovereign Network architecture, Enygma, and private cross-chain DvP.

The comparison distinguishes balance confidentiality, transaction confidentiality, counterparty visibility, operator visibility, auditor/regulatory access, and atomicity. These are separate properties.

## Research status

**Documentation/static-source review, Phase 3 local-demo observations, Phase 4 source-history review, and Phase 5 local PNH runtime/event checks recorded — 51 verified findings and 62 source records (2026-12-26).** The original 25 findings cover Canton, Corda 5.2, and Rayls documentation/source observations. Phase 3 adds four local-demo findings: a read-only PNH lookup, a 6-of-9 source-file comparison, seven runtime hash mismatches, and a pre-key-rotation verifier-source fingerprint. Phase 4 adds a verified historical source-level withdraw-credit binding gap fixed in the 2026-10-15 Sovereign Contracts source, verifies that EnygmaDvpIntegration is wired into the pinned PNH DvP deployment path, records cached Docker image metadata, and fingerprints the cached Contracts image's EnygmaDvpIntegration.sol as an exact match to the pre-fix source. A follow-up read-only Docker check confirms that the exact cached image containing pre-fix EnygmaDvpIntegration source was used by the local contracts-contracts-1 deployment container; that container started but exited with code 3. The detailed log identifies that attempt as a partial Privacy Node B deployment (chain ID 12346), which failed at the PUBLIC_CHAIN_ID guard before its dependent RN batch. At the end of the Phase 4 review, the separate Private Network Hub deployment path and EnygmaFactory status were still unknown. The Phase 5 follow-up resolved the local PNH chain and Factory/Creator configuration as described below; it still did not identify an EnygmaDvpIntegration instance or establish production exposure. The batch runtime verifier was skipped; the archive reports no running-container metadata at batch-capture time. Phase 5 then inspected the separate local PNH (chain ID 1337): EnygmaFactory, its integration Creator, EnygmaRegistry and Dvp have runtime code; the Factory's Registry/Creator immutable pointers match the registered addresses; a complete scan through block 18404 found no Factory Created or Creator IntegrationCreated events at those addresses (F-041). The Registry's resourceId mappings cannot be exhaustively enumerated, so this does not prove that no integration exists through another path (F-042). The scanner and derived audit are committed; the raw JSON remains in the originating Codespaces workspace and is not yet mirrored to the main repository. The Phase 5 local PNH inspection did not execute a DvP transaction or inspect a production PNH. No production bytecode parity, independent security audit, or deployed cryptographic migration is claimed. Phase 7 records one successful Enygma Public testnet-pilot DvP acceptance, with the final wallet receipt, relayer transaction and external Google Drive evidence links documented in `evidence/phase-7/ENYGMA_PUBLIC_DVP_TESTNET_ACCEPTANCE_20261226.md`. This testnet result does not establish production deployment or settlement between real banks. The publication draft is maintained outside this research repository and shared separately; no publication draft is stored here. The source-batch audit is `evidence/phase-6/ARTICLE_SOURCE_BATCH_AUDIT_20261226.md`. The 41-target raw archive was hash-verified but is not mirrored into this repository; the audit records its archive hash and per-body digests.


**Title-answer checkpoint (2026-12-26):** six answer priorities remain PARTIALLY ANSWERED. Findings F-043–F-049 add Canton allocation/shape, Corda UTXO/notary/recovery, and Rayls DvP coin-vault/supervision/lifecycle evidence. Derived synthesis: `research/TITLE_ANSWER_GAP_INVESTIGATION_20261226.md`. Documentation/protocol review only; no matched production DvP runtime or whole-bank balance-sheet privacy is established.

## Repository map

| Path | Purpose |
|---|---|
| `METHODOLOGY.md` | Evidence rules and research method |
| `research/` | Scope, findings register, sources, open questions |
| `evidence/` | Raw capture provenance, source pointers, and checksums |
| `technical-review/` | Project-specific technical assessments |
| `comparison/` | Evidence-backed cross-project comparison |
| `evidence/phase-7/` | Enygma Public DvP testnet-pilot report and external visual evidence links |
| `submission/` | Quest compliance checklist |

## Evidence policy

Every material factual claim must be traceable to a source. Distinguish official claims, documentation observations, source-code observations, configuration observations, runtime observations, inferences, and unknowns. A VERIFIED documentation or code observation is not automatically runtime verification or proof of production deployment.

## Publication target

Medium is the planned primary publication platform. The final article must follow the quest brief, use the exact question as its title, answer it in the first two sentences, and include sources for factual claims and numbers.
