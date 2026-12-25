# Phase 5 Local PNH EnygmaFactory Runtime Audit

## Status and scope

**LOCAL_DEMO_RUNTIME only.** This record covers the preserved local Rayls Private Network Hub on chain ID `1337`; it is not a named institutional network or production deployment. Capture date: **2026-12-25**. Runtime observations were supplied as terminal output from read-only JSON-RPC calls. The event-scan procedure is preserved as a repository script. No transaction was submitted and no container, contract, or chain state was modified by these checks.

## Environment and stack

- RPC target used in the local Codespace: `http://127.0.0.1:3445`.
- Chain ID: `0x539` (decimal `1337`).
- Latest block at the successful event scan: `0x478e` (decimal `18404`).
- Source baseline used for interpretation: `raylsnetwork/rayls-sovereign-contracts` commit `ed8863885c8ed5d5d317d47a34c063907192687a`.
- The runtime hashes below are local-chain observations; they are not source/build parity claims.
- No private key was used and no transaction was sent.

## F-041 — EnygmaFactory and integration Creator are deployed and correctly wired

Evidence class: `RUNTIME_OBSERVATION`. Status: `VERIFIED` within this local PNH only.

The registered Factory, Creator, Registry and DvP addresses were read from the local PNH registry. `eth_getCode` returned non-empty runtime code for all four addresses:

| Component | Address | Runtime bytes | Runtime SHA-256 |
|---|---|---:|---|
| EnygmaFactory | `0x1429859428c0abc9c2c47c8ee9fbaf82cfa0f20f` | 9,901 | `94a29e17ed4fb1365549e7b92502b47bf9bed0bd10c6461d43a667c2d3fbd28b` |
| Integration Creator | `0x851356ae760d987e095750cceb3bc6014560891c` | 15,563 | `f164692c6a168aca0acf9babcae7ccd5d4a865df0db6c5f3f774465bcb1d37ce` |
| EnygmaRegistry | `0xa82ff9afd8f496c3d6ac40e2a0f282e47488cfc9` | 1,544 | `bc7cee90efa8857f9c4db931ac49e9b85d44d9cbfa283f9f1c72fea2503eeadf` |
| Dvp | `0x6f6f570f45833e249e27022648a26f4076f48f78` | 21,470 | `6383a7dfbb4c949481198552387522299e159791b7a45eef23b4fe8bb46611c5` |

Read-only `eth_call` results from the Factory:

| Getter | Returned address |
|---|---|
| `registryAdd()` | `0xa82ff9afd8f496c3d6ac40e2a0f282e47488cfc9` |
| `integrationCreatorAdd()` | `0x851356ae760d987e095750cceb3bc6014560891c` |
| `settingsContractAdd()` | `0x9e545e3c0baab3e08cdfd552c960a1050f373042` |
| `enygmaTeleport()` | `0xf5059a5d33d5853360d16c683c16e67980206f36` |
| `enygmaCreator()` | `0x1613beb3b2c4f22ee086b2b38c1476a3ce7f78e8` |
| `vaultCreatorAdd()` | `0x998abeb3e57409262ae5b751f60747921b33613e` |

Both address-integrity checks passed: `registryAdd()` matches the registered EnygmaRegistry address, and `integrationCreatorAdd()` matches the registered integration Creator address. This confirms that the Factory instance inspected is wired to the expected Registry and Creator on this local chain.

## F-041 — Factory and Creator creation-event scan

Evidence class: `RUNTIME_OBSERVATION`. Status: `VERIFIED` for the scanned addresses, event signatures and block range.

The first unfiltered log-query attempt failed in the client script while reading `.length` from a missing RPC `result`. Its event counts were discarded. The follow-up scanner queried event topics in 1,000-block ranges and recursively split any range that returned an RPC error. The successful scan covered block `0` through block `18404` for both addresses:

| Contract | Event signature | `topic0` | Matching logs |
|---|---|---|---:|
| EnygmaFactory `0x1429859428c0abc9c2c47c8ee9fbaf82cfa0f20f` | `Created(bytes32,address,address,address,address)` | `0xbd1280d6907c94711b3ea1a503709d477e5728e5a44fd3a6c59f5978ed157c9e` | 0 |
| Creator `0x851356ae760d987e095750cceb3bc6014560891c` | `IntegrationCreated(address,address,bytes32)` | `0x89ee7c9f834719914c9fbc4e5992563a409e939e7e6796eabfdf586954047480` | 0 |

Scanner summary:

- `SCAN COMPLETE: true`.
- `TERMINAL ERRORS: 0`.
- Scanned block interval: `0–18404` inclusive.
- Raw artifact SHA-256 reported by the executing Codespace: `305271a9a78eed5d76913499d5b13a15f76f0959f31cc8f78a609a5a03671caf`.

**Interpretation:** no successful Enygma creation through this specific Factory is evidenced by the two expected creation events in the scanned local-chain history. This result does not prove that no integration exists through another address, deployment path, or network.

## F-042 — Source-level limit on integration enumeration

Evidence class: `SOURCE_CODE_OBSERVATION`. Status: `VERIFIED` at the pinned source commit.

The pinned `EnygmaRegistry.sol` stores `resourceIdToEnygma` and `resourceIdToDvpIntegration` as mappings keyed by `bytes32`, and exposes getters that require a known resource ID. It has no function to enumerate every resource ID. Relevant source locations: `EnygmaRegistry.sol:7–8, 34–48`.

The pinned `Dvp.sol` exposes `addEnygmaDvpIntegrationAddress(address)` as a restricted function, but the shown implementation grants a scoped role and does not append the address to a public list. No getter enumerating all registered Enygma integrations is exposed there. Relevant source location: `Dvp.sol:169–184`.

The Factory creation path emits `Created` after registering the integration with DvP (`EnygmaFactory.sol:225–242`); the Creator emits `IntegrationCreated` during `createIntegration` (`DvpIntegrationCreator.sol:7–20`). This is why those two event signatures were selected for the scan.

**Limit:** the zero-event result bounds the conclusion to those exact addresses and event signatures. Without a known `resourceId` or full deployment transaction history, the Registry mappings cannot be exhaustively queried. The scan must not be described as proof that no EnygmaDvpIntegration contract exists anywhere on the local network.

## Source references

All source references below are pinned to `ed8863885c8ed5d5d317d47a34c063907192687a`:

- `EnygmaFactory.sol`: [source](https://github.com/raylsnetwork/rayls-sovereign-contracts/blob/ed8863885c8ed5d5d317d47a34c063907192687a/src/rayls-protocol/Enygma/Enygma-Payments/EnygmaFactory.sol), lines 73–90 and 225–250; blob `f0b2a159e12cd3efeec5a92ffe60f988dc359f7a`.
- `DvpIntegrationCreator.sol`: [source](https://github.com/raylsnetwork/rayls-sovereign-contracts/blob/ed8863885c8ed5d5d317d47a34c063907192687a/src/rayls-protocol/Enygma/Enygma-Payments/DvpIntegrationCreator.sol), lines 7–20; blob `c9da9fe721e4f1b94ea97e470f668bbd030da63a`.
- `EnygmaRegistry.sol`: [source](https://github.com/raylsnetwork/rayls-sovereign-contracts/blob/ed8863885c8ed5d5d317d47a34c063907192687a/src/rayls-protocol/Enygma/Enygma-Payments/EnygmaRegistry.sol), lines 7–8 and 34–48; blob `6090faca78dd2aae7059139b176e4b07f6db6bf3`.
- `Dvp.sol`: [source](https://github.com/raylsnetwork/rayls-sovereign-contracts/blob/ed8863885c8ed5d5d317d47a34c063907192687a/src/rayls-protocol/Enygma/Enygma-DVP/Dvp.sol), lines 169–184; blob `af2b4ecc897aaa144b77dd918f549c2a3ba15af0`.

## Evidence files and provenance

| Artifact | Repository location | Classification | Custody/status |
|---|---|---|---|
| Event scanner | `evidence/phase-5/scan_pnh_factory_events.mjs` | Reproducible method/tool | Stored in main repository; read-only JSON-RPC scanner |
| Runtime/event analysis | `evidence/phase-5/PNH_ENYGMA_FACTORY_RUNTIME_CHECK_20261225.md` | Derived report | Stored in main repository |
| Raw event scan JSON | `evidence/phase-5/raw/pnh_factory_event_scan.json` | Raw RPC capture | Reported present in originating Codespaces workspace; not yet copied to the main repository or independently re-hashed there |

The terminal output and reported checksum are user-supplied. The raw JSON bytes have not yet been independently verified in the main repository. The report and register entries are derived records and do not replace the raw request/response archive.

## Remaining questions

- Recover relevant `resourceId` values from deployment configuration, deployment transactions, or other preserved artifacts.
- Query `EnygmaRegistry.getEnygmaAddress(resourceId)` and `getDvpIntegrationAddress(resourceId)` for each recovered ID.
- Inspect runtime code and source/build parity for every non-zero integration address found.
- Execute and capture a separate private DvP transaction only if the goal requires end-to-end runtime verification; no such transaction was performed in this pass.
- Mirror the original raw JSON into the main repository and verify its SHA-256 before marking raw evidence archival complete.

## Interpretation boundary

This is a local development-chain observation. It does not establish production deployment, the absence of alternate Enygma deployment paths, deployed-code parity with the pinned source, or successful private DvP settlement. Keep F-041 and F-042 separate: F-041 records what the local RPC scan observed; F-042 records the source-level limit on how far that observation can be generalized.
