# Rayls Evidence

## Review state

Initial official-documentation and static source review completed on 2026-12-24. See verified findings F-009 to F-015.

## Raw provenance

- `raw/source-pointers.md`: pinned Enygma DvP Solidity and relayer source locations, plus document URLs and captured checksums.
- Contracts commit: `ed8863885c8ed5d5d317d47a34c063907192687a`.
- Relayer commit: `b01b427de4cfc2ac66e75eba0d5070b73a3b137c`.

## Product boundary

This review is about Enygma Sovereign/private cross-chain DvP. Enygma Public is a separate edition and must be described as a testnet pilot. Do not use generic single-chain `src/dvp/DvpSettlement.sol` as evidence for Enygma private cross-chain DvP.

Static source and official documentation were reviewed. No live testnet transaction or deployed-contract parity check was performed.
