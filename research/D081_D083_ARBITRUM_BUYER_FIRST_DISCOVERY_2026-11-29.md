# D-081–D-083 — Arbitrum buyer-first discovery (29 November 2026)

## Executive conclusion

Three plausible B2B directions were identified. **None qualifies for GO.** Only D-081, continuous post-deployment security and audited-baseline drift monitoring, is retained for one bounded commercial/competitive kill test.

| Rank | Candidate | Score | Confidence | Disposition |
|---|---|---:|---|---|
| 1 | Continuous post-deployment security / audited-baseline drift monitoring | 76/100 | Medium | WATCH; one bounded validation |
| 2 | Protocol financial-integrity and treasury-risk monitoring | 68/100 | Low–medium | Not advanced |
| 3 | Stylus contract operations and cache automation | 61/100 | Low | Not advanced |

Scores are subjective prioritisation aids, not probabilities, market measurements or proof of willingness to pay.

## D-081 — Continuous post-deployment security and audited-baseline drift monitoring

### Product hypothesis

A pre-deployment audit is a point-in-time assessment. Subsequent implementation upgrades, proxy changes, privileged-role changes, oracle/configuration changes or token-list changes can move a live protocol away from the reviewed security baseline.

Narrow concept: **Audited Baseline Integrity Monitor** — detect and evidence material divergence between an explicitly approved/audited baseline and live deployed contract/configuration state. This is not a general scanner, audit service, security dashboard or transaction-monitoring product.

### Potential buyer

- Initial ICP hypothesis: mid-sized Arbitrum DeFi protocol (lending, vault, bridge, stablecoin, derivatives, restaking or liquidity protocol).
- Potential budget owner: CTO, Head of Security, protocol risk lead, security council/multisig, DAO treasury or foundation.
- Potential budget categories: security, audit, bug bounty, protocol risk or incident response.

These roles and budget sources are hypotheses, not validated procurement paths.

### Problem and workarounds

Potential drift events:
- Proxy implementation or beacon upgrades.
- Changes to privileged roles, owners, guardians or upgrade paths.
- Oracle/price-feed address or configuration changes.
- Changes to critical parameters, supported tokens or allowlists.
- Differences between source commit/build artifact and deployed bytecode.

Current workarounds cited: periodic audits, bug bounties, multisig review, manual diff review, deployment/transaction alerts, explorers, security vendors and internal incident-response processes.

The reported Arbitrum ecosystem discussion about limited audit capacity and post-audit code drift is a meaningful problem signal. The Hexens Glider integration/funding proposal is evidence of ecosystem investment in security. Neither proves independent buyer willingness to pay for another product.

### Competitors and differentiation risk

Named competitors/substitutes:
- Hexens Glider.
- Audit firms and internal protocol security teams.
- Forta.
- OpenZeppelin Defender.
- Tenderly.
- Chainalysis/TRM for selected risk signals.
- Existing multisig, timelock and deployment workflows.

**Critical risk:** Hexens Glider may already cover much of the proposed gap. No claim is made that any competitor lacks a feature. A source-level capability comparison is mandatory before proceeding.

Potential wedge to test: map a protocol's explicitly approved audited commit/build and configuration baseline to the currently live implementation and critical on-chain configuration, then produce actionable drift evidence. This remains a hypothesis, not a proven gap.

### Arbitrum fit

Arbitrum offers a concentrated initial ecosystem/distribution environment and chain-specific deployment/state context. Monitoring could cover Arbitrum One, Nova, Sepolia and Orbit deployments.

The core monitoring technology is EVM-portable. Arbitrum is currently a go-to-market/ecosystem focus, not a technical moat or exclusive requirement. Do not claim blockchain is necessary to implement the monitoring service.

### Revenue and demo hypotheses

Possible pricing: monthly subscription per protocol, contract/TVL tiers, annual enterprise/DAO contract or incident-response add-on. No verified market price, paid pilot or willingness-to-pay evidence exists.

Demo:
1. Register an approved baseline for a sample proxy deployment.
2. Compare live implementation and selected privileged/configuration state.
3. Detect an unexpected implementation or role change.
4. Produce a machine-readable drift finding with evidence and severity.
5. Show a proposed pause/timelock/multisig action without executing it automatically.

Clearly label simulated audit metadata, ground-truth labels and team response. A hash does not prove audit quality; the product must not claim to detect every vulnerability.

### Risks

- Direct overlap with Hexens Glider and existing security tooling.
- False positives/missed changes, liability and over-reliance.
- Baseline provenance and audit-scope ambiguity.
- Off-chain source/build reproducibility.
- Internal scripts or bundled vendor tools may be sufficient.
- Grant demand is not recurring SaaS demand.
- Arbitrum ecosystem distribution may not be enough differentiation.

**Decision: WATCH — not selected, no GO, no implementation.** This is the only candidate from this screen authorized for one bounded commercial/competitive kill test.

## D-082 — Protocol financial-integrity and treasury-risk monitoring

Potential need: consolidated monitoring of collateral/backing, stablecoin depeg, bridge exposure, oracle divergence, bad debt, concentration, abnormal withdrawals and liquidity exhaustion, coupled to a treasury alert-to-action workflow.

Potential buyers: Arbitrum DAO/protocol treasuries, foundations, stablecoin issuers, lending protocols and institutional DeFi managers. Potential budget owners: CFO/treasurer, risk committee, governance or foundation operations.

Current workarounds include spreadsheets, dashboards, DeFi analytics, manual treasury reports, advisors, risk committees and multisig emergency actions. Existing analytics providers and risk/advisory services are substantial substitutes.

A possible product could combine exposure graphs, reserve/collateral monitoring, scenario alerts, signed risk reports and recommended treasury actions. However, it risks becoming another analytics dashboard or advisory tool.

**Arbitrum fit:** chain-specific positions and bridge relationships may aid distribution/data coverage, but the risk engine is portable and APIs can provide the data. No material shared-state requirement or buyer gap is established.

**Disposition:** do not advance. Score 68/100, low–medium confidence. Problem signals are credible, but commercial demand, differentiation and Arbitrum advantage are weaker than D-081.

## D-083 — Stylus contract operations and cache automation

Potential need: operational automation for Stylus CacheManager state, cache bids, expiry, state reconstruction, reconciliation, availability and performance.

The supplied research cites the Stylus Cache Sentinel final report (21 August 2026), describing an indexer, state reconstruction, CLI, monitoring and automated cache management. A grant amount of at least $25,000 was cited as ecosystem funding/demand for the work, not commercial willingness to pay.

Potential product: hosted reliability service with cache monitoring, bid automation, reconciliation, alerts, policy controls, cache-hit/cost analytics and deployment-pipeline integration.

**Risk:** an existing open-source/grant-funded tool may already solve the base problem. The hosted/SLA/multi-team layer is only a hypothesis. The total addressable Stylus operator market may be small and depends on adoption.

**Arbitrum fit:** strongest technical specificity among the three because Stylus CacheManager is Arbitrum-native. This does not resolve market-size and WTP risks.

**Disposition:** do not advance. Score 61/100, low confidence. Technically demonstrable; commercial demand unproven.

## Comparative assessment

| Criterion | D-081 Security drift | D-082 Financial integrity | D-083 Stylus operations |
|---|---|---|---|
| Problem evidence | Stronger ecosystem/security signal | Credible incident/risk signals | Specific operational feature/workflow |
| Buyer clarity | Protocol security leadership | Treasury/risk committees | Stylus protocol/infra teams |
| Existing alternatives | Strong and potentially direct | Crowded analytics/advisory market | Existing open-source Cache Sentinel |
| Arbitrum advantage | Ecosystem distribution; portable core | Chain data/distribution; portable core | Strongest chain-specific fit |
| Commercial evidence | No verified recurring WTP | No verified subscription demand | Grant demand only; no SaaS WTP |
| Disposition | WATCH | Not advanced | Not advanced |

## D-081 kill test — bounded, no broad research

Answer only these decisive questions:

1. **Hexens Glider:** Does it already provide reliable audited-commit/build-to-live-implementation and critical-configuration drift detection, including actionable evidence and protocol workflow integration?
2. **Defender/Tenderly:** Do they already cover the exact upgrade/role/configuration drift workflow sufficiently for the target ICP?
3. **Technical truth:** Can an approved baseline be established reproducibly and compared with live proxy implementation, bytecode and selected critical configuration without claiming that a code hash validates audit quality?
4. **Buyer problem:** Is there a recurring task/incident that a protocol security owner currently pays staff/vendors to handle and that this product materially improves?
5. **Budget:** Is there a credible budget owner and recurring pricing unit, not merely an ecosystem grant?
6. **Arbitrum:** Is Arbitrum ecosystem distribution enough, or is a chain-specific feature genuinely required? State the distinction honestly.

Kill rules:
- NO-GO if Glider or bundled tools already solve the workflow adequately and no distinct buyer exception is evidenced.
- NO-GO if the product is merely alerts/dashboard around public on-chain changes without a buyer-valued workflow.
- NO-GO if there is no plausible recurring budget or paid-pilot path.
- WATCH only if a concrete differentiated workflow and buyer role survive but one critical commercial fact remains unverified.
- Desk research alone cannot establish GO. Primary buyer/operator validation and the repository's existing implementation GO gate are still required.

## Evidence and provenance limitations

This report records findings supplied in the 29 November 2026 buyer-first discovery result and subsequent discussion. It is not an independent source-level re-audit. The cited Arbitrum proposals, Hexens Glider materials, Entropy Advisors update, ATM Council updates, Security Council action and Stylus Cache Sentinel report need exact primary URLs and scope/date verification before external use.

No customer interviews, paid pilots, commercial contracts, willingness-to-pay confirmations or independent operator confirmations are claimed. No organisations were contacted. Scores are subjective prioritisation aids only.

## Repository impact

Research synthesis/documentation only. No application code, architecture, dependencies, tests, build, CI, deployment or infrastructure changed. No outreach. No tests, lint or build were run or claimed.
