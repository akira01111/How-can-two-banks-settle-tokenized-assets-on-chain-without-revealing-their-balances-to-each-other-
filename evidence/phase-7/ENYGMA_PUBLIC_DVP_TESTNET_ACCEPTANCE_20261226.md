# Enygma Public DvP testnet acceptance report

**Capture date:** 26 December 2026  
**Environment:** Rayls Public Chain Testnet, Enygma Public testnet pilot  
**Result:** Successful private-offer acceptance observed in the wallet UI; corresponding relayer transaction shown as successful in the testnet explorer.

## Scope

This report records one end-to-end Enygma Public DvP test shown in the user-provided screen recording. It is a testnet demonstration using test tokens, not a production settlement or an institutional bank deployment.

The recording is 237.1045 seconds long, with a displayed capture resolution of 1890 × 928. The original file was [Rekaman 2026-12-26 173943.mp4](https://drive.google.com/file/d/1ZxldZH70IkNNi-cDGLrQQNQTRKsuvYaP/view?usp=sharing).

Source recording SHA-256:

`4c02c6c41bb8bfad451adf121d3366470d7f684e52fc7af5b3f994438977cbaa`

## Trade observed

The sender-side form selects recipient `@kiana` and offers:

- Sender gives: **0.1 USDr**
- Sender receives: **100 RLS**
- Recipient gives: **100 RLS**
- Recipient receives: **0.1 USDr**

The recipient-side screen displays an incoming offer from `@anara` for 0.1 USDr in exchange for 100 RLS. The recipient selects **Accept privately**.

## Acceptance flow shown in the recording

The wallet shows the following acceptance sequence:

1. The recipient approves the operation with the passkey.
2. The wallet splits **431.3743 RLS** off for gas.
3. The recipient's side is encrypted.
4. The wallet generates the zero-knowledge proof.
5. The relayer submits the transaction.
6. The wallet confirms the on-chain step.

The final wallet screen shows a green completion check and a **Done** notification linked to the transaction hash below. Its receipt states:

- You give: **100 RLS**
- You get: **0.1 USDr**
- Gas fee paid from shielded RLS: **143.79 RLS**, approximately **$0.15**
- Fee breakdown shown: **125.04 gas + 18.76 Rayls Foundation (15%)**

The 431.3743 RLS amount is the gas amount the UI says it splits off before acceptance. It is not the final fee shown on the receipt.

## Explorer record

**Transaction hash**

`0x8e17a29c349c99b9fa31acac579a79eb404c254a54f449e5b79583893402b19f`

[Open transaction in Rayls testnet explorer](https://testnet-explorer.rayls.com/tx/0x8e17a29c349c99b9fa31acac579a79eb404c254a54f449e5b79583893402b19f?utm_source=github&utm_medium=community&utm_campaign=the_rail&utm_content=0xalshaby)

Explorer fields visible in the recording:

| Field | Observed value |
|---|---|
| Status | Success |
| Method | relay |
| Block | 30357630 |
| Confirmations | 31 |
| Timestamp shown | 26 December 2026, 17:39:04, UTC+07:00 |
| Confirmation time shown | ≤ 0.556 seconds |
| Network notice | This is a testnet transaction only |

The explorer view also shows an RLS transfer from SharedVault to EnygmaRelay for approximately 143.791457730558475752 RLS. This is consistent with the wallet receipt's displayed fee amount. The public explorer screen does not display the private trade terms shown in the wallet.

## Evidence location

Screenshots and the original screen recording are intentionally kept outside this repository. They will be linked from Google Drive after the share links are provided.

- Full screen recording: [Rekaman 2026-12-26 173943.mp4](https://drive.google.com/file/d/1ZxldZH70IkNNi-cDGLrQQNQTRKsuvYaP/view?usp=sharing)
- Wallet completion screenshot: [Open wallet completion screenshot in Google Drive](https://drive.google.com/file/d/1O6e1YJ1M56iFPhGtB0Cqz2oxnLDbxHZo/view?usp=sharing)
- Testnet explorer screenshot: [Open explorer screenshot in Google Drive](https://drive.google.com/file/d/1FNyw70J55imvNqvJhtqRGjmBHLcZaIEd/view?usp=sharing)

The original recording's SHA-256 is recorded above so the external file can be checked against the preserved capture.

## Interpretation

This run is evidence that an Enygma Public testnet offer was accepted privately through the wallet flow. The recipient-side receipt shows 100 RLS exchanged for 0.1 USDr, the wallet reports completion, and the linked explorer transaction is marked successful with method `relay`.

Rayls' DvP explanation says that when the recipient accepts, a single on-chain call spends both sides and creates the new balances for their owners. The observed wallet flow and successful relayer transaction are consistent with that documented design.

This report does **not** claim a production deployment, a settlement between real banks, or an independently decoded proof of both resulting balances. The explorer page could not be retrieved directly by the browser tool during this review; its displayed fields are recorded from the screen recording. No independent RPC receipt, event-log or state-diff analysis was performed.

## Evidence classification

- **UI observation:** sender-side offer terms, recipient-side incoming offer, private acceptance sequence, completion check and wallet receipt.
- **Explorer observation from recording:** transaction hash, successful `relay` method, block, confirmations and timestamp.
- **Documentation comparison:** Rayls' published DvP description of an atomic on-chain acceptance call.
- **Not established:** production deployment, bank-to-bank usage, independent verification of both post-settlement balances, or failure-path atomicity testing.

## Primary sources

- [Rayls: Private DvP on the Enygma Public testnet](https://www.rayls.com/blog/rayls-enygma-dvp-testnet)
- [Rayls Docs: Enygma Public](https://docs.rayls.com/docs/enygma-public)
- [Rayls Docs: How Enygma Public works](https://docs.rayls.com/docs/how-enygma-public-works)

**Conclusion:** one successful Enygma Public testnet DvP acceptance was observed. Use this as the article's own testnet check, and label it clearly as a pilot test rather than production evidence.
