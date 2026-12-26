# Open Questions

This file tracks unresolved questions. Do not convert an open question into a factual claim without evidence. Items checked below were resolved only within the stated evidence boundary; remaining work is deliberately retained.

## Title-answer investigation checkpoint — 2026-12-26

All six high-level answer priorities are **PARTIALLY ANSWERED**. See `research/TITLE_ANSWER_GAP_INVESTIGATION_20261226.md` and F-043–F-049.

The supported meaning of “balances” is unrelated ledger-level holdings/positions outside a specific trade. Whole legal-entity balance-sheet, nostro, all-account or liquidity-book secrecy is not established. Counterparties still learn identity and deal-specific terms; infrastructure/oversight visibility depends on architecture and deployment. This checkpoint does not close detailed checkboxes.

## Cross-project

- [ ] Define precisely what “balances” means in the scenario: total bank balance sheet, account balance, token balance, or unrelated positions.
- [ ] Establish which transaction details each counterparty must see to validate and settle the trade across all three architectures.
- [ ] Complete a like-for-like comparison of operator and infrastructure trust assumptions across all three architectures.
- [ ] Distinguish technical privacy from legal, contractual, and governance controls.
- [ ] Verify failure and rollback behavior for each project's concrete end-to-end DvP application. Rayls' documented Enygma DvP cancellation/expiry path is recorded; equivalent Canton and Corda application flows are not yet established.

## Canton Network

- [ ] Resolve the exact Synchronizer metadata visibility semantics. The detailed developer-doc section enumerates message sizes, timestamps, confirmations and participant/validator identifiers, while the same page's summary table says the Synchronizer sees nothing and metadata is encrypted entirely (F-016). The protocol privacy specification separately describes possible shape leakage including informees, encoded node size and required confirmers (F-037).
- [ ] Verify the precise visibility model for buyer, seller, asset issuer/registrar, payment provider, hosting validator, and observers in a concrete institutional topology. Party-level and Synchronizer behavior is documented, but the full bank settlement mapping remains open.
- [x] Verify an official cross-synchronizer cash-versus-securities DvP worked example: cash and securities move to a common settlement synchronizer and exchange in one atomic Daml transaction; reassignment steps are separate two-phase transactions (F-036).
- [ ] Verify a production-relevant DvP deployment/runtime and exact role visibility for buyer, seller, PaymentBank, SecuritiesDepository and their validators. The official worked example is not a named bank deployment; a separate Bank 1/Bank 2 privacy example is recorded under F-037.
- [x] Establish the detailed Synchronizer content/metadata distinction recorded in F-002; wording discrepancy remains open under the first item above.
- [x] Record documented assumptions around participant/party validator visibility. The hosting validator sees its party's data.

## R3 Corda

- [x] Verify Corda 5.2 data-sharing models for non-validating and contract-verifying notary protocols.
- [x] Verify documented notary roles and protocol-specific visibility.
- [x] Establish how transaction resolution/backchain sharing affects historical data visibility in Corda 5.2.
- [x] Verify a concrete Corda 5.2 tutorial DvP flow: the AppleStamp/BasketOfApples redemption consumes the voucher and basket together and transfers the basket in one transaction (F-017).
- [x] Establish that the Corda 5.2 Apple DvP tutorial flow selects the only configured notary via `NotaryLookup.notaryServices.single()` but does not specify which protocol that notary service runs (F-038).
- [ ] Identify the notary server CPB/protocol configured in the tutorial network, then map what the notary versus counterparties can see in that exact DvP flow.
- [ ] Verify a financial-instrument DvP application exchanging tokenized cash/deposit against a tokenized asset; the apple tutorial is not a production bank-settlement example.
- [ ] Verify the sample's failure and rollback path; the tutorial flow is not sufficient evidence for end-to-end failure handling.

## Rayls

### Local demo Phase 3 observations (not production)

- [x] Execute a read-only lookup on the local full-demo PNH: chain ID 1337, block 1977; resolve registry -> Dvp -> DvpVerifierAggregator -> three specialised verifier proxies and implementations (F-026).
- [x] Compare nine Solidity files between the pinned contracts checkout and the running contracts container: six match and three verifier implementation files differ (F-027).
- [x] Record seven runtime bytecode hash mismatches against artifacts compiled from the pinned source checkout on the local PNH (F-028).
- [x] Fingerprint the three divergent verifier sources against public commit history: all three container source hashes exactly match contracts commit `92dc71a` (2026-10-14); commit `ed886388` (2026-10-15) changes only their generated Groth16 verification-key constants (F-029).
- [ ] Re-run the updated read-only verifier script, which now reports both raw runtime hashes and hashes with a recognised Solidity CBOR metadata trailer removed. Determine whether the three proxies and aggregator match the pinned build at the executable-bytecode-body level. If not, inspect build-info, compiler metadata/settings, transitive import sources, linked libraries and any immutable references. The three implementation sources are fingerprinted to the pre-key-rotation public revision, but runtime bytecode provenance is not yet closed.
- [ ] If a complete local deployment is needed, correct the missing PUBLIC_CHAIN_ID in a separate clean stack; preserve the existing partial stack and its volumes.


- [x] Identify Enygma Sovereign and private DvP components relevant to the scenario.
- [x] Trace the Enygma DvP contract settlement path in the pinned official repository commit.
- [x] Verify documented supported token standards and asset/payment combinations.
- [x] Verify documented Hub, counterparty, and Private Network operator visibility.
- [x] Verify documented DvP-specific auditor boundary: a separate DvP-specific auditor feature is listed as unavailable.
- [x] Verify the distinct network-wide Auditor Explorer path: operator governance services decrypt cross-chain messages and the Explorer can display both DvP legs; auditors/regulators granted access by the operator see the same network-wide data, with no scoped auditor key/view (F-040).
- [x] Record the official tokenised-asset reference topology: banks issue bonds, a cash issuer issues Enygma tokens, and private DvP exchanges bonds against cash atomically on the Hub (F-039).
- [ ] Execute a reproducible Enygma Private Network DvP transaction and record exactly what it establishes.
- [x] Verify from Rayls' pinned public Enygma source that the DvP Initiator and Destination circuits and Solidity Groth16 verifier use BN254 at the 2026-12-05 main-branch commit (F-020).
- [x] Verify Rayls' 2026-12-23 guide states both Enygma Public and Enygma Sovereign still use Groth16/BN254, with migration under audit (F-021).
- [x] Inspect the pinned Sovereign contracts source for BN254 DvP verifiers and pairing-precompile use (F-022).
- [x] Inspect the public Sovereign proof API source: circuit compilation remains BN254 and the ceremony manifest records BN254 (F-023).
- [x] Record Rayls' stated post-quantum proof direction as mostly hash-based/STARK-like but unnamed and not yet implementation evidence (F-024).
- [ ] Verify whether the post-warning migration has been implemented in a later public commit, release, private branch or deployment. The available pinned public snapshots and captured PRs do not show an implementation.
- [ ] Identify the final replacement proof system and the scope/results of the stated audit.
- [ ] Verify exact verifier/version coverage and deployed-bytecode/key parity separately for Enygma Public and Enygma Sovereign Private Network; do not infer production deployment exposure from public source snapshots.
- [ ] Obtain an authorised read-only RPC endpoint and DeploymentProxyRegistry address for one named Enygma Sovereign Private Network. Record chain ID, block number, registry address/code hash, and the registered Dvp address.
- [ ] Query `Dvp.verifierContractAddress()`, resolve the DvpVerifierAggregator's Enygma JoinSplit, ERC-721 and ERC-1155 proxy addresses, then resolve each proxy's implementation address from the correct storage layout. Record runtime code hashes.
- [ ] Compare deployed verifier runtime bytecode with build artifacts from the exact source commit/compiler settings and tie the verifier constants/key to the matching circuit and Proofs API release.
- [ ] Do not use the local `.env.example-local` registry address as a production address, and do not treat the separate research-repository `GenericGroth16Verifier.sol` as the Sovereign PNH deployment path.
- [ ] Independently replay the Sovereign proof API ceremony manifest and verify contribution transcripts, signatures, beacon records and released keys; manifest fields alone do not prove the trust assumptions were met.
- [x] Record the distinction between Enygma Sovereign and Enygma Public; the latter is a separate testnet edition and must be called a testnet pilot.


### Phase 4 batch review — withdraw-credit binding and image provenance

- [x] Identify the task represented by the Contracts deployment log: it is Privacy Node B, chain ID 12346, not the Private Network Hub task. The deployment partially created AccessManager, DeploymentProxyRegistry and RN independent contracts, then stopped at the PUBLIC_CHAIN_ID guard in Batch 2 before RNEndpoint/RNContractFactory and later PN batches (F-035).
- [x] Confirm a separate local PNH chain (chain ID 1337) and read-only locate registered EnygmaFactory, Enygma integration Creator, EnygmaRegistry and Dvp contracts; verify Factory immutable Registry/Creator pointers (F-041). This proves those components are present in the local Hub registry, not that every deployment batch completed.
- [x] Scan the full local chain history through block 18404 for `Created(bytes32,address,address,address,address)` at the registered Factory and `IntegrationCreated(address,address,bytes32)` at the registered Creator; both scans completed without range errors and returned zero logs (F-041).
- [ ] Identify any EnygmaDvpIntegration instance/resourceId. The Factory/Creator event result does not establish absence through other deployment paths; EnygmaRegistry has no resourceId enumeration and Dvp has no integration-list getter (F-042). Recover resourceId(s) or deployment transaction history, then query the keyed registry getters and inspect any identified integration's runtime code/version.


- [x] Establish from pinned PNH deployment source that EnygmaFactory creates EnygmaDvpIntegration, connects it to Dvp and vault ID, registers deposit/withdraw verifiers, and adds the integration to Dvp (F-032).
- [x] Fingerprint `EnygmaDvpIntegration.sol` in cached Contracts image digest `sha256:2d11c35434cbea4e5ae606c04f91fbe7518b71c5c65973a429d466291a3b879d`: Git blob `ea21d62150152ecbd28d8f53a27352b511c64017`, an exact match to the pre-fix source at `92dc71a`; no payment-binding code appears in the extracted file (F-033).
- [x] Establish whether the cached Contracts image was used by the local Contracts deployment container. The read-only Docker check identifies contracts-contracts-1 as based on the exact image digest; it started at 2026-12-24T15:04:26.868619757Z, exited at 2026-12-24T15:08:08.255252848Z, and returned code 3 (F-034).
- [ ] Establish whether the failed Contracts deployment progressed far enough to instantiate or register an EnygmaDvpIntegration instance. The filtered last-500-lines log output contained no Enygma marker lines, but it is not a full-log review and does not settle this question.
- [ ] If a local deployment still exists, identify the integration contract address and read-only runtime source/version actually used; do not infer current exposure from cached image metadata.
- [ ] Identify the source revision and loaded proving-key files for cached Proof API image digest `sha256:794e6742ac61aa080b202dbc8ebe85e8ed92f62f95ded1c5ae39ff005d93f29a`; verify compatibility with the selected withdrawal verifier release.
- [ ] Runtime metadata-stripped PNH check remains open: batch collection explicitly skipped it, so re-run `verify_pnh_runtime.mjs` on the preserved local stack when its exact source/build prerequisites and local variables are available.

## Closure rule

Close a question only when supporting evidence is recorded in FINDINGS_REGISTER.csv and SOURCE_REGISTER.csv. If evidence cannot be obtained, retain the item as OPEN and disclose the limitation in the article.
