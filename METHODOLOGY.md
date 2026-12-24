# Research Methodology

## 1. Objective

Evaluate how Canton Network, R3 Corda, and Rayls can support on-chain settlement of tokenized assets between two banks while limiting disclosure of each institution's broader balances and internal ledger information.

## 2. Core distinctions

Do not conflate the following properties:

- **Balance confidentiality:** whether a counterparty can infer or inspect an institution's total or unrelated balances.
- **Transaction confidentiality:** which parties can see the amount, asset, parties, and terms of a specific transaction.
- **Counterparty privacy:** whether transaction participants can identify one another.
- **Network/operator visibility:** what validators, synchronizers, notaries, operators, or governance services can observe.
- **Auditor/regulatory access:** what an authorized auditor or regulator can inspect and under what access model.
- **Atomicity:** whether the asset and payment legs settle together or neither settles.

A system may protect full account balances while revealing the amount and asset details of a transaction to its direct counterparty.

## 3. Evidence classification

Use one primary classification for each finding:

| Classification | Definition |
|---|---|
| OFFICIAL_CLAIM | Statement made by a project or authorized representative |
| DOCUMENTATION_OBSERVATION | Behavior or design explicitly described in official documentation |
| SOURCE_CODE_OBSERVATION | Behavior directly visible in source code |
| CONFIGURATION_OBSERVATION | Behavior established from a configuration artifact |
| RUNTIME_OBSERVATION | Behavior observed through an executed test or live system |
| INFERENCE | Reasoned conclusion supported by cited evidence, but not directly stated or tested |
| UNKNOWN | Not established by available evidence |

Do not upgrade an official claim into a source-code or runtime observation. Record source version, commit, environment, and date where relevant.

## 4. Source hierarchy

Prefer, in order:

1. Official technical documentation and specifications.
2. Official source repositories and versioned code.
3. Official testnet explorers, transaction traces, and reproducible runtime evidence.
4. Official case studies and institutional announcements.
5. Independent technical publications and credible reporting.
6. Community statements, clearly labeled and attributed.

Marketing pages may establish what a provider claims, but do not independently prove implementation or production deployment.

## 5. Verification procedure

For each project:

1. Define the settlement scenario and assumptions.
2. Identify the transaction participants and infrastructure operators.
3. Trace the asset and payment legs.
4. Identify what each role can see before, during, and after settlement.
5. Determine how atomicity, validation, and finality are achieved.
6. Identify operator, notary, synchronizer, auditor, and regulator access.
7. Check documented limitations and deployment dependencies.
8. Capture source URLs, relevant excerpts, versions, dates, and local evidence.
9. Mark unresolved questions explicitly.

## 6. Rayls-specific safeguards

- Keep Enygma Public and Enygma Sovereign separate.
- Describe Enygma Public as a testnet pilot where relevant.
- Do not imply that privacy from public observers means privacy from operators or authorized auditors.
- Do not claim DvP-specific auditor functionality unless verified in current documentation or implementation.
- Distinguish documented behavior from code-level and runtime verification.
- Avoid anonymous, untraceable, or mixer framing.
- Do not make yield, APY, airdrop, price, or investment claims.

## 7. Comparison standard

Compare equivalent properties and identify where architectures are not directly equivalent. Do not force a winner where the evidence supports different design trade-offs.

## 8. Reproducibility

For code review, record repository URL, commit SHA, file path, line range, tool/version, and review date. For runtime tests, record network, chain ID, contract address, transaction hash, block, test procedure, and observed result. Never publish secrets, private keys, credentials, or confidential institutional data.

## 9. Finding status and evidence storage

- **VERIFIED** means the claim has been checked against the recorded primary source, exact source location, version/commit where applicable, and review date. It does not imply a runtime test, production deployment, independent security audit, or legal assurance unless the evidence class explicitly says so.
- **OPEN** is reserved for a claim that still needs evidence. Do not put an unresolved claim into the verified findings register.
- Evidence class and finding status are separate: for example, a VERIFIED finding may be a DOCUMENTATION_OBSERVATION or SOURCE_CODE_OBSERVATION, not a RUNTIME_OBSERVATION.
- Keep raw source captures and provenance in `evidence/<project>/raw/`. Keep interpretation, limitations, and cross-source synthesis in `technical-review/` and `comparison/`.
- For a source excerpt, preserve its upstream URL, immutable commit or documentation version, original file path, exact line range, blob SHA where available, access date, and an explicit statement of what the excerpt does not prove.
