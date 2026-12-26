# Initial Source Capture Manifest

## Bundle provenance

- User-supplied artifact: `first-pass-raw-bundle.tar.gz`
- Captured through a GitHub Codespaces research environment on 2026-12-24.
- SHA-256: `e419fe8ab49bd1de2dcbacdada792b800c810eaa7bbbba882a59d0e415411508`
- Archive integrity was checked after upload; all files listed in the archive were readable.
- The bundle contains GitHub search JSON, repository/commit metadata, downloaded Canton and Rayls docs, and stderr logs.
- Search failures caused by GitHub Code Search API rate limits are acquisition errors, not evidence that a repository or feature is absent.
- Corda documentation `curl` HTTP 403 was a fetch restriction. The official Corda 5.2 documentation pages were reviewed separately through the browser.

## Supplemental primary-source review

The following primary sources were reviewed directly in the browser on 2026-12-24 and registered as derived source records. Their full page bodies were not part of the original first-pass-raw-bundle.tar.gz capture; the source URLs and precise scope are recorded in research/SOURCE_REGISTER.csv. Do not describe these as locally archived raw snapshots unless a later capture is added.

- Corda 5.2 CorDapp tutorial: https://docs.r3.com/en/platform/corda/5.2/developing-applications/basic-cordapp.html, plus its flows.html and contract.html pages.
- Rayls Enygma Public DvP testnet announcement: https://www.rayls.com/blog/rayls-enygma-dvp-testnet (published 2026-11-27; editorial note 2026-12-07).
- Ethereum Foundation BN254 warning: https://blog.ethereum.org/en/2026/12/06/bn254-security-warning (published 2026-12-06).
- Rayls Enygma source repository at commit `a2f3930b574609e384463b1510ef6755fcc4de03` (main head checked 2026-12-24; committed 2026-12-05), including pinned DvP setup/verifier files and blob SHAs recorded in `evidence/rayls/raw/source-pointers.md`.

## Phase 2 Rayls BN254 evidence archive — user-supplied capture

- Archive: `phase-2-rayls-bn254.tar.gz`
- SHA-256: `4d95556742aa35a3301e54f7eff41b288da32864ba5aeb658945c031b28b74c0`
- Size: 876,707 bytes
- Inspected: 2026-12-24; tar extraction succeeded.
- Contents include Enygma and Sovereign-contracts commit/branch metadata, GitHub CLI PR JSONL, crypto-search output, selected source files and empty stderr logs.
- Coverage: 382 Enygma PR records, 17 Sovereign-contracts PR records, 299 Enygma branch refs, 7 contracts branch refs, 6 Enygma commits reachable from captured refs after 2026-12-06, and 0 contracts commits in that window.
- The six Enygma commit records are dependency updates; the capture shows no post-warning implementation of the announced BN254 migration. This is a bounded public-ref/PR search, not proof that no private branch, internal release, other repository or deployed change exists.
- The bundled `metadata/SHA256SUMS.txt` self-check is invalid: it hashes itself while the shell redirection has it empty. All other 21 extracted files pass the detached corrected checksum list at `evidence/phase-2/SHA256SUMS.detached.txt`.
- Archive audit and limits: `evidence/phase-2/PHASE2_AUDIT.md`.
- **Storage boundary:** the original Phase 2 binary archive was uploaded and audited in this conversation, but is not stored as a binary file in this repository. Only its SHA-256, corrected detached checksums and audit are committed here. Do not describe the archive bytes themselves as committed.
- A text scan of the uploaded archive found no literal account identifier.

## Supplemental Rayls primary sources reviewed 2026-12-24

- Current Onchain Privacy guide: https://www.rayls.com/learn/onchain-privacy (last updated 2026-12-23); records the vendor's current BN254 status for both Enygma editions and migration-under-audit statement.
- Rayls AMA recap: https://www.rayls.com/blog/quantum-ai-privacy-ama-recap (published 2026-12-11); records the unnamed hash-based/STARK-like post-quantum proof direction and Public mainnet timing statement.
- Sovereign contracts source: `raylsnetwork/rayls-sovereign-contracts` commit `ed8863885c8ed5d5d317d47a34c063907192687a`.
- Sovereign proof API and ceremony source: `raylsnetwork/rayls-sovereign-gnark-api` commit `be20e7fb1fcbafccbc5450d0b5900e27c2e53788`.
- Immutable file pointers and blob SHAs: `evidence/rayls/raw/source-pointers.md`.

## Sovereign target-network lookup method — source review

Official Rayls architecture documentation and pinned deployment source were reviewed 2026-12-24. Per-network deployment lookup and source pointers are recorded in `evidence/rayls/raw/source-pointers.md` and finding F-025.

The reviewed source path is: target Private Network Hub's `DeploymentProxyRegistryV1.getContract("Dvp")` → `Dvp.verifierContractAddress()` → `DvpVerifierAggregator` → three specialised verifier proxies → implementation addresses. The Hub address book is network-specific; the example registry in `.env.example-local` is local development configuration only.

No target production network RPC, chain ID, deployment registry address, actual verifier addresses, block number or deployed runtime bytecode hashes were available. This review therefore establishes the supported verification method, not the deployed version of any named production network.

## Phase 3 deployment-verification procedure

- The read-only runtime audit script is `evidence/phase-3/verify_pnh_runtime.mjs`.
- The execution and interpretation guide is `evidence/phase-3/RUNTIME_VERIFICATION_RUNBOOK.md`.
- Both are authored for the pinned `rayls-sovereign-contracts` commit `ed8863885c8ed5d5d317d47a34c063907192687a`.
- The script uses only read-only JSON-RPC calls and requires a target network's `PNH_RPC_URL` and `PNH_DEPLOYMENT_PROXY_REGISTRY` in the authorised local environment. It does not use a private key or send transactions.
- It resolves the DvP verifier chain, reads runtime code hashes and compares the verifier/aggregator/proxy code with local artifacts compiled from the pinned source. Output masks addresses and omits the RPC URL.
- This procedure has not yet been run against a named target Private Network Hub. Runtime address/bytecode parity remains OPEN.

## Repository snapshots recorded by the first pass

| Repository | Branch | Commit | Commit date |
|---|---|---|---|
| `digital-asset/canton` | `main` | `b2faf0559f2781ec39cca9b3c4769027d5e9af08` | 2026-12-18 |
| `canton-network/cf-docs` | `main` | `396f3afa2974a3a4ca35e7a54985066e7f34a9ab` | 2026-12-22 |
| `corda/corda-runtime-os` | `release/os/5.3` | `3a0e4051d01dc2efdf72a39f4d7a6aef8e828bff` | 2026-08-03 |
| `corda/corda` | `release/os/4.15` | `d9b24bf808c7d93cc58f00e77d76634c2d373bea` | 2026-12-21 |
| `raylsnetwork/Enygma` | `main` | `a2f3930b574609e384463b1510ef6755fcc4de03` | 2026-12-05 |
| `raylsnetwork/rayls-sovereign-contracts` | `main` | `ed8863885c8ed5d5d317d47a34c063907192687a` | 2026-10-15 |
| `raylsnetwork/rayls-sovereign-relayer` | `main` | `b01b427de4cfc2ac66e75eba0d5070b73a3b137c` | 2026-10-15 |
| `raylsnetwork/rayls-sovereign-docs` | `main` | `fb802b267a200771de61a89a3cebf14da708c6d8` | 2026-08-21 |

## Downloaded document checksums from the raw bundle

| Capture | SHA-256 |
|---|---|
| Canton privacy model HTML | `0e0a7873331e64604e1c90e74f0fb5ab684628e454cd9b92d3f34b6e753ed026` |
| Canton technical primer HTML | `1c702cd1c2931ba1f0af56148b0909d4e7ba79cb626ab3f5dcfdd8042206e099c` |
| Rayls DvP markdown | `d5fb46fe6526fd792d29d7068c2503ad34f3ff4e41c357ed402b27afad0cc7b3` |
| Rayls Enygma Sovereign markdown | `6fc81362b2bad42a0356e7443a311b78f4444c6b1ba2390d532d59674099f0ca` |
| Rayls running Enygma markdown | `3216e153a10f707c9f99994dec9c279e575810bf2cab198761df205097bf9bfb` |
| Rayls Private Network interaction markdown | `4f640d515239c86fb53c7c51f6e3e394b383ec1272b9e4d9e68229edbf7c5d5b` |

## Derived records

- Verified claims: `research/FINDINGS_REGISTER.csv`.
- Source metadata and source-to-claim links: `research/SOURCE_REGISTER.csv`.
- Interpretation and limitations: `technical-review/`.
- Cross-project synthesis: `comparison/COMPARISON_TABLE.md`.

The original archive remains the raw first-pass evidence bundle supplied in this conversation. The repository files under `evidence/*/raw/` preserve immutable source pointers, source locations, blob SHAs and the archive checksum. They are not represented as full source-file snapshots unless explicitly stated.


## Phase 3 local demo runtime execution — 2026-12-24

A read-only verifier lookup was executed against the local full-demo PNH created by Rayls CLI, not against a named production Private Network.

- PNH chain ID: 1337; report block: 1977; block hash: `0x86f3188010319b0686e27d4facd2ecbcfa8802e0276d1ab9ac08e4b15f7a762d`.
- Registry -> Dvp -> DvpVerifierAggregator -> three verifier proxies -> three implementation references were resolved. The script reports no private key use and zero transactions.
- Runtime report: `evidence/phase-3/raw/local-demo-runtime-report.json`.
- Nine source files compared between pinned checkout and the running contracts container; six matched and three verifier implementation files differed. Checksums: `evidence/phase-3/raw/local-demo-source-checksums.txt`.
- Derived analysis and caveats: `evidence/phase-3/LOCAL_DEMO_RUNTIME_AUDIT.md`.
- Local contracts image digest: `sha256:2d11c35434cbea4e5ae606c04f91fbe7518b71c5c65973a429d466291a3b879d`; image revision/version labels were empty.
- All seven runtime bytecode hashes compared by the script differed from the pinned-build artifacts. The mismatch cause remains OPEN; three source implementation files also differ from the pinned checkout.
- **Boundary:** local demo only. No DvP transaction was executed, and no production Private Network RPC or deployed bytecode was verified. The raw terminal prompt/account identifier was not copied into repository files; the retained evidence omits RPC credentials and private keys.

## Follow-up source-provenance fingerprint — 2026-12-25

- The three verifier implementation source hashes captured from the local contracts container were compared with the public contracts repository history.
- All three hashes exactly match the source files at `rayls-sovereign-contracts` commit `92dc71a7c9f73a78fc4b90ee542faf6aabfe2526` (2026-10-14), not the later pinned source baseline `ed8863885c8ed5d5d317d47a34c063907192687a` (2026-10-15).
- Reviewing the `ed886388` patches for the three files shows only generated `uint256 constant` Groth16 verification-key coordinates changed; no non-constant source lines in those files changed.
- The API source snapshot `rayls-sovereign-gnark-api` commit `be20e7fb1fcbafccbc5450d0b5900e27c2e53788` records epoch 2, release v2, BN254, gnark v0.14.0 and two Phase 2 contributions.
- This fingerprints the local source files to a pre-key-rotation public revision. It does not identify the contracts image's full source commit or establish which proving-key files the local Proofs API loaded. Runtime bytecode provenance and prover/verifier compatibility remain OPEN.
- Details: F-029, S-RAY-019, and `evidence/phase-3/LOCAL_DEMO_RUNTIME_AUDIT.md`.
- Runtime verifier script extended 2026-12-25 to preserve strict raw-bytecode hashes and add Solidity-CBOR-metadata-stripped comparisons. Research repository blob SHA-1: `7c07b27444029669882d09caaf44f040c17d69c4`; commit `551d52b35e9793fe445a290d5eee78662a2fa3ea`. This is a measurement-method improvement only; the updated script has not yet been rerun against the local PNH.

## Phase 5 local PNH EnygmaFactory runtime and event scan — 2026-12-25

**Environment boundary:** local Rayls Private Network Hub only; chain ID `1337`; latest scanned block `18404`. This is not a production-network test.

**Runtime/configuration observation:** the local address registry resolved EnygmaFactory `0x1429859428c0abc9c2c47c8ee9fbaf82cfa0f20f`, integration Creator `0x851356ae760d987e095750cceb3bc6014560891c`, EnygmaRegistry `0xa82ff9afd8f496c3d6ac40e2a0f282e47488cfc9`, and Dvp `0x6f6f570f45833e249e27022648a26f4076f48f78`. Factory immutable `registryAdd()` and `integrationCreatorAdd()` match the registered Registry and Creator addresses. Runtime sizes and hashes are recorded in `evidence/phase-5/PNH_ENYGMA_FACTORY_RUNTIME_CHECK_20261225.md` and finding F-041.

**Event scan:** the Factory `Created(bytes32,address,address,address,address)` and Creator `IntegrationCreated(address,address,bytes32)` topics were scanned over blocks 0–18404 using `evidence/phase-5/scan_pnh_factory_events.mjs`. The scanner reported full coverage, zero terminal range errors and zero matching logs for both event signatures. The derived interpretation and limits are recorded in F-041 and F-042.

**Raw capture custody:** the terminal output indicates that the original JSON artifact remains in the originating Codespaces workspace at `evidence/phase-5/raw/pnh_factory_event_scan.json`, SHA-256 `305271a9a78eed5d76913499d5b13a15f76f0959f31cc8f78a609a5a03671caf`. The raw JSON bytes have not yet been copied into this repository or independently re-hashed here. Do not describe the raw JSON as committed. The repository currently holds the reproducible scanner and the derived Markdown audit only.

**Source boundary:** the pinned contracts source is `raylsnetwork/rayls-sovereign-contracts` commit `ed8863885c8ed5d5d317d47a34c063907192687a`. Source pointers and file/line locations for EnygmaFactory, DvpIntegrationCreator, EnygmaRegistry and Dvp are in `evidence/rayls/raw/source-pointers.md`; source-based non-enumerability limitation is finding F-042.

**Interpretation boundary:** no successful Enygma creation through the inspected Factory is evidenced by the two scanned event types. Because the Registry mappings require a known `resourceId` and do not expose a full enumeration method, zero logs do not prove that no integration exists through another address/path. No private DvP transaction or production deployment was tested.

**Repository artifacts:**
- Derived audit: `evidence/phase-5/PNH_ENYGMA_FACTORY_RUNTIME_CHECK_20261225.md` (blob SHA `ddc27117a877396ace681d0c6f300bbce3eb8630`).
- Reproducible scanner: `evidence/phase-5/scan_pnh_factory_events.mjs` (blob SHA `3503675d1878d9fcaba1774da6dc7d3fc0a12b27`).
- Findings: F-041 and F-042; sources: S-RAY-030, S-RAY-031 and S-RAY-032.


## Supplemental source review — title-answer investigation (2026-12-26)

S-CAN-008, S-CAN-009, S-COR-010, S-COR-011, S-COR-012, S-RAY-033, S-RAY-034, S-RAY-035 and S-RAY-036 support F-043–F-049 and `research/TITLE_ANSWER_GAP_INVESTIGATION_20261226.md`. These are source URL records, not archived raw HTML snapshots. Direct follow-up verification succeeded for the Canton ledger privacy page, Corda 5.2 notary/TPE/support pages and Rayls Enygma DvP/privacy/how-it-works/roadmap pages. Some Registry, Canton component and Auditor Explorer pages could not be opened directly; the limits are recorded in SOURCE_REGISTER. No new runtime, Docker, Codespace or RPC capture was made. The investigator report is derived analysis, not raw evidence.


## Phase 6 article-source batch review — 2026-12-26

**Capture identity:** user-provided archive `article-source-batch-20261226T053524Z.tar.gz`; SHA-256 `4a8d6522fc39ccc751cd6085d0b69bac01f2e646fb6e62fc6a45b78bf3c70b81`. Captured from the second-account Codespaces workspace. The archive's `SHA256SUMS.txt` was checked and all 41 response-body files matched their listed digests. The compressed raw archive is not copied into this repository; the derived audit and per-body digest manifest are recorded at `evidence/phase-6/ARTICLE_SOURCE_BATCH_AUDIT_20261226.md`.

**Target accounting:** 41 targets = 11 search requests + 30 official-document fetches. All 11 DuckDuckGo searches returned HTTP 202 anti-bot verification pages, not search results. Of the 30 document fetches, 20 returned HTTP 200, eight R3 Corda 5.2 pages returned HTTP 403, one Rayls Sovereign URL returned HTTP 404 and one IMF URL returned HTTP 403. Two HTTP 200 Rayls responses (S-RAY-010 and S-RAY-036) were mostly site shell/navigation rather than substantive page bodies. HTTP status alone is not treated as content verification.

**Usable source additions/clarifications:** Canton Cross-Synchronizer DvP separates reassignment from the final atomic Daml exchange; Registry V2 uses net allocations, exposes all legs to the executor but only relevant legs to trading parties/instrument administrators, and requires all administrator batches in one transaction to avoid partial settlement/principal risk; ledger privacy docs explain shape-revealing projection. Rayls sources clarify the distinction between ordinary Pedersen payment balances and Poseidon DvP coin vaults, the network-wide operator/auditor visibility boundary, and a separate relayer-coordinated Sovereign cross-chain DvP flow. BIS Project Agorá material is institutional context only, not proof about the compared vendors. Corda 5.2 pages were blocked by the batch fetch but independently checked through official R3 documentation; the version's published support end date was April 2026.

**Derived records:** findings F-050 and F-051; corrected CSV structure in FINDINGS_REGISTER.csv and SOURCE_REGISTER.csv; full article draft at `article/DRAFT.md`; derived audit at `evidence/phase-6/ARTICLE_SOURCE_BATCH_AUDIT_20261226.md`.

**Boundary:** documentation and pinned source review only. No new runtime, Docker, Codespace, RPC or production DvP transaction was performed. Corda 5.2's support caveat is version-specific. Enygma Public remains a testnet pilot. Rayls BN254 migration remains a vendor-stated plan, not proof of shipped replacement or deployed verifier/proving-key parity. The article must pass the quest Writing Guide and Self-check prompt before submission.
