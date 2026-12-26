# Article source batch audit — 26 December 2026

## Capture identity

- Uploaded archive: `article-source-batch-20261226T053524Z.tar.gz`
- Archive SHA-256: `4a8d6522fc39ccc751cd6085d0b69bac01f2e646fb6e62fc6a45b78bf3c70b81`
- Captured in second-account Codespaces workspace on 26 December 2026 at `20261226T053524Z`.
- 41 targets: 11 search requests and 30 official-document fetches.
- The archive's `SHA256SUMS.txt` was checked; all 41 body files verified against the listed digests.

## Correct interpretation of the HTTP summary

The runner reported 31 HTTP 2xx and 10 other/failures. That count is technically correct but overstates the amount of usable research:

- All 11 DuckDuckGo search requests returned HTTP 202 with a human-verification challenge page (“Unfortunately, bots use DuckDuckGo too”). They are not search results and must not be cited as evidence.
- Of the 30 document fetches, 20 returned HTTP 200, eight Corda 5.2 pages returned HTTP 403, one Rayls Sovereign page returned HTTP 404, and one IMF page returned HTTP 403.
- Two nominally successful Rayls page captures (`S-RAY-010` and `S-RAY-036`) contained mostly the site shell/navigation rather than the article body. Their HTTP 200 status alone is not proof that the substantive page content was archived. Use existing verified source records and the accessible Rayls institutional privacy guide for those claims.
- The eight Corda 5.2 bodies were access-denied “Just a moment...” pages. They are not evidence that the R3 docs are unavailable or that their claims are false. The official R3 pages were independently opened through web search results during this review.

Therefore, the batch produced 20 document responses with HTTP 200, but fewer than 20 are independently useful full-text captures. The usable source content was reviewed individually rather than inferred from status codes.

## Material source additions or clarifications for the article

### Canton

1. The Cross-Synchronizer DvP example explicitly separates preparation from settlement: cash and securities are reassigned to a common settlement Synchronizer in separate two-phase steps; the final exchange is one atomic Daml transaction. Failed reassignment can leave an asset pending and temporarily unusable, but no value changes hands until the final exchange.
2. Registry V2 makes the disclosure boundary concrete. An allocation covers a party's incoming and outgoing legs for an account and instrument administrator; the party locks the net amount it must send. The executor sees all legs, while each trading party and instrument administrator sees only its own legs.
3. If a settlement spans multiple instrument administrators, all batches must be settled in the same transaction. Separately settling batches can result in some legs settling without others, creating principal risk. Executor governance is therefore a material trust boundary.
4. Canton ledger privacy documentation warns that Synchronizer communication patterns can reveal transaction shape and parties involved even where transaction contents remain confidential. Avoid saying the Synchronizer sees “nothing”.

Captured files: `S-CAN-006.body`, `S-CAN-007.body`, `S-CAN-008A.body`, `S-CAN-008B.body`, `S-CAN-009A.body`, `S-CAN-005.body`.

### Corda 5.2

The batch did not archive the R3 pages because the fetches returned 403. The official pages were separately checked in the review:

- UTXO transactions consume selected inputs and create outputs; a transaction is atomic. The transaction may contain cash and bonds.
- Token Selection exclusively claims specific unconsumed states to reach a target amount.
- Non-validating notary protocol: input references and output count, time window, notary identity and transaction metadata are visible; commands/signer identities and signatures are hidden. Participants resolve backchains and may learn token histories.
- Transaction Privacy Enhancements use filtered transactions/Merkle proofs for participants while the contract-verifying notary processes full transaction content.
- R3's Corda 5.2 support schedule lists end of maintenance, security and support at the end of April 2026.

Corda primary sources:
- https://docs.r3.com/en/platform/corda/5.2/developing-applications/ledger/transactions.html
- https://docs.r3.com/en/platform/corda/5.2/developing-applications/api/ledger/utxo-ledger/token-selection.html
- https://docs.r3.com/en/platform/corda/5.2/developing-applications/ledger/notaries/non-validating-notary.html
- https://docs.r3.com/en/platform/corda/5.2/developing-applications/ledger/enhanced-ledger-privacy.html
- https://docs.r3.com/en/platform/corda/5.2/developing-applications/ledger/notaries/notary-cordapps.html
- https://docs.r3.com/en/platform/corda/5.2/release-notes/support.html

### Rayls

1. Enygma DvP coins are distinct from ordinary Enygma payment balances: DvP uses Poseidon commitments and discrete coins in per-asset Hub vaults; ordinary payment balances use Pedersen commitments.
2. The DvP exchange is one atomic Hub transaction. Deposits and withdrawals are separate cross-chain steps. Cancellation/expiry replaces the initiator's locked coin.
3. The documented Private Network operator obtains participant view-key material and can decrypt Hub-crossing traffic. The key is read-only, but the audit view is network-wide; the documented design does not provide scoped views or a separate auditor key.
4. With two participants, identity of the other participant is obvious even though amounts remain hidden.
5. The Private Network Auditor Explorer can show decrypted DvP legs, amounts, token IDs and transaction hashes. Access is controlled by the operator's deployment, not by a separate built-in scoped auditor role.
6. Enygma Public is a separate testnet pilot, not the Sovereign Private Network deployment. The accessible institutional guide distinguishes their auditor arrangements.
7. Rayls also documents a distinct Sovereign cross-chain DvP flow coordinated by a relayer between two ledgers. Do not merge its lock/complete/cancel process with the Enygma Private Network Hub coin-swap flow.
8. The Rayls institutional privacy guide states that Enygma uses Groth16/BN254 today and that migration is underway under audit. Treat this as a vendor statement, not proof of shipped replacement code or deployed verifier/proving-key parity.

Captured files: `S-RAY-003.body`, `S-RAY-004.body`, `S-RAY-005.body`, `S-RAY-012.body`, `S-RAY-028.body`, `S-RAY-029.body`, `S-RAY-033A.body`, `S-RAY-033B.body`, `S-RAY-035.body`.

### Independent institutional context

The BIS Project Agorá report and findings release describe a prototype combining tokenized commercial-bank deposits and tokenized central-bank reserves for atomic wholesale cross-border settlement. The BIS release states that balance- and transaction-level privacy can be safeguarded while supporting compliance. This is context, not validation of Canton, Corda or Rayls.

Captured files: `S-EXT-001A.body`, `S-EXT-001B.body`, `S-EXT-002.body`.

## What remains open but does not block the article

- A production DvP trace on a named bank network for any of the three platforms.
- A like-for-like live deployment matrix mapping bank, issuer, counterparty, executor, validator/notary/Synchronizer/Hub operator and auditor.
- Quantitative tests for metadata inference, input selection and amount/change leakage.
- A full failure/recovery trace across the complete DvP lifecycle on each platform.
- A Rayls production integration instance/resourceId and a live DvP transaction in the local PNH.
- Rayls deployed verifier/circuit/proving-key parity and confirmation that the announced BN254 migration has shipped in the exact deployment being assessed.
- A final check against the quest Writing Guide and Self-check prompt.

These are not to be represented as completed. The article can proceed as a documentation/source-code comparison if it clearly states these limitations.

## Article readiness decision

The source research is sufficient for a careful, qualified answer to Question 7. The main blocker was that `article/DRAFT.md` was only an outline. A complete draft can now be written from the recorded evidence. It should remain `DRAFT FOR SELF-CHECK` until the quest Writing Guide and Self-check prompt have been applied.

## Per-document capture manifest (all rows preserved)

The digests below are the SHA-256 values recorded by the batch and independently checked with `SHA256SUMS.txt`. `HTTP 200` is a transport result; substantive usefulness is noted separately.

| Source ID | HTTP | Bytes | SHA-256 | Assessment |
|---|---:|---:|---|---|
| S-CAN-005 | 200 | 361127 | `257e90b36050dc589a332849823467abb113e2d0850dd009da344d75ae41d53b` | 200; readable page content |
| S-CAN-006 | 200 | 242715 | `b41e3ad4f40ea9bc5985c2e68fab56c39bf99fd6af22a834a3209b7d02540469` | 200; readable page content |
| S-CAN-007 | 200 | 336575 | `48aab482ea7c6ebcae8ba10dd781bd34125e0998934de088be8859368c86b15c` | 200; readable page content |
| S-CAN-008A | 200 | 333612 | `f502c5be85e946e2b63cb52ff74971c15885999d836ebf54c8a6e0056d74d356` | 200; readable page content |
| S-CAN-008B | 200 | 238691 | `347d6b4cd12f47550a1b1d518bb90c55ccb96839322b4bf0958f06bc52ec53be` | 200; readable page content |
| S-CAN-009A | 200 | 216833 | `41a482cb3aaaf41aeed63e71b3280af361bb0c2ca79f89bb195eb8ed9d17479c` | 200; readable page content |
| S-COR-002 | 403 | 5469 | `ca6d0cfcde97ab3a101c3f8f1b4e03a2611c1b57666ea0aee4c0bd11cecd2d63` | Access denied / challenge; not a content capture |
| S-COR-003 | 403 | 5496 | `3a6d371029932b9b29aecd2b2ceadc5ad1662ba1fc918115284d49bdd7cb1c2e` | Access denied / challenge; not a content capture |
| S-COR-004 | 403 | 5410 | `3bf96d4746eb98cf502b13b7cada11faad94957273e7fb0dea6eed26cf6672a5` | Access denied / challenge; not a content capture |
| S-COR-005 | 403 | 5420 | `939ad13a295ed64d065a759febfe2744d3c26863ac9340be35ef6ea173073342` | Access denied / challenge; not a content capture |
| S-COR-006 | 403 | 5426 | `80840e683bd06db8163c904fc193aecaeea90a31a3396bf9739a26cfb5c6b34a` | Access denied / challenge; not a content capture |
| S-COR-010A | 403 | 5499 | `690d0558cefb4760a3706886d6d62df89c39168806b67d452b529bfa80dab847` | Access denied / challenge; not a content capture |
| S-COR-012A | 403 | 5427 | `4e1b79f2ff83f74bd96918a1dde533f07f33670caae0ac0d117c30e53bfe14b8` | Access denied / challenge; not a content capture |
| S-COR-012B | 403 | 5339 | `4ac20b3b56c2ef0260b017fbc8ced4bcc7e348747d1146f988e0e42f12213c2d` | Access denied / challenge; not a content capture |
| S-EXT-001A | 200 | 124488 | `d427fe8bc1c9c4ea5878ff8551fc69eb651c51e2ef80c222de4f5a3132b8f1bc` | 200; readable page content |
| S-EXT-001B | 200 | 126106 | `96d8cad97188380a4788488d59917363e652b3d92dc5d00d2a5cdc280dad5c34` | 200; readable page content |
| S-EXT-002 | 200 | 124051 | `02a0bc077544b6447f6f9d5ac31ffd7e606db305e6bfc87af0fdac2514fb0241` | 200; readable page content |
| S-EXT-003 | 403 | 471 | `80d53c8196cd061ab10038e5391e42131f1c11083fe8b2a04fab1fbcfeb07936` | Access denied / challenge; not a content capture |
| S-RAY-003 | 200 | 6185 | `d5fb46fe6526fd792d29d7068c2503ad34f3ff4e41c357ed402b27afad0cc7b3` | 200; readable page content |
| S-RAY-004 | 200 | 204929 | `0e4f1621d346d866b0183c006b4515dfacc83629d7f65e4c669a18aa79f0b9ac` | 200; readable page content |
| S-RAY-005 | 200 | 209320 | `b410dbb894296a91c6788cff1930b6547b47d588cfa1ac836c2f74fa9668cb8c` | 200; readable page content |
| S-RAY-006 | 404 | 74883 | `715e54ec08b3baaa72796b6a4e8bfbad3ffff46c880d4229ac3579630d7b611b` | URL returned 404; does not prove feature/product absent |
| S-RAY-010 | 200 | 118572 | `0410d073d49afead993c737f848fc7f5a88bc480034fe8fd70c610437367a866` | 200; mostly site shell, article text not captured |
| S-RAY-012 | 200 | 136758 | `d069fc77bed96e57906290c00f4aeee0d2bfacc42dd85c409de51f98b256a5ed` | 200; readable page content |
| S-RAY-028 | 200 | 206809 | `cb35063bf576bc3a0344560052f2dcf7216953585a6dece34b8036271b5d2530` | 200; readable page content |
| S-RAY-029 | 200 | 216711 | `ea86f99f23018af71f5e85f1000a71b534c910f25efb4d27026a1124101175ed` | 200; readable page content |
| S-RAY-033A | 200 | 216999 | `5aa40c468f2ce76a7ddc949dfe74d85ae1ed75d59558739a2b08ca8a1722f1ad` | 200; readable page content |
| S-RAY-033B | 200 | 212786 | `9b3141cfecdbe7b9d982c392ea61545d10c19e03fd0ac496ba0f1683f73bc1ea` | 200; readable page content |
| S-RAY-035 | 200 | 223023 | `3a1db125a3bb0c58fb1ad968026c5cffc5b09b25c8445fcaa73b5bf7a08a221f` | 200; readable page content |
| S-RAY-036 | 200 | 111844 | `b523cd1ae98223d7071d6c2c3c826e4826a1357932e5035797c8346f2f1b3349` | 200; mostly site shell, article text not captured |