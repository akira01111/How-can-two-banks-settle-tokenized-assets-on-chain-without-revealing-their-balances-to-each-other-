# Rayls Evidence

## Review state

Official-documentation and static-source review completed on 2026-12-24 and expanded on 2026-12-25. Verified findings now cover F-009–F-015, F-018–F-025, F-030–F-035 and F-041–F-042, with the separate evidence boundaries recorded in the Findings Register.

A read-only local PNH runtime check was also performed on chain ID 1337. EnygmaFactory, its integration Creator, EnygmaRegistry and Dvp have runtime code; Factory immutable Registry/Creator pointers match the registered addresses. A complete event scan through block 18404 found zero Factory `Created` and Creator `IntegrationCreated` events at those two registered addresses (F-041). This is local-demo evidence only.

**Not established:** whether an EnygmaDvpIntegration exists through another address/path, whether a valid resourceId is registered, whether a private DvP transaction has been executed, or whether any production PNH has matching state or bytecode. The Registry mappings require a known resourceId and are not enumerable; Dvp does not expose an integration-list getter (F-042).

## Evidence and provenance

- `raw/source-pointers.md`: pinned Enygma DvP Solidity, factory/registry/creator source locations, relayer source locations, official document URLs and captured checksums.
- `../phase-5/PNH_ENYGMA_FACTORY_RUNTIME_CHECK_20261225.md`: local PNH runtime/event audit and interpretation boundary.
- `../phase-5/scan_pnh_factory_events.mjs`: read-only event scanner used for the Factory/Creator event query.
- Raw event capture expected at `../phase-5/raw/pnh_factory_event_scan.json`; it remains in the originating Codespaces workspace and is not yet mirrored or hash-verified in the main repository.
- Contracts commit: `ed8863885c8ed5d5d317d47a34c063907192687a`.
- Relayer commit: `b01b427de4cfc2ac66e75eba0d5070b73a3b137c`.

## Product boundary

This review is about Enygma Sovereign/private cross-chain DvP. Enygma Public is a separate edition and must be described as a testnet pilot. Do not use generic single-chain `src/dvp/DvpSettlement.sol` as evidence for Enygma private cross-chain DvP.

## Verification boundary

Static source and official documentation were reviewed. The local PNH checks used read-only JSON-RPC and sent no transactions. No Enygma DvP settlement transaction was executed, no deployment exposure conclusion was reached, and no production deployment was inspected.
