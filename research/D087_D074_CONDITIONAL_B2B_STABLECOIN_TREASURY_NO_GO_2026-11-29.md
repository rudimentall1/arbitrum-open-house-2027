# D-087 — Conditional B2B stablecoin treasury competitor and Arbitrum kill-test (29 November 2026)

## Executive decision

**D-074: NO-GO.** Close the conditional B2B stablecoin treasury hypothesis as a standalone product direction. Do not revive generic stablecoin treasury, conditional payments, trade escrow, payment orchestration or reconciliation as a new Arbitrum product.

This is a desk-research decision, not proof that no company has this problem. It means the proposed generic product shape is already covered by directly adjacent providers, and the remaining differentiating gap has no named buyer, recurring paid workflow, budget, pilot evidence or material Arbitrum requirement.

**Canonical state remains: NO PRODUCT SELECTED · NO GO · NO IMPLEMENTATION AUTHORIZED. No active WATCH hypothesis.**

## 1. Hypothesis tested

Recovered D-074 scenario: an importer funds a supplier payment; an independent logistics/inspection party confirms a defined delivery or performance condition; a financier controls or participates in release; funds may be distributed among multiple beneficiaries.

This was more specific than generic stablecoin treasury, but it is functionally a conditional-payment / escrow / evidence-triggered disbursement workflow. The recovered 68/100 score was a conversational score with no preserved rubric or calculations. It is not a validated market score and is not used in this decision.

## 2. Primary-source competitor findings

### PayKeeper — closest direct substitute

PayKeeper publicly describes a regulated two-step payment API: funds are placed in segregated escrow; a third-party inspector, registry, reconciliation or other condition is checked; funds are then released to one or multiple beneficiaries. Its cross-border trade use case explicitly holds buyer fiat or stablecoin, checks shipping documents and quality inspection, then pays the supplier in local currency or stablecoin. It also describes partial releases, dispute holds, multi-party disbursements, API/webhooks and a sandbox.

PayKeeper states that PayKeeper, Inc. is a Utah-licensed escrow company (NMLS 2401821), with partner-bank escrow arrangements where its own license is insufficient. These licensing, banking, SOC 2 and operating claims are vendor statements; this research did not independently verify the NMLS record, audit report, bank relationships or live transaction volume. Its FAQ names announced integrations with Enerflo and FSBOAT.com; those are integration claims, not evidence of importer/exporter adoption or trade-finance volume.

Sources:
- https://paykeeper.com/
- https://paykeeper.com/2-step-payments/
- https://paykeeper.com/api/
- https://paykeeper.com/licensing-regulatory-compliance/
- https://paykeeper.com/faq/

### Tempest — direct trade-finance product claim

Tempest markets a non-custodial stablecoin orchestration layer with conditional release against document receipt, milestone completion and inspection approval; eBL connectivity; ERP integration; multi-party authorization; partial/milestone payments; and real-time settlement records. This is almost the same feature bundle as the D-074/D-075 proposal.

Its website offers demos and describes capabilities, but the reviewed public material did not establish named production trade customers, transaction volume, independent customer validation or legal/regulatory coverage by corridor. Treat the feature set as a competitor claim, not proven production traction.

Sources:
- https://www.tempest-pay.com/
- https://www.tempest-pay.com/trade-finance (linked from the vendor site; availability/content may change)

### Taysiro — same commercial workflow, explicitly argues blockchain is unnecessary

Taysiro describes digitally signed purchase-order payment conditions, funds ring-fencing, event-driven release on delivery or acceptance, pre-verified receivables and early payment through liquidity partners. It describes a conventional stack (Cloud Run, PostgreSQL, application services), a hash-chained append-only ledger and Sigstore Rekor anchoring. Its own technical page states “0 blockchain required.”

That is an important counterexample to the claim that conditional trade payment needs an Arbitrum settlement layer: signed records, deterministic state transitions and external tamper-evidence can be implemented without a public execution chain. Taysiro calls itself early-stage and its customer, financing-partner, deployment and savings claims were not independently verified.

Sources:
- https://taysiro.com/
- https://taysiro.com/platform (site navigation; page paths may change)

### SRC Ecosystem — adjacent end-to-end trade-finance workflow

SRC markets participant onboarding, trade-document verification, risk assessment, lender matching, invoice/reverse factoring, warehouse financing, shipment visibility, milestones and settlement. It overlaps the broader importer/exporter/financier workflow, although its public site does not prove that its settlement layer is a direct equivalent to PayKeeper's segregated conditional escrow.

Its market-size and platform capability statements are vendor claims. No independently verified customer volume or pilot was found in this pass.

Source:
- https://www.srcecosystem.com/

### Treasury infrastructure incumbents

Circle's official treasury page documents USDC treasury movement between subsidiaries and counterparties, vendor payments, local-fiat payout options, custody, automated APIs, role-based approvals, treasury controls and ISO 20022 statements. Circle's stated proposition is to complement banks and existing treasury systems.

Fireblocks markets configurable policy controls, approval workflows and governance for treasury operations. These products make generic stablecoin custody, treasury visibility, approvals and payment operations poor differentiation.

Sources:
- https://www.circle.com/use-case/treasury-management
- https://www.fireblocks.com/products/treasury-management

## 3. What remains unproven

No source reviewed establishes all of the following for a reachable buyer:
- A recurring importer/supplier/financier workflow with multiple real cases, not a generic product scenario.
- A named economic buyer and budget owner who pays for this problem.
- A measured loss or recurring operational cost caused specifically by the current conditional-release process.
- A workflow gap not addressed by PayKeeper, Tempest, existing escrow/bank products, trade-document platforms or the buyer's ERP/TMS.
- A named independent verifier with contractual responsibility, dispute process and acceptable data access.
- A lawful, affordable custody/escrow and fiat/stablecoin on/off-ramp route in a specified jurisdiction and corridor.
- Explicit willingness to test a bounded pilot.
- A material requirement for neutral Arbitrum shared state or execution that cannot be met by signed attestations, APIs, conventional escrow or provider-native workflows.

The D-074 → D-075 progression does not fix these gaps. D-075 was already closed NO-GO by D-083 after its generic evidence-bound trade-settlement shape overlapped incumbents and its Brazil–China corridor test failed the buyer/workflow/Arbitrum kill-test.

## 4. Arbitrum fit

A smart contract could encode escrow conditions, hold tokens and distribute funds. That technical possibility is not evidence that a buyer needs Arbitrum. The closest competitor, PayKeeper, claims to solve the same workflow through regulated segregated escrow, off-chain verification and fiat/stablecoin payout APIs. Taysiro's architecture is an explicit example of signed, tamper-evident conditional workflow without a blockchain.

For the proposed buyer, the difficult dependencies are likely to be legal custody, jurisdictional escrow permissions, trusted inspection evidence, dispute adjudication, KYB/AML, fiat conversion and ERP integration. An Arbitrum contract does not replace those dependencies. No multi-party neutrality, counterparty distrust or shared-state requirement has been demonstrated that would make Arbitrum materially better than conventional execution.

**Conclusion:** Arbitrum is an optional settlement substrate, not a demonstrated product requirement.

## 5. Separate assessments

| Dimension | Assessment | Reason |
|---|---|---|
| Hackathon competitiveness | Low as currently framed | The demo would resemble existing conditional escrow / trade-finance products; no novel buyer-backed wedge or Arbitrum-native advantage is established. |
| Commercial potential | Unproven; do not score as validated | Real treasury and escrow budgets exist, but no reachable buyer, recurring loss, willingness to pay or differentiated workflow is evidenced. |
| Technical feasibility | High for a narrow demo | Escrow state machine, signed evidence and multi-party payout are implementable; this is not the binding risk. |
| Legal/operational feasibility | High uncertainty | Custody/escrow licensing, payment rails, jurisdiction, verifier liability and dispute handling dominate. |

## 6. Decision and reopening criteria

**D-074 is closed NO-GO.** Do not create a new generic stablecoin treasury or conditional-payment candidate. Do not continue scanning vendors in the same category.

Reopen only if new primary buyer evidence identifies a specific underserved corridor or industry workflow with repeated redacted cases, quantified cost, named budget owner, an accountable verifier, a lawful execution partner and explicit pilot willingness. Reopen Arbitrum fit only if the buyer requires neutral shared state or programmable execution across parties that do not trust one another and existing escrow/API solutions demonstrably fail.

No outreach was performed or authorized. No customer interviews, paid pilots, WTP confirmations or transaction-volume evidence are claimed.

## 7. Research limitations

- Competitor feature descriptions are primarily vendor-published claims, not independent product tests.
- PayKeeper's license, bank relationships, SOC 2 status and integrations were not independently verified in this pass.
- Tempest, Taysiro and SRC customer deployments, production volumes and commercial traction were not independently verified.
- No AshnaAI export or original D-074 scoring worksheet was available; the 68/100 score remains unreproducible.
- No buyer interviews or outreach were performed.
- Web research was limited to public material available on 29 November 2026.

## Implementation boundary

Research/documentation only. No product selected, no GO, no code, dependencies, tests, build, CI, deployment or infrastructure authorized. No application tests, lint or build were run.
