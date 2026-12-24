# Rayls Enygma Sovereign and Private DvP Technical Review

## Review status

INITIAL DOCUMENTATION AND STATIC SOURCE REVIEW COMPLETE — checked 2026-12-24. No testnet transaction or runtime DvP test was executed in this pass.

## Scope boundary

This review concerns Enygma Sovereign and private cross-chain DvP. Enygma Public is a separate edition and is described in the reviewed official documentation as live on testnet; per the research brief, it must be labelled a testnet pilot. Do not merge evidence from the two editions.

## Verified observations

- **F-009 — Supported scope:** the reviewed documentation lists Enygma against ERC-721 and fungible ERC-1155 token IDs as supported cross-chain DvP. It lists non-fungible ERC-1155, PvP/currency exchange, non-Enygma cross-chain payments, program steps, auctions, brokers and DvP-specific auditors as unavailable in the documented production scope.
- **F-010 — Hub settlement code path:** `Dvp.sol` stores the initiator proof and locks its nullifiers in `initiateSwap`. `completeSwap` checks the shared ID and expiry/state, obtains the responder vault, unlocks the initiator nullifiers and calls `_settleOnGroupPair`. That routine validates paired proof messages and group membership, inserts commitments into both vaults and nullifies both previous coin inputs.
- **F-011 — Lifecycle boundary:** deposits and withdrawals are separate cross-chain steps. The exchange of the two Enygma DvP coins is the atomic single-Hub-transaction step. Cancellation/expiry restores the initiator's locked value as a replacement coin.
- **F-012 — Terms and Hub observability:** the counterparty receives encrypted trade terms; Enygma amounts stay hidden from other network members, while ERC-721 deposits/withdrawals and public swap lifecycle events are visible on the Hub.
- **F-013 — Operator visibility:** the Private Network operator holds participant view keys and can read/decrypt Enygma activity crossing the Hub. The view key is not a spend key. Activity confined to a Sovereign ledger and not crossing the Hub is outside that network-level view.
- **F-014 — Two-member network:** with only two participants, the documented anonymity set does not hide counterparty identity, although the Enygma transfer amount remains hidden from the other member.
- **F-015 — Relayer terms:** static relayer code carries per-swap amounts, resource IDs, token types and token IDs/addresses and compares the terms against the received swap message. This is per-transaction validation, not disclosure of a bank's unrelated balances.

## Adjacent Enygma Public testnet pilot — separate from Private Network DvP

- **F-018 — Public pilot visibility:** Rayls' 2026-11-27 announcement says Enygma Public DvP is live on testnet. It states that the public sees offer deadline and lifecycle status, not the parties/tokens/amounts; the relayer sees no more than the public; the counterparty sees the terms and maker identity; and the pilot auditor sees both parties, tokens and amounts. Rayls says the Rayls Foundation holds the auditor key on this pilot.
- The announcement says screenshots use test accounts on a private copy of the testnet chain. It is an official vendor demonstration, not an independently reproduced transaction or evidence about production.
- Do not carry this visibility matrix over to Enygma Sovereign Private Network DvP. The Public testnet pilot and Private Network Hub are separate deployment contexts.

## Cryptographic disclosure requiring scope verification

- **F-019 — BN254 dependency and migration note:** Rayls' 2026-12-07 editorial note says Enygma's zero-knowledge proofs currently run on BN254 and that it is moving the proofs off BN254 after the Ethereum Foundation's 2026-12-06 security warning. The Foundation's warning says BN254 should be treated as insecure, including against classical attackers.
- **F-020 — Pinned DvP source-code confirmation:** the latest public Enygma main head checked on 2026-12-24 was commit a2f3930b574609e384463b1510ef6755fcc4de03 (committed 2026-12-05). At this commit, source_of_true.md says DvP Initiator, DvP Destination, Payment and Auditor circuits use Groth16 over BN254; setup.go compiles the Initiator and Destination circuits with ecc.BN254.ScalarField(); and GenericGroth16Verifier.sol uses the BN254 scalar-field modulus and pairing precompile. This is stronger than a general vendor statement, but remains a pinned source observation, not deployment parity.
- This is a verified vendor disclosure and public cryptographic advisory, not proof that a specific live private-network deployment is exploitable. Exact verifier/version coverage across Enygma Public and Enygma Sovereign, and whether the migration has completed, remain unverified.

## Evidence and provenance

- Official documentation: `S-RAY-003` through `S-RAY-007`.
- Enygma Public DvP pilot announcement and BN254 disclosure: `S-RAY-010`.
- Enygma DvP proof-system source code: `S-RAY-011`.
- Ethereum Foundation BN254 security advisory: `S-EF-001`.
- Enygma DvP Solidity source: `S-RAY-008`, commit `ed8863885c8ed5d5d317d47a34c063907192687a`.
- Relayer source: `S-RAY-009`, commit `b01b427de4cfc2ac66e75eba0d5070b73a3b137c`.

## Interpretation boundaries

1. Enygma amount confidentiality is not a claim that every asset, bank account, or whole bank balance sheet is hidden.
2. Counterparty encryption is not operator confidentiality: the operator's view-key model gives it visibility into Hub-crossing Enygma activity.
3. Operator access is not the same thing as a separately scoped external auditor. Reviewed docs explicitly list DvP-specific auditors as unavailable.
4. The single-chain `src/dvp/DvpSettlement.sol` contract is not used as evidence for Enygma private cross-chain DvP; the reviewed flow is `src/rayls-protocol/Enygma/Enygma-DVP/Dvp.sol`.
5. Source inspection proves the documented code path, not that a live deployment or runtime transaction was executed.

## Remaining verification scope

- Independently execute or trace a reproducible Enygma Private Network DvP transaction and record network, chain ID, contract addresses, transaction hash, block, procedure and results.
- Verify the exact BN254 verifier and proof-system versions deployed for Enygma Sovereign Private Network versus Enygma Public; compare deployed bytecode and verification keys with the pinned source.
- Verify the status and code/deployment of Rayls' stated migration away from BN254. The latest public Enygma main commit checked (2026-12-05) still contains BN254 DvP setup/verifier code; do not infer post-warning migration completion from the announcement alone.
- Validate deployed Hub contract addresses/versions against the pinned source.
- Continue deployment-specific review of governance/audit API exposure and access control before making claims beyond the documented operator view-key model.
