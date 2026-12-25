/**
 * Read-only runtime verifier audit for one Rayls Enygma Sovereign Private Network Hub.
 *
 * Run from the pinned rayls-sovereign-contracts checkout after:
 *   npm ci
 *   npx hardhat compile
 *
 * Required local environment variables (never printed):
 *   PNH_RPC_URL
 *   PNH_DEPLOYMENT_PROXY_REGISTRY
 *
 * This script sends only JSON-RPC read calls. It does not load a private key,
 * sign transactions, or modify the target chain.
 */
import "dotenv/config";
import {
  Contract,
  Interface,
  JsonRpcProvider,
  getAddress,
  keccak256,
  ZeroAddress,
} from "ethers";
import { execFileSync } from "node:child_process";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const EXPECTED_REPO_COMMIT =
  "ed8863885c8ed5d5d317d47a34c063907192687a";

const RPC_URL = process.env.PNH_RPC_URL;
const REGISTRY_ENV = process.env.PNH_DEPLOYMENT_PROXY_REGISTRY;

const REGISTRY_ABI = [
  "function getContract(string name) view returns (address)",
];
const DVP_ABI = [
  "function verifierContractAddress() view returns (address)",
];

const AGGREGATOR_SLOTS = [
  { role: "EnygmaJoinSplit", slot: 0, proxyArtifact: "EnygmaJoinSplitVerifierProxy", implementationArtifact: "EnygmaJoinSplitVerifier",
    proxySource: "src/rayls-protocol/Enygma/Enygma-DVP/EnygmaJoinSplitVerifierProxy.sol",
    implementationSource: "src/rayls-protocol/Enygma/Enygma-DVP/EnygmaJoinSplitVerifier.sol" },
  { role: "Erc721Ownership", slot: 1, proxyArtifact: "Erc721OwnershipVerifierProxy", implementationArtifact: "Erc721OwnershipVerifier",
    proxySource: "src/rayls-protocol/Enygma/Enygma-DVP/Erc721OwnershipVerifierProxy.sol",
    implementationSource: "src/rayls-protocol/Enygma/Enygma-DVP/Erc721OwnershipVerifier.sol" },
  { role: "Erc1155JoinSplit", slot: 2, proxyArtifact: "Erc1155JoinSplitVerifierProxy", implementationArtifact: "Erc1155JoinSplitVerifier",
    proxySource: "src/rayls-protocol/Enygma/Enygma-DVP/Erc1155JoinSplitVerifierProxy.sol",
    implementationSource: "src/rayls-protocol/Enygma/Enygma-DVP/Erc1155JoinSplitVerifier.sol" },
];

function maskAddress(address) {
  if (!address || address === ZeroAddress) return address ?? null;
  const a = getAddress(address);
  return `${a.slice(0, 6)}…${a.slice(-4)}`;
}

function requireAddress(value, label) {
  if (!value || value === ZeroAddress) {
    throw new Error(`${label} resolved to the zero address`);
  }
  return getAddress(value);
}

function artifactFile(sourcePath, contractName) {
  return path.join(
    "artifacts",
    sourcePath,
    `${contractName}.json`,
  );
}

// Solidity appends a CBOR metadata map and a two-byte big-endian length
// to deployed bytecode by default. Source-only changes in imported files can
// therefore change a strict runtime hash while leaving executable opcodes
// unchanged. Strip only a recognisable Solidity CBOR trailer; keep raw hashes
// above so both exact and metadata-normalised comparisons remain available.
function stripSolidityMetadata(bytecode) {
  if (typeof bytecode !== "string" || !/^0x(?:[0-9a-f]{2})+$/i.test(bytecode)) {
    return { bytecode, metadata_bytes: 0, stripped: false };
  }

  const body = bytecode.slice(2).toLowerCase();
  if (body.length < 12) return { bytecode, metadata_bytes: 0, stripped: false };

  const metadataLength = Number.parseInt(body.slice(-4), 16);
  const metadataStart = body.length - 4 - metadataLength * 2;
  if (!Number.isInteger(metadataLength) || metadataLength < 5 || metadataStart < 0) {
    return { bytecode, metadata_bytes: 0, stripped: false };
  }

  const cbor = body.slice(metadataStart, -4);
  const firstByte = Number.parseInt(cbor.slice(0, 2), 16);
  const isCborMap = Number.isInteger(firstByte) && (firstByte >> 5) === 5;
  const hasSolcKey = cbor.includes("736f6c63");
  if (!isCborMap || !hasSolcKey) {
    return { bytecode, metadata_bytes: 0, stripped: false };
  }

  return {
    bytecode: `0x${body.slice(0, metadataStart)}`,
    metadata_bytes: metadataLength + 2,
    stripped: true,
  };
}

async function readArtifactHash(sourcePath, contractName) {
  const file = artifactFile(sourcePath, contractName);
  try {
    const artifact = JSON.parse(await readFile(file, "utf8"));
    if (!artifact.deployedBytecode || artifact.deployedBytecode === "0x") {
      return {
        artifact: file, hash: null, body_hash: null, metadata_bytes: 0,
        error: "No deployedBytecode in artifact",
      };
    }
    const normalized = stripSolidityMetadata(artifact.deployedBytecode);
    return {
      artifact: file,
      hash: keccak256(artifact.deployedBytecode),
      body_hash: keccak256(normalized.bytecode),
      metadata_bytes: normalized.metadata_bytes,
      error: null,
    };
  } catch (error) {
    return {
      artifact: file, hash: null, body_hash: null, metadata_bytes: 0,
      error: "Artifact missing; run npx hardhat compile",
    };
  }
}

async function getRuntime(provider, address, blockNumber, label, sourcePath, contractName) {
  const code = await provider.getCode(address, blockNumber);
  if (!code || code === "0x") {
    throw new Error(`${label} has no runtime bytecode at the selected block`);
  }
  const normalized = stripSolidityMetadata(code);
  const expected = sourcePath && contractName
    ? await readArtifactHash(sourcePath, contractName)
    : null;
  const actualHash = keccak256(code);
  const actualBodyHash = keccak256(normalized.bytecode);

  return {
    label,
    address: maskAddress(address),
    runtime_bytes: (code.length - 2) / 2,
    runtime_keccak256: actualHash,
    runtime_metadata_stripped: normalized.stripped,
    runtime_metadata_bytes: normalized.metadata_bytes,
    runtime_without_metadata_bytes: (normalized.bytecode.length - 2) / 2,
    runtime_without_metadata_keccak256: actualBodyHash,
    artifact: expected?.artifact ?? null,
    artifact_runtime_keccak256: expected?.hash ?? null,
    artifact_metadata_bytes: expected?.metadata_bytes ?? null,
    artifact_runtime_without_metadata_keccak256: expected?.body_hash ?? null,
    matches_pinned_build: expected?.hash ? actualHash === expected.hash : null,
    matches_without_solidity_metadata: expected?.body_hash
      ? actualBodyHash === expected.body_hash
      : null,
    artifact_note: expected?.error ?? null,
  };
}

async function readAddressStorage(provider, address, slot, blockNumber) {
  const word = await provider.getStorage(address, BigInt(slot), blockNumber);
  if (!word || word.length < 42) {
    throw new Error(`Unexpected storage word at slot ${slot}`);
  }
  return getAddress(`0x${word.slice(-40)}`);
}

async function main() {
  if (!RPC_URL || !REGISTRY_ENV) {
    throw new Error(
      "Missing PNH_RPC_URL or PNH_DEPLOYMENT_PROXY_REGISTRY. Set both locally; do not paste their values into chat.",
    );
  }

  const head = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  if (head !== EXPECTED_REPO_COMMIT) {
    throw new Error(
      `Wrong source checkout. Expected ${EXPECTED_REPO_COMMIT}, found ${head}. Check out the pinned commit first.`,
    );
  }

  const registryAddress = requireAddress(REGISTRY_ENV, "PNH DeploymentProxyRegistry");
  const provider = new JsonRpcProvider(RPC_URL);
  const network = await provider.getNetwork();
  const blockNumber = await provider.getBlockNumber();
  const block = await provider.getBlock(blockNumber);
  if (!block?.hash) throw new Error("Could not retrieve latest block hash");

  const registryCode = await provider.getCode(registryAddress, blockNumber);
  if (!registryCode || registryCode === "0x") {
    throw new Error("PNH_DEPLOYMENT_PROXY_REGISTRY has no runtime bytecode on this chain");
  }

  const registry = new Contract(registryAddress, REGISTRY_ABI, provider);
  const dvpAddress = requireAddress(
    await registry.getFunction("getContract").staticCall("Dvp", { blockTag: blockNumber }),
    "Registry Dvp",
  );

  const dvpCode = await provider.getCode(dvpAddress, blockNumber);
  if (!dvpCode || dvpCode === "0x") throw new Error("Registered Dvp has no runtime bytecode");

  const dvp = new Contract(dvpAddress, DVP_ABI, provider);
  const aggregatorAddress = requireAddress(
    await dvp.getFunction("verifierContractAddress").staticCall({ blockTag: blockNumber }),
    "Dvp verifier aggregator",
  );

  // RaylsAccessManaged stores authority under an ERC-7201 namespaced slot,
  // not in Solidity's ordinary sequential storage. In the pinned source,
  // the aggregator's ordinary slots 0..2 are the three verifier proxy refs.
  const aggregatorChecks = await Promise.all([
    getRuntime(
      provider, aggregatorAddress, blockNumber, "DvpVerifierAggregator",
      "src/rayls-protocol/Enygma/Enygma-DVP/DvpVerifierAggregator.sol",
      "DvpVerifierAggregator",
    ),
  ]);

  const verifiers = [];
  for (const item of AGGREGATOR_SLOTS) {
    const proxyAddress = await readAddressStorage(
      provider, aggregatorAddress, item.slot, blockNumber,
    );
    requireAddress(proxyAddress, `${item.role} proxy (aggregator slot ${item.slot})`);

    // Each pinned proxy inherits the same namespaced AccessManaged base and
    // stores its verifierAddress in ordinary Solidity storage slot 0.
    const implementationAddress = await readAddressStorage(
      provider, proxyAddress, 0, blockNumber,
    );
    requireAddress(implementationAddress, `${item.role} implementation`);

    const proxy = await getRuntime(
      provider, proxyAddress, blockNumber, `${item.role} proxy`,
      item.proxySource, item.proxyArtifact,
    );
    const implementation = await getRuntime(
      provider, implementationAddress, blockNumber, `${item.role} implementation`,
      item.implementationSource, item.implementationArtifact,
    );

    verifiers.push({
      role: item.role,
      aggregator_storage_slot: item.slot,
      proxy,
      implementation,
    });
  }

  const registryResult = {
    address: maskAddress(registryAddress),
    runtime_bytes: (registryCode.length - 2) / 2,
    runtime_keccak256: keccak256(registryCode),
  };
  const dvpResult = {
    address: maskAddress(dvpAddress),
    runtime_bytes: (dvpCode.length - 2) / 2,
    runtime_keccak256: keccak256(dvpCode),
  };

  const report = {
    audit_type: "read-only Rayls Enygma Sovereign PNH verifier lookup",
    generated_at_utc: new Date().toISOString(),
    source_repository_commit: head,
    rpc_url_recorded: false,
    private_key_used: false,
    transactions_sent: 0,
    chain_id: network.chainId.toString(),
    block_number: blockNumber,
    block_hash: block.hash,
    registry: registryResult,
    dvp: dvpResult,
    dvp_verifier_aggregator: aggregatorChecks[0],
    verifiers,
    interpretation:
      "Raw artifact hashes require exact runtime-bytecode equality. The additional metadata-normalised hash strips only a recognisable Solidity CBOR metadata trailer; a match there indicates equality of the executable bytecode body, not complete source/compiler provenance. Neither comparison identifies the running Proofs API image, its proving-key files, or deployed verification-key ceremony provenance.",
  };

  await mkdir("reports", { recursive: true });
  const out = path.join("reports", "rayls-pnh-runtime-verification.json");
  await writeFile(out, JSON.stringify(report, null, 2) + "\n", { mode: 0o600 });
  process.stdout.write(JSON.stringify(report, null, 2) + "\n");
  process.stdout.write(`Saved read-only report: ${out}\n`);
}

main().catch((error) => {
  const safeMessage = String(error?.message ?? error).replace(RPC_URL ?? "\u0000", "[REDACTED_RPC_URL]");
  process.stderr.write(`RUNTIME AUDIT FAILED: ${safeMessage}\n`);
  process.exitCode = 1;
});
