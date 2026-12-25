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

## Enygma DvP proof-system source

- Repository: `raylsnetwork/Enygma`
- Commit: `a2f3930b574609e384463b1510ef6755fcc4de03` (main head checked 2026-12-24; committed 2026-12-05)
- Design document: `source_of_true.md`, lines 92-129, blob SHA `727f4665d8ad5deaecc1f4308f15e0467840723b`
- DvP circuit setup: `enygma_dvp/gnark_circuits/scripts/setup.go`, lines 45-82, blob SHA `e2edd643d67119fb05fe0d3d7141d6f26a56233b`
- Solidity verifier: `enygma_dvp/contracts/core/contracts/GenericGroth16Verifier.sol`, lines 10-12 and 118-124, blob SHA `e6051d5342afdb63df652841ba70e07097e86c66`
- Proof API: `enygma_dvp/docs/proof-api.md`, lines 1-5, blob SHA `de8a905c737660f97992d2a9ed993560c524e052`
- Immutable design source: https://github.com/raylsnetwork/Enygma/blob/a2f3930b574609e384463b1510ef6755fcc4de03/source_of_true.md
- Immutable setup source: https://github.com/raylsnetwork/Enygma/blob/a2f3930b574609e384463b1510ef6755fcc4de03/enygma_dvp/gnark_circuits/scripts/setup.go
- Immutable verifier source: https://github.com/raylsnetwork/Enygma/blob/a2f3930b574609e384463b1510ef6755fcc4de03/enygma_dvp/contracts/core/contracts/GenericGroth16Verifier.sol

Static source observation only. This does not establish bytecode/verifier parity with any deployed Enygma Public or Enygma Sovereign environment.

## Current BN254 status — official vendor documentation

- Page: Onchain Privacy: A Guide for Institutions (2027)
- Last updated: 2026-12-23; accessed 2026-12-24
- URL: https://www.rayls.com/learn/onchain-privacy
- Finding: Rayls states both Enygma Public and Enygma Sovereign still use Groth16/BN254 and that migration off BN254 is underway under audit, with a full update planned for early 2027.
- Boundary: vendor status statement; not an independent audit report or deployed-code verification.

## Rayls AMA recap — planned proof-system direction

- Page: https://www.rayls.com/blog/quantum-ai-privacy-ama-recap
- Published: 2026-12-11; accessed 2026-12-24
- Relevant sections: "What will Rayls Enygma move to?" and the mainnet-launch timing statement.
- Finding: Rayls describes a planned mostly hash-based/STARK-like post-quantum ZK scheme, without naming it; it says the work is in audit and that moving away from Groth16/BN254 delayed Enygma Public mainnet launch.
- Boundary: roadmap only; not implementation evidence. The Public mainnet timing must not be projected onto Enygma Sovereign.

## Sovereign Enygma DvP verifiers

- Repository: `raylsnetwork/rayls-sovereign-contracts`
- Commit: `ed8863885c8ed5d5d317d47a34c063907192687a` (main, committed 2026-10-15)
- Enygma introduction: `docs/enygma/Enygma_Introduction.md`, lines 1341-1351, blob SHA `0622cb591157efacc4d0fd7798ef67269d0bb98b`
- DvP JoinSplit verifier: `src/rayls-protocol/Enygma/Enygma-DVP/EnygmaJoinSplitVerifier.sol`, lines 6-32 and 693-761, blob SHA `f13e2ba1cfdb68ddbe8aa96031f014c729bb5d5b`
- ERC-721 ownership verifier: `src/rayls-protocol/Enygma/Enygma-DVP/Erc721OwnershipVerifier.sol`, lines 6-32 and 441-509, blob SHA `696d5b2032db16ac4ce1096f4707ffa406cd15dc`
- DvP deposit verifier sample: `src/rayls-protocol/Enygma/Enygma-Payments/EnygmaDepositToDvpVerifierk2.sol`, lines 6-32 and 558-626, blob SHA `f3145836e2739503f5fc01b68730ed173f124065`
- Immutable JoinSplit source: https://github.com/raylsnetwork/rayls-sovereign-contracts/blob/ed8863885c8ed5d5d317d47a34c063907192687a/src/rayls-protocol/Enygma/Enygma-DVP/EnygmaJoinSplitVerifier.sol
- Immutable ERC-721 source: https://github.com/raylsnetwork/rayls-sovereign-contracts/blob/ed8863885c8ed5d5d317d47a34c063907192687a/src/rayls-protocol/Enygma/Enygma-DVP/Erc721OwnershipVerifier.sol

## Sovereign Private Network deployment registry and DvP verifier wiring

Official architecture pages, accessed 2026-12-24:
- Enygma Sovereign: https://docs.rayls.com/docs/a-warm-introduction-to-rayls-enygma
- Private Network Technical Architecture: https://docs.rayls.com/docs/private-network-architecture
- Running Rayls Enygma: https://docs.rayls.com/docs/running-rayls-enygma

Pinned source repository: `raylsnetwork/rayls-sovereign-contracts`, commit `ed8863885c8ed5d5d317d47a34c063907192687a` (2026-10-15).

| File | Lines reviewed | Blob SHA | What it establishes |
|---|---:|---|---|
| `src/rayls-protocol/DeploymentProxyRegistry/DeploymentProxyRegistryV1.sol` | 75-85; 151-191; 205-223 | `76d78dc7520cb7d855bccf0c904f443607890baf` | Network address book; name-to-address lookup and enumeration |
| `src/rayls-protocol/Enygma/Enygma-DVP/Dvp.sol` | 157-158; 188-192 | `af2b4ecc897aaa144b77dd918f549c2a3ba15af0` | Dvp exposes its verifier aggregator address |
| `src/rayls-protocol/Enygma/Enygma-DVP/DvpVerifierAggregator.sol` | 11-23 | `052bdf786bf94a4c93cf3d1370ad1a9c14d44f10` | Three specialised verifier proxy references are set at initialization |
| `hardhat/tasks/deploy/private-hub-batches.ts` | 255-291 | `e958bb414369590c1990432d435fd0dff794d0a2` | Deploys DvpVerifierAggregator and specialised JoinSplit/ERC-721/ERC-1155 implementations and proxies, then wires them to Dvp |
| `hardhat/tasks/deploy/private-hub.ts` | 475-511; 594-619; 704-725 | `f5f9a0f989d6e24c8ffd8bd356211283529aa0bc` | Registers Dvp in the address book and sets Enygma/DvP configuration |
| `src/privateHub/AccessControl/RaylsAccessManaged.sol` | 1-50 | `92cac7c0d66e14605e4bd8d451721aabef570bd4` | Authority is stored in an ERC-7201 namespaced slot |
| `.env.example-local` | 24-31 | `ac1379e1c3b33018fe5b35b1ab45e4b7f303ccfb` | PNH RPC and registry values shown are local Docker development examples only |

Important lookup detail:
- Registry `getContract("Dvp")` → Dvp `verifierContractAddress()` → DvpVerifierAggregator.
- Aggregator fields are private storage addresses for Enygma JoinSplit, ERC-721 ownership and ERC-1155 JoinSplit verifier proxies.
- Each specialised proxy has a private `verifierAddress` field referring to its implementation. These references can be read from storage only after verifying the deployed version's storage layout.
- The separate `raylsnetwork/Enygma` research repository's `GenericGroth16Verifier.sol` is not the verifier wired by the pinned Sovereign PNH deploy task. Do not conflate the two.

No specific production PNH RPC URL, registry address, chain ID, deployed verifier addresses or runtime code hashes were available in this review. Deployment parity remains open.

## Sovereign proof API and trusted-setup source

- Repository: `raylsnetwork/rayls-sovereign-gnark-api`
- Commit: `be20e7fb1fcbafccbc5450d0b5900e27c2e53788` (main, committed 2026-10-15)
- Setup command: `cmd/setup/setup_keys_verifiers/setup_keys_verifiers.go`, lines 76-91, blob SHA `734739534d28b9df5cfe8fe07c51705110bad23f`
- Production circuits compile: `internal/ceremony/circuits.go`, lines 33-70, blob SHA `877696780dee376112cd895edbb6f88d7a8e3013`
- Ceremony manifest: `ceremony/manifest.json`, lines 1-6, 163-168, 222-226, 304-308, blob SHA `7480d14be0b8134949e454ae67aa2e721684f9f2`
- Ceremony design and production/dev key boundary: `docs/trusted-setup-ceremony.md`, lines 74-103, blob SHA `94988d38361132baca343e1d553fae2bac840343`
- Immutable setup source: https://github.com/raylsnetwork/rayls-sovereign-gnark-api/blob/be20e7fb1fcbafccbc5450d0b5900e27c2e53788/cmd/setup/setup_keys_verifiers/setup_keys_verifiers.go
- Immutable manifest: https://github.com/raylsnetwork/rayls-sovereign-gnark-api/blob/be20e7fb1fcbafccbc5450d0b5900e27c2e53788/ceremony/manifest.json

Static source/manifest inspection only. The ceremony transcript was not independently replay-verified; public-source state is not deployed-code parity.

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

## EnygmaFactory, Creator and registry integration path — local PNH follow-up

- Accessed: 2026-12-25.
- Repository: `raylsnetwork/rayls-sovereign-contracts`.
- Commit: `ed8863885c8ed5d5d317d47a34c063907192687a`.
- `src/rayls-protocol/Enygma/Enygma-Payments/EnygmaFactory.sol`, lines 73-90 and 225-250, blob SHA `f0b2a159e12cd3efeec5a92ffe60f988dc359f7a`: `initiateEnygmaCreation` lifecycle, DvP registration call, `Created` event and resourceId-keyed getters.
- `src/rayls-protocol/Enygma/Enygma-Payments/DvpIntegrationCreator.sol`, lines 7-20, blob SHA `c9da9fe721e4f1b94ea97e470f668bbd030da63a`: creation of `EnygmaDvpIntegration` and `IntegrationCreated` event.
- `src/rayls-protocol/Enygma/Enygma-Payments/EnygmaRegistry.sol`, lines 7-8 and 34-48, blob SHA `6090faca78dd2aae7059139b176e4b07f6db6bf3`: resourceId-keyed Enygma/integration mappings and keyed getters; no all-resourceId enumeration function.
- `src/rayls-protocol/Enygma/Enygma-DVP/Dvp.sol`, lines 169-184, blob SHA `af2b4ecc897aaa144b77dd918f549c2a3ba15af0`: restricted integration registration setter; no public integration-list getter.
- Immutable Factory source: https://github.com/raylsnetwork/rayls-sovereign-contracts/blob/ed8863885c8ed5d5d317d47a34c063907192687a/src/rayls-protocol/Enygma/Enygma-Payments/EnygmaFactory.sol
- Immutable Creator source: https://github.com/raylsnetwork/rayls-sovereign-contracts/blob/ed8863885c8ed5d5d317d47a34c063907192687a/src/rayls-protocol/Enygma/Enygma-Payments/DvpIntegrationCreator.sol
- Immutable Registry source: https://github.com/raylsnetwork/rayls-sovereign-contracts/blob/ed8863885c8ed5d5d317d47a34c063907192687a/src/rayls-protocol/Enygma/Enygma-Payments/EnygmaRegistry.sol

Static source observation. It defines the event and registry boundaries used by F-041/F-042; it does not establish a deployed production integration.
