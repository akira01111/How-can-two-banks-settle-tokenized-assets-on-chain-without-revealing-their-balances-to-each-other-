const http = require("http");
const fs = require("fs");
const crypto = require("crypto");

const PORT = 3445;
const FACTORY = "0x1429859428c0abc9c2c47c8ee9fbaf82cfa0f20f";
const CREATOR = "0x851356ae760d987e095750cceb3bc6014560891c";

const EVENT_SPECS = [
  {
    name: "Factory.Created",
    address: FACTORY,
    signature: "Created(bytes32,address,address,address,address)"
  },
  {
    name: "Creator.IntegrationCreated",
    address: CREATOR,
    signature: "IntegrationCreated(address,address,bytes32)"
  }
];

let id = 0;
const rawCalls = [];
const terminalErrors = [];

function rpc(method, params = []) {
  return new Promise((resolve, reject) => {
    const request = {
      jsonrpc: "2.0",
      id: ++id,
      method,
      params
    };
    const body = JSON.stringify(request);

    const req = http.request({
      hostname: "127.0.0.1",
      port: PORT,
      path: "/",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Content-Length": Buffer.byteLength(body)
      }
    }, res => {
      let raw = "";
      res.on("data", chunk => raw += chunk);
      res.on("end", () => {
        let response = null;
        let parseError = null;
        try {
          response = JSON.parse(raw);
        } catch (error) {
          parseError = error.message;
        }
        const item = {
          request,
          http_status: res.statusCode,
          raw_response: raw,
          response,
          parse_error: parseError
        };
        rawCalls.push(item);
        resolve(item);
      });
    });

    req.on("error", reject);
    req.setTimeout(30000, () => req.destroy(new Error("RPC timeout")));
    req.end(body);
  });
}

async function getTopic(signature) {
  const input = "0x" + Buffer.from(signature, "utf8").toString("hex");
  const result = await rpc("web3_sha3", [input]);
  const topic = result.response?.result;

  if (!topic || !/^0x[0-9a-fA-F]{64}$/.test(topic)) {
    throw new Error(
      "Gagal memperoleh topic untuk " + signature + ": " +
      JSON.stringify(result.response || result.raw_response)
    );
  }
  return topic;
}

async function scanRange(spec, topic, fromBlock, toBlock, logs, coverage) {
  const result = await rpc("eth_getLogs", [{
    address: spec.address,
    fromBlock: "0x" + fromBlock.toString(16),
    toBlock: "0x" + toBlock.toString(16),
    topics: [topic]
  }]);

  const response = result.response;
  if (Array.isArray(response?.result)) {
    logs.push(...response.result);
    coverage.push({
      from_block: fromBlock,
      to_block: toBlock,
      status: "success",
      log_count: response.result.length
    });
    return;
  }

  const error = response?.error || {
    message: result.parse_error || "RPC response has no result array",
    http_status: result.http_status,
    raw_response: result.raw_response
  };

  if (fromBlock < toBlock) {
    const middle = Math.floor((fromBlock + toBlock) / 2);
    await scanRange(spec, topic, fromBlock, middle, logs, coverage);
    await scanRange(spec, topic, middle + 1, toBlock, logs, coverage);
    return;
  }

  terminalErrors.push({
    event: spec.name,
    address: spec.address,
    block: fromBlock,
    error
  });
  coverage.push({
    from_block: fromBlock,
    to_block: toBlock,
    status: "failed",
    error
  });
}

(async () => {
  const capturedAt = new Date().toISOString();
  const chain = await rpc("eth_chainId");
  const latest = await rpc("eth_blockNumber");
  const chainId = chain.response?.result;
  const latestHex = latest.response?.result;

  if (!chainId || !latestHex) {
    throw new Error("Gagal membaca chain ID atau latest block");
  }

  const latestBlock = parseInt(latestHex, 16);
  const scanResults = {};

  for (const spec of EVENT_SPECS) {
    const topic = await getTopic(spec.signature);
    const logs = [];
    const coverage = [];
    const chunkSize = 1000;

    for (let from = 0; from <= latestBlock; from += chunkSize) {
      const to = Math.min(from + chunkSize - 1, latestBlock);
      await scanRange(spec, topic, from, to, logs, coverage);
    }

    scanResults[spec.name] = {
      address: spec.address,
      event_signature: spec.signature,
      topic0: topic,
      logs,
      log_count: logs.length,
      coverage
    };
  }

  const complete = terminalErrors.length === 0;
  const artifact = {
    evidence_type: "RAW_PNH_ENYGMA_FACTORY_EVENT_SCAN",
    captured_at: capturedAt,
    chain_id: chainId,
    latest_block_hex: latestHex,
    latest_block_decimal: latestBlock,
    scan_complete: complete,
    events: scanResults,
    terminal_errors: terminalErrors,
    raw_rpc_calls: rawCalls
  };

  const output = "evidence/phase-5/raw/pnh_factory_event_scan.json";
  fs.mkdirSync("evidence/phase-5/raw", { recursive: true });
  const content = JSON.stringify(artifact, null, 2) + "\n";
  fs.writeFileSync(output, content);
  const sha256 = crypto.createHash("sha256").update(content).digest("hex");

  console.log("CHAIN ID:", chainId);
  console.log("LATEST BLOCK:", latestBlock);
  console.log("SCAN COMPLETE:", complete);

  for (const [name, item] of Object.entries(scanResults)) {
    console.log("\n" + name);
    console.log("ADDRESS:", item.address);
    console.log("TOPIC0:", item.topic0);
    console.log("LOG COUNT:", item.log_count);
    for (const log of item.logs) {
      console.log(JSON.stringify({
        blockNumber: parseInt(log.blockNumber, 16),
        transactionHash: log.transactionHash,
        logIndex: log.logIndex,
        topics: log.topics,
        data: log.data
      }));
    }
  }

  console.log("\nTERMINAL ERRORS:", terminalErrors.length);
  if (terminalErrors.length) {
    console.log(JSON.stringify(terminalErrors, null, 2));
  }
  console.log("\nOUTPUT:", output);
  console.log("SHA256:", sha256);
})().catch(error => {
  console.error("SCAN_FAILED:", error.message);
  process.exitCode = 1;
});
