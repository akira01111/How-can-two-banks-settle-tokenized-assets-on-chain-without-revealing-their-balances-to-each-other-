# Evidence Archive

Store evidence artifacts by project and preserve their provenance.

## Structure

- `CAPTURE_MANIFEST.md`: first-pass and Phase 2 archive checksums, repository commits, and document hashes.
- `phase-2/`: Phase 2 Rayls BN254 archive audit and detached checksums for extracted raw files.
- `phase-3/`: read-only runbook, script and local-demo runtime audit for resolving and hashing the DvP verifiers on a specific Enygma Sovereign Private Network Hub.
- `phase-5/`: Phase 5 source-search report and local PNH EnygmaFactory/Creator runtime-event audit, with the reproducible scanner. Raw RPC output is stored separately under `phase-5/raw/` only after its original bytes are transferred and hash-verified.
- `canton/raw/`: immutable source pointers, document capture reference, exact file/line ranges and blob SHAs.
- `corda/raw/`: official Corda 5.2 documentation pointers, version, sections and access limitations.
- `rayls/raw/`: pinned Solidity/relayer source pointers and downloaded documentation checksums.
- `evidence/<project>/README.md`: review state and evidence boundary.

## Raw versus derived evidence

- **Raw evidence** is the original capture or immutable source pointer with upstream URL, access date, version/commit, file path, line range and hash where available.
- **Derived analysis** belongs in `technical-review/` and `comparison/`; cite Finding IDs and Source IDs.
- The first-pass archive remains the user-supplied raw bundle identified by SHA-256 in `CAPTURE_MANIFEST.md`.
- The Phase 5 local PNH event-scan JSON is not yet committed: its reported checksum and the fact that the original capture remains in the originating Codespaces workspace are recorded in `CAPTURE_MANIFEST.md`. The Markdown runtime audit is derived analysis; the scanner is a reproducibility tool, not raw evidence. The Phase 2 binary archive is not committed; its SHA-256, detached checksums and audit are recorded in `phase-2/` and `CAPTURE_MANIFEST.md`. The repository does not claim a source-pointer index is a full repository snapshot.
- A documentation observation is not a code observation; neither is a runtime test.

## Required metadata

Every artifact should be accompanied by:
- Evidence ID matching the findings register where applicable.
- Source URL or repository URL.
- Access date.
- Version, release, or commit SHA where applicable.
- File path and line range, transaction hash, or explorer reference.
- Short explanation of what the artifact proves and what it does not prove.

Do not store credentials, private keys, personal data, or confidential institutional information.
