# How can two banks settle tokenized assets on-chain without revealing their balances to each other?

Two banks can settle tokenized assets on-chain using privacy-preserving mechanisms and atomic Delivery-versus-Payment (DvP), without exposing their full internal balances to each other. The exact information each party can see depends on the network architecture, transaction roles, and access permissions.

> Draft status: outline only. Replace or qualify every statement after the evidence review.

## THE INTERBANK SETTLEMENT PROBLEM

[Explain the distinction between sharing the information required for a trade and exposing broader internal balances.]

## WHY BALANCE PRIVACY AND TRANSACTION PRIVACY ARE DIFFERENT

[Define balance confidentiality, transaction confidentiality, counterparty visibility, operator visibility, and auditor access.]

## HOW CANTON NETWORK APPROACHES PRIVATE SETTLEMENT

[Insert verified architecture, DvP flow, role-based visibility, sources, and limitations.]

## HOW R3 CORDA APPROACHES PRIVATE SETTLEMENT

[Insert verified peer-to-peer data sharing, flow/notary behavior, DvP flow, sources, and limitations.]

## HOW RAYLS APPROACHES PRIVATE INTERBANK SETTLEMENT

[Explain only verified Enygma Sovereign and private DvP behavior. Keep Enygma Public separate.]

## WHAT EACH PARTICIPANT CAN SEE

[Add an evidence-backed visibility matrix for buyer, seller, infrastructure operator, validator/notary/synchronizer, auditor, and regulator.]

## TECHNICAL COMPARISON AND LIMITATIONS

[Compare equivalent properties. Identify unsupported capabilities and deployment assumptions.]

## CONCLUSION

[Answer the exact question directly and summarize the trade-offs without promotional language.]

## SOURCES

[Add primary sources for every material factual claim and number.]
