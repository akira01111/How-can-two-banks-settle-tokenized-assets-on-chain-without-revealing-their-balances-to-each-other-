# Phase 2 — Rayls BN254 archive audit

## Archive provenance

- User-supplied archive: `phase-2-rayls-bn254.tar.gz`
- Archive SHA-256: `4d95556742aa35a3301e54f7eff41b288da32864ba5aeb658945c031b28b74c0`
- Archive size: 876,707 bytes
- Inspected: 2026-12-24
- Integrity: tar listing and extraction succeeded.
- Account identifier hygiene: scan of all extracted text found no secondary-account username.

The original uploaded binary archive is not stored in this repository as of this audit. This repository stores its archive hash, this audit, and detached checksums for the extracted files. Do not describe the binary archive itself as committed.

## Checksum issue

The supplied `metadata/SHA256SUMS.txt` contains a checksum entry for itself. That entry is the empty-file SHA-256, because the shell redirection created/truncated the checksum file before `sha256sum` read it. Its actual populated bytes therefore do not match the self-entry.

All other 21 files listed by the corrected detached manifest passed SHA-256 verification. The original archive remains unchanged. The corrected detached manifest is `evidence/phase-2/SHA256SUMS.detached.txt`.

## Capture coverage

| Artifact | Count / status |
|---|---:|
| Enygma pull-request records | 382 |
| Sovereign-contracts pull-request records | 17 |
| Enygma remote branch refs | 299 |
| Sovereign-contracts remote branch refs | 7 |
| Enygma commits reachable from fetched refs since 2026-12-06 | 6 |
| Sovereign-contracts commits since 2026-12-06 | 0 |
| GitHub CLI stderr logs | Empty |

The six Enygma commit records in the captured window concern dependency updates; they do not establish a BN254 migration. The Enygma main head recorded by the capture is `a2f3930b574609e384463b1510ef6755fcc4de03` (2026-12-05); the sovereign-contracts main head is `ed8863885c8ed5d5d317d47a34c063907192687a` (2026-10-15).

The captured public pull-request set contains no title/body identified by our BN254 migration search as an implementation of the announced proof migration. That is a bounded negative search, not proof that no private branch, unlisted repository, internal release, or deployed migration exists.

## Not included in the Codespaces archive

The archive did not include `raylsnetwork/rayls-sovereign-gnark-api`. That repository was checked separately through the connected GitHub integration and is recorded under `S-RAY-015`.

## Evidence boundary

The archive supports a snapshot-level search of public refs and PR metadata. It does not prove deployed bytecode parity, cryptographic audit completion, secret destruction in a trusted setup, or a live DvP transaction. Those remain separate verification tasks.
