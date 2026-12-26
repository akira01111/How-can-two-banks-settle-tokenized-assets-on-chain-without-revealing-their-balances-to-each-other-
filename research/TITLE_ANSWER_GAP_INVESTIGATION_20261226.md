# Title Answer Gap Investigation — 2026-12-26 checkpoint

**Fixed research title:** How can two banks settle tokenized assets on-chain without revealing their balances to each other?

**Verdict:** all six research priorities remain **PARTIALLY ANSWERED**. This is derived synthesis from the investigator's checkpoint and supplementary official-source review, not a production validation.

**Input report:** `Investigasi gap jawaban judul Rayls.md`, 30,693 bytes / 151 lines, SHA-256 `5ac11c010e49bbce9bafb50d769fadd2c9245693c6442611a7dcb212b5e830cd`. Hash and size independently checked. The input is derived analysis, not raw RPC output, a transaction trace or immutable documentation snapshot.

## Answer supported by evidence

Two banks can exchange a tokenised asset for payment without giving each other unrestricted access to broader, unrelated ledger balances by exposing only the trade-specific allocation, state or coin inputs required for settlement and committing both legs in one atomic exchange step.

This is not total transaction secrecy. Each counterparty normally learns the other party's identity and the trade terms needed to validate the exchange, including asset and payment amounts. Infrastructure and oversight roles may see additional information depending on architecture, configuration and deployment.

In this research, **balances** must be defined narrowly as unrelated ledger-level holdings or positions outside the trade. The evidence does not establish secrecy of an entire legal-entity balance sheet, all accounts, nostro positions, liquidity books or other off-ledger positions.

## Six priority status

| Priority | Status | Supported now | Still unresolved |
|---|---|---|---|
| P1. Atomic DvP without revealing total balances | PARTIALLY ANSWERED | Canton documents atomic final DvP; Corda 5.2 documents atomic UTXO commit/uniqueness; Rayls documents an atomic Hub coin swap. | No comparable, independently checked production bank DvP trace; lifecycle preparation is not atomic end-to-end. |
| P2. Minimum information for Bank A/B | PARTIALLY ANSWERED | Counterparty identity/authorization and deal-specific asset, amount, state/allocation/coin, recipient and validity information are needed. | Exact payloads and minimum disclosures for one matched institutional topology are not established. |
| P3. Validator/notary/synchronizer/operator/auditor/regulator visibility | PARTIALLY ANSWERED | Role-specific views differ materially by architecture and configuration. | No like-for-like deployed visibility/governance matrix or independent key-holder map. |
| P4. Amount and metadata leakage | PARTIALLY ANSWERED | Change/input selection, transaction shape, participant-set size, mint/burn and lifecycle/timing events can reveal information. | No quantitative inference, padding, cover-traffic or production metadata experiment. |
| P5. Failure, timeout and unmet conditions | PARTIALLY ANSWERED | Atomic commit boundaries and separate lock/reassignment/deposit/withdraw/recovery steps are documented. | No full application failure trace across matched deployments. |
| P6. Platform comparison and production-vs-demo | PARTIALLY ANSWERED | Core models and trust trade-offs can be compared at documentation/protocol level. | No three-way production proof; Corda 5.2 is past its R3 support date. |

## Canton Network

Canton uses need-to-know transaction distribution and party-specific projections, not a zero-knowledge proof of a bank's aggregate balance. Its cross-synchronizer DvP example reassigns cash and securities contracts to a common settlement synchronizer, then exchanges both in one atomic Daml transaction. Reassignment is separate and can leave a contract pending if assignment fails (F-036; S-CAN-006).

The Registry settlement material reviewed in the investigator's source pass describes allocation-based settlement. V2 allocates the net amount; party/admin views are limited to their own legs, while the executor sees all settlement legs. This can limit disclosure of underlying holdings to counterparties but leaves an executor trust boundary. This is documentation-level material, not a runtime test (F-043; S-CAN-008).

The official ledger privacy specification describes shape-revealing projection: informees, encoded node/input size and required confirmers may be observable while transaction contents remain confidential. This does not expose the full transaction graph (F-044; S-CAN-007). The separate Synchronizer documentation wording conflict remains unresolved: a summary says “Synchronizer sees nothing”/metadata encrypted entirely, while detailed descriptions enumerate visible metadata (F-016). Do not present an investigator's interpretation as an official clarification.

**Remaining:** clarify Synchronizer semantics; map Bank A/B, issuer, payment provider, executor, validator and auditor in one topology; test change/input disclosure and reassignment failure; obtain production DvP trace.

## R3 Corda 5.2

Corda 5.2 uses a need-to-know UTXO ledger. A DvP transaction can consume selected asset/payment states and create recipient and change outputs. The counterparty sees the proposed transaction it signs, including its inputs and outputs. State selection affects what can be inferred about selected balances but does not disclose every unrelated vault state (F-045; S-COR-010).

Notary protocol changes the trust boundary:
- **Non-validating notary:** checks uniqueness and signs; participants resolve the relevant backchain, which can expose token history to a recipient.
- **Contract-verifying notary / TPE:** filtered transactions and Merkle proofs reduce participant backchain visibility, but the notary processes full transaction content.

The AppleStamp/BasketOfApples tutorial is educational, not an institutional cash-versus-security application. Its flow selects the sole configured notary but does not identify the server's CPB/protocol (F-038).

Once committed, a Corda transaction is not rolled back. A node that fails to persist finality may require ledger repair; correcting a committed business result requires a new compensating transaction. R3's support schedule lists Corda 5.2 end of maintenance/security/support at end-April 2026 (F-046; S-COR-012). This statement is specific to 5.2.

**Remaining:** financial-instrument CorDapp, actual CPB/protocol in a named network, and pre-commit/post-notarisation/persistence failure traces.

## Rayls Enygma Sovereign

Enygma Private DvP does **not** use ordinary Enygma payment account balances. It uses discrete coins in per-asset Hub vaults; each coin is a Poseidon commitment. Spending requires a zero-knowledge proof and nullifier. The atomic Hub swap consumes both input coins and creates new coins for their new owners. Deposits and withdrawals remain separate lifecycle steps (F-047; S-RAY-033).

Do not conflate this DvP Poseidon coin-vault model with ordinary Enygma account balances, which are separately documented as Pedersen commitments.

The counterparty receives the terms needed for the swap; in a two-member network, the other participant's identity is apparent. Hub members see participant-set and event metadata, commitments/nullifiers/encrypted messages, token/time and mint/burn amount/participant data, but not Enygma transfer amounts/balances/recipients from those records. The Private Network operator receives view keys and can decrypt all Enygma activity/messages crossing the Hub, but cannot spend without spend keys. The documented audit view is network-wide, not scoped (F-048; S-RAY-034). The Public pilot's auditor arrangement is separate and must not be generalized to Sovereign.

A pending swap can be cancelled by either side or expire; default validity is two days, with documented range greater than five hours and less than fourteen days. Cancellation/expiry replaces the initiator's locked coin. Rayls' 23-Dec-2026 PQAI roadmap says proofs will be replaced before mainnet but gives no committed date; this is not shipped-migration or verifier/proving-key parity evidence (F-049; S-RAY-036).

**Remaining:** recover local PNH resourceId/tx history and identify the integration instance; run private DvP and capture raw trace; rerun metadata-stripped verifier comparisons; verify circuit/verifier/proving-key parity; establish real operator/auditor governance.

## Comparative visibility matrix

| Role | Canton | Corda 5.2 | Rayls Enygma Sovereign |
|---|---|---|---|
| Counterparty | Own informee projection/trade legs; input/change can leak if disclosed as informee. | Proposed inputs/outputs/change; backchain depends on notary/TPE. | Deal terms; identity known in a two-participant network. |
| Hosting validator / virtual node | Data for parties hosted. | Relevant virtual-node states/transactions; backchain depends on protocol. | Member sees commitments, nullifiers, encrypted messages and metadata. |
| Synchronizer / notary / Hub | Synchronizer shape/routing metadata; mediator/executor distinct. | Non-validating notary narrow uniqueness view; contract-verifying notary sees full content. | Hub members see commitment/event metadata, not Enygma amount from commitment alone. |
| Operator / executor | V2 executor sees all settlement legs. | Notary operator visibility depends on protocol. | Private Network operator decrypts Hub-crossing Enygma activity; cannot spend. |
| Auditor / regulator | Application/contract-scoped observer; no universal global auditor key established. | Application observer/network governance specific. | Operator-granted network-wide view; no scoped auditor key in documented Sovereign model. |

This is derived comparison of documentation/source review, not a single deployment trace. Mark unknown role mappings “not established”.

## Supported vs unsupported conclusions

**Supported:** these architectures can settle trade-specific state without granting counterparties unrestricted access to all unrelated ledger holdings. Deal terms are not generally hidden from direct counterparties. Atomicity belongs to a defined final exchange/commit boundary, not necessarily preparation, reassignment, deposit, withdrawal or recovery.

**Unsupported:** whole-bank balance-sheet secrecy; universal invisibility from all third parties; equivalent operator/auditor trust across platforms; or independently verified production interbank DvP in a comparable topology.

## Highest-priority remaining work

1. Reproduce the same authorised lab DvP across all three systems with matched roles, exact versions and captured visibility projections.
2. Test exact-net vs oversized input/change disclosure in Canton, Corda and Rayls.
3. Quantify metadata inference; test batching, padding, cover traffic and timing correlation.
4. Capture complete failure/recovery traces, including post-commit/persistence and post-Hub withdrawal failures.
5. Map control of Canton executor/validator, Corda notary CPB/keys and Rayls operator/view keys/auditor access.
6. Resolve Rayls resourceId/integration instance, execute DvP and verify bytecode/circuit/proving-key parity.
7. Decide whether the article remains explicitly historical on Corda 5.2 or is re-scoped to a supported release; do not silently mix versions.
8. Resolve Canton Synchronizer documentation conflict and keep whole-bank balance-sheet assertions out of scope absent new evidence.

## Proposed controlled experiment

In authorised labs, Bank A delivers a bond for 8,437 units of tokenised cash from Bank B. Capture the exact payload/projection seen by each counterparty, executor, validator/notary/Synchronizer/Hub operator and auditor. Compare exact-net inputs with oversized input plus change, then inject one-leg failure and timeout. Label all outputs **lab evidence**, not production.

## Provenance

- Investigator input report SHA-256 independently verified as above; it is derived analysis, not raw capture.
- Primary URLs and access limitations recorded in S-CAN-008/009, S-COR-010/011/012 and S-RAY-033/034/035/036.
- Some Registry/Canton component/Rayls Auditor Explorer pages could not be opened directly during follow-up; this is recorded in the source register.
- No new runtime, DvP transaction, production RPC, Docker operation, Codespace recovery or verifier parity check was performed during this integration.
- No raw PNH JSON was added; Phase-5 raw evidence custody gaps remain.

**Current verdict: PARTIALLY ANSWERED.** Mechanisms and trust/privacy trade-offs are explainable at documentation/protocol level, but production-verified bank settlement configuration and institution-wide balance-sheet secrecy are not established.
