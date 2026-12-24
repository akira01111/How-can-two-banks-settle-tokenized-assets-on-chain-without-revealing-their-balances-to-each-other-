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

**Initial source review and second evidence pass recorded — 20 verified findings (2026-12-24).** New documentation findings include the Corda 5.2 tutorial redemption flow and the separate Rayls Enygma Public testnet pilot, BN254 disclosure, and pinned DvP proof-system source review. Findings comprise official documentation/vendor disclosures and pinned source-code observations. No independently reproduced DvP runtime test, deployed-contract parity check, or independent security audit is claimed.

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
