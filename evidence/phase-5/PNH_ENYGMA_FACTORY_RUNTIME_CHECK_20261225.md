# Local PNH EnygmaFactory Runtime and Event Check

**Capture date:** 2026-12-25  
**Environment:** Local Rayls Private Network Hub (Codespace; secondary account workspace)  
**RPC:** `http://127.0.0.1:3445`  
**Mode:** Read-only JSON-RPC; no transactions or state changes  
**Pinned source reference:** `rayls-sovereign-contracts` commit `ed8863885c8ed5d5d317d47a34c063907192687a`

## 1. Network and contracts

- Chain ID: `0x539` = 1337
- Latest block at complete event scan: `0x478e` = 18,404

| Contract | Address | Runtime bytes | Runtime SHA-256 |
|---|---|---:|---|
| EnygmaFactory | `0x1429859428c0abc9c2c47c8ee9fbaf82cfa0f20f` | 9,901 | `94a29e17ed4fb1365549e7b92502b47bf9bed0bd10c6461d43a667c2d3fbd28b` |
| Integration Creator | `0x851356ae760d987e095750cceb3bc6014560891c` | 15,563 | `f164692c6a168aca0acf9babcae7ccd5d4a865df0db6c5f3f774465bcb1d37ce` |
| EnygmaRegistry | `0xa82ff9afd8f496c3d6ac40e2a0f282e47488cfc9` | 1,544 | `bc7cee90efa8857f9c4db931ac49e9b85d44d9cbfa283f9f1c72fea2503eeadf` |
| Dvp | `0x6f6f570f45833e249e27022648a26f4076f48f78` | 21,470 | `6383a7dfbb4c949481198552387522299e159791b7a45eef23b4fe8bb46611c5` |

## 2. Factory immutable configuration

Read-only `eth_call` results from EnygmaFactory:

| Getter | Returned address |
|---|---|
| `registryAdd()` | `0xa82ff9afd8f496c3d6ac40e2a0f282e47488cfc9` |
| `integrationCreatorAdd()` | `0x851356ae760d987e095750cceb3bc6014560891c` |
| `settingsContractAdd()` | `0x9e545e3c0baab3e08cdfd552c960a1050f373042` |
| `enygmaTeleport()` | `0xf5059a5d33d5853360d16c683c16e67980206f36` |
| `enygmaCreator()` | `0x1613beb3b2c4f22ee086b2b38c1476a3ce7f78e8` |
| `vaultCreatorAdd()` | `0x998abeb3e57409262ae5b751f60747921b33613e` |

Both explicit address checks passed: Factory `registryAdd()` equals the registered EnygmaRegistry address, and Factory `integrationCreatorAdd()` equals the registered integration Creator address. This establishes that the Factory inspected is wired to the expected Registry and Creator in this local PNH instance.

## 3. Factory and Creator event scan

The first all-logs attempt had a script-side failure when it tried to read `.length` from an absent RPC `result`; its event counts are not used.

A second scan used 1,000-block chunks and recursively split any failed range. The script reported full coverage of blocks 0–18,404, no terminal range errors, and these results:

| Contract address scanned | Event signature | Topic0 | Logs |
|---|---|---|---:|
| EnygmaFactory | `Created(bytes32,address,address,address,address)` | `0xbd1280d6907c94711b3ea1a503709d477e5728e5a44fd3a6c59f5978ed157c9e` | 0 |
| Integration Creator | `IntegrationCreated(address,address,bytes32)` | `0x89ee7c9f834719914c9fbc4e5992563a409e939e7e6796eabfdf586954047480` | 0 |

- `SCAN COMPLETE: true`
- `TERMINAL ERRORS: 0`
- Raw scan file reported by Codespace: `evidence/phase-5/raw/pnh_factory_event_scan.json`
- Reported raw-file SHA-256: `305271a9a78eed5d76913499d5b13a15f76f0959f31cc8f78a609a5a03671caf`

## 4. Interpretation

The local PNH contains deployed EnygmaFactory and integration-Creator code, and the Factory's immutable Registry and Creator pointers match the registered contract addresses. However, the complete scanned history contains no `Created` event from that Factory and no `IntegrationCreated` event from that Creator.

**Supported conclusion:** no successful Enygma creation through this Factory is evidenced in the scanned local chain history through block 18,404.

**Not supported:** claiming that no EnygmaDvpIntegration exists anywhere in this local network, that no alternate deployment path was used, or that any production Rayls network has the same state.

The pinned `EnygmaRegistry` stores Enygma and DvP integration addresses in mappings keyed by `resourceId`, but provides no method to enumerate every resourceId. The pinned `Dvp` contract provides `addEnygmaDvpIntegrationAddress(address)` but no public integration-list getter. Thus, without a resourceId or deployment transaction history, the mappings cannot be exhaustively checked. See finding F-042.

## 5. Remaining read-only work

1. Recover Enygma `resourceId` values from deployment configuration, factory call transaction history, or other deployment artifacts.
2. Query `EnygmaRegistry.getEnygmaAddress(resourceId)` and `getDvpIntegrationAddress(resourceId)` for each recovered ID.
3. For each non-zero integration address, inspect runtime code and compare it with the pinned source/build.
4. Do not call a private DvP executed until a real settlement transaction and its event/receipt are independently captured.

## 6. Evidence custody

The terminal output and raw scan checksum were supplied from the secondary Codespace workspace. The raw JSON is not yet mirrored into the main repository, and its bytes have not yet been independently re-hashed in the main repository. The repository report, registers and derived conclusions are recorded separately. Do not treat this report as a substitute for the raw RPC request/response archive.
