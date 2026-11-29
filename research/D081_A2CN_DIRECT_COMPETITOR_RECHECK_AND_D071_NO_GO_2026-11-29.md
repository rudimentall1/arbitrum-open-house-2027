# D-081 — A2CN direct-competitor recheck and D-071 closure

**Date:** 29 November 2026  
**Scope:** Bounded primary-source recheck of D-071 (inter-company agentic commercial accountability).  
**Decision:** **D-071 NO-GO** for the generic cross-company agentic negotiation / authority / evidence product thesis. No product selected, no implementation GO.

## Executive conclusion

A2CN is a direct and unusually close competitor to the broad D-071 product shape. It is an open protocol for B2B agent-to-agent commercial negotiation, authority/mandate context, signed offers and acceptances, deterministic bilateral transaction records, terminal evidence records, and post-commitment delivery/dispute lifecycle messages.

The original D-071 residual hypothesis was that organisations would need a neutral layer to prove what agents were authorised to do, what terms were agreed, and what happened when an agent-mediated transaction went wrong. A2CN now explicitly addresses most of that protocol/evidence surface. AP2, Visa and Mastercard separately cover payment/agent authorisation surfaces. This leaves a much narrower possible gap in independent evidence custody, legal interpretation, dispute adjudication, and contractual loss allocation — but no real recurring buyer workflow, paying budget owner, quantified loss, or Arbitrum-specific requirement was found.

Therefore the broad D-071 thesis fails the differentiation gate. Do not build a generic agent accountability protocol, mandate registry, signed negotiation record, or agent transaction audit trail on Arbitrum.

## Primary-source findings

### 1. A2CN overlaps the core product thesis

A2CN's repository describes an open B2B agent-to-agent commercial negotiation protocol. Its current README states release 0.3.4, Python and TypeScript reference implementations, 11 platform adapters, transaction and session evidence records, and post-commitment lifecycle messages including delivery notices, acknowledgements, dispute notices and dispute resolution. It explicitly positions itself between agent communication and payment execution. These are repository-maintainer claims; package status and test counts were not independently executed in this audit.

- Repository: https://github.com/A2CN-protocol/A2CN
- Protocol overview: https://a2cn.io/protocol
- Evidence model: https://a2cn.io/evidence

The protocol's documented objects include:
- discovery documents, session and mandate context;
- signed offers, counteroffers, acceptance, rejection and withdrawal;
- a deterministic bilateral TransactionRecord;
- a producer-sealed SessionEvidenceRecord for terminal outcomes, including mixed or unilateral observations and external completion;
- post-commitment delivery and dispute messages.

This is direct overlap with the original D-071 idea of cross-company commercial authority, agreed-scope evidence and accountability records. A2CN's own documentation explicitly distinguishes cryptographic verification from legal enforceability and regulatory compliance.

### 2. Shopware field validation is technical, not commercial proof

A2CN's published Shopware case study reports three development-environment experiments with simulated buyers. It expressly says these were not production deployments, customer adoption, or endorsement.

- Case study: https://a2cn.io/case-studies/shopware

Evidence limits stated by A2CN:
- September: signed acts from both sides and a reproducible transaction record were produced, but A2CN had not yet cross-verified the order-producing record.
- October: a separate UCP path produced buyer-signed evidence only; Shopware validation was not confirmed.
- The reported 49/49 verification result applied to a separate buyer-signed evidence kit, not the order-producing transaction.
- No production readiness or commercial adoption is established.

This demonstrates active technical competition and product development, not proof that A2CN has paying customers or has solved the market commercially.

### 3. A2CN has limitations, but they do not establish a product opportunity

A2CN's current protocol page and README disclose:
- reference servers advertise Level 1 conformance;
- DID-VC mandates are not verified by the reference servers;
- mandate expiry is checked at session initiation rather than every act or commit;
- live revocation, counterparty allow-lists and payment-term bounds are not currently enforced;
- neutral third-party record custody is planned rather than shipped;
- legal interpretation and payment/settlement remain outside the protocol boundary.

Sources:
- https://a2cn.io/protocol
- https://a2cn.io/evidence
- https://github.com/A2CN-protocol/A2CN

These are real implementation boundaries. They do not independently prove a buyer will purchase a separate Arbitrum product to fill them. The obvious technical fixes could be added by A2CN, implemented inside enterprise systems, or handled with conventional signed records, contract lifecycle systems, identity controls and legal processes.

### 4. The remaining possible gap is too weak to retain as WATCH

The residual idea could be narrowed to one of:
- neutral third-party custody of agent transaction evidence;
- independent post-commitment dispute workflow and evidence exchange;
- contractual responsibility allocation between enterprise, agent provider and tool/model vendor;
- a control/evidence service that proves which model, policy, authority and data version caused a disputed action.

However:
- no independently documented production dispute caused by two autonomous agents across independent organisations was found;
- the pricing-metric divergence scenario previously surfaced is an illustrative industry article, not a verified production incident;
- no redacted recurring case, quantified financial loss, buyer, budget owner, procurement path or pilot willingness was found;
- no reason was established why a conventional database, signed evidence bundle, existing CLM/dispute process or A2CN extension would be insufficient;
- signed evidence and deterministic records do not inherently require Arbitrum. On-chain anchoring would not determine the meaning of contract terms, legal responsibility, or whether an agent's interpretation was commercially correct.

Sources:
- TechTarget supply-chain agent deployments and limits: https://www.techtarget.com/news/Supply-chain-AI-agents-Where-should-autonomy-begin-and-end/833990/
- TechTarget agent payment and accountability discussion: https://www.techtarget.com/news/ai-agents-execute-transactions-but-who-authorizes-them/874828/
- Mayer Brown agentic contracting issues: https://www.mayerbrown.com/en/insights/publications/2026/10/contracting-opportunities-and-challenges-for-emerging-agentic-ai-companies
- A2CN evidence model: https://a2cn.io/evidence

## Decision

**D-071: NO-GO.**

Do not build:
- a generic agent-to-agent commercial negotiation protocol;
- a generic mandate/authority registry;
- a generic signed transaction/evidence log;
- a generic cross-company agent accountability dashboard;
- an Arbitrum evidence-anchoring layer without a buyer-backed shared-state requirement.

This is a product-thesis closure, not a claim that agentic AI has no governance or liability problem. Reopen only if a buyer supplies a concrete recurring post-commitment dispute that existing A2CN capabilities, enterprise CLM/identity controls and conventional evidence processes do not solve, with quantified cost, named budget owner, pilot willingness, and a material Arbitrum requirement.

## Hackathon and commercial assessment

- **Hackathon competitiveness:** low for the generic thesis. A2CN already provides a directly comparable open protocol and technical reference implementation. A small team would risk reproducing the competitor's core demo rather than showing a differentiated product.
- **Commercial potential:** unproven and currently weak. The remaining legal/dispute/custody gap may matter, but no buyer evidence or monetisable workflow has been established.
- **Arbitrum fit:** weak. Signed messages, hashes and deterministic evidence can work without a blockchain. Arbitrum would need a concrete multi-party execution, collateral or shared-state function that cannot be handled more simply off-chain; none was identified.

## Evidence confidence and limits

- **High confidence** that A2CN's published scope overlaps the generic D-071 protocol/evidence thesis: official project documentation and repository were reviewed.
- **Medium confidence** about current implementation limits: taken from A2CN's own documentation, not independently tested.
- **Low confidence** about market adoption and willingness to pay: no customer interviews, paid pilots or independently verified production incidents were found.
- This is a bounded D-071 competitor and evidence recheck, not a full re-audit of all historical project research.
- No organisations were contacted. No implementation, dependencies, tests, CI, infrastructure or deployment were changed.

## Source index

1. A2CN repository and implementation status — https://github.com/A2CN-protocol/A2CN
2. A2CN protocol boundary and declared conformance limits — https://a2cn.io/protocol
3. A2CN evidence records and legal-evidence caveats — https://a2cn.io/evidence
4. A2CN × Shopware case study and explicit non-production caveat — https://a2cn.io/case-studies/shopware
5. TechTarget, supply-chain AI agents — https://www.techtarget.com/news/Supply-chain-AI-agents-Where-should-autonomy-begin-and-end/833990/
6. TechTarget, agent payment authority and accountability — https://www.techtarget.com/news/ai-agents-execute-transactions-but-who-authorizes-them/874828/
7. Mayer Brown, contracting opportunities and challenges — https://www.mayerbrown.com/en/insights/publications/2026/10/contracting-opportunities-and-challenges-for-emerging-agentic-ai-companies
