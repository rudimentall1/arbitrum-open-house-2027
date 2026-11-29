# D-082 — Brazil–China soybean trade corridor: preliminary D-075 screen

**Date:** 29 November 2026  
**Parent hypothesis:** D-075 Evidence-Bound Trade Settlement  
**Status:** Preliminary corridor lead only. D-075 remains WATCH; this is not a product selection or GO.

## Executive result

Brazil–China soybean exports are a large, recurring, well-documented trade corridor. Public sources also document a concrete 2026 disruption in which tighter phytosanitary inspections delayed certification at Brazilian ports, increased vessel waiting/demurrage costs, and disrupted shipments to China.

This is a more specific workflow lead than generic "trade settlement." It does **not** yet validate an Arbitrum product. The sources establish corridor scale and an operational disruption, but not a recurring buyer-paid evidence/settlement gap, not the party that would buy a product, and not that current trade-finance/eBL/bank workflows fail in a way a new shared ledger would solve.

## 1. Corridor facts

The USDA Agricultural Marketing Service's *Soybean Transportation Guide: Brazil 2025* reports:
- Brazil exported 85.4 million metric tons of soybeans to China in 2025.
- The exports were valued at $34.5 billion.
- China accounted for 79% of Brazil's total soybean export volume in that year.
- The guide identifies the principal export ports and inland transport routes; 82% of Brazil's 2025 soybean exports to China moved through five ports: Santos, Paranaguá, São Luís, Rio Grande and Barcarena.

Source: https://ams-prod.azureedge.us/sites/default/files/media/Brazil_Soybean_Transportation_Guide_2025_.pdf  
Relevant pages/lines in the opened PDF: export-to-China summary, pp. 5–6 and 53–54; the source attributes trade figures to Comex Stat / Brazil's MDIC.

This establishes a large recurring corridor, not an addressable software market.

## 2. Concrete operating exception

Reuters reported on 13 March 2026:
- Brazil increased inspections of soybean shipments to China after Chinese authorities repeatedly identified live insects, pesticide/fungicide-coated beans and heat damage.
- Importers were required to repeatedly verify with Brazilian suppliers that shipments were free of phytosanitary problems before departure, with risk of cargo blockage on arrival.
- Tighter checks lengthened certification waits at Brazilian ports and raised demurrage costs.
- Cargill's Latin America head told Reuters the company had paused soybean exports from Brazil to China.
- The report also described freight-rate increases, but those were affected by broader freight-market conditions and should not be attributed solely to documentation or inspection processes.

Source: https://www.reuters.com/world/china/tighter-checks-disrupt-brazilian-soybean-exports-china-2026-03-13/

A second Reuters report on 17 March 2026 described planned Brazil–China negotiations on an inspection/safety protocol and delays in certificates and vessels waiting at port:
https://www.reuters.com/world/asia-pacific/brazil-officials-visit-china-amid-soybean-spat-says-minister-2026-03-17/

**Evidence interpretation:** this is one time-bounded disruption cluster around a phytosanitary issue, not proof of a persistent multi-party settlement failure. It may be a temporary shock caused by new inspection requirements. Do not extrapolate it into a recurring annual loss without further evidence.

## 3. Existing payment and documentary mechanisms

Brazil's official Siscomex export guidance describes existing payment methods:
- open-account/direct remittance, where the buyer may pay 30, 60 or 90 days after shipment; the government notes this creates non-payment risk for the exporter;
- documentary collection, where banks route shipping documents for payment/acceptance but are not responsible for the commercial outcome;
- letters of credit under UCP 600, where banks pay against stipulated compliant documents.

Source: https://www.gov.br/siscomex/pt-br/servicos/aprendendo-a-exportar/7-negociacao-com-o-importador/modalidades-de-pagamento

The official guidance also shows why the proposed product cannot simply say "smart contract releases payment when the goods arrive": the payment instrument is negotiated by buyer and seller, documentary conditions can already govern payment, and banks' role depends on the selected instrument. A letter of credit is not a quality oracle; documentary compliance and the physical condition of goods are distinct questions.

A broader Coface 2025 survey of 300+ companies in six Latin American countries reported 77% of respondents experienced late payments and an average payment period of 59 days; Brazil's average payment term was 66 days. These are broad corporate-payment figures, not soybean export or Brazil–China-specific data, and they do not prove D-075 demand.

Source: https://www.coface.com/news-economy-and-insights/2025-latin-america-corporate-payment-survey-longer-payment-terms-and-rising-delays

## 4. Potentially testable workflow — still a hypothesis

A narrow workflow worth testing with a real exporter, importer, trader or trade-finance provider:

1. Contract specifies shipment, phytosanitary, quality, inspection, documentary and payment conditions.
2. Exporter, independent inspection body and relevant public authority issue their respective attestations.
3. Carrier/port events record vessel arrival, loading, certificate issuance and waiting-time milestones.
4. A financier or bank reconciles the required documents and decides whether to advance, release, reserve or hold funds under the existing legal instrument.
5. If documents, cargo quality or timing conflict, the parties exchange a traceable evidence package for a claim or demurrage allocation.

A product would have to solve a specific recurring reconciliation or evidence handoff that the parties' existing ERP, trade-finance bank, eBL provider, inspection provider and document workflow do not already handle. It must not claim to verify physical crop quality, phytosanitary compliance or legal entitlement itself.

## 5. Buyer and competitor gaps — not established

Potential economic buyers to investigate, not validated customers:
- Brazilian soybean exporters/trading companies;
- Chinese importers and their procurement/quality teams;
- commodity trade-finance banks and non-bank financiers;
- marine cargo insurers/P&I or demurrage claims handlers;
- independent inspection and certification providers.

No one of these has been shown to own a budget for a new evidence-bound settlement layer. No organisation was contacted.

The corridor-specific competitor map remains incomplete. D-075's existing competitors/adjacencies — STANDAGE/Digitrad Payments, Caravel, CargoX, Trustless Work, BVNK and incumbent eBL/bank systems — still need exact capability and live-coverage comparison for this commodity/corridor. This report does not claim that any one of them currently handles or fails to handle the Brazil–China soybean phytosanitary workflow.

## 6. Arbitrum fit

At present, **not demonstrated**:
- certificates, inspection results and shipping events originate with off-chain authorities, inspectors, carriers and ports;
- a chain cannot independently prove the physical condition of the cargo or validate the truth of an inspection;
- payment execution already depends on regulated banks/payment institutions and the parties' legal instruments;
- signed attestations and an off-chain evidence store may be sufficient for document provenance and reconciliation.

Arbitrum would only be justified if multiple independent parties need a common state machine for conditional multi-party execution, collateral or claims allocation that they cannot achieve with signed documents, APIs and a conventional escrow/bank process. No such requirement has been established.

## 7. Decision and next kill-test

**D-082 status: preliminary corridor lead only. D-075 remains WATCH, not GO.**

Do not build or select this corridor yet. The next validation pass must find:
1. a named exporter, importer, bank/financier or insurer with a recent redacted case;
2. recurrence across multiple shipments, not only the March 2026 inspection shock;
3. quantified demurrage, financing, document-discrepancy or claims cost;
4. the party that owns the loss and budget;
5. exact failure in the current eBL, bank, ERP, inspection or claims workflow;
6. an accountable verifier and lawful payment/claims mechanism;
7. a material Arbitrum shared-state/execution requirement.

If these cannot be established, reject this corridor and close D-075 rather than inventing a blockchain role. No outreach without explicit user permission.

## Evidence confidence and limits

- **High confidence:** corridor size and route data in the USDA report; official Brazilian payment-method descriptions; Reuters reporting of the March 2026 inspection disruption.
- **Medium confidence:** interpretation that inspection/certificate delays can create demurrage and documentary coordination costs; source evidence is one event cluster.
- **Low / absent:** recurrence beyond the disruption, buyer willingness to pay, a software budget, exact incumbent coverage, legal design for conditional release, and Arbitrum necessity.
- This is desk research only. No interviews, outreach, pilot, code, tests, dependencies or deployment.
