# Privacy Node B deployment log review

**Review date:** 2026-12-25  
**Container:** `contracts-contracts-1`  
**Image:** `sha256:2d11c35434cbea4e5ae606c04f91fbe7518b71c5c65973a429d466291a3b879d`  
**Scope:** user-provided last 180 lines from `docker logs --timestamps`; static task-order comparison at Contracts commit `ed8863885c8ed5d5d317d47a34c063907192687a`.

## Raw log observations

The log labels the task `PRIVACY NODE: B`, `CHAIN ID: 12346`, version 2.0. It records successful deployment of AccessManager libraries, RaylsAccessManagerV1, DeploymentProxyRegistryV1, RNUserGovernanceV1, RNMessageExecutorV1 and RNMessageDispatcherV1. The deployments include:

| Component | Proxy/address | Implementation |
|---|---|---|
| RaylsAccessManagerV1 | `0x4826533B4897376654Bb4d4AD88B7faFD0C98528` | `0x70e0bA845a1A0F2DA3359C97E0285013525FFC49` |
| DeploymentProxyRegistryV1 | `0x5eb3Bc0a489C5A8288765d2336659EbCA68FCd00` | `0x99bbA657f2BbC93c02D617f8bA121cB8Fc104Acf` |
| RNUserGovernanceV1 | `0x36C02dA8a0983159322a80FFE9F24b1acfF8B570` | `0x0E801D84Fa97b50751Dbf25036d067dCf18858bF` |
| RNMessageExecutorV1 | `0x809d550fca64d94Bd9F66E60752A544199cfAC3D` | `0x8f86403A4DE0BB5791fa46B8e795C547942fE4Cf` |
| RNMessageDispatcherV1 | `0x4c5859f0F772848b2D91F1D83E2Fe57935348029` | `0x9d4454B023096f34B160D6B654540c56A1F81688` |

These are local development addresses from the user-provided log. They are not production addresses.

The process then enters `BATCH 2: Rayls Node Dependent Contracts` and immediately throws `Error: PUBLIC_CHAIN_ID not set` from `privacy-node-batches.ts:40`. Container exit code was 3 per the earlier Docker inspection.

## Source cross-check

At pinned commit `ed8863885c8ed5d5d317d47a34c063907192687a`:

1. `privacy-node.ts` calls `deployRegistriesBatch`, then awaits `deployRaylsNodeSystemBatch` as part of the RN System step. It only proceeds to Core Contracts and then `deployAdditionalContractsBatch` after that awaited call returns.
2. `privacy-node-batches.ts` checks `process.env.PUBLIC_CHAIN_ID` at the start of `deployRaylsNodeSystemBatch` and throws if missing. The first deployment inside that function, RNEndpointV1, appears after the guard; RNContractFactoryV1 is after RNEndpointV1.
3. The PN `deployAdditionalContractsBatch` that later creates `EnygmaPNEvents` is therefore not reached in this failed task attempt.
4. PNH `EnygmaFactory` deployment is a different path: `private-hub.ts` PHASE 2 calls `deployEnygmaSystemBatch`, whose implementation is in `private-hub-batches.ts`.

## Evidence boundary

- Verified: the image containing the exact pre-fix `EnygmaDvpIntegration.sol` source was used in a local Privacy Node B deployment attempt; multiple initial PN components were deployed before a missing-environment guard stopped the dependent RN batch.
- Verified from pinned source: the failed PN call occurs before later PN core/additional batches; the PNH EnygmaFactory is on a separate deployment task path.
- Not established: whether a separate PNH deployment ran in this environment, whether it deployed EnygmaFactory, whether an EnygmaDvpIntegration instance was created, or which implementation/runtime code any such instance has.
- Not established: production exposure. These are local development logs, and the recorded addresses are not production targets.

## Next read-only step

Inspect the preserved local PNH chain (previously observed chain ID 1337 and its local DeploymentProxyRegistry) separately. Do not reuse the Privacy Node B registry address or chain ID as a PNH target. Query EnygmaFactory/EnygmaRegistry and any integration address only if the PNH registry confirms those components. Do not restart, redeploy, prune or reset the existing stack.
