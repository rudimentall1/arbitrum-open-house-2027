# D-072 — Brazil parametric climate-protection rail / RainShield kill-test (29 November 2026)

## Executive decision

**NO-GO for RainShield / Arbitrum Parametric Protection Rail as the selected Open House product or as a generic parametric-insurance settlement layer. No product selected. No implementation authorized.**

The market is real, but the proposed core workflow is not novel: parametric index-triggered payouts are already part of the category, and blockchain-native competitors have built crop/weather insurance, oracle-triggered claims and automatic stablecoin payouts. The cited Brazilian market figures establish a small and growing PSR segment, not unmet demand for a separate settlement rail. No named buyer, residual workflow gap, budget, quantified operational savings, paid pilot or material Arbitrum requirement has been evidenced.

**Residual exploratory hypothesis only (not WATCH):** multi-beneficiary split settlement of an insurer-approved agricultural payout across a farmer, lender and/or input supplier. This is narrower than RainShield and remains unvalidated. It must not be treated as a candidate or implementation direction until a real buyer demonstrates a recurring, costly workflow that existing insurer/bank/payment systems cannot handle.

## 1. What the proposal gets right

- Brazil has an identifiable, if still small, parametric agricultural-insurance segment.
- A licensed insurer, reinsurer, cooperative or lender is a more plausible channel/buyer than direct-to-farmer acquisition.
- A bounded demo can clearly show policy terms committed before an event, signed data attestations, reserve accounting, payout calculation, role controls and replay/limit protections.
- A technology provider can support a licensed insurer without itself underwriting risk, subject to legal and contractual design.
- The agricultural-credit use case creates a potentially more differentiated question: whether one approved payment must be split across independent beneficiaries under pre-agreed instructions.

These points support continued problem exploration, not product selection.

## 2. Why the broad thesis fails the kill-test

### 2.1 The core parametric workflow already exists

FGV Agro's report says PSR received 158 parametric policies in 2025, covering 11,953 hectares and R$41.8m insured. It characterises the segment as incipient but growing. The same report explains that payment is triggered by an objective index crossing a pre-agreed threshold; this is the defining existing parametric-insurance model, not a new RainShield capability.

More importantly, FGV identifies basis risk, data quality/coverage, contractual governance and farmer expectation/understanding as major adoption barriers. RainShield's proposed settlement contract does not solve those central barriers. Faster or more transparent execution after a valid trigger is useful only if the product first has a reliable index, understood coverage and distribution.

Sources:
- FGV Agro, *Seguro paramétrico: potencial e desafios no Brasil*: https://agro.fgv.br/noticia/seguro-parametrico-potencial-e-desafios-no-brasil
- FGV Agro report PDF: https://agro.fgv.br/sites/default/files/2026-03/RELAT%C3%93RIO%20INOVA%C3%87%C3%83O%20VF.pdf

### 2.2 Blockchain-native competitors already cover the headline innovation

- Etherisc describes itself as a parametric blockchain-insurance platform with reusable smart-contract modules, oracle connections, policy management and automated claims payments. Its public product list includes crop protection. Its published history describes crop insurance with Aon/Oxfam in Sri Lanka and ACRE Africa/Chainlink in Kenya, including on-chain payouts. It is not a hypothetical future competitor.
- Arbol offers agricultural parametric products whose payouts are automatically determined from third-party weather data and predefined triggers; it states that licensed agents/brokers structure coverage and that it does not sell directly to producers.

The existence of these products does not prove they serve every Brazilian workflow. It does invalidate claims that oracle-driven parametric crop insurance, automatic payouts or blockchain-based climate protection are novel in themselves. No Brazil-specific uncovered gap has been identified.

Sources:
- Etherisc platform: https://www.etherisc.com/
- Etherisc about/products and deployment history: https://www.etherisc.com/about/
- Etherisc / Chainlink crop insurance: https://blog.etherisc.com/etherisc-teams-up-with-chainlink-to-deliver-crop-insurance-in-kenya-137e433c29dc
- Arbol agriculture: https://www.arbol.io/solutions/agriculture

### 2.3 The supposed payout-speed advantage is not established

Pix already supports instant, 24/7 settlement at low cost for Brazilian businesses. An on-chain USDC transfer is not by itself a persuasive improvement for a farmer who ultimately needs BRL. A stablecoin-to-BRL off-ramp, regulated payout partner, beneficiary onboarding, reconciliation and accounting would still be needed.

RainShield must therefore demonstrate a measurable improvement in **cross-organization authorization, allocation, reconciliation or audit**, not merely faster token transfer.

Source:
- Banco Central do Brasil, Pix Cobrança: https://www.bcb.gov.br/estabilidadefinanceira/pix-cobranca

### 2.4 Insurance-law boundary is substantive

Brazil's Law 15.040/2024 states that only duly authorised entities may contract insurance (Art. 2). Articles 75–76 define claims regulation/liquidation and reserve the coverage and amount decision to the insurer, even when it hires external adjusters. Article 87 provides a payment deadline after coverage is recognised, subject to statutory conditions.

Accordingly, a smart contract may execute a previously approved payment instruction, but it must not be presented as independently deciding insurance coverage or replacing the insurer's statutory role. The proposal's phrase “automatic payout when independent data confirms an event” needs to distinguish an objective index calculation from the insurer's legal coverage decision and any contractually required review.

This is a product/legal design constraint, not a reason to conclude that all automation is prohibited. A Brazilian insurance/regulatory counsel review would be required before any real-money deployment.

Source:
- Brazil, Law 15.040/2024 (official Planalto text): https://planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l15040.htm

### 2.5 Capital-reserve and stablecoin assumptions are unproven

The proposal assumes an insurer or reinsurer can simply reserve USDC in a public smart contract. It does not establish:
- whether that asset and custody model is compatible with the insurer's applicable technical-reserve and investment rules;
- who legally owns and controls the funds before payout;
- how insolvency, sanctions, frozen wallets, key compromise, contract pause or chain outage are handled;
- whether the stablecoin issuer, redemption and BRL off-ramp risk are acceptable to the buyer.

Do not claim regulatory compatibility or insurer adoption without a specific legal and capital-structure review.

## 3. Reframed residual hypothesis — split settlement after insurer approval

A narrower possible workflow is:

1. A licensed insurer makes and records the legally required coverage and amount decision off-chain.
2. The insurer (or its authorised payment/funding entity) signs a bounded payout instruction.
3. A contract executes the agreed allocation among named beneficiaries, for example farmer, agricultural lender and input supplier.
4. Each participant can verify the same instruction, allocation, execution and remaining balance.
5. Exceptions, changes and reversals follow explicit authority and dispute rules; no administrator can silently rewrite a settled instruction.

Potential value: reduce manual coordination and reconciliation when one claim payment must discharge obligations to multiple independent parties.

This is **not yet validated**. The report has no evidence that insurers currently make such split payments at meaningful volume, that existing Pix/bank/ERP/payment-orchestration systems cannot do it, or that a buyer would pay for public-chain execution. If a signed API instruction plus conventional payment rails solve the workflow, use those instead.

## 4. Arbitrum fit — not demonstrated

The original rationale (EVM, stablecoins, low fees, public audit trail, composable contracts) describes available technology, not a buyer requirement. A centralized insurer database plus Pix may be cheaper, simpler, legally clearer and operationally more acceptable.

Arbitrum becomes defensible only if independent parties require a shared execution state and enforceable allocation rules without granting one participant unilateral control, and if the value exceeds public-chain privacy, custody, compliance and integration costs. No such requirement has been evidenced. Orbit is not relevant to the MVP and must not be used to imply regulatory privacy or compliance.

## 5. Buyer and evidence gaps

Not established:
- a named insurer, reinsurer, bank, cooperative or agribusiness buyer;
- a named budget owner and procurement path;
- redacted examples of split-beneficiary payouts;
- volume, exception frequency, manual hours, reconciliation cost or payout delay attributable to this specific workflow;
- two independent buyers/operators reporting the same unmet need;
- willingness to run or pay for a pilot;
- evidence that existing claims systems, Pix, bank APIs or payment orchestration cannot meet the need;
- approved legal/capital treatment for on-chain stablecoin reserves.

No organisations were contacted. No interviews or paid-pilot commitments exist.

## 6. Decision and reopening criteria

- **RainShield / generic parametric climate protection rail:** NO-GO as the selected product and as a novelty claim for Open House.
- **Generic oracle-triggered crop insurance / automated payout:** do not pursue; direct blockchain-native and conventional competitors already exist.
- **Multi-beneficiary split settlement:** exploratory lead only, not WATCH, not selected and not GO.
- **No implementation, code, dependencies, tests, build, CI, deployment or infrastructure changes authorized.**

Reopen the narrow split-settlement hypothesis only if all of the following are obtained:
1. A named economic buyer and budget-owning role.
2. At least two independent organisations corroborate the same recurring workflow.
3. Redacted real payment examples and measured exception frequency/cost.
4. Proof that existing claims/ERP/bank/Pix/payment systems leave a material residual problem.
5. Explicit willingness to test a bounded pilot.
6. Legal confirmation of insurer authority, custody, beneficiary rights and settlement structure.
7. A material shared-state/execution requirement that justifies Arbitrum over signed APIs and conventional systems.

## 7. Research limitations

This is a targeted desk-research kill-test, not a complete Brazilian insurance-market map, legal opinion, technical-reserve analysis or buyer-discovery study. FGV PSR figures are programme data, not total addressable market or platform revenue. Competitor product pages establish advertised capabilities, not independently audited performance or universal geographic availability. No market-size, cost-saving, conversion or win-probability estimate is made.

**Canonical project state remains: NO PRODUCT SELECTED · NO GO · NO IMPLEMENTATION AUTHORIZED. D-071 remains the only WATCH.**

---
Research date: 29 November 2026.
