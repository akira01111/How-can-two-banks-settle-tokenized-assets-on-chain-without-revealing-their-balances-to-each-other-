

## Contracts image source fingerprint — pre-fix implementation found

The user extracted `src/rayls-protocol/Enygma/Enygma-Payments/EnygmaDvpIntegration.sol` from the cached Contracts image:

`public.ecr.aws/w0k9o1t3/rayls-demo/rayls-contracts@sha256:2d11c35434cbea4e5ae606c04f91fbe7518b71c5c65973a429d466291a3b879d`

The extraction was performed with `docker create` plus `docker cp`; the container was not started.

| Check | Result |
|---|---|
| Extracted Git blob SHA | `ea21d62150152ecbd28d8f53a27352b511c64017` |
| Public pre-fix Contracts commit 92dc71a blob | `ea21d62150152ecbd28d8f53a27352b511c64017` |
| Public fixed Contracts commit ed886388 blob | `ce37ba405583196d9b31f7166f59eced2f5019dd` |
| Extracted file SHA-256 | `a6e21963727356eb9866c9d2cf6418a906f53821f6e0c0e9f8ccd52a98aed43a` |
| `_checkPaymentBinding` / `PaymentCommitmentMismatch` / `transaction.commitments` grep | No matches |

This is an exact source-content match to the pre-fix EnygmaDvpIntegration source, not just a matching tag or commit message. It demonstrates the cached image contains that historical implementation. A subsequent read-only Docker check confirmed that the same image digest was used by the local contracts-contracts-1 deployment container, which started and later exited with code 3. This proves image use by a deployment attempt, but not that the deployment reached Enygma factory/integration creation or that a contract instance with this source was deployed. The deployment-instance question remains OPEN. See F-033–F-034 and S-RAY-024–S-RAY-025.

# Phase 4 — five-repository batch review and Enygma withdraw-credit binding

**Review date:** 2026-12-25  
**Collection time:** 2026-12-25 05:04:29 UTC  
**Scope:** public source/history and local Docker cache metadata across five Rayls repositories. This report does not claim a full audit of all discovered branches or any production deployment.

## Raw evidence provenance

The user-provided archive `rayls-batch-evidence-20261225T050429Z.tar.gz` was received and checked.

- Outer archive SHA-256: `585440558ac43cf9bcb0ab75c268f84beb4b40a998b33fafedb054987a8bc0bd`
- Size: 418,562 bytes (409 KiB as shown by terminal)
- The archive's root `SHA256SUMS.txt` and all five repository-level `SHA256SUM.txt` entries were checked against extracted files.
- The archive contains five `AUDIT.txt` captures: `Enygma`, `rayls-sovereign-contracts`, `rayls-sovereign-gnark-api`, `rayls-sovereign-relayer`, and `rayls-sovereign-docs`.
- The archive itself is not copied into this repository; its checksum and review are recorded here.

Per-repository audit-file SHA-256:

| Repository capture | SHA-256 of AUDIT.txt |
|---|---|
| Enygma | `fce618e844f198f8a4f9156d262584de646e2f8f9bc8d3c55b38b70bb4d49b16` |
| rayls-sovereign-contracts | `29347451302da7e401c8a24ef36e0bbafa0be5cea4275c6756e5133fa5b3e906` |
| rayls-sovereign-gnark-api | `1933c3431b0a77826f79f6e001169a5ec1cf9765d6d8df4aafb81a554fa89d8d` |
| rayls-sovereign-relayer | `eb22ba584694ce602b400f1c67afaa0365b71f9f608397e85710623160456764` |
| rayls-sovereign-docs | `8f99b4a77376a478ef03262df3f09a7646e4ea6957e88d849f07d37992c03b57` |

## Batch collection result

The collection captured public main-branch source and history for the five repositories. It is useful for broad discovery and comparison, but the script did not fetch and inspect every discovered branch. Branch names or commit titles alone are not treated as findings.

The Docker cache list records:

- Contracts image digest: `sha256:2d11c35434cbea4e5ae606c04f91fbe7518b71c5c65973a429d466291a3b879d`, tagged `latest`, displayed as created four months before capture.
- Proof API image digest: `sha256:794e6742ac61aa080b202dbc8ebe85e8ed92f62f95ded1c5ae39ff005d93f29a`, tagged `latest`, displayed as created four months before capture.

The capture's `LOCAL_DOCKER_IMAGE_METADATA.txt` has an empty running-container section. Its manifest states: **Runtime verifier skipped** because the script or required local PNH variables were not present. The image list therefore documents cached images, not proof of what was running at collection time, not a source commit, and not loaded proving keys.

## High-priority historical source finding — withdraw-credit binding

### Pre-fix contracts source

At `rayls-sovereign-contracts` commit `92dc71a7c9f73a78fc4b90ee542faf6aabfe2526`, the source file `src/rayls-protocol/Enygma/Enygma-Payments/EnygmaDvpIntegration.sol` has Git blob `ea21d62150152ecbd28d8f53a27352b511c64017`.

Its `withdrawFromDvp` function (lines 130–156) converts and verifies a withdraw proof, then separately calls `processWithdraw(transaction)`. In the inspected function there is no comparison binding the credit represented by the withdraw proof to `transaction.commitments[0]`.

The matching old GNARK circuit snapshot at `rayls-sovereign-gnark-api` commit `67c4c26696016b48e70950e284ae1a51b7d0cf0e` has:

- `SenderTxValue` as a private witness (no `gnark:",public"` tag).
- `Hashes[10]` as public inputs.
- Ten deposit-opening witnesses (`SkDeposits`, `VPerDeposit`, `SaltsIn`) that validate each non-zero deposit hash in the circuit.

The source relationship observed is that the circuit's withdrawal credit value is proven, and a DvP receipt is processed, but the old integration does not bind the two values together. The official fix commit describes the consequence as a small DvP burn being able to back an arbitrary Enygma credit. This review verifies the missing source-level binding; it does not independently reproduce a complete exploit or establish deployment exposure.

### Upstream fix

Sovereign Contracts commit `ed8863885c8ed5d5d317d47a34c063907192687a` (2026-10-15) changes the withdrawal design:

1. `withdrawFromDvp` calls `_checkPaymentBinding(proof, transaction)` before proof verification and DvP receipt processing (lines 180–210).
2. `_checkPaymentBinding` rejects empty proof signals, an empty receipt commitment list, a zero payment commitment, and any mismatch between the proof's trailing signal and `transaction.commitments[0]` (lines 318–330).
3. The updated GNARK circuit snapshot `be20e7fb1fcbafccbc5450d0b5900e27c2e53788` adds `PaymentCommitment` as a public input. The circuit opens it with `SenderTxValue`, a payment secret key, salt, and token address.
4. The upstream unit test includes mismatched-payment and change-output-as-payment rejection tests.

The upstream unit test `EnygmaDvpIntegration_WithdrawBinding.t.sol` explicitly mocks the verifier and the DvP contract. It tests the binding check and public-signal shape; it is not a full proof-generation / on-chain receipt verification reproduction.

### Evidence classification

- **Verified:** the pre-fix source lacked the proof-to-receipt payment commitment equality; the later source and circuit add it; the project added mismatch tests.
- **Now established:** the cached Contracts image contains the exact pre-fix source, and the local contracts-contracts-1 deployment container used that exact image digest and started.
- **Not established:** whether the failed deployment executed the Enygma factory/integration creation path, which integration implementation (if any) was registered on the local PNH, or whether any production network is exposed.
- **Do not submit this as a live vulnerability yet:** the pre-fix image's use by a local deployment attempt is established, but the failure point, whether an Enygma integration instance was created/registered, and any instance's runtime code/version remain unverified. A production target and deployed impact have not been established.

## Other source observations

The separate `raylsnetwork/Enygma` monorepo main snapshot includes DvP circuit source with explicit public fields for tree number, Merkle root, nullifier, commitments, counter-vault, deadline, group and vault, while note amounts and token IDs are private witnesses. Its current proof API source also contains an API-key guard (conditional on configuration), JSON Content-Type enforcement, a 64 KiB request cap, and proof-slot concurrency control. These are observations about that separate repository snapshot; they must not be silently equated with the Sovereign contracts or current deployment.

Selected branch refs were followed selectively for relayer locks, prover loopback, proof-server guards, verifier slot manifests and DvP edge cases. The batch's branch inventory is not an exhaustive review of all branches.

## Follow-up — determine whether the failed deployment instantiated Enygma

The source extraction step is complete: the image contains the pre-fix EnygmaDvpIntegration source. A separate read-only Docker check then identified two containers based on that image digest:

- rayls-source-check-16415: status Created, exit code 0, no start timestamp. This was the temporary extraction container and was not started.
- contracts-contracts-1: status Exited (3), started 2026-12-24T15:04:26.868619757Z, finished 2026-12-24T15:08:08.255252848Z. This is the actual local deployment-container attempt using the pre-fix image.

The log filter searched the last 500 lines for EnygmaFactory, DvpIntegration, withdrawFromDvp, EnygmaRegistry and registerDvpIntegration; no matching lines were returned. This is only a filtered-log observation, not proof that those code paths did not execute. The non-zero exit means the deployment attempt did not complete successfully.

The next read-only check is to inspect the relevant deployment container's unfiltered tail and identify the exact failure point, then inspect the local PNH registry for any partially created EnygmaFactory/integration records. Do not restart containers, redeploy, prune, or reset the stack. Even if an integration address is found, resolve its runtime code and compare it against source/build artifacts before making an exposure claim. The Proof API image digest and loaded proving-key identity remain a separate open item.


## Confirmed PNH DvP deployment wiring (source-level)

The withdraw-credit binding integration is wired into the same Private Network Hub DvP source deployment path reviewed for this project:

- `hardhat/tasks/deploy/private-hub-batches.ts` deploys `EnygmaFactorySettings`, `EnygmaRegistry`, `EnygmaCreator`, `DvpIntegrationCreator`, and then `EnygmaFactory`.
- `hardhat/tasks/deploy/private-hub.ts` calls the Enygma system deployment batch as part of PNH deployment and later deploys/configures the DvP system.
- `EnygmaFactory.initiateEnygmaCreation` calls `createDvpIntegration` for each new Enygma resource.
- `createDvpIntegration` registers the integration in EnygmaRegistry, sets it on EnygmaV1, connects its Dvp address and vault ID.
- `addVerifiers` configures deposit/withdraw verifier addresses and calls `Dvp.addEnygmaDvpIntegrationAddress(integrationAddr)`.
- `Dvp.addEnygmaDvpIntegrationAddress` grants the integration the scoped ENYGMA_CREATOR role for that Dvp instance.

This establishes source-level architecture relevance of the historical withdraw-credit binding gap to the PNH Enygma+DvP deployment path. It still does **not** establish that the cached image digest contains either the pre-fix or fixed file, or what version is currently deployed in any named PNH. See F-032 and S-RAY-023.


## Follow-up — unfiltered deployment log identifies Privacy Node B, not PNH

The user supplied the final 180 lines of `docker logs --timestamps` for `contracts-contracts-1`. The log explicitly identifies `PRIVACY NODE: B` and `CHAIN ID: 12346`. It shows the following completed before failure:

- AccessManager libraries and RaylsAccessManagerV1.
- Batch 1: DeploymentProxyRegistryV1, RNUserGovernanceV1, RNMessageExecutorV1 and RNMessageDispatcherV1.

The process then enters `BATCH 2: Rayls Node Dependent Contracts` and fails with `PUBLIC_CHAIN_ID not set` at `privacy-node-batches.ts:40`. The pinned source confirms that this guard is at the beginning of `deployRaylsNodeSystemBatch`, before its RNEndpointV1 and RNContractFactoryV1 deployment calls. In `privacy-node.ts`, the call to `deployRaylsNodeSystemBatch` is awaited before `deployCoreContractsBatch` and `deployAdditionalContractsBatch`; thus the later PN batches were not reached in this task attempt. The later PN additional batch includes EnygmaPNEvents, but this is not the PNH EnygmaFactory deployment.

Crucial distinction: the PNH `EnygmaFactory` is deployed through the separate `private-hub.ts` PHASE 2 / `deployEnygmaSystemBatch` path. The supplied log is from `privacy-node.ts`; it does not show whether a separate PNH deployment was run. It therefore cannot be used to conclude either that PNH EnygmaFactory was deployed or that it was not deployed.

**Updated verdict:** pre-fix image used by a partially successful local Privacy Node B deployment attempt — VERIFIED. Completion of the dependent RN batch — FAILED at the PUBLIC_CHAIN_ID precondition. Execution of the separate PNH EnygmaFactory deployment — UNKNOWN. Deployment of a pre-fix EnygmaDvpIntegration instance — NOT ESTABLISHED. Production exposure — NOT ESTABLISHED.

Next verification should target the preserved local PNH chain/registry separately, using read-only calls. Do not restart or redeploy the Privacy Node container to attempt to fill the missing environment variable.
