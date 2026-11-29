> **Correction (29 November 2026):** This report was not a complete consolidation of the latest four research conversations. It omitted later D-072–D-075 research and the 25 November initial candidate funnel. It is retained as the D-068–D-071 report only. The corrective report is [RECOVERED_CHAT_RESEARCH_D072_D075_2026-11-29.md](RECOVERED_CHAT_RESEARCH_D072_D075_2026-11-29.md).

# Latest research synthesis — D-068 to D-071 (29 November 2026)

## Scope and evidence boundary

This report consolidates the latest four research conversations and their follow-ups. It is a desk-research synthesis, not customer discovery. No organisations were contacted. No buyer interviews, paid pilots, purchase commitments or willingness-to-pay confirmations are claimed.

The previous chat messages contained citation markers and source names, but did not transfer a complete, stable bibliography with direct URLs into this repository. Therefore, specific vendor capabilities and market statistics below are recorded as findings from the reviewed research, but are **not represented as independently re-audited in this commit**. Before using any numeric claim in an application or pitch, recover and verify its original primary source and publication date.

## Executive outcome

- **D-068 dMRV — NO-GO** as an Arbitrum product thesis. The market and recurring operating costs are real, but established dMRV vendors already serve the central workflow and no independent buyer gap or material public-chain requirement was established.
- **D-069 CBAM compliance operations — NO-GO** as an Arbitrum product thesis. Recurring compliance obligations and software budgets exist, but confidential supplier data, emissions calculations and declarations fit conventional SaaS/API/ERP and EU registry workflows better.
- **D-070 Energy flexibility measurement, reconciliation and settlement — NO-GO** for a generic Arbitrum product. The workflow is real, but Piclo, NODES, Sympower and other aggregators/platforms already cover significant portions of measurement, verification, reconciliation, invoicing and settlement.
- **D-071 AI-agent security and cross-organization commercial accountability — WATCH only.** Security incidents and contractual responsibility concerns are credible problem signals. However, the buyer, budget, differentiated workflow and Arbitrum necessity remain unproven. This is the only remaining WATCH from this synthesis, not a selected product.

Canonical status: **NO PRODUCT SELECTED · NO GO · NO IMPLEMENTATION AUTHORIZED.**

---

## D-068 — Digital Measurement, Reporting and Verification (dMRV)

### Companies and operating evidence reviewed

The buyer-first screen covered:

- **Charm Industrial**, a carbon-removal project developer, reported using an internal Ledger and then Mangrove Systems, with integrations involving Manufacturo, NetSuite and Isometric Certify API.
- **Mangrove Systems**, a commercial dMRV provider, offers data collection, quantification, mass-balance accounting, evidence generation and registry integrations. The reviewed Charm customer case described reduced time from monitoring to issuance and reporting-labour savings.
- **PowerSolve Technologies** offers device/project MRV products and public device-based pricing, with enterprise pricing quote-based.
- **EP Carbon / Drawn Carbon** combines project development support, methodology, evidence preparation and Verra-related services; published packages are expert-led engagements, not comparable to a pure SaaS licence.
- **Perennial** provides soil-carbon measurement and MMRV services, including sampling design and uncertainty reduction.
- **BlueLayer, Restoration Scope and Open Forest Protocol** cover adjacent project, field-data, portfolio and registry workflow areas.

### Finding

The recurring operational problem is real: data from devices, field teams, ERP/MES, satellite sources and spreadsheets must be normalized, checked against methodologies, converted into evidence packages, reviewed by validators/verifiers and submitted to programmes or registries. Delays can affect issuance timing, labour and working capital.

The reviewed Charm/Mangrove case is a useful customer signal, but it demonstrates that an existing provider can solve the problem; it does not establish whitespace for another neutral layer.

Independent dMRV providers can sell software/services, but production integration with programmes and registries is governed. Verra production API access depends on registry accounts, application registration and OAuth permissions. Isometric's partner ecosystem already includes multiple dMRV providers. Gold Standard's dMRV pilot has programme-level applicability/acceptance requirements.

### Arbitrum test

Arbitrum does not measure physical removals, validate sensor calibration, decide methodology disputes, replace a VVB, grant registry approval or make off-chain evidence true. Signed evidence, APIs, access-controlled SaaS and conventional databases address the demonstrated workflow. No multi-party legal action requiring public shared state was identified.

### Decision

**NO-GO.** Market demand and operating costs exist, but the core workflow is commercially served, no repeatable unmet buyer workflow was demonstrated, and Arbitrum is not materially necessary.

---

## D-069 — EU CBAM compliance operations

### Screen

A bounded scan identified a growing category of CBAM software and advisory/compliance offerings. The workflow includes supplier data collection, embedded-emissions calculations, reporting and preparation of declarations for the EU process. Publicly visible software pricing indicates that at least some vendors target recurring small-importer budgets, while enterprise offerings are quote-based.

### Arbitrum test

The declarant remains legally responsible. Supplier data are commercially sensitive; calculations and reporting belong naturally in ERP, customs, compliance SaaS and EU registry workflows. A public blockchain does not determine emissions factors, validate supplier measurements or discharge the declarant's legal obligation.

### Decision

**NO-GO as an Arbitrum product thesis.** This is a real compliance-software market, but no material shared-state or on-chain execution requirement was identified. This was a bounded screen, not a full vendor-by-vendor procurement study. Do not infer that the entire CBAM software market is exhausted.

---

## D-070 — Energy flexibility measurement, reconciliation and settlement

### Initial hypothesis

Industrial consumers provide demand flexibility through aggregators. A possible product wedge was independent verification of delivered flexibility and reconciliation of obligations/payments between consumers, aggregators and market participants.

### Competitive recheck

The follow-up review found substantial incumbent coverage:

- **Piclo**: meter-data workflows, delivery calculations, reporting, invoicing and dispute/recalculation capabilities.
- **NODES**: flexibility verification and financial settlement/invoicing workflows.
- **Sympower**: reconciliation of revenues against contract terms and invoices, alongside flexibility operations.
- **Bamboo Energy** and other aggregators: forecasting, optimization, dispatch and market participation.

The underlying sector has real operational complexity, but the proposed generic verification/reconciliation layer overlaps with existing platforms.

### Arbitrum test

No named buyer demonstrated a cross-provider exception that cannot be handled by incumbent integrations, contracts, APIs or permissioned systems. Public-chain state cannot establish the truth of meter data or override market/operator settlement rules.

### Decision

**NO-GO for a generic Arbitrum energy-flexibility verification, reconciliation or settlement product.** Reopen only on primary evidence of a specific uncovered buyer-side exception and a legally meaningful shared execution need.

---

## D-071 — AI-agent security and cross-organization commercial accountability

### Problem signals reviewed

The latest research discussed reports of AI-agent security incidents, unauthorized actions, data exposure and financial/operational loss. It also reviewed the contractual difficulty of allocating responsibility among an enterprise customer, AI integrator, model/tool providers and autonomous agent operators.

These signals justify further investigation, but reported survey percentages are not reproduced here because the original survey links, sample definitions and question wording were not transferred into the repository. They must be recovered before citation.

### Competitive and standards landscape

The reviewed landscape already includes:

- Aembit, Silverfort, Zenity and Token Security in identity, access governance and AI-agent security.
- Google's Agent Payments Protocol (AP2) for signed mandates and agent payment authorization.
- x402 payment lifecycle capabilities, including authorization/capture patterns.
- Stripe and Tempo work on machine-payment protocols.
- An IETF Internet-Draft described in the prior conversation as AGTP-Commerce, addressing commercial interactions and evidence exchanged between agents. Its exact draft URL, status and current text must be revalidated before relying on its contents.

These projects reduce the novelty of generic agent identity, authorization, payment and evidence exchange.

### Narrow residual hypothesis

A possible gap may exist in **commercial accountability between independent organizations using autonomous agents**: connecting the authority granted to an agent, the commercial scope agreed by the parties, the evidence of execution and the contractual allocation of responsibility after an exception or loss.

This is not yet a product definition. It may already be handled by contracts, procurement systems, identity platforms, payment protocols, audit logs, insurance processes or legal services. No evidence currently shows that companies will buy an additional independent layer.

### Arbitrum test

Arbitrum could be relevant only if independent organizations need a neutral, jointly verifiable state transition or enforceable settlement/authorization step that cannot be provided more simply by signed messages, APIs, a conventional database or existing payment protocols. That requirement has not been demonstrated.

### Decision

**WATCH — not GO.** The problem deserves a tightly bounded buyer-side validation, but no buyer, budget owner, repeated paid workflow, differentiated gap, pilot willingness or material Arbitrum requirement has been established.

### Next validation questions

1. Identify a specific commercial transaction between two independent organizations in which one or both parties use autonomous agents.
2. Determine who bears measurable financial loss or investigation cost when an agent exceeds authority, misrepresents completion or performs an unapproved action.
3. Identify the budget owner and the system/process currently used to handle the exception.
4. Establish whether existing contracts, AP2, x402, identity/security products and ordinary evidence systems already solve it.
5. Find evidence that a buyer would pay for a separate product or run a bounded pilot.
6. Only then test whether a neutral Arbitrum state transition is materially required.

No outreach is authorized. Do not turn this WATCH into implementation planning.

---

## Method correction from the latest conversations

The search process must not require a competitor-free market or complete proof of product-market fit before a provisional product choice. Competition can validate an existing budget. The target is a differentiated, costly, recurring workflow that existing solutions do not adequately serve.

At the same time, a large market, an incident statistic, an open standard or a technically possible blockchain design is not buyer evidence.

Keep two separate scorecards:
- **Hackathon competitiveness:** problem clarity, technical execution, credible Arbitrum use, novelty and demonstrability under official judging criteria.
- **Business potential:** identifiable buyer, budget, repeat frequency, measurable value, sales path, competition and expansion potential.

A product may score differently on these two dimensions. Do not collapse them into one score or claim a hackathon win is equivalent to a viable business.

The research process should compare a finite set of credible opportunities and make an evidence-weighted decision. It must not continue an unbounded industry scan merely because uncertainty remains. Conversely, do not force a GO to meet an arbitrary deadline.

## Work performed and limitations

- Research and documentation synthesis only.
- No repository application code, dependencies, tests, build, CI, deployment or infrastructure changed.
- No organisations contacted.
- No buyer interviews, paid pilots or WTP confirmations.
- No test, lint or build run or claimed.
- Source bibliography for the new findings still needs direct URLs and source-level verification before external use.
