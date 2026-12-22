# Evidence Archive

Store evidence artifacts by project and preserve their provenance.

## Folder rules

- `canton/`: Canton documentation captures, transaction-flow notes, and reproducible artifacts.
- `corda/`: Corda documentation captures, flow/notary notes, and reproducible artifacts.
- `rayls/`: Rayls source snapshots, contract references, testnet records, and verification outputs.

## Required metadata

Every artifact should be accompanied by:
- Evidence ID matching the findings register where applicable.
- Source URL or repository URL.
- Access date.
- Version, release, or commit SHA where applicable.
- File path and line range, transaction hash, or explorer reference.
- Short explanation of what the artifact proves and what it does not prove.

Do not store credentials, private keys, personal data, or confidential institutional information.
