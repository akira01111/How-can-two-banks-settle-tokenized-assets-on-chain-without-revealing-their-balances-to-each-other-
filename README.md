# How can two banks settle tokenized assets on-chain without revealing their balances to each other?

Two banks can settle tokenized assets on-chain using privacy-preserving mechanisms and atomic Delivery-versus-Payment (DvP), without exposing their full internal balances to each other. The exact visibility depends on transaction roles, network architecture, and infrastructure access.

## Research objective

Assess how institutional blockchain architectures can coordinate tokenized-asset settlement while limiting disclosure of each bank's broader balance and transaction information.

## Scope

- **Canton Network:** stakeholder-based transaction privacy, Synchronizer roles, and a DAML asset-exchange sample.
- **R3 Corda 5.2:** peer-to-peer transaction data sharing, transaction privacy enhancements, backchain resolution, and notary model.
- **Rayls:** Sovereign Network architecture, Enygma, and private cross-chain DvP.

The comparison distinguishes balance confidentiality, transaction confidentiality, counterparty visibility, operator visibility, auditor/regulatory access, and atomicity. These are separate properties.

## Research status

**Documentation/static-source review, Phase 3 local-demo observations, and Phase 4 source-history review recorded — 35 verified findings (2026-12-25).** The original 25 findings cover Canton, Corda 5.2, and Rayls documentation/source observations. Phase 3 adds four local-demo findings: a read-only PNH lookup, a 6-of-9 source-file comparison, seven runtime hash mismatches, and a pre-key-rotation verifier-source fingerprint. Phase 4 adds a verified historical source-level withdraw-credit binding gap fixed in the 2026-10-15 Sovereign Contracts source, verifies that EnygmaDvpIntegration is wired into the pinned PNH DvP deployment path, records cached Docker image metadata, and fingerprints the cached Contracts image's EnygmaDvpIntegration.sol as an exact match to the pre-fix source. A follow-up read-only Docker check confirms that the exact cached image containing pre-fix EnygmaDvpIntegration source was used by the local contracts-contracts-1 deployment container; that container started but exited with code 3. The detailed log identifies that attempt as a partial Privacy Node B deployment (chain ID 12346), which failed at the PUBLIC_CHAIN_ID guard before its dependent RN batch. The separate Private Network Hub deployment path and EnygmaFactory status remain unknown; no pre-fix EnygmaDvpIntegration instance or production exposure has been established. The batch runtime verifier was skipped; the archive reports no running-container metadata at batch-capture time. No DvP transaction was executed, no production PNH was checked, no production bytecode parity is claimed, and no independent security audit or deployed migration is claimed.

## Repository map

| Path | Purpose |
|---|---|
| `METHODOLOGY.md` | Evidence rules and research method |
| `research/` | Scope, findings register, sources, open questions |
| `evidence/` | Raw capture provenance, source pointers, and checksums |
| `technical-review/` | Project-specific technical assessments |
| `comparison/` | Evidence-backed cross-project comparison |
| `article/` | Publication draft |
| `submission/` | Quest compliance checklist |

## Evidence policy

Every material factual claim must be traceable to a source. Distinguish official claims, documentation observations, source-code observations, configuration observations, runtime observations, inferences, and unknowns. A VERIFIED documentation or code observation is not automatically runtime verification or proof of production deployment.

## Publication target

Medium is the planned primary publication platform. The final article must follow the quest brief, use the exact question as its title, answer it in the first two sentences, and include sources for factual claims and numbers.
