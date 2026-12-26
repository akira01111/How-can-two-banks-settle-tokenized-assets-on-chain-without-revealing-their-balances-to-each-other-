# Rayls Enygma Sovereign and Private DvP Technical Review

## Review status

DOCUMENTATION AND STATIC SOURCE REVIEW COMPLETE; LOCAL DEMO PNH READ-ONLY RUNTIME CHECKS RECORDED — updated 2026-12-25. Factory/Creator configuration and event history were checked on a local PNH. No DvP transaction was executed and no production PNH was inspected.

## Scope boundary

This review concerns Enygma Sovereign and private cross-chain DvP. Enygma Public is a separate edition and is described in the reviewed official documentation as live on testnet; per the research brief, it must be labelled a testnet pilot. Do not merge evidence from the two editions.

## Verified observations

- **F-009 — Supported scope:** the reviewed documentation lists Enygma against ERC-721 and fungible ERC-1155 token IDs as supported cross-chain DvP. It lists non-fungible ERC-1155, PvP/currency exchange, non-Enygma cross-chain payments, program steps, auctions, brokers and DvP-specific auditors as unavailable in the documented production scope.
- **F-010 — Hub settlement code path:** `Dvp.sol` stores the initiator proof and locks its nullifiers in `initiateSwap`. `completeSwap` checks the shared ID and expiry/state, obtains the responder vault, unlocks the initiator nullifiers and calls `_settleOnGroupPair`. That routine validates paired proof messages and group membership, inserts commitments into both vaults and nullifies both previous coin inputs.
- **F-011 — Lifecycle boundary:** deposits and withdrawals are separate cross-chain steps. The exchange of the two Enygma DvP coins is the atomic single-Hub-transaction step. Cancellation/expiry restores the initiator's locked value as a replacement coin.
- **F-012 — Terms and Hub observability:** the counterparty receives encrypted trade terms; Enygma amounts stay hidden from other network members, while ERC-721 deposits/withdrawals and public swap lifecycle events are visible on the Hub.
- **F-013 — Operator visibility:** the Private Network operator holds participant view keys and can read/decrypt Enygma activity crossing the Hub. The view key is not a spend key. Activity confined to a Sovereign ledger and not crossing the Hub is outside that network-level view.
- **F-014 — Two-member network:** with only two participants, the documented anonymity set does not hide counterparty identity, although the Enygma transfer amount remains hidden from the other member.
- **F-015 — Relayer terms:** static relayer code carries per-swap amounts, resource IDs, token types and token IDs/addresses and compares the terms against the received swap message. This is per-transaction validation, not disclosure of a bank's unrelated balances.

## Adjacent Enygma Public testnet pilot — separate from Private Network DvP

- **F-018 — Public pilot visibility:** Rayls' 2026-11-27 announcement says Enygma Public DvP is live on testnet. It states that the public sees offer deadline and lifecycle status, not the parties/tokens/amounts; the relayer sees no more than the public; the counterparty sees the terms and maker identity; and the pilot auditor sees both parties, tokens and amounts. Rayls says the Rayls Foundation holds the auditor key on this pilot.
- The announcement says screenshots use test accounts on a private copy of the testnet chain. It is an official vendor demonstration, not an independently reproduced transaction or evidence about production.
- Do not carry this visibility matrix over to Enygma Sovereign Private Network DvP. The Public testnet pilot and Private Network Hub are separate deployment contexts.

## Cryptographic disclosure requiring scope verification

- **F-019 — BN254 dependency and migration note:** Rayls' 2026-12-07 editorial note says Enygma's zero-knowledge proofs currently run on BN254 and that it is moving the proofs off BN254 after the Ethereum Foundation's 2026-12-06 security warning. The Foundation's warning says BN254 should be treated as insecure, including against classical attackers.
- **F-020 — Pinned DvP source-code confirmation:** the latest public Enygma main head checked on 2026-12-24 was commit a2f3930b574609e384463b1510ef6755fcc4de03 (committed 2026-12-05). At this commit, source_of_true.md says DvP Initiator, DvP Destination, Payment and Auditor circuits use Groth16 over BN254; setup.go compiles the Initiator and Destination circuits with ecc.BN254.ScalarField(); and GenericGroth16Verifier.sol uses the BN254 scalar-field modulus and pairing precompile. This is stronger than a general vendor statement, but remains a pinned source observation, not deployment parity.
- This is a verified vendor disclosure and public cryptographic advisory, not proof that a specific live private-network deployment is exploitable. Exact verifier/version coverage across Enygma Public and Enygma Sovereign, and whether the migration has completed, remain unverified.

## Current vendor position and Sovereign proof-system review — 2026-12-24

- **F-021 — Both editions still use BN254 according to Rayls' 2026-12-23 guide:** Rayls says the ZK proofs in both Enygma Public and Enygma Sovereign currently use Groth16 on BN254, with the cryptography work under audit and migration off BN254 underway. It plans a full update in early 2027. The same guide distinguishes Public as a testnet pilot with test tokens and Sovereign as running on permissioned Rayls Private Networks. This is a vendor status statement; it is not independent audit or deployment evidence.
- **F-022 — Sovereign DvP verifier source:** the pinned `rayls-sovereign-contracts` main commit `ed8863885c8ed5d5d317d47a34c063907192687a` contains Enygma DvP JoinSplit and ERC-721 ownership Groth16 verifier contracts using BN254-specific parameters and the EVM pairing precompile at `0x08`. The accompanying Enygma introduction names gnark v0.14.0, Groth16 and BN254. This pinned source predates the Ethereum Foundation warning and is not deployed-bytecode parity.
- **F-023 — Sovereign proof API and setup source:** the public `rayls-sovereign-gnark-api` main commit checked on 2026-12-24 is `be20e7fb1fcbafccbc5450d0b5900e27c2e53788`, dated 2026-10-15. Production circuit compilation uses `ecc.BN254.ScalarField()`; the ceremony manifest records `curve: bn254`, epoch 2, gnark v0.14.0 and 18 circuits. It records two Phase 2 contributions in the latest listed release. The setup command explicitly labels single-party setup outputs as development/testing keys and points production keys to the ceremony. The manifest was inspected but not independently replay-verified; deployment parity is unknown.
- **F-024 — Announced replacement direction:** in its 2026-12-11 AMA recap, Rayls described a planned post-quantum ZK scheme as mostly hash-based and STARK-like, without naming the scheme. It said the work was in audit and the Enygma Public mainnet launch had been delayed by the move away from Groth16/BN254. This is roadmap information, not implementation evidence; the Public mainnet statement should not be projected onto Enygma Sovereign.
- **Bounded public-repository search:** the supplied Phase 2 capture contains 382 Enygma PR records and 17 Sovereign-contract PR records. It shows six Enygma commits reachable from captured refs after 2026-12-06, all dependency updates, and no Sovereign-contract commits in that window. The public Enygma proof API main repository was checked separately and had no commits after 2026-12-06. No public migration implementation was identified in these captured sources. This does not exclude a private branch, internal release, separate repository, or deployed change.

## Evidence and provenance

- Official documentation: `S-RAY-003` through `S-RAY-007`.
- Enygma Public DvP pilot announcement and BN254 disclosure: `S-RAY-010`.
- Enygma DvP proof-system source code: `S-RAY-011`.
- Current BN254 status and migration statement: `S-RAY-012` and `S-RAY-013`.
- Sovereign DvP verifier contracts: `S-RAY-014`.
- Sovereign proof API and trusted-setup implementation: `S-RAY-015`.
- Ethereum Foundation BN254 security advisory: `S-EF-001`.
- Enygma DvP Solidity source: `S-RAY-008`, commit `ed8863885c8ed5d5d317d47a34c063907192687a`.
- Relayer source: `S-RAY-009`, commit `b01b427de4cfc2ac66e75eba0d5070b73a3b137c`.

## Interpretation boundaries

1. Enygma amount confidentiality is not a claim that every asset, bank account, or whole bank balance sheet is hidden.
2. Counterparty encryption is not operator confidentiality: the operator's view-key model gives it visibility into Hub-crossing Enygma activity.
3. Operator access is not the same thing as a separately scoped external auditor. Reviewed docs explicitly list DvP-specific auditors as unavailable.
4. The single-chain `src/dvp/DvpSettlement.sol` contract is not used as evidence for Enygma private cross-chain DvP; the reviewed flow is `src/rayls-protocol/Enygma/Enygma-DVP/Dvp.sol`.
5. Source inspection proves the documented code path, not that a live deployment or runtime transaction was executed.

## Sovereign verifier deployment lookup and runtime boundary

- **F-025 — Per-network deployment address path:** the current official architecture describes a separate Private Network Hub for each Rayls Private Network. The Hub's `DeploymentProxyRegistryV1` is the address book; the pinned source implements `getContract(name)` and `getAllContracts()`. The Hub deployment task registers `Dvp` in that registry.
- The pinned `Dvp` source exposes `verifierContractAddress()`, which returns the `DvpVerifierAggregator` address set by `initializeDvp`. The deployment task initializes that aggregator with three proxy addresses: Enygma JoinSplit, ERC-721 ownership and ERC-1155 JoinSplit. Each proxy forwards to a separately deployed verifier implementation.
- The actual runtime lookup chain is therefore: target network's PNH RPC + its `PNH_DEPLOYMENT_PROXY_REGISTRY` → registry `Dvp` address → `Dvp.verifierContractAddress()` → aggregator's three verifier proxy references → each proxy's verifier implementation reference → runtime code and code hash.
- The DvP verifier references are private storage fields, not public getters. In the reviewed contracts, `RaylsAccessManaged` keeps its authority in an ERC-7201 namespaced slot, leaving the aggregator's declared addresses and each proxy's `verifierAddress` as ordinary Solidity storage. A runtime script can read those slots using `eth_getStorageAt`; the exact slot map must still be checked against the deployed contract version before interpreting it.
- **Important distinction:** the separate `raylsnetwork/Enygma` research repository contains a `GenericGroth16Verifier.sol`, but the pinned Sovereign PNH deployment task wires a `DvpVerifierAggregator` plus three specialised verifier contracts and proxies. Do not treat the research-repository GenericGroth16Verifier as the deployed Sovereign DvP verifier address or implementation.
- The `0x4807…` value in `.env.example-local` is a local-development example paired with `http://private-hub:3445`, not a production address. No production/partner-network RPC, chain ID, registry address, verifier addresses or runtime code hashes were available in this review. The separate local-demo PNH runtime observations are recorded under F-026 to F-029 and F-041 to F-042 below.

## Remaining verification scope

- Independently execute or trace a reproducible Enygma Private Network DvP transaction and record network, chain ID, contract addresses, transaction hash, block, procedure and results.
- Verify whether Rayls' announced migration has landed in a later public commit, release, private branch, or deployment. The latest public Enygma source commit checked (2026-12-05), Sovereign contracts commit (2026-10-15), and Sovereign proof API commit (2026-10-15) still use BN254; no post-warning implementation was identified in the captured public sources.
- Identify the exact replacement proof system and audit scope; the AMA recap describes a mostly hash-based/STARK-like direction but does not name the scheme.
- Verify the exact proof/verifier/key versions deployed separately for Enygma Public and Enygma Sovereign; compare deployed bytecode and verification keys with the pinned source. The ceremony manifest was not independently replay-verified.
- Obtain an authorised read-only RPC connection to one specific Enygma Sovereign Private Network Hub and its deployment-registry address; record chain ID, block number, registry code hash and registry results.
- Resolve the registered Dvp, call `verifierContractAddress()`, then identify the three proxy and implementation addresses from the aggregator/proxy storage; record each runtime bytecode hash.
- Compare the deployed runtime code to artifacts compiled from the exact pinned commit and compiler settings; separately verify the proof API/circuit version and corresponding verification keys. Do not treat the local .env example address as production evidence.
- Continue deployment-specific review of governance/audit API exposure and access control before making claims beyond the documented operator view-key model.


## Phase 3 local demo PNH runtime observations — 2026-12-24

- **F-026 — Local registry-to-verifier lookup:** on the local demo PNH (chain 1337, block 1977), the registry resolved Dvp, Dvp returned the DvpVerifierAggregator, and the read-only script resolved the three verifier proxies and implementation references. The report records zero transactions and no private key use. This is local-demo runtime evidence only.
- **F-027 — Source comparison divergence:** six of nine compared Solidity files match the pinned checkout. Three implementation files differ: EnygmaJoinSplitVerifier.sol, Erc721OwnershipVerifier.sol, and Erc1155JoinSplitVerifier.sol. Exact file hashes are retained in `evidence/phase-3/raw/local-demo-source-checksums.txt`.
- **F-028 — Runtime/artifact hash mismatch:** all seven runtime hashes (aggregator, three proxies, three implementations) differ from Hardhat deployed-bytecode artifact hashes compiled from the pinned checkout. The report is in `evidence/phase-3/raw/local-demo-runtime-report.json`.

### Interpretation boundary for F-026 to F-028

The local contracts image digest is `sha256:2d11c35434cbea4e5ae606c04f91fbe7518b71c5c65973a429d466291a3b879d`; the image did not expose revision/version labels. The image's `privacy-node-batches.ts` source file matched the pinned checkout by SHA-256, but that proves identity of one file only. The local contracts deployment stopped at `PUBLIC_CHAIN_ID not set`; PNH, Proofs API and privacy nodes were healthy. The three verifier implementation source differences may explain part of the runtime mismatch. They do not establish a proof-system migration, exploit, or malicious change. The aggregator/proxy hash mismatches remain unexplained even though their compared source files match. Compiler settings/version, metadata suffixes, immutable references, linked libraries and exact build provenance remain open. No DvP transaction or production bytecode parity is claimed.

See `evidence/phase-3/LOCAL_DEMO_RUNTIME_AUDIT.md` for the full method and limits.

### F-029 — Provenance of the three local verifier source differences

The three verifier implementation files in the local contracts container have exact source-content SHA-256 matches to public contracts commit `92dc71a7c9f73a78fc4b90ee542faf6aabfe2526` (2026-10-14), and do not match the later pinned commit `ed8863885c8ed5d5d317d47a34c063907192687a` (2026-10-15). The latter commit's patches for these three files change only generated `uint256 constant` Groth16 verification-key coordinates; no function or other non-constant source lines change in these files. Its commit message describes regenerating the verifiers for an updated circuit setup.

The paired public proof-API snapshot `be20e7fb1fcbafccbc5450d0b5900e27c2e53788` records epoch 2, release v2, BN254, gnark v0.14.0, and two Phase 2 contributions. This supports classifying the local source files as a **pre-key-rotation public verifier source revision**. It does not prove that the local image was built from commit `92dc71a`, that its runtime bytecode equals a build of that commit, or which proving-key version the local Proofs API loaded. The raw Solidity output hashes in the API ceremony manifest are not interchangeable with the converted verifier-source hashes in the contracts repository.

Operational question: establish whether the local Proofs API image/key set is paired with the old verifier constants in the local contracts container, or with the later epoch-2 release-v2 verifier constants. A mismatch would be a proof-compatibility/versioning issue; it is not by itself evidence of a vulnerability or production exposure. See F-029, S-RAY-019 and `evidence/phase-3/LOCAL_DEMO_RUNTIME_AUDIT.md`.

### Raw runtime hash mismatch hypothesis for aggregator and proxies (open)

The direct source files for DvpVerifierAggregator and the three specialised verifier proxies matched the pinned checkout. Their transitive source inputs did not all remain byte-identical across the public update: DvpVerifierAggregator imports IDvp.sol, whose only change in ed886388 is a NatSpec comment above an unchanged withdrawEnygma interface signature; each verifier proxy imports a verifier implementation whose generated Groth16 key constants changed. Such imported-source changes can alter the Solidity CBOR metadata trailer appended to deployed bytecode without changing the executable opcode body. No immutable declaration was found in the four directly inspected aggregator/proxy files. This is a specific metadata-only hypothesis, not a confirmed explanation; the updated read-only script now compares hashes after removing a recognised Solidity CBOR trailer. See F-028 and the Phase 3 runtime audit.

## Phase 5 local PNH EnygmaFactory/Creator runtime check — 2026-12-25

- **F-041 — Factory/Creator deployment and wiring:** the local PNH (chain ID 1337) address registry resolves EnygmaFactory `0x1429859428c0abc9c2c47c8ee9fbaf82cfa0f20f`, integration Creator `0x851356ae760d987e095750cceb3bc6014560891c`, EnygmaRegistry `0xa82ff9afd8f496c3d6ac40e2a0f282e47488cfc9` and Dvp `0x6f6f570f45833e249e27022648a26f4076f48f78`. All four addresses have runtime code. Factory `registryAdd()` and `integrationCreatorAdd()` match the registered Registry and Creator. Runtime sizes and SHA-256 values are preserved in `evidence/phase-5/PNH_ENYGMA_FACTORY_RUNTIME_CHECK_20261225.md`.
- **F-041 — Event history:** a read-only `eth_getLogs` scan from block 0 through block 18404 queried `Created(bytes32,address,address,address,address)` at the registered Factory and `IntegrationCreated(address,address,bytes32)` at the registered Creator. Both returned zero logs. The scanner reported `SCAN COMPLETE=true` and zero terminal range errors. The initial unfiltered-log script attempt failed client-side when it read `.length` from a missing RPC result; its event counts were discarded.
- **F-042 — Registry enumeration boundary:** the pinned `EnygmaRegistry.sol` maps Enygma and DvP integration addresses by `resourceId` and exposes keyed getters, but no all-resourceId enumeration function. `Dvp.addEnygmaDvpIntegrationAddress` grants a scoped role and does not maintain an enumerable integration list. Thus, the zero-event scan does not prove that no integration exists through another deployment path or address. A known resourceId or deployment transaction history is still required.

### Interpretation boundary for F-041 and F-042

The supported conclusion is limited: **no Enygma creation through the inspected Factory is evidenced by the expected Factory/Creator events through block 18404 on this local PNH.** The presence and correct wiring of Factory and Creator are verified, but an EnygmaDvpIntegration instance/resourceId and a private DvP transaction are not established. This is local-demo evidence only; it is not proof about any production Private Network.

Raw JSON custody is still incomplete. The terminal output indicates that `evidence/phase-5/raw/pnh_factory_event_scan.json` remains in the originating Codespaces workspace; its reported SHA-256 is `305271a9a78eed5d76913499d5b13a15f76f0959f31cc8f78a609a5a03671caf`; its bytes have not yet been copied and independently re-hashed in the main repository. The scanner and derived report are in the main repository. See `evidence/phase-5/PNH_ENYGMA_FACTORY_RUNTIME_CHECK_20261225.md`, `evidence/phase-5/scan_pnh_factory_events.mjs`, and Sources S-RAY-030 to S-RAY-032.


## Title-answer investigation update — 2026-12-26

- **F-047:** Enygma Private DvP does not use ordinary Enygma payment account balances. DvP assets are discrete coins in per-asset Hub vaults, represented by Poseidon commitments, spent with ZK proofs and nullifiers. Hub swap consumes both inputs and creates new coins atomically; deposit/withdraw remain separate. Ordinary Enygma payment balances use Pedersen commitments (S-RAY-033/035).
- **F-048:** Hub members see participant-set and event metadata, but not Enygma transfer amount/balances/recipients from the commitment. Private Network operator receives view keys and can decrypt Hub-crossing Enygma activity but cannot spend without spend keys. Documented audit view is network-wide, with no scoped view key; Public pilot is separate (S-RAY-034).
- **F-049:** either side can cancel a pending swap; default expiry is two days, documented range >5h and <14d; initiator's locked value is replaced by a new coin. 2026-12-23 PQAI roadmap promises replacement before mainnet without a committed date; no shipped migration or verifier/proving-key parity established (S-RAY-033/036).

Remaining: origin Codespace resourceId/tx history, integration instance, private DvP trace, metadata-stripped verifier comparison, circuit/key parity and actual operator/auditor governance.
