# Rayls Enygma Sovereign — read-only PNH verifier runtime check

## Purpose

Resolve the actual DvP verifier addresses on **one named, authorised Rayls Private Network Hub**, retrieve runtime code hashes, and compare the deployed runtime bytecode with artifacts built from the pinned public source commit.

This is the missing step between source review and deployment verification. It is not a testnet substitute for a production network.

## Why a target network is required

Each Rayls Private Network has its own Private Network Hub and its own address registry. The public documentation does not publish one universal production Hub address. The pinned deployment source registers `Dvp` in `DeploymentProxyRegistryV1`; `Dvp.verifierContractAddress()` returns the verifier aggregator; that aggregator is wired to three verifier proxies for Enygma JoinSplit, ERC-721 ownership and ERC-1155 JoinSplit. Each proxy stores the implementation address in ordinary storage.

The local address in `.env.example-local` is a Docker development example and must not be used as a production target.

## Inputs required locally

The authorised deployment environment must provide:

- `PNH_RPC_URL`: read-only JSON-RPC endpoint for the target Hub.
- `PNH_DEPLOYMENT_PROXY_REGISTRY`: that Hub's DeploymentProxyRegistry address.

Do not paste these values, the .env file, RPC tokens, private keys or credentials into chat. The script does not need a private key and does not send transactions.

## Run

Use a separate clone or the already-fetched source tree, pinned to the exact reviewed contracts commit:

```bash
cd "$HOME/dvp-terminal-research/phase-2-rayls-bn254/Contracts"

git checkout --detach ed8863885c8ed5d5d317d47a34c063907192687a
git submodule update --init --recursive

npm ci
npx hardhat compile
```

Copy the script from the research Codespace workspace into this source tree, then run:

```bash
cp /workspaces/How-can-two-banks-settle-tokenized-assets-on-chain-without-revealing-their-balances-to-each-other-/evidence/phase-3/verify_pnh_runtime.mjs .
node verify_pnh_runtime.mjs
```

The local environment must already expose `PNH_RPC_URL` and `PNH_DEPLOYMENT_PROXY_REGISTRY` to the process (for example, through the authorised deployment environment's existing secret manager or local environment configuration). Do not echo them.

## What the script checks

1. Confirms the Contracts checkout is exactly commit `ed8863885c8ed5d5d317d47a34c063907192687a`.
2. Reads the target chain ID, latest block number and block hash.
3. Reads `Dvp` from the target Hub's DeploymentProxyRegistry.
4. Calls `Dvp.verifierContractAddress()` to locate the DvP verifier aggregator.
5. Reads the aggregator's three verifier-proxy references from ordinary storage slots 0, 1 and 2.
6. Reads each proxy's verifier implementation address from ordinary storage slot 0.
7. Retrieves runtime bytecode for the aggregator, proxies and implementations; computes strict Keccak-256 hashes; and compares them with Hardhat deployed-bytecode artifacts from the pinned source build. It also recognises and strips a Solidity CBOR metadata trailer (when present), then computes a second hash for the remaining executable bytecode body.

The storage-slot interpretation follows the pinned source: `RaylsAccessManaged` uses an ERC-7201 namespaced authority slot, so it does not consume ordinary sequential slots used by the verifier-address fields. The script checks the exact pinned source commit before using this layout.

## Output and limits

The script writes `reports/rayls-pnh-runtime-verification.json` with the RPC URL omitted, addresses masked, chain/block identity, code hashes, bytecode sizes and artifact-match flags. For each checked contract it records both the raw runtime/artifact hash comparison and `matches_without_solidity_metadata`.

Interpretation of the two comparisons:

- Raw hash matches: complete runtime bytecode equality, including the Solidity metadata trailer.
- Raw hash differs but metadata-stripped hash matches: executable bytecode bodies match after removing the recognised Solidity CBOR metadata only. This is consistent with imported-source/compiler metadata differences; it is not complete source provenance.
- Metadata-stripped hash also differs: investigate actual opcode/code differences, compiler version/settings, build provenance, linked libraries and immutable references. Do not infer a vulnerability without understanding the code difference.

Send the JSON report here. It contains no RPC URL or private key. If the report shows mismatches, do not automatically classify them as a migration: first distinguish a different deployment build, compiler metadata, proxy/implementation change or actual proof-system replacement.

Even a complete bytecode match verifies only the on-chain verifier stack. It does **not** prove which Proofs API container/image is running, which proving keys it loads, or that the deployed keys came from the recorded MPC ceremony. Those require a separate version/build and key-provenance check.
