# D-071 / D-075 primary-source competitor recheck — 29 November 2026

## Scope

A targeted web recheck of the most material competitor claims in the two remaining WATCH hypotheses. This is not buyer discovery, a legal opinion, or an exhaustive global market census. Official vendor/protocol materials are treated as evidence of advertised scope, not independent proof of production performance or customer demand.

## D-071 — Inter-company agentic commercial accountability

### Primary-source findings

1. **Google AP2 is more than a generic payment API.** Its v0.2 specification defines Shopping Agent, Credential Provider, Merchant, Merchant Payment Processor and Trusted Surface roles; signed Checkout and Payment Mandates; and receipts that can be used as evidence in disputes. It expressly treats mandate verification as deterministic code. This directly overlaps the authority/intent/receipt portion of the proposed D-071 scope.
   - Specification: https://github.com/google-agentic-commerce/AP2/blob/main/docs/ap2/specification.md
   - Agent authorization model: https://github.com/google-agentic-commerce/AP2/blob/main/docs/ap2/agent_authorization.md
   - AP2 overview: https://github.com/google-agentic-commerce/AP2/blob/main/docs/index.md

2. **Visa Intelligent Commerce (VIC) has network-level controls and a governed production onboarding path.** Visa's developer documentation says VIC supports agent providers, wallet providers and agent enablers; uses consumer-approved purchase instructions, agent validation and tokenized credentials; and requires approved ecosystem participation, Trusted Agent Protocol, Visa Token Service, passkeys, certification/compliance steps and Visa Agent Registry Service registration for production. This is substantial adjacent capability, not just a concept announcement. <!-- gitleaks:allow -->
   - Developer documentation: https://developer.visa.com/docs/visa-intelligent-commerce
   - Product/capability overview: https://developer.visa.com/capabilities/visa-intelligent-commerce

3. **Mastercard Agent Pay Trust Framework explicitly includes identity, intent, controls, trusted execution and intelligence.** Mastercard's 30 September 2026 article says the framework is intended to address who is acting, what was authorized, what the agent may do, whether execution is trusted and how risk is monitored; it also discusses fraud and dispute resolution in agent-led commerce.
   - https://www.mastercard.com/global/en/news-and-trends/Insights/2026/mastercard-agentic-commerce-trust-white-paper.html

### Implication

Generic agent identity, user intent/mandates, payment authorization, credential control, transaction receipts and ordinary payment dispute evidence are already heavily addressed by major payment networks and AP2. D-071 cannot be a new generic agent trust/payment/authorization protocol.

The only potentially distinct question remains **inter-company contractual accountability after an agent performs work across organisational boundaries**: for example, which party is responsible when the agent had valid payment authority but exceeded a commercial mandate, acted on stale operational data, failed a service obligation, or produced disputed evidence. The sources above do not by themselves prove that this residual gap is solved; equally, they do not prove that buyers need a separate product.

### D-071 disposition

**Remain WATCH, but narrow the validation test.** Require one real cross-company agent transaction and a redacted exception that is not merely payment authorization or consumer purchase dispute. Identify contractual responsibility, measurable cost, budget owner and current workflow. If no such case exists, close NO-GO. No product selection or implementation.

## D-075 — Evidence-Bound Trade Settlement

### Primary-source findings

1. **STANDAGE / Digitrad Payments is a very close product-shape competitor.** Its current public site describes a per-trade digital vault: importer funds the vault; exporter lodges an eBL; agreed conditions (including shipment and inspection events) are checked; payment and documents are released together. It says licensed partners handle conversion and custody. The page also says Digitrad Payments is being built with a Japanese bank and describes the product as one part of a broader sell/ship/settle workflow. The site reports 500+ client companies and 7,060 registered buyers for Boueki Cloud as of July 2026; those numbers are for Boueki Cloud, not proof of Digitrad Payments production adoption.
   - https://standage.jp/
   - Product page: https://standage.jp/ (Digitrad Payments section)

2. **Caravel publicly describes an almost identical documentary-escrow / title-payment swap workflow, but its website is access-restricted.** Search-indexed public content says buyer payment and title swap atomically; trade documents include invoice, packing list, bill of lading and inspection certificate; a licensed local bank acts as factor of record and advances local currency; Bridge provides regulated payment infrastructure; and a digital trade partner supplies DCSA-interoperable eBL/title control. When opened, the site returned a private-preview/access-code page. Therefore, the indexed description is a competitor signal requiring further verification, not independently inspectable product documentation or proof of a live commercial deployment.
   - https://caravel.finance/

3. **Trustless Work already offers role-based milestone escrow and dispute handling.** Its documentation describes Service Provider, Approver, Release Signer, Dispute Resolver and Receiver roles; milestones can carry evidence; funds can be released in tranches; disputes can redirect funds, partially refund or cancel. It is not a trade-specific solution and is documented as a Stellar escrow primitive, but it substantially weakens novelty claims around generic milestone escrow, evidence-linked release and dispute paths.
   - https://docs.trustlesswork.com/trustless-work/introduction/technology-overview
   - https://docs.trustlesswork.com/trustless-work/introduction/technology-overview/escrow-lifecycle
   - https://www.trustlesswork.com/how-it-works

4. **CargoX provides blockchain-backed transfer of electronic trade documents/title.** Its official technology page says it uses public Ethereum and Polygon smart contracts for trade documents, including bills of lading and other documents of title. Its help material distinguishes document types where blockchain records authenticity and transfer of ownership from types without ownership-transfer support.
   - https://cargox.io/technology
   - https://cargox.help/en/articles/398329-document-types-and-blockchain-support
   - Developer integration documentation: https://developer.cargox.digital/

5. **BVNK covers the regulated stablecoin payment leg through APIs.** Its docs describe direct and embedded payment models, business stablecoin payouts, fiat-to-stablecoin conversion, payment statuses and API integration. This is not conditional trade settlement by itself, but it means D-075 cannot claim that stablecoin payout infrastructure is missing.
   - https://docs.bvnk.com/bvnk/get-started/delivery-models/
   - https://docs.bvnk.com/bvnk/use-cases/stablecoin-payments-for-platforms/payout-overview/
   - https://www.bvnk.com/payments

### Implication

The original D-075 product shape combines several already-commercialized or actively productized components:
- conditional payment against eBL/title transfer (STANDAGE; Caravel signal);
- document/title transfer and provenance (CargoX);
- role-based milestone escrow, evidence and dispute handling (Trustless Work);
- fiat/stablecoin conversion and payment execution (BVNK).

This is stronger competitive overlap than the recovered D-075 report recorded. It does **not** prove every corridor, commodity, jurisdiction or exception is served. However, D-075 cannot remain a broad "evidence-bound trade settlement layer" without a precise wedge.

### D-075 disposition

**Keep WATCH only temporarily, with a stricter kill-test.** Before further broad competitor scanning, identify one specific corridor/commodity and one recurring exception that:
1. is not solved by STANDAGE/Digitrad, Caravel or the incumbent eBL network in that geography;
2. is not merely generic escrow, eBL transfer or stablecoin payout;
3. has a named payer and budget owner, redacted repeat cases and measurable economic impact;
4. has a lawful regulated payment/custody execution path; and
5. requires neutral shared execution state in a way existing signed APIs, eBL systems and bank/escrow partners cannot provide.

If no specific underserved corridor and buyer can be named, D-075 should be closed NO-GO. No outreach without explicit user permission; no implementation without a separate GO.

## Source and confidence notes

- AP2, Visa, Mastercard, STANDAGE, Trustless Work, CargoX and BVNK findings above are from official primary materials.
- Caravel's product description was surfaced in search indexing, but the live site is private preview; do not describe its deployment, customer traction or current availability as verified.
- STANDAGE's public page describes Digitrad Payments as being built with a Japanese bank. Its separate Boueki Cloud user/client figures must not be attributed to Digitrad Payments.
- No named buyer interview, willingness-to-pay, paid pilot or customer-specific quantified exception was found in this source pass.
- No Arbitrum-specific requirement was demonstrated.
