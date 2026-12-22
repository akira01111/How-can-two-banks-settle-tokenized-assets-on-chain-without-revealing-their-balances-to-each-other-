# How can two banks settle tokenized assets on-chain without revealing their balances to each other?

Two banks can settle tokenized assets on-chain using privacy-preserving mechanisms and atomic Delivery-versus-Payment (DvP), without exposing their full internal balances to each other. This research compares how Canton Network, R3 Corda, and Rayls approach private interbank settlement.

## Research objective

Assess how institutional blockchain architectures can coordinate tokenized-asset settlement while limiting disclosure of each bank's broader balance and transaction information.

## Scope

- **Canton Network:** stakeholder-based transaction privacy and atomic DvP.
- **R3 Corda:** peer-to-peer transaction data sharing, transaction flows, and notary model.
- **Rayls:** Sovereign Network architecture, Enygma, and private DvP.

The comparison will distinguish balance confidentiality, transaction confidentiality, counterparty visibility, operator visibility, and auditor/regulatory access. These are separate properties and must not be treated as interchangeable.

## Research status

**Status: Research setup.** No final technical conclusions or independent test results are claimed yet. Findings will be added only after source review and, where possible, independent code or runtime verification.

## Repository map

| Path | Purpose |
|---|---|
| `METHODOLOGY.md` | Evidence rules and research method |
| `research/` | Scope, findings register, sources, open questions |
| `evidence/` | Captured primary-source and verification evidence |
| `technical-review/` | Project-specific technical assessments |
| `comparison/` | Cross-project comparison |
| `article/` | Publication draft |
| `submission/` | Quest compliance checklist |

## Evidence policy

Every material factual claim must be traceable to a source. Distinguish official claims, documentation observations, source-code observations, configuration observations, runtime observations, inferences, and unknowns. Do not describe a planned test as completed, or a documented capability as independently verified.

## Publication target

Medium is the planned primary publication platform. The final article must follow the quest brief, use the exact question as its title, answer it in the first two sentences, and include sources for factual claims and numbers.
