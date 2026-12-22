# Rayls Enygma Sovereign and Private DvP Technical Review

## Review status

NOT STARTED — repository inspection and runtime verification are pending.

## Scope boundary

This review concerns the Rayls Sovereign / Private Network architecture and the Enygma private DvP mechanism relevant to institutional settlement. Enygma Public must be treated separately and described as a testnet pilot where relevant.

## Components to inspect

- Sovereign Network architecture.
- Private Network Hub.
- Enygma commitments, proofs, and verification.
- Private DvP contracts and settlement flow.
- Relayer and cross-network messaging components.
- Operator, governance, and view-key access boundaries.

## Review questions

1. Which assets and payment instruments are supported by the documented DvP implementation?
2. How are both settlement legs validated and made atomic?
3. What is visible on the Hub?
4. What can each bank see?
5. What can the Private Network operator see?
6. What auditor capabilities exist today, and which are not supported?
7. What can be demonstrated through source code?
8. Is a reproducible testnet transaction available, and what does it establish?

## Evidence log

| ID | Repository / artifact | Commit / version | File / line / transaction | Observation | Classification |
|---|---|---|---|---|---|
| — | — | — | — | No independent verification recorded yet | UNKNOWN |

## Required caution

Do not claim that operator visibility is equivalent to auditor visibility. Do not claim DvP-specific auditor functionality unless current implementation evidence supports it.
