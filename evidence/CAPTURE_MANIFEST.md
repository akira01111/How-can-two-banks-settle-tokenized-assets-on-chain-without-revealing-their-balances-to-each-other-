# Initial Source Capture Manifest

## Bundle provenance

- User-supplied artifact: `first-pass-raw-bundle.tar.gz`
- Captured through a secondary GitHub Codespaces research environment on 2026-12-24.
- SHA-256: `e419fe8ab49bd1de2dcbacdada792b800c810eaa7bbbba882a59d0e415411508`
- Archive integrity was checked after upload; all files listed in the archive were readable.
- The bundle contains GitHub search JSON, repository/commit metadata, downloaded Canton and Rayls docs, and stderr logs.
- Search failures caused by GitHub Code Search API rate limits are acquisition errors, not evidence that a repository or feature is absent.
- Corda documentation `curl` HTTP 403 was a fetch restriction. The official Corda 5.2 documentation pages were reviewed separately through the browser.

## Supplemental primary-source review

The following primary sources were reviewed directly in the browser on 2026-12-24 and registered as derived source records. Their full page bodies were not part of the original first-pass-raw-bundle.tar.gz capture; the source URLs and precise scope are recorded in research/SOURCE_REGISTER.csv. Do not describe these as locally archived raw snapshots unless a later capture is added.

- Corda 5.2 CorDapp tutorial: https://docs.r3.com/en/platform/corda/5.2/developing-applications/basic-cordapp.html, plus its flows.html and contract.html pages.
- Rayls Enygma Public DvP testnet announcement: https://www.rayls.com/blog/rayls-enygma-dvp-testnet (published 2026-11-27; editorial note 2026-12-07).
- Ethereum Foundation BN254 warning: https://blog.ethereum.org/en/2026/12/06/bn254-security-warning (published 2026-12-06).
- Rayls Enygma source repository at commit `a2f3930b574609e384463b1510ef6755fcc4de03` (main head checked 2026-12-24; committed 2026-12-05), including pinned DvP setup/verifier files and blob SHAs recorded in `evidence/rayls/raw/source-pointers.md`.

## Repository snapshots recorded by the first pass

| Repository | Branch | Commit | Commit date |
|---|---|---|---|
| `digital-asset/canton` | `main` | `b2faf0559f2781ec39cca9b3c4769027d5e9af08` | 2026-12-18 |
| `canton-network/cf-docs` | `main` | `396f3afa2974a3a4ca35e7a54985066e7f34a9ab` | 2026-12-22 |
| `corda/corda-runtime-os` | `release/os/5.3` | `3a0e4051d01dc2efdf72a39f4d7a6aef8e828bff` | 2026-08-03 |
| `corda/corda` | `release/os/4.15` | `d9b24bf808c7d93cc58f00e77d76634c2d373bea` | 2026-12-21 |
| `raylsnetwork/Enygma` | `main` | `a2f3930b574609e384463b1510ef6755fcc4de03` | 2026-12-05 |
| `raylsnetwork/rayls-sovereign-contracts` | `main` | `ed8863885c8ed5d5d317d47a34c063907192687a` | 2026-10-15 |
| `raylsnetwork/rayls-sovereign-relayer` | `main` | `b01b427de4cfc2ac66e75eba0d5070b73a3b137c` | 2026-10-15 |
| `raylsnetwork/rayls-sovereign-docs` | `main` | `fb802b267a200771de61a89a3cebf14da708c6d8` | 2026-08-21 |

## Downloaded document checksums from the raw bundle

| Capture | SHA-256 |
|---|---|
| Canton privacy model HTML | `0e0a7873331e64604e1c90e74f0fb5ab684628e454cd9b92d3f34b6e753ed026` |
| Canton technical primer HTML | `1c702cd1c2931ba1f0af56148b0909d4e7ba79cb626ab3f5dcfdd8042206e099c` |
| Rayls DvP markdown | `d5fb46fe6526fd792d29d7068c2503ad34f3ff4e41c357ed402b27afad0cc7b3` |
| Rayls Enygma Sovereign markdown | `6fc81362b2bad42a0356e7443a311b78f4444c6b1ba2390d532d59674099f0ca` |
| Rayls running Enygma markdown | `3216e153a10f707c9f99994dec9c279e575810bf2cab198761df205097bf9bfb` |
| Rayls Private Network interaction markdown | `4f640d515239c86fb53c7c51f6e3e394b383ec1272b9e4d9e68229edbf7c5d5b` |

## Derived records

- Verified claims: `research/FINDINGS_REGISTER.csv`.
- Source metadata and source-to-claim links: `research/SOURCE_REGISTER.csv`.
- Interpretation and limitations: `technical-review/`.
- Cross-project synthesis: `comparison/COMPARISON_TABLE.md`.

The original archive remains the raw first-pass evidence bundle supplied in this conversation. The repository files under `evidence/*/raw/` preserve immutable source pointers, source locations, blob SHAs and the archive checksum. They are not represented as full source-file snapshots unless explicitly stated.
