# Research repository audit — 29 November 2026

## Executive result

**Repository status: NO PRODUCT SELECTED · NO GO · NO IMPLEMENTATION AUTHORIZED.**

No active WATCH hypothesis. D-075 (Evidence-Bound Trade Settlement) was closed NO-GO by D-083 after the Brazil–China soybean corridor failed the buyer/workflow/Arbitrum kill-test and the generic product shape overlapped existing providers. D-071 (inter-company agentic commercial accountability) was closed NO-GO by D-081 after a direct A2CN competitor recheck.

This audit reviewed the current remote `main` versions of README.md, PROJECT_CONTEXT.md, TASKS.md, DECISIONS.md, RESEARCH_LOG.md, docs/SESSION-CHECKPOINT.md, and the latest research reports D-068–D-080. It is a repository consistency and evidence-quality audit, not a fresh source-by-source re-audit of every historical decision.

## Canonical decision ledger — latest research

| ID | Direction | Current status | Evidence confidence in this audit |
|---|---|---|---|
| D-068 | Digital MRV | NO-GO | Medium-low: competitor/workflow summary exists; source set needs recovery |
| D-069 | CBAM compliance | NO-GO | Medium-low: bounded scan; not exhaustive |
| D-070 | Energy-flexibility verification/settlement | NO-GO | Medium-low: incumbent summary; no buyer interviews |
| D-071 | Inter-company agentic commercial accountability | NO-GO by D-081 | Medium for competitor overlap; low for buyer demand/adoption |
| D-072 | RainShield / parametric climate payout rail | NO-GO, closed by D-080 | Medium: red-team report contains primary source URLs and specific legal/market checks |
| D-073 | Reinsurance collateral coordination | NO-GO | Low: conversation-recovered competitor list; primary URLs absent |
| D-074 | Conditional B2B stablecoin treasury | NO-GO by D-087 | Competitor overlap verified from vendor primary pages; no buyer or Arbitrum gap |
| D-075 | Evidence-Bound Trade Settlement | NO-GO by D-083 | Low: no buyer evidence; generic overlap and corridor kill-test documented |
| D-078 | EV charging roaming/clearing | NO-GO | Low: conversation-recovered competitor/workflow summary; primary URLs absent |
| D-079 | Generic decentralized GPU/compute marketplace | NO-GO | Low: conversation-recovered competitor/workflow summary; primary URLs absent |
| D-080 | RainShield red-team closure | NO-GO | Medium: source-level kill-test documented in D-080 report |
| D-084 | Orbit upgrade readiness / cross-operator compatibility | Exploratory lead only; not WATCH | Medium for one multi-provider incident; low/absent for buyer demand and recurrence |

**D-076 and D-077 are not assigned in the current decision ledger.** Do not refer to the EV roaming or compute decisions as D-076/D-077. The original D-078/D-079 report filename was wrong; the canonical report now uses the correct IDs. The old filename remains only as a pointer to the corrected report.

## Findings and corrections made

### 1. Decision and filename integrity

- README previously labelled RainShield D-076/D-077 and linked to a nonexistent `D077_RAINSHIELD...` report.
- The EV/compute report content actually recorded D-078 and D-079 but its filename used D076_D077.
- Added canonical `research/D078_D079_EV_ROAMING_AND_DECENTRALIZED_COMPUTE_2026-11-29.md`.
- Converted the old misnumbered file into a superseded-filename pointer. Its original content is preserved in the canonical report.
- Corrected the D-078/D-079 decision references and all current navigation links.

### 2. Stale project status

- README contained an old RWA-first discovery status, claimed there was no WATCH, and described D-072 as WATCH despite D-080 closing it.
- PROJECT_CONTEXT began with the new D-078/D-079 result but then presented D-044's 27 November RWA state as current and repeated that there was no WATCH.
- RESEARCH_LOG's executive summary still stated the D-044 position as current.
- TASKS started with D-078/D-079 but retained a large older RWA task backlog without a clear current queue.
- These files now carry an explicit canonical status and a bounded D-075 queue. Historical research is retained rather than deleted.

### 3. Evidence quality

**D-080 is the strongest of the latest reports.** It identifies source URLs and distinguishes market size/program activity from demand for a new settlement layer. Its conclusion is appropriately narrow: generic parametric climate payout infrastructure is NO-GO; multi-beneficiary settlement of an insurer-approved payout is exploratory only, not WATCH.

**D-068–D-070 are desk-research conclusions with incomplete source traceability in the current synthesis.** Their competitor coverage and workflow claims should not be used in a pitch until the underlying primary URLs, access dates and claim-to-source mapping are restored.

**D-071 is closed NO-GO by D-081.** A2CN is a direct competitor covering B2B agent negotiation, mandate context, signed acts, transaction/evidence records and post-commitment dispute messages. Its Shopware tests are explicitly non-production. The residual custody/legal-dispute gap has no buyer, quantified loss, pilot willingness or Arbitrum necessity. See [D-081](../research/D081_A2CN_DIRECT_COMPETITOR_RECHECK_AND_D071_NO_GO_2026-11-29.md).

**D-073 is a low-confidence NO-GO desk-research result.** A list of banks, trustees, custodians and platforms is not a feature-by-feature competitor audit. The original source URLs and exact product capabilities are absent from the recovered record.

**D-074 was a scenario, not a validated candidate; it is now closed NO-GO by D-087.** The 68/100 score is a conversational assessment. Its scoring dimensions, weights, underlying source evidence and buyer validation are not preserved. It must not be interpreted as a probability or objective market score.

**D-075 is the leading remaining validation hypothesis, not a validated product.** The 66/100 score is also a conversational assessment without preserved calculation. The report names competitors and adjacent providers, but does not contain a complete current capability/geography comparison. The market statistics in the recovered conversation have no preserved source URLs or definitions and must not be repeated externally as facts.

**D-078/D-079 are preliminary NO-GO desk-research results.** The incumbent lists are plausible research leads but are not source-audited in the recovered report. Their conclusions are useful as a reason not to build generic products, not proof that every narrow exception is solved.

## Cross-project methodology issues

1. **Do not conflate hackathon fit and business viability.** Maintain two separate scorecards. A technically compelling Arbitrum demo can still be a weak commercial product; a real business workflow may not need a public chain.
2. **Do not require competitor-free markets or complete PMF before MVP.** Competitors can prove budgets and category demand. The required question is whether a specific recurring workflow remains materially underserved and whether Arbitrum adds something necessary.
3. **Do not treat public statistics as buyer evidence.** Market size, adoption surveys, regulations, incidents and vendor marketing establish context, not a buyer's budget, urgency or willingness to pilot.
4. **Do not turn internal scores into probabilities.** Preserve scoring criteria and raw inputs or label the score as an informal conversation estimate.
5. **Do not force Arbitrum into an ordinary workflow.** If signed attestations, APIs, conventional escrow, bank rails or a private system solve the problem, public-chain execution is not justified.
6. **Do not restart broad scanning after every NO-GO.** D-071 is closed by D-081 and D-075 is closed by D-083. Start a new bounded discovery cycle only from a new, specific primary-source operational problem.
7. **No outreach without explicit user permission.** No code, dependencies, tests, CI, infrastructure or deployment without separate implementation authorization.

## Additional primary-source recheck — D-071/D-075

A subsequent focused source pass is recorded in [D071_D075_PRIMARY_SOURCE_COMPETITOR_RECHECK_2026-11-29.md](../research/D071_D075_PRIMARY_SOURCE_COMPETITOR_RECHECK_2026-11-29.md). It verifies AP2 signed mandates/receipts, Visa Intelligent Commerce controls and Mastercard's Agent Pay Trust Framework. For D-075 it identifies a particularly close STANDAGE/Digitrad conditional payment + eBL workflow, a Caravel documentary-escrow signal (site private preview; deployment unverified), Trustless Work milestone escrow, CargoX title-document transfer and BVNK payment infrastructure. This strengthens the competitive kill-test but does not itself establish that every trade corridor is served. D-075 remains WATCH only until one specific underserved corridor and recurring buyer exception are proven.

## Required next work

### D-071 — closed by D-081

D-071 is NO-GO. A2CN directly overlaps the generic inter-company negotiation, mandate, signed transaction/evidence and post-commitment dispute-message thesis. The remaining custody/legal-dispute gap has no buyer-backed recurring case or material Arbitrum requirement. Reopen only on new primary evidence from a named buyer; do not continue generic research.

### D-075 — closed by D-083

D-075 is NO-GO. The Brazil–China soybean corridor's March 2026 phytosanitary disruption was described as resolved by MAPA's responsible official in September; official digital certificate verification and ePhyto interoperability already exist; USDA attributes 2026 freight increases to volume, demand, policy, truck availability and congestion rather than a documentary settlement failure. No buyer-backed recurring exception or material Arbitrum requirement was found. See [D-083](../research/D083_BRAZIL_CHINA_SOYBEAN_CORRIDOR_KILL_TEST_AND_D075_NO_GO_2026-11-29.md).

## Scope limitations

- The current audit did not independently re-open every source for D-001–D-067. Historical reports and their original conclusions remain as recorded, with their own evidence limits.
- The recovered ChatGPT conversation summaries are not the authenticated AshnaAI export. Missing AshnaAI content, source URLs and original score calculations cannot be reconstructed by inference.
- No customer interviews, paid pilots or willingness-to-pay confirmations are claimed for D-071/D-075.
- No exhaustive market census or legal opinion is claimed.
- No application tests, lint, build or deployment were run. This was a documentation-only repository correction.

## Repository changes in this audit

- Added canonical D-078/D-079 report and marked the misnumbered path as superseded.
- Replaced stale README status with a consistent decision table and correct links.
- Added a canonical status/validation queue at the top of PROJECT_CONTEXT and clearly marked the older RWA context as historical.
- Replaced the TASKS active header first with a bounded D-071/D-075 queue, then closed both hypotheses through D-081/D-083; older task history remains below.
- Added current-status override to RESEARCH_LOG and retained the D-044 summary as historical.
- Corrected the final D-078/D-079 status reference in DECISIONS.
- Appended this audit's results and limits to docs/SESSION-CHECKPOINT.md.

**Final state: NO PRODUCT SELECTED · NO GO · NO IMPLEMENTATION AUTHORIZED. No active WATCH hypothesis. D-071 is NO-GO by D-081; D-075 is NO-GO by D-083.**


## D-081 update — 29 November 2026

The bounded A2CN recheck closed D-071 NO-GO. The generic D-071 product shape directly overlaps A2CN's published negotiation, mandate, signed transaction/evidence and post-commitment dispute lifecycle. A2CN's Shopware evidence is development-environment testing, not production adoption. The residual independent-custody/legal-dispute gap is not a validated product opportunity: no recurring production case, buyer, budget, quantified loss, pilot willingness or material Arbitrum need was established. D-075 remains the only WATCH hypothesis. Full source mapping: [D-081 report](../research/D081_A2CN_DIRECT_COMPETITOR_RECHECK_AND_D071_NO_GO_2026-11-29.md).


## D-083 update — 29 November 2026

The D-075 Brazil–China soybean corridor kill-test found that the March 2026 phytosanitary disruption was described as resolved by MAPA's responsible official on 8 September 2026. MAPA documents electronic certificate systems SIGVIG 3.0 and SHIVA, official authenticity verification and IPPC ePhyto interoperability. USDA's September 2026 report attributes freight increases to volume/demand, minimum freight policy, truck availability and congestion, not a documentary settlement gap. No buyer-backed recurring exception or material Arbitrum requirement was found. D-075 is therefore NO-GO; there is no active WATCH hypothesis. See [D-083 report](../research/D083_BRAZIL_CHINA_SOYBEAN_CORRIDOR_KILL_TEST_AND_D075_NO_GO_2026-11-29.md).


## D-084 update — 29 November 2026

A bounded issue-driven pass identified an exploratory Orbit upgrade-readiness lead. Nitro issue #4717 records a July 2026 Robinhood testnet release mismatch that affected six independent nodes and multiple infrastructure partners; Offchain Labs confirmed the incident was resolved after deploying a fixed release. Other operator issues (#4736 and #4771) document Orbit archive-node and tracing failures, but do not prove demand for a separate product. Official Arbitrum already publishes an upgrade runbook, monitoring scripts, Prometheus metrics, a WIP chain-verification script, Chain SDK/Chain Actions and a list of RaaS providers. A neutral cross-operator readiness attestation is a possible differentiation, but no named buyer, recurring budget, WTP or material on-chain quorum requirement has been established. D-084 is exploratory only, not WATCH or selected. See [D-084 report](../research/D084_ORBIT_UPGRADE_READINESS_AND_CROSS_OPERATOR_COMPATIBILITY_2026-11-29.md).


## D-085 follow-up — D-084 closure (29 November 2026)

The Orbit upgrade-readiness hypothesis was tested against Robinhood Chain's official node and connection documentation. The docs describe a permissioned BoLD validator set and multiple RPC/data providers; provider diversity must not be conflated with independent validator operators. The public evidence does not establish a chain-owner workflow for cross-operator readiness attestations. Official Arbitrum runbook/monitoring and recommended RaaS providers cover substantial operational scope. The July 2026 Nitro mismatch is a real incident but not buyer-demand evidence. No named buyer, recurring quantified cost, budget owner, WTP, pilot or material on-chain quorum requirement was found. D-084 is therefore NO-GO by D-085. See [D-085](../research/D085_ORBIT_UPGRADE_READINESS_BUYER_KILL_TEST_AND_D084_NO_GO_2026-11-29.md).

**Audit boundary:** this remains a public-source desk-research result, not a customer interview or exhaustive review of all Orbit chains and private RaaS contracts. No organisations were contacted. No implementation authorized.


## D-086 follow-up — Nitro issue-scan reconciliation (29 November 2026)

The latest Nitro scan does not reveal a new product candidate. It overlaps prior repository decisions: D-009 rejects generic RPC monitoring/provider rankings; D-011 rejects productizing isolated archive-node/client defects; D-013 rejects generic log-range adapters; D-014 rejects generic indexer RPC proxies; D-024 tracks silent wrong/empty log responses only as a narrow technical lead; D-026 closed the earlier candidate set after buyer validation failed. The scan reviewed #4736, #4785, #4729, #4788 and #4770 and confirmed the need to avoid duplicate discovery. Current official Arbitrum monitoring and public vendors such as RouteMesh, Alchemy and RPCNode.IO provide substantial substitutes. No new buyer, quantified recurring loss, budget owner, WTP or pilot was found. See [D-086](../research/D086_NITRO_ISSUE_SCAN_RECONCILIATION_NO_NEW_PRODUCT_2026-11-29.md).

**Canonical state remains NO PRODUCT SELECTED · NO GO · NO IMPLEMENTATION AUTHORIZED. No active WATCH.** Do not continue broad Nitro issue scanning. Reopen only on new primary buyer evidence satisfying the existing gate.


## D-087 follow-up — D-074 conditional B2B stablecoin treasury (29 November 2026)

D-074 is closed NO-GO. PayKeeper directly markets segregated escrow, independent condition verification, conditional release, cross-border trade payments in fiat/stablecoin, multi-party disbursement and dispute holds. Tempest markets conditional trade-finance settlement tied to eBL, inspection and ERP workflows. Taysiro markets signed PO conditions, ring-fenced funds and delivery-triggered release, while explicitly stating its architecture requires no blockchain. Circle and Fireblocks cover generic treasury movement, approvals and policy controls. SRC Ecosystem is an adjacent end-to-end trade-finance workflow.

These are vendor-published capabilities, not independent evidence of customer adoption. PayKeeper's licensing, banking, SOC 2 and integration statements, and Tempest/Taysiro/SRC production/customer claims, were not independently verified. No named buyer, recurring real cases, quantified cost, budget owner, WTP, pilot, accountable verifier, jurisdiction-specific escrow route or material Arbitrum requirement was found. D-074's 68/100 conversational score remains unreproducible and must not be used as evidence. Full report: [D-087](../research/D087_D074_CONDITIONAL_B2B_STABLECOIN_TREASURY_NO_GO_2026-11-29.md).

**Decision: D-074 NO-GO. Canonical state remains NO PRODUCT SELECTED · NO GO · NO IMPLEMENTATION AUTHORIZED. No active WATCH.** Do not continue generic stablecoin treasury, conditional escrow or trade-settlement scans.
