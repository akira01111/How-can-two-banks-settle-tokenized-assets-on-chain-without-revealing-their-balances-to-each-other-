# Rayls — Raw Source Pointers

Access date: 2026-12-24.

## Enygma DvP contract

- Repository: `raylsnetwork/rayls-sovereign-contracts`
- Commit: `ed8863885c8ed5d5d317d47a34c063907192687a`
- File: `src/rayls-protocol/Enygma/Enygma-DVP/Dvp.sol`
- Lines reviewed: 623-681; 969-1094; 1117-1198
- Blob SHA: `af2b4ecc897aaa144b77dd918f549c2a3ba15af0`
- Immutable source: https://github.com/raylsnetwork/rayls-sovereign-contracts/blob/ed8863885c8ed5d5d317d47a34c063907192687a/src/rayls-protocol/Enygma/Enygma-DVP/Dvp.sol

## Relayer swap agreement validation

- Repository: `raylsnetwork/rayls-sovereign-relayer`
- Commit: `b01b427de4cfc2ac66e75eba0d5070b73a3b137c`
- File: `dvp/service/swap_agreement.go`
- Lines reviewed: 68-163
- Blob SHA: `1d74f16d0d413d0fbf1677a443d6af67395e08a1`
- Immutable source: https://github.com/raylsnetwork/rayls-sovereign-relayer/blob/b01b427de4cfc2ac66e75eba0d5070b73a3b137c/dvp/service/swap_agreement.go

## Relayer DvP message fields

- Same repository and commit.
- File: `types/dvp.go`
- Lines reviewed: 14-34
- Blob SHA: `1038e6d4504a1762e9a02a618ae5112393d3a15d`
- Immutable source: https://github.com/raylsnetwork/rayls-sovereign-relayer/blob/b01b427de4cfc2ac66e75eba0d5070b73a3b137c/types/dvp.go

## Official documentation captures

| Document | URL | Captured SHA-256 / date |
|---|---|---|
| DvP on Rayls Private Networks | https://docs.rayls.com/docs/delivery-vs-payment-on-rayls-private-networks.md | `d5fb46fe6526fd792d29d7068c2503ad34f3ff4e41c357ed402b27afad0cc7b3`; updated 2026-10-22 |
| Enygma Sovereign | https://docs.rayls.com/docs/enygma-sovereign | `6fc81362b2bad42a0356e7443a311b78f4444c6b1ba2390d532d59674099f0ca`; updated 2026-12-10 |
| Running Rayls Enygma | https://docs.rayls.com/docs/running-rayls-enygma.md | `3216e153a10f707c9f99994dec9c279e575810bf2cab198761df205097bf9bfb`; updated 2026-11-25 |
| Interacting with Rayls | https://docs.rayls.com/docs/interacting-with-rayls | `4f640d515239c86fb53c7c51f6e3e394b383ec1272b9e4d9e68229edbf7c5d5b`; updated 2026-10-22 |
| Private DvP with Enygma | https://docs.rayls.com/docs/enygma-private-dvp | Reviewed 2026-12-24 |
| Who sees what | https://docs.rayls.com/docs/enygma-privacy-and-auditing | Reviewed 2026-12-24 |

Do not use the generic single-chain `src/dvp/DvpSettlement.sol` file as evidence for Enygma private cross-chain DvP.
