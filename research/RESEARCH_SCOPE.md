# Research Scope

## Exact question

How can two banks settle tokenized assets on-chain without revealing their balances to each other?

## Working answer to test

Two banks can use privacy-preserving mechanisms and atomic Delivery-versus-Payment (DvP) to settle a tokenized-asset trade while keeping unrelated balances and positions outside that transaction from being disclosed to the other bank. The trade-specific information disclosed depends on the architecture, transaction roles, and access permissions.

This is a research hypothesis and framing statement, not a blanket claim that every system hides every transaction detail.

## Scenario

A buyer bank and a seller bank agree to exchange a tokenized asset for a payment token. The research asks whether the asset and payment can settle atomically while each bank's broader internal balances and unrelated positions remain confidential.

## In scope

- Tokenized asset settlement between two institutional counterparties.
- Delivery-versus-Payment (DvP), including atomicity and failure handling.
- Balance confidentiality versus transaction-level disclosure.
- Visibility for counterparties, network participants, operators, validators/notaries, auditors, and regulators.
- Canton Network, R3 Corda, and Rayls.
- Technical limitations and deployment assumptions.

## Out of scope

- Token prices, investment recommendations, yield/APY, or market predictions.
- Anonymous or untraceable payment systems and mixer framing.
- General-purpose ranking of all blockchain platforms.
- Claims about production adoption without primary evidence.
- Treating Enygma Public and Enygma Sovereign as the same product.

## Questions to answer

1. What information must each bank disclose to execute settlement?
2. Can a bank's full or unrelated balances remain hidden from its counterparty?
3. Which details of the specific settlement are visible to the buyer and seller?
4. What can infrastructure operators, validators, synchronizers, or notaries observe?
5. How is atomic settlement enforced?
6. What happens if one leg fails or a participant does not complete the transaction?
7. What audit and regulatory access is supported, and what is only a deployment assumption?
8. Which capabilities are documented, code-verified, or runtime-tested?

## Project candidates

- Canton Network
- R3 Corda
- Rayls

## Deliverable

A long-form article using the exact question as its title, with a direct answer in the first two sentences, a fair comparison, original verification, limitations, and traceable sources.
