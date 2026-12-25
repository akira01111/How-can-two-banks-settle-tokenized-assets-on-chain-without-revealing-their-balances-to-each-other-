# Contracts deployment container usage check

**Check date:** 2026-12-25  
**Method:** user-provided, read-only Docker inspection in the local Codespaces environment. No container was started, stopped, restarted, removed, or modified by this check.

## Command scope

The user resolved the full image digest to its local Docker image ID, queried all containers with that image as ancestor, inspected container lifecycle metadata, and searched the last 500 log lines for EnygmaFactory, DvpIntegration, withdrawFromDvp, EnygmaRegistry and registerDvpIntegration.

## Captured output

```text
=== CONTAINERS USING THIS IMAGE ===
ID=1143d1a57bdda9b9ea6121a77b4215679bb623def0230dcb82076d611763ad54 NAME=rayls-source-check-16415 STATUS=Created
ID=4797f08e1713aeb262e03f34a2c2335e75f657bfefe5197e7f5a52795c90d88c NAME=contracts-contracts-1 STATUS=Exited (3) 15 hours ago
=== DEPLOYMENT STATE AND RELEVANT LOG MARKERS ===
NAME=/rayls-source-check-16415 STATUS=created EXIT=0 STARTED=0001-01-01T00:00:00Z FINISHED=0001-01-01T00:00:00Z
NAME=/contracts-contracts-1 STATUS=exited EXIT=3 STARTED=2026-12-24T15:04:26.868619757Z FINISHED=2026-12-24T15:08:08.255252848Z
```

No log lines matched the requested marker filter for either container in the command output.

## Evidence interpretation

1. The rayls-source-check-16415 container is the source-extraction helper. Its state is Created, with zero start/finish timestamps; it was not started.
2. The contracts-contracts-1 container is based on the exact Contracts image digest sha256:2d11c35434cbea4e5ae606c04f91fbe7518b71c5c65973a429d466291a3b879d. It started at 2026-12-24T15:04:26.868619757Z, finished at 2026-12-24T15:08:08.255252848Z, and exited with code 3.
3. Because the cached image's EnygmaDvpIntegration.sol was independently fingerprinted as an exact match to pre-fix public source (F-033), it is established that the local deployment attempt used an image containing that pre-fix source.
4. The deployment container's non-zero exit does not prove that no contracts were deployed before failure; nor does container/image identity prove an Enygma integration instance was created or registered.
5. The marker search was restricted to the last 500 log lines and to five search terms. No matching output is not proof that those deployment steps did not execute.
6. No integration address, EnygmaRegistry record, or deployed runtime bytecode was included in this output. Local deployment-instance status and production exposure remain unverified.

**Current verdict:** pre-fix image used by a local deployment attempt — VERIFIED. EnygmaDvpIntegration instance deployed from that attempt — OPEN. Production exposure — UNKNOWN / NOT ESTABLISHED.

## Next safe verification

Inspect the container logs without restarting or modifying the container, identify the exact failure point, and use read-only calls against the preserved local PNH registry to determine whether any Enygma factory/integration was partially created. If an address exists, compare its runtime code to the relevant compiled artifact/source before making a deployment-exposure claim.
