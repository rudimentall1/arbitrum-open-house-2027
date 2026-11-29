# Current execution state — D-089 PortaMargin (29 November 2026)

**Selected sole hackathon candidate: PortaMargin. Hackathon MVP: GO. Commercial: WATCH. Production: NOT AUTHORIZED. Coding: NOT YET AUTHORIZED.** Next step is MVP architecture and demo specification, not more market scanning and not immediate coding.

## Product scope
Pre-default client-portability readiness and cross-party drill evidence for CCP clearing members. Keep sensitive positions/documents offchain; anchor package commitments, participant approvals, deadlines, state transitions and evidence events on Arbitrum. Synthetic demo only.

## Next tasks — design phase
- [ ] Define actor/role matrix: defaulting member, client, replacement member, custodian, CCP observer/admin.
- [ ] Define case state machine, allowed transitions, terminal states and exception states.
- [ ] Define synthetic portability package schema and version/hash commitment format.
- [ ] Define deterministic readiness rules, freshness windows and duplicate/stale evidence behavior.
- [ ] Define threat model: unauthorized transitions, replay, role confusion, package substitution, deadline manipulation and misleading evidence.
- [ ] Specify Arbitrum Sepolia contract boundaries and offchain demo service/UI without unnecessary dependencies.
- [ ] Finalize screen flow and demo script with success, missing/stale evidence, unauthorized actor and package-tampering paths.
- [ ] Verify official Open House rules and primary CME/Eurex timing sources before public claims.

## After explicit implementation GO
- [ ] Implement the smallest end-to-end Arbitrum Sepolia vertical slice.
- [ ] Test role gating, state transitions, deadline boundaries, replay/duplicate handling and hash/version mismatch.
- [ ] Demonstrate successful PORTING_COMPLETED and blocked/exception/SLA outcome.
- [ ] Export reproducible evidence package and document setup/demo.
- [ ] Prepare pitch and submission materials.

## Constraints
- No external outreach without explicit permission.
- No paid services, paid infrastructure, mainnet deployment, real assets or real-fund handling without explicit permission.
- Do not upload sensitive positions, legal documents or client records onchain.
- Do not claim buyer validation, legal enforceability, production adoption or prize likelihood.
- Do not treat a short demo countdown as a literal CME/Eurex operational SLA.

See [D-089](research/D089_PORTAMARGIN_HACKATHON_BUILD_CANDIDATE_2026-11-29.md).

---

# Current execution state — D-088 (29 November 2026)

**Priority: deliver a working Arbitrum Open House MVP. Stop unbounded research.** The previous process over-emphasized PMF proof and repeated NO-GO decisions before producing a buildable artifact. This was a process failure relative to the user's goal of competing for prize money. A hackathon prototype may proceed on a provisional product choice; buyer validation is not a prerequisite for the first working demo.

## Immediate execution queue

- [ ] Review no more than three already-researched directions and reusable code/assets; do not start a broad market scan.
- [ ] Respect D-004: Verigate remains excluded unless the user explicitly reopens it.
- [ ] Select one provisional direction using: Arbitrum-native necessity, demo clarity, technical differentiation, achievable end-to-end MVP, and delivery risk.
- [ ] Define the smallest vertical slice and measurable demo acceptance criteria.
- [ ] Implement the end-to-end testnet flow; include a successful path and a meaningful rejection/failure path.
- [ ] Add only necessary dependencies and infrastructure.
- [ ] Run relevant tests/build/lint and record actual results.
- [ ] Prepare setup instructions, architecture/security limitations, pitch, and demo script.
- [ ] Recheck official event eligibility, dates, prize tracks and submission terms before applying.

## Operating constraints

- No more broad discovery loops or serial NO-GO decisions.
- Provisional selection is allowed; do not reopen absent material new evidence or a concrete blocker.
- No paid services, external outreach, mainnet deployment, real-fund handling or spending without explicit permission.
- No claims of customer validation, production adoption, revenue or prize likelihood without evidence.
- Current product selection and implementation status remain **not yet selected / not started** until the bounded comparison and actual code work are completed.

See [D-088](research/D088_BUILDATHON_FIRST_EXECUTION_RESET_2026-11-29.md).

---

# Current project state — 29 November 2026

**Canonical state: NO PRODUCT SELECTED · NO GO · NO IMPLEMENTATION AUTHORIZED. No active WATCH hypothesis.** D-087 closes D-074 NO-GO; D-086 confirms no new product candidate from the latest Nitro issue scan. D-084 is closed NO-GO by D-085; D-075 is closed NO-GO by D-083; D-071 is closed NO-GO by D-081. No outreach without explicit permission.

## Latest completed kill-test — D-087
- [x] Rechecked conditional B2B stablecoin treasury against PayKeeper's escrow API, licensing disclosures and trade use case.
- [x] Compared Tempest's conditional trade-finance/eBL/inspection/ERP proposition and Taysiro's signed PO/delivery-release workflow.
- [x] Confirmed Circle and Fireblocks already market generic corporate treasury controls and approvals.
- [x] Tested whether a buyer-specific recurring gap, budget, pilot, verifier/legal route or material Arbitrum requirement is evidenced; none was found.
- [x] Closed D-074 NO-GO; see [D-087 report](research/D087_D074_CONDITIONAL_B2B_STABLECOIN_TREASURY_NO_GO_2026-11-29.md).

**Stop rule:** do not continue generic stablecoin treasury, conditional escrow, trade-settlement or vendor scans. Reopen only on new primary evidence from a named buyer meeting the existing problem/cost/budget/pilot/Arbitrum gate.

## Latest completed reconciliation — D-086
- [x] Reviewed Nitro #4736, #4785, #4729, #4788 and #4770 issue bodies and available comments.
- [x] Mapped archive-node tracing/memory and reconnect defects to existing D-011/D-013 decisions.
- [x] Mapped wrong-height eth_getLogs to existing D-024; no new candidate created.
- [x] Rechecked official Arbitrum monitoring and sequencer troubleshooting plus RouteMesh, Alchemy and RPCNode alternatives.
- [x] Confirmed no new independent buyer, quantified recurring loss, budget owner, WTP or pilot evidence.
- [x] Created [D-086 reconciliation report](research/D086_NITRO_ISSUE_SCAN_RECONCILIATION_NO_NEW_PRODUCT_2026-11-29.md).

**Stop rule:** do not continue scanning Nitro issues or generic RPC categories. Reopen only on new primary evidence meeting the buyer/problem/cost/substitute/pilot gate. No implementation without explicit GO.

## Completed latest kill-tests

### D-071 — inter-company agentic commercial accountability (CLOSED — NO-GO)
- [x] Rechecked primary A2CN repository, protocol, evidence model and Shopware case study.
- [x] Confirmed direct overlap with cross-company negotiation, mandate context, signed acts, bilateral transaction records, terminal evidence and post-commitment dispute messages.
- [x] Distinguished technical experiments from production adoption: Shopware tests used simulated buyers and were not production deployments.
- [x] Found no recurring production dispute, quantified buyer loss, named budget owner, pilot willingness or material Arbitrum requirement.
- [x] Closed generic D-071 product thesis NO-GO. Reopen only on new buyer-backed evidence outside A2CN and conventional enterprise systems.
- [x] [D-081 research report](research/D081_A2CN_DIRECT_COMPETITOR_RECHECK_AND_D071_NO_GO_2026-11-29.md).

### D-075 — Evidence-Bound Trade Settlement (CLOSED — NO-GO)
- [x] Rechecked primary-source competitors: STANDAGE/Digitrad Payments, Caravel, CargoX, Trustless Work, BVNK, banks and eBL/document workflows.
- [x] Screened Brazil–China soybean exports as a candidate corridor in D-082.
- [x] Confirmed the March 2026 phytosanitary disruption was described as resolved by MAPA's responsible official in September 2026.
- [x] Confirmed MAPA already operates SIGVIG 3.0 and SHIVA electronic certificate systems, official authenticity checks and ePhyto interoperability.
- [x] Distinguished USDA-reported freight inflation/congestion drivers from a software/documentary settlement problem.
- [x] Found no buyer-backed recurring exception, budget owner, quantified addressable loss, pilot willingness, lawful product execution route or material Arbitrum requirement.
- [x] Closed D-082 corridor and D-075 generic thesis NO-GO.
- [x] [D-082 corridor screen](research/D082_BRAZIL_CHINA_SOYBEAN_TRADE_CORRIDOR_PRELIMINARY_SCREEN_2026-11-29.md).
- [x] [D-083 kill-test and closure report](research/D083_BRAZIL_CHINA_SOYBEAN_CORRIDOR_KILL_TEST_AND_D075_NO_GO_2026-11-29.md).

## D-084 — Orbit upgrade readiness / cross-operator compatibility (CLOSED — NO-GO by D-085)

- [x] Screen current Nitro/Orbit GitHub issues for operator-side failures and release compatibility incidents.
- [x] Verify the July 2026 Robinhood testnet version-divergence incident and maintainer-confirmed resolution.
- [x] Review operator reports on Orbit archive-node crashes, RPC range limits and tracing correctness.
- [x] Recheck official Arbitrum upgrade runbook, monitoring scripts, node metrics, chain verification status and RaaS provider list.
- [x] Record that official tooling and RaaS providers already cover substantial monitoring/deployment scope.
- [x] Create [D-084 exploratory report](research/D084_ORBIT_UPGRADE_READINESS_AND_CROSS_OPERATOR_COMPATIBILITY_2026-11-29.md).
- [x] Tested Robinhood Chain as the named operator example using its official node and connection documentation.
- [x] Confirmed Robinhood validators are permissioned/allowlisted; listed RPC providers do not prove independent validator operators.
- [x] Confirmed no public buyer workflow, recurring cost, budget owner, WTP, pilot or material on-chain quorum requirement.
- [x] Compared the workflow with official Arbitrum runbook/monitoring and RaaS/provider scope.
- [x] Closed D-084 NO-GO in [D-085](research/D085_ORBIT_UPGRADE_READINESS_BUYER_KILL_TEST_AND_D084_NO_GO_2026-11-29.md).

D-084 is closed. No active WATCH or selected product remains. No outreach or implementation without explicit authorization.

## Other latest decisions
- [x] D-072 generic RainShield closed NO-GO by D-080; split-beneficiary payout remains exploratory only.
- [x] D-073 reinsurance collateral coordination NO-GO.
- [x] D-074 conditional B2B stablecoin treasury closed NO-GO by D-087; 68/100 conversational score was unrevalidated.
- [x] D-078 EV charging roaming/clearing NO-GO.
- [x] D-079 generic decentralized GPU/compute marketplace NO-GO.
- [x] D-070 energy-flexibility verification/settlement NO-GO.
- [x] D-076/D-077 remain unassigned IDs.

Full current audit: [docs/RESEARCH_AUDIT_2026-11-29.md](docs/RESEARCH_AUDIT_2026-11-29.md).

---

## Archived follow-up — D-078/D-079 and initial D-071 refinement (29 November 2026; D-071 status superseded by D-081)

- [x] Screen EV charging roaming/clearing: Hubject, Gireve, e-clearing.net, GreenFlux and Virta already cover material parts of roaming, session exchange, reconciliation and settlement. **D-078 NO-GO** for a generic Arbitrum layer.
- [x] Screen decentralized GPU/compute marketplaces: Akash, VirtEngine, Gensyn and ARL Protocol already cover overlapping marketplace, escrow and verification concepts. **D-079 NO-GO** for another generic marketplace or escrow wrapper.
- [x] Reconcile agentic-commerce follow-up with D-071: AP2, Visa Agentic Commerce and Mastercard Agent Pay Trust Framework cover substantial generic authorization/payment/trust ground. D-071 was then WATCH only for the unproven inter-company commercial accountability exception; this provisional status was superseded by D-081 NO-GO after the A2CN direct-competitor recheck.
- [x] Correct energy-flexibility status: D-070 remains NO-GO. Do not revive it as WATCH based on a later conversational summary absent new buyer evidence.
- [ ] Recover and independently verify direct primary-source URLs and dated evidence for D-076/D-077 before using competitor claims in an application or pitch.
- [ ] Continue bounded buyer-side validation of existing WATCH hypotheses only; no new generic sector scan, outreach, implementation or MVP without explicit authorization.

Full report: [research/D076_D077_EV_ROAMING_AND_DECENTRALIZED_COMPUTE_2026-11-29.md](research/D076_D077_EV_ROAMING_AND_DECENTRALIZED_COMPUTE_2026-11-29.md).

# Tasks

## D-046 — Brazil LRS catastrophe trigger and settlement infrastructure (28 November 2026)

- [x] Screen Brazil's LRS/ILS market, latest SUSEP transaction-registration rule, current issuances and early catastrophe-risk demand.
- [x] Identify the Rio Grande do Sul government as an exploratory catastrophe-liquidity lead; no defined transaction or buyer mandate exists.
- [x] Review a peer-reviewed hydropower parametric-insurance design and ONS public hydrology datasets; hydropower is only an initial test peril, not a proven market.
- [x] Map direct competitors: Lockton Re, Marvin, Santé, Helios Re, OnRe and NextBlock. Do not build generic tokenized reinsurance, LRS structuring or collateral management.
- [ ] Validate whether an SSPE/cedant has a paid, recurring need for independent trigger evidence, data-version control, basis-risk modelling or payout execution beyond incumbent providers.
- [ ] Verify Brazilian legal treatment of any onchain LRS representation and whether Arbitrum can legally coordinate transaction-specific collateral/payout without substituting for licensed entities.
- [ ] Identify a real portfolio with enough scale/diversification and actuarially acceptable basis risk; obtain independent model review.
- [ ] Prove that shared onchain state/programmable settlement is materially better than signed APIs and conventional escrow; otherwise reject Arbitrum fit.
- [ ] No outreach, implementation or MVP authorized for D-046 yet.

Full evidence: [research/D046_BRAZIL_LRS_CATASTROPHE_TRIGGER_INFRASTRUCTURE_2026-11-28.md](research/D046_BRAZIL_LRS_CATASTROPHE_TRIGGER_INFRASTRUCTURE_2026-11-28.md).

## D-040 — outreach and regulatory/operator recheck (28 November 2026)

- [x] Send the prepared partial-receipt discovery request to Hemera DTVM (atendimento@hemeradtvm.com.br); no reply found as of 28 November.
- [x] Send the prepared partial-receipt discovery request to Monetiza Investimentos (contato@monetiza.com.br); no reply found as of 28 November.
- [ ] Contact Oliveira Trust through its official contact form or verified São Paulo switchboard; no suitable operational email verified, so no message sent.
- [x] Verify ANBIMA's FIDC rules effective 23 March 2026: participating managers must follow receivables-reconciliation flows; this is private self-regulation, not a universal CVM rule. Strivo publicly confirms ANBIMA adherence; Hemera/Monetiza membership is unverified.
- [x] Identify an independent operator lead: Strivo, manager of WSUL Precatórios Federais FIDC; public contact is contato@strivo.com.br. No outreach sent.
- [ ] Obtain one redacted, current exception beyond the manager/administrator's existing reconciliation controls; quantify frequency, manual hours, delay and financial/control impact.
- [ ] Establish the system of record, responsible party, budget owner and bounded-pilot willingness; close the hypothesis if existing systems solve it.
- [ ] Do not frame this as generic FIDC reconciliation or force Arbitrum; shared-state requirement remains unproven.

Full evidence: [research/D040_PARTIAL_RECEIPT_REGULATORY_OPERATOR_RECHECK_2026-11-28.md](research/D040_PARTIAL_RECEIPT_REGULATORY_OPERATOR_RECHECK_2026-11-28.md).

## Active queue — parallel RWA discovery (27 November 2026)

- [ ] Continue searching for distinct RWA workflows in parallel; do not wait for D-033 or D-038 outreach replies before advancing other research.
- [x] Build a comparative scorecard across D-033, D-038 and D-040; D-040 is the strongest next discovery lead, but no track is ready for product selection.
- [ ] Validate D-040's narrow operator-side reconciliation exception between official precatório/legal state and internal token/fund-unit allocation; quantify recurrence, manual effort and risk.
- [x] Make an evidence-weighted comparison of current RWA hypotheses; D-040 ranks first but remains below the product-selection threshold (2.7/5, no validated buyer gap or Arbitrum fit).
- [ ] Keep implementation separate: no MVP/code until explicit GO and the implementation GO gate in PROJECT_CONTEXT.md are satisfied.

## D-033 — RWA collateral realisability buyer validation (D-037, 27 November 2026)

- [ ] Validate D-033's residual RWA question: whether tokenised collateral users need independent assurance that collateral can be legally accessed, transferred, converted and realised within required stress windows.
- [ ] Prioritize two independent banks, CCPs or clearing members; interview Heads of Collateral Risk, Collateral Operations, Secured Financing Operations or Default Management.
- [ ] Obtain real redacted incidents involving failed/delayed access, transfer, conversion, custody dependency or liquidation of tokenised collateral under normal or stressed conditions.
- [ ] Measure recurrence, exposure/loss, time-to-realise, manual controls and current workaround.
- [ ] Identify budget owner and prove a specific gap beyond Chainlink Fulcrum, Transcend, custody/TA platforms and internal risk controls.
- [ ] Obtain explicit willingness to test a bounded, read-only evidence workflow.
- [ ] Determine whether shared Arbitrum state is genuinely required; reject the idea if signed attestations, APIs, standards or a conventional database suffice.
- [ ] Keep this as a problem-validation question, not a candidate or WATCH, until the complete GO gate is met. No MVP before GO and explicit authorization.
- [x] Close D-029 as NO-GO after the competitive recheck; it is no longer a WATCH. Do not build CollateralLink or relabel it as proof-of-stock/invoice verification.
- [x] Close the prior issue-driven candidate set under D-026; D-007/D-008 and D-010–D-024 (including GapGuard) are historical evidence, not active product candidates or current WATCH items.
- [x] Close B2B stablecoin payment operations under D-028.
- [x] Complete global screens D-030, D-031 and D-032.
- [x] Complete RWA infrastructure screen D-033; no generic RWA product selected.
- [x] Complete repository-wide audit and canonical-state cleanup under D-034.

### Targeted operator evidence check — D-035 (27 November 2026)

- [x] Recheck the Bank of England and ESMA consultations for the precise legal/operational path from posted tokenised collateral to usable liquidity after default.
- [x] Separate Eurex/HQLAx/Clearstream collateral mobilisation from CCP-held tokenised-collateral liquidation; record the distinction and legal/operational boundaries.
- [x] Verify DTCC/DTC production tokenisation and CCP-margin workflow status, named participants and what the public sources do not establish.
- [x] Map interview targets at Eurex Clearing, J.P. Morgan, DTCC/DTC, CME Clearing and BNP Paribas Securities with participation caveats.
- [x] Record that no buyer interviews, redacted incidents, quantified customer losses, budget owner or pilot commitment were obtained.
- [ ] Conduct two independent primary operator interviews (CCP and clearing-member/bank); obtain one redacted default drill, near-miss or exception from each with timestamps and impact.
- [ ] Identify budget owner, existing controls/workarounds and explicit bounded read-only pilot willingness.
- [ ] Prove a differentiated gap beyond CSD/custody, HQLAx/Clearstream, DTCC infrastructure, collateral platforms and internal default-management controls.
- [ ] Establish whether Arbitrum shared state is materially required; current evidence does not support this.
- [ ] Keep this as a problem-validation question only. No candidate/WATCH/MVP/code until the full GO gate and explicit authorization.

Full evidence: [research/RWA_COLLATERAL_REALISABILITY_BUYER_CHECK_2026-11-27.md](research/RWA_COLLATERAL_REALISABILITY_BUYER_CHECK_2026-11-27.md).

### Direct operator outreach and CCP criteria — D-036/D-037 (27 November 2026)

- [x] Send initial research requests to Eurex Default Management and CME Clearing Risk Management using official public mailboxes.
- [x] Verify and record CME's perfected-security-interest requirement and one-hour cash-liquidation threshold / committed-liquidity-facility fallback.
- [x] Verify Eurex's 2 December 2026 EMIR Fire Drill, participation eligibility, and distinction between the four-hour client-porting prerequisite window and cash realisation.
- [x] Send targeted follow-up requests to Eurex Client Services and CME Clearing Collateral Risk.
- [x] Check connected Gmail for responses to the four outreach messages; no replies found at this checkpoint.
- [ ] Track replies and confirm whether responders have direct collateral/default-management operational responsibility.
- [ ] After the 2 December exercise, inspect public non-confidential outputs; do not infer outcomes merely from the exercise taking place.
- [ ] Obtain one independent clearing-member DMP Coordinator / Collateral Operations account and one CCP operator account, each with a redacted drill/near-miss/exception.
- [ ] Determine whether CME's liquidity-facility fallback and existing CCP/member controls already eliminate the alleged tokenised-collateral gap.
- [ ] Do not send repeated generic messages; follow up once after a reasonable interval and use verified role-specific routes.

Full evidence: [research/RWA_CCP_DEFAULT_OPERATIONS_FOLLOWUP_2026-11-27.md](research/RWA_CCP_DEFAULT_OPERATIONS_FOLLOWUP_2026-11-27.md).

## GO criteria

A candidate advances only when all conditions are met:
1. Named economic buyer and budget-owning role.
2. Two independent buyers/operators corroborate the same recurring problem.
3. Real redacted incidents or workflow examples.
4. Measured frequency and economic/operational impact.
5. Specific unmet workflow beyond current products and workarounds.
6. Explicit willingness to run a bounded pilot.
7. Material Arbitrum/shared-state requirement.

## Research guardrails

- No broad market scans to avoid making a decision.
- Do not reopen closed decisions without new primary evidence that directly changes their rejection rationale.
- Do not treat vendor claims, regulations, GitHub issues, job postings, ecosystem growth or hackathon wins as buyer validation.
- Preserve historical research; do not present superseded tasks as active work.
- Do not add dependencies, scaffolding, tests or infrastructure without a concrete need.
- No code or MVP until GO and explicit authorization.

## Historical task archive

The earlier issue-driven task backlog and completed scans are retained below for traceability. They are not active work after D-026 and D-034 unless new primary evidence satisfies the reopen criteria.

---
## Research guardrails

- [x] Review prior idea research and consolidate it in `RESEARCH_LOG.md`.
- [x] Review major Arbitrum hackathon/Open House winners and record them in `WINNER_MAP.md`.
- [x] Remove explicitly excluded projects from the candidate pipeline.
- [x] Replace the stale RWA Servicing Copilot priority with the user-approved issue-driven discovery stage.
- [x] Record previously rejected directions to prevent duplicate searches.
- [ ] Do not restart broad market scans without a defined unresolved question.
- [ ] Do not treat hackathon winners, ecosystem narratives, or subjective score matrices as proof of customer demand.

## Engineering baseline

- [x] Establish repository structure, mandatory research rules, minimal package metadata, and source/test placeholders.
- [ ] Add application code and real tests only after a product reaches GO and implementation is authorized.

## GO criteria for a concept

A concept cannot move to implementation until all are true:
1. Named ICP and buyer.
2. Specific, recurring, expensive problem supported by primary evidence.
3. Existing workaround and why it fails.
4. At least one credible design partner or equivalent commitment to test.
5. Clear reason the solution needs Arbitrum / its specific capabilities.
6. Demo scope achievable by a small team within the event timeline.
7. Differentiation from existing products demonstrated, not asserted.

- [x] Review Ekubo event-gap audit/verification/backfill/monitor scripts and current DALP indexer health, checkpoint, backfill, and reindex operational docs as substitutes.


## Follow-up research — 27 November 2026

- [x] Recheck Nuthatch's current RPC cost documentation against release 5.17.0; correct the earlier ~$185/month figure as an every-block historical configuration, not the current five-minute default.
- [x] Review Morpho Blue borrower-feed offer #118, the operator's parallel offer, existing Morpho API/Envio HyperIndex provider paths, and whether any subscriber/WTP evidence exists.
- [x] Review Morpho viem-dlc #1 historical cache OOM, root cause, closure, and maintainer mitigation; classify as SDK-specific rather than a product gap.
- [x] Recheck Nitro #4770 with comments and time-aligned snapshots; classify as a false-positive BoLD warning, not an additional confirmed node outage.
- [x] Recheck official Arbitrum HA sequencer and sequencer troubleshooting docs as substitutes for generic operations tooling.
- [ ] Find an independent Morpho/Aave liquidation operator who identifies a missing send-time input, quantifies missed opportunities or infrastructure cost, and agrees to test a bounded feed.
- [ ] Find a hosted-indexer owner who quantifies detection/backfill labor, spend, SLA/customer impact, and current reconciliation automation.
- [ ] Recheck Nitro #4733 only for independent matching reports or a source-level upstream fix; do not broaden into generic monitoring.

- [x] Recheck Aave #926 sequencer sentinel false-positive issue against current Aave v3.7 source and governance deployment; confirm Part 2 executed on Arbitrum on 28 May 2026 and sentinel removed from borrow/liquidation checks.

## Follow-up research — silent RPC log-result corruption (27 November 2026)

- [x] Recheck Nitro #4788: numeric eth_getLogs requests above head returned current-head logs on Arbitrum One and Robinhood Chain; verify closure metadata, discussion, and focused fix-PR search.
- [x] Review independent Lasso RPC #460 reproduction of lagging-upstream null/empty results accepted by a router; classify mock-harness results separately from production evidence.
- [x] Review DefiLlama SDK #302 and dimension-adapters #11308: six short cached event ranges found among 545 checked entries, with reported downstream impact on Maverick V1 BSC and Bend Berachain; identify Base as adjacent L2 evidence, not an Arbitrum incident.
- [ ] Verify a public Nitro release/source fix for #4788; closed state alone is not proof of resolution.
- [ ] Find an independent Arbitrum/Orbit indexer or protocol operator with a production wrong/empty eth_getLogs response and quantified missed events, recovery labor, revenue/SLA impact, or RPC cost.
- [ ] Track DefiLlama #302 for maintainer response, cache rebuild, and fix; do not assume remediation from the issue being open.
- [ ] Validate what SQD Portal, Envio HyperSync, and indexer-native tools already catch in this exact silent-empty/wrong-height workflow before proposing any product.
- [ ] Do not promote a generic RPC proxy, health monitor, provider ranker, or completeness dashboard; require a named operator and a bounded budget-backed workflow.

## Final bounded validation cycle — D-025 (27 November 2026)

This section supersedes open-ended discovery tasks above. Do not add new sectors or candidates outside these three passes.

- [ ] **Pass A — operator validation:** seek direct independent confirmation from one Arbitrum/Orbit indexer operator of a production silent RPC/event-ingestion failure with quantified impact and from one Morpho/Aave liquidation operator of a recurring send-time data gap. Existing public issues and unanswered outreach are not buyer evidence.
- [ ] **Pass B — one adjacent workflow:** validate only the existing WINNER_MAP hypothesis, post-origination servicing of tokenized private credit. Identify economic buyer, recurring work, current software/vendor workaround, measurable cost, and route to a bounded pilot. Do not brainstorm additional sectors.
- [ ] **Pass C — final decision:** compare no more than three finalists using Pain, Evidence, Competition, Buyer, Feasibility, and Distribution. GO only with a named buyer, independently corroborated recurring pain, quantified cost, unmet workflow, and credible pilot commitment/willingness to test.
- [ ] If no candidate meets the GO gate at Pass C, record NO-GO for this search set and stop; change the market/problem frame rather than extending discovery.
- [x] Competitive reality check: Envio HyperSync, eRPC 0.5.0, and SQD/Ponder Portal cross-validation/fail-loud controls reviewed; silent RPC integrity downgraded to weak WATCH.


## D-025 Pass A — public operator evidence check (27 November 2026)

- [x] Re-read Nitro #4788 issue metadata and all comments; verify close reason, reporter, release family, and whether any comment supplies operator cost/WTP evidence.
- [x] Re-read Morpho Blue liquidation bot #121 and all comments; confirm whether the sponsored 90-day endpoint experiment received an operator response.
- [x] Re-read Morpho #118 and its follow-up; distinguish feed supply from demand and check for a subscriber/pilot.
- [x] Check official Morpho market-position health API freshness semantics and compare them with the published liquidation-bot's on-chain qualification/simulation workflow.
- [x] Record Pass A result without upgrading technical evidence into buyer validation.
- [ ] Pass B only: validate post-origination servicing of tokenized private credit with actual servicing/fund-operations buyers, recurring workload, measurable cost, existing systems, and bounded pilot willingness.
- [ ] Pass C: score no more than three finalists and issue GO/NO-GO under D-025. If none meets the gate, stop this search set.

Pass A evidence report: [research/PASS_A_OPERATOR_EVIDENCE_2026-11-27.md](research/PASS_A_OPERATOR_EVIDENCE_2026-11-27.md). Public issue research produced no independent buyer confirmation, quantified cost, or pilot commitment. Do not repeat broad issue searches as a substitute for operator access.


## Final discovery result — D-026 (27 November 2026)

- [x] Pass A public operator evidence check completed; no buyer/pilot validation.
- [x] Pass B post-origination tokenized private-credit servicing hypothesis checked against operating-pain evidence and current substitutes.
- [x] Pass C scored the three allowed candidates and applied the D-025 GO gate.
- [x] Record NO-GO for the current search set under D-026.
- [x] Stop this discovery cycle. No implementation authorized.

Do not resume broad issue/sector research or add candidates to this search set. Reopen only on new primary evidence satisfying the buyer, recurring pain, measurable cost, unmet workflow, and bounded-pilot gate, or with a separately framed market/problem cycle. Final report: [research/PASS_B_AND_FINAL_NO_GO_2026-11-27.md](research/PASS_B_AND_FINAL_NO_GO_2026-11-27.md).


## D-027 — New Cycle 01: B2B stablecoin payment operations

- [x] Open a separate, bounded problem frame after D-026; do not reopen the previous candidates.
- [x] Review institutional and SMB evidence for reconciliation across payment intent, gateway, chain, recipient, treasury/bank and accounting records.
- [x] Map direct competitors including Utila/Cordant, Fipto/Kyriba, Circle, Request Finance, Stripe, Ripple Treasury and crypto subledgers.
- [ ] Obtain one named payment processor/fintech buyer or direct-wallet B2B receiver willing to share redacted exception examples.
- [ ] Quantify recurrence and cost: exception count/month, analyst minutes, duplicate-loss exposure, support/SLA impact, close delay.
- [ ] Identify one specific unmet workflow beyond current substitutes and obtain explicit willingness for a two-week read-only pilot.
- [ ] If the buyer/cost/gap/pilot gate is not met in this single validation pass, record NO-GO and stop. Do not add buyer segments or continue generic market research.

Current status: WATCH / not GO. Research: [NEW_CYCLE_01_STABLECOIN_PAYMENT_OPERATIONS_2026-11-27.md](research/NEW_CYCLE_01_STABLECOIN_PAYMENT_OPERATIONS_2026-11-27.md).


## D-027 closeout — buyer-access validation (27 November 2026)

- [x] Identify named payment-operations prospects and relevant buyer roles: Due, Pockyt, BPN, Taptap Send; classify BVNK as incumbent/competitor.
- [x] Review direct-wallet receiver evidence and existing invoice-linked alternatives; Abundance360/Coinbase Business is a named integrated-substitute case.
- [x] Record public contact paths and role evidence without treating job postings or LinkedIn profiles as interviews.
- [x] Apply the D-027 buyer/cost/gap/pilot gate.
- [x] Record D-028 NO-GO; stop this cycle and do not implement.

Result: named prospects and reachable roles exist, but no redacted production exceptions, quantified recurrence/cost, differentiated gap or two-week pilot willingness was obtained. Do not extend D-027 with generic research. Reopen only on new primary buyer evidence.

## D-044 — D-029 competitive recheck and closure (27 November 2026)

- [x] Recheck direct warehouse-receipt/collateral competitors: Secro and Crodax.
- [x] Review adjacent collateral/document infrastructure: FACTOS WareVault, TradeTrust and Singapore Trade Finance Registry.
- [x] Check whether an invoice/receivables-verification pivot creates a differentiated opening; identify overlapping providers and preserve uncertainty.
- [x] Record that no two independent buyers, redacted incidents, quantified impact, budget owner, willingness-to-pay or pilot commitment exist.
- [x] Record NO-GO; supersede D-029 WATCH and prohibit implementation/repackaging.
- [ ] Reopen only on a named buyer's specific uncovered workflow, measured impact, budget owner, bounded pilot and material Arbitrum requirement.

Full evidence: [research/D029_COMPETITIVE_RECHECK_NO_GO_2026-11-27.md](research/D029_COMPETITIVE_RECHECK_NO_GO_2026-11-27.md).

## D-030 follow-up — second global niche scan (27 November 2026)

- [x] Screen construction-loan progress vs subcontractor-payment verification; reject generic product due to direct IPEX offering.
- [x] Screen GPU cloud SLA evidence/dispute resolution; reject generic ledger due to direct GPU Sentinel project.
- [x] Screen durable CDR offtake delivery assurance; reject generic monitor/escrow due to existing delivery data, procurement and contract milestone tools.
- [x] Screen CBAM supplier emissions data; reject generic data exchange due to EU Registry/O3CI and multiple SaaS products.
- [x] Screen biodiversity-credit market infrastructure; reject generic platform because demand is weak and market is very small.
- [x] Screen ocean freight demurrage/detention monitoring and invoice disputes; reject generic product due to established specialist vendors.
- [ ] Continue global discovery in a different problem space, not already screened in D-026, D-028, D-029 or D-030.
- [ ] For every new candidate, identify a budget owner and a route to reach that person before expanding desk research.
- [ ] Require two independent buyer/operator confirmations, real examples, recurrence, quantified impact, unmet workflow, and a plausible paid/read-only pilot.
- [ ] Explain why Arbitrum's shared state or settlement materially improves the workflow; reject projects where a normal database/API is sufficient.
- [x] Superseded by D-044: D-029 is closed NO-GO after competitive review; no active WATCH remains.
- [ ] No code until a candidate passes the buyer and differentiation gates.

Full evidence: [research/GLOBAL_NICHE_SCAN_02_2026-11-27.md](research/GLOBAL_NICHE_SCAN_02_2026-11-27.md).


## D-031 — Third global niche scan (27 November 2026)

- [x] Screen insurance claims evidence, subrogation and cargo sensor-to-insurance workflows; reject generic products due to claims cores, specialist evidence/cargo products and TRACinSURED.
- [x] Screen manufacturing supplier quality, nonconformance and warranty recovery; reject generic products due to ERP/QMS, supplier portals, warranty suites and RMA products.
- [x] Screen distributed-energy flexibility verification and settlement; document multi-BRP allocation complexity, but reject generic marketplace/ledger due to Piclo, Elexon rules and existing market platforms.
- [x] Screen cross-border eBL interoperability; reject generic registry/interoperability product because DCSA v2 is implemented by five platforms and control-tracking infrastructure exists.
- [x] Screen SME receivables/SCF invoice fraud; reject generic registry due to MonetaGo and national/e-invoicing infrastructure, and avoid duplicating D-029.
- [x] Record that no new WATCH or GO candidate emerged; D-029 remains the only WATCH.
- [ ] Continue discovery in a different problem space; identify economic buyer and credible access path before deep research.
- [ ] Require two independent operator confirmations, redacted real examples, recurrence, quantified impact, a gap beyond substitutes, and pilot willingness.
- [ ] Explain why Arbitrum shared state is materially required; reject if standards, signed messages, APIs, or a conventional database suffice.
- [ ] No code or MVP until the full GO gate is met.

Full evidence: [research/GLOBAL_NICHE_SCAN_03_2026-11-27.md](research/GLOBAL_NICHE_SCAN_03_2026-11-27.md).


## D-032 — Fourth global niche scan (27 November 2026)

- [x] Screen aircraft component lifecycle records, LLP traceability and cross-company transfer; reject generic product due to ATA Component Passport work, IATA current-status guidance, and records/transition vendors.
- [x] Screen battery second-life SoH, residual value and repurposing evidence; reject generic passport/registry/marketplace due to EU Battery Regulation, Commission registry and existing passport/BMS providers.
- [x] Screen FuelEU Maritime pooling, allocation and settlement; reject generic marketplace/ledger due to official FuelEU database and OceanScore, BetterSea, Zero44 and other providers.
- [x] Record residual questions without promoting them to WATCH.
- [x] Confirm no new GO or WATCH candidate emerged; D-029 remains the sole WATCH.
- [ ] Continue discovery in new problem spaces outside aviation records, battery passports and maritime compliance pools.
- [ ] Identify economic buyer and credible access path before deep research.
- [ ] Require two independent operator confirmations, redacted real examples, recurrence, quantified impact, differentiated unmet workflow, and pilot willingness.
- [ ] Demonstrate why Arbitrum shared state is materially required over standards, signed attestations, APIs, or a conventional database.
- [ ] No code or MVP until GO gate is met.

Full evidence: [research/GLOBAL_NICHE_SCAN_04_2026-11-27.md](research/GLOBAL_NICHE_SCAN_04_2026-11-27.md).


## D-033 — RWA infrastructure scan (27 November 2026)

- [x] Screen tokenised fund servicing, transfer agency, NAV publication and on/off-chain reconciliation.
- [x] Recheck private-credit servicing against the prior D-026 NO-GO and current servicing/loan-pool verification providers.
- [x] Screen collateral eligibility, monitoring, margining and realisation against 2026 regulatory evidence and current institutional providers.
- [x] Screen independent asset backing, NAV and investor-transparency providers.
- [x] Record Arbitrum RWA traction separately from evidence of buyer demand.
- [x] Preserve D-026 closure; D-029 WATCH status at the time was later superseded by D-044.
- [x] Record D-033: no new GO or WATCH candidate; no implementation.
- [ ] Only if continuing RWA discovery: obtain two independent bank/CCP collateral-risk or collateral-operations buyers with real collateral realisation failures/delays, quantified exposure/cost, a specific gap beyond Chainlink Fulcrum and existing collateral systems, and willingness for a bounded pilot.
- [x] Superseded by the user's 27 November instruction and D-038: continue bounded, parallel RWA discovery without waiting for this buyer-validation gate. The gate still applies before implementation, not before comparing or selecting a leading hypothesis.

Full evidence: [research/RWA_INFRASTRUCTURE_SCAN_2026-11-27.md](research/RWA_INFRASTRUCTURE_SCAN_2026-11-27.md).


### D-036 — Direct operator outreach (27 November 2026)

- [x] Identify official public contact routes for Eurex Clearing Default Management and CME Clearing Risk Management.
- [x] Send a focused, transparent research request to both official mailboxes; request routing to collateral/default-management operators.
- [x] Keep the request limited to anonymised drills, near-misses and operational exceptions; do not request confidential member data.
- [ ] Track replies and record whether the responder has direct operational responsibility.
- [ ] Arrange a short discussion with at least one CCP operator and one independent clearing-member/bank operator.
- [ ] Expand outreach to DTCC/DTC and J.P. Morgan only through verified official or professional contact routes.
- [ ] Do not treat sent emails, profile discovery or generic replies as buyer validation; no GO without two independent operator confirmations and the full existing GO gate.


## D-038 — Parallel RWA track: CVM DLT pilot evidence operations (27 November 2026)

- [x] Read Resolução CVM 249 and identify concrete network-manager/participant evidence obligations.
- [x] Verify public list of 11 proposal submitters and preserve caveat that admission/network-manager status is not yet established.
- [x] Define falsifiable product hypothesis and kill criteria; distinguish it from rejected generic fund servicing, NAV, collateral dashboards and proof-of-asset concepts.
- [x] Send Portuguese-language research requests to public contact channels at CSD BR, Liqi, Núclea and BEE4.
- [ ] Track replies and route to DLT architecture, network operations, regulatory integration or pilot owner.
- [ ] Verify CVM's admitted networks and actual network managers when published.
- [ ] Quantify manual evidence/reporting effort, recurring frequency, existing tooling and operational impact.
- [ ] Obtain a redacted process map or evidence/report sample without requesting confidential unpublished pilot results.
- [ ] Identify named budget owner, procurement route and recurring post-pilot use.
- [ ] Compare against existing GRC, SIEM, data warehouse and API monitoring tools; close if they already solve the workflow.
- [ ] Establish material Arbitrum shared-state requirement; do not force blockchain into a conventional evidence workflow.
- [ ] Continue D-038 in parallel with D-033; D-033 replies must not block other product discovery.
- [ ] No code or MVP until a differentiated workflow, buyer, economics, pilot path and Arbitrum fit meet the existing GO gate.

Full evidence: [research/CVM_DLT_PILOT_EVIDENCE_OPERATIONS_2026-11-27.md](research/CVM_DLT_PILOT_EVIDENCE_OPERATIONS_2026-11-27.md).


## D-039 — Brazil SBCE carbon-asset and MRV infrastructure screen (27 November 2026)

- [x] Verify SBCE Central Registry ownership/build status and Serpro's role.
- [x] Verify phased rollout: 2027 operator preparation, 2028–2029 MRV reporting, first CBE asset market from 2030.
- [x] Verify initial MRV threshold (10,000 tCO2e/year; less than 1% of CNPJs) and initial regulated sectors.
- [x] Review Law 15.042 Central Registry, escriturador and interoperability provisions.
- [x] Compare MRV and registry-integration shapes against Brazilian MRV vendors, ANP CBIO registry precedent and Gold Standard/Trovio API-first registry.
- [x] Record D-039 NO-GO for an Arbitrum product thesis; no new WATCH, no implementation.
- [ ] Reopen only on a named buyer's quantified uncovered integration failure, or independently corroborated MRV evidence burden plus material shared-state need, or published API specs showing a buyer-backed gap.
- [ ] Continue D-033 and D-038 in parallel; do not wait for replies before researching other RWA workflows.
- [ ] Do not force Arbitrum where signed records, APIs or regulated central registries suffice.

Full evidence: [research/BRAZIL_SBCE_CARBON_INFRASTRUCTURE_SCREEN_2026-11-27.md](research/BRAZIL_SBCE_CARBON_INFRASTRUCTURE_SCREEN_2026-11-27.md).


## D-040 — Precatório transfer-eligibility and token-allocation control (27 November 2026)

- [x] Read Resolução CNJ 705/2026, including Arts. 6, 19–20, 24, 35, 65 and 67.
- [x] Review Portaria Conjunta 6/2026 and CNJ cooperation with CNB, B3, CERC and Núclea on SisPreq/Central National integration.
- [x] Verify the CNJ public dashboard's aggregate stock and distinguish it from addressable/assignable supply.
- [x] Map current providers: JURISCAN, JUDIT, Preks, Adianta Jus and Mercado Bitcoin; document existing coverage and overlap.
- [x] Formulate a narrow exploratory hypothesis: eligibility + legal transfer workflow + fraction/token allocation reconciliation API.
- [x] Send transparent discovery email to Preks (message 1a21c65b7af1fd8a) and Adianta Jus (message 1a21c65c1cc127d5); no replies yet.
- [ ] Obtain two independent operator workflow accounts, including current exception/manual work and the effect of Resolução 705.
- [ ] Establish whether tokenised structures represent direct assignments, fund shares or investment contracts; do not assume token holders directly own the underlying claim.
- [ ] Identify the budget owner and any repeatable gap not covered by CNJ/SisPreq, authorised registrars, JURISCAN/JUDIT or operator systems.
- [ ] Determine whether any onchain supply-cap function adds value beyond a signed API and official registry; no Arbitrum requirement established.
- [ ] Monitor the CNJ/BCB joint activation date, Central National deployment, transitional arrangements and authorisation of the first registry entity.
- [ ] Keep D-040 exploratory only until buyer evidence; no candidate/WATCH/GO or implementation.

Full evidence: [research/PRECATORIOS_TRANSFER_COMPLIANCE_AND_TOKENIZATION_2026-11-27.md](research/PRECATORIOS_TRANSFER_COMPLIANCE_AND_TOKENIZATION_2026-11-27.md).


## D-041 — Brazil duplicata escritural operational-gap screen (27 November 2026)

- [x] Review BCB Resolução 339/2023, Resolução 540/2025, IN BCB 775/2026 and Comunicado 45.562/2026.
- [x] Verify BCB assisted-production start and B3's current phased rollout/migration timeline.
- [x] Review V360's operational risk mapping; record that it is one case, not a statistical market study.
- [x] Review market adoption report (233 issuer establishments as of 8 Nov 2026); do not treat as TAM.
- [x] Map direct competition: V360, Monkey, Núclea and B3.
- [x] Record NO-GO as an Arbitrum product thesis; no new WATCH or implementation.
- [ ] Reopen only on a named buyer's quantified uncovered exception class and budget owner.
- [ ] If reopened, test conventional API/SaaS first; require separate evidence for Arbitrum.
- [ ] Keep pre-existing contract migration/tombamento as a question, not a candidate, unless buyer evidence establishes recurring unmet demand.

Full evidence: [research/BRAZIL_DUPLICATA_ESCRITURAL_OPERATIONAL_GAP_SCREEN_2026-11-27.md](research/BRAZIL_DUPLICATA_ESCRITURAL_OPERATIONAL_GAP_SCREEN_2026-11-27.md).


## D-042 — Brazil CPR agricultural-collateral infrastructure screen (27 November 2026)

- [x] Verify B3 CPR inter-registry uniqueness/interop system and launch date.
- [x] Review B3 CPR Guarantee capabilities: Master CPR, collateral splitting, API, lifecycle.
- [x] Review BBM digital CPR issuance and registry integration.
- [x] Record historical OECD market evidence without treating it as TAM.
- [x] Record NO-GO as an Arbitrum thesis; no new WATCH.
- [ ] Reopen only on a named buyer's quantified uncovered collateral workflow and a material reason existing registrar APIs are insufficient.

Full evidence: [research/BRAZIL_CPR_AGRICULTURAL_COLLATERAL_SCREEN_2026-11-27.md](research/BRAZIL_CPR_AGRICULTURAL_COLLATERAL_SCREEN_2026-11-27.md).


## D-043 — Brazil warehouse receipts and physical inventory collateral (27 November 2026)

- [x] Review Brazilian CDA/WA legal structure and central-depositary requirement.
- [x] Distinguish Conab's warehouse registration code from the CDA financial instrument.
- [x] Review Conab/SICARM warehouse registration and in-person inspection process.
- [x] Map direct/adjacent providers: B3, Bureau Veritas, Somar Agro and INTEGRO.
- [x] Compare local Brazil workflow against the broader D-029 cross-border warehouse-receipt/lien-conflict problem.
- [x] Record NO-GO for standalone Brazil registry, warehouse directory, generic inventory/collateral dashboard or Arbitrum ledger; no new WATCH.
- [x] Superseded by D-044: D-029 is closed NO-GO; do not continue validation of CollateralLink absent the explicit reopen evidence in DECISIONS.md.
- [ ] Reopen a Brazil-specific angle only on a named buyer's quantified gap beyond B3/authorised depositaries, Conab/SICARM and specialist monitoring providers.
- [ ] Do not force Arbitrum where signed inspection attestations, APIs and conventional audit trails suffice.

Full evidence: [research/BRAZIL_WAREHOUSE_RECEIPTS_AND_INVENTORY_COLLATERAL_SCREEN_2026-11-27.md](research/BRAZIL_WAREHOUSE_RECEIPTS_AND_INVENTORY_COLLATERAL_SCREEN_2026-11-27.md).


## D-045 — Comparative RWA hypothesis scorecard (27 November 2026)

- [x] Compare D-033 collateral realisability, D-038 CVM pilot evidence operations and D-040 precatório transfer/allocation control.
- [x] Score problem urgency, buyer/budget path, competitive whitespace, recurring commercial potential, Arbitrum fit and pilot feasibility.
- [x] Record D-040 as the leading discovery lead only; no candidate/WATCH/GO and no implementation.
- [x] Check current replies: Adianta Jus automated acknowledgement only (protocol 44); no Preks reply. No customer validation yet.
- [ ] Track any substantive reply and route it to an operations/legal/technology owner.
- [ ] Obtain one redacted operator workflow and quantify the exception between official legal/registry state and internal token/fund-unit allocation.
- [ ] Verify CNJ/SisPreq/Central National transition/API coverage and whether existing vendors already solve the exception.
- [ ] Establish budget owner, recurring burden and bounded pilot willingness; kill if existing APIs/legal review suffice.
- [ ] Prove a material shared-state requirement before considering Arbitrum; otherwise do not force blockchain.

Full evidence: [research/RWA_HYPOTHESIS_COMPARATIVE_SCORECARD_2026-11-27.md](research/RWA_HYPOTHESIS_COMPARATIVE_SCORECARD_2026-11-27.md).


### D-040 implementation recheck — 27 November 2026

- [x] Recheck official Resolução CNJ 705/2026 Art. 35 and Art. 65: Central Nacional is mandated, but exclusive operation awaits a joint CNJ/BCB activation act after deployment and authorisation of at least one registry entity.
- [x] Verify CNJ's cooperation partners for SisPreq development: CNB/CF, B3, CERC and Núclea.
- [x] Recheck outreach: Preks has not replied; Adianta Jus automated receipt only (protocol 44); no substantive operator validation.
- [ ] Monitor publication of the joint CNJ/BCB activation act, technical specifications, transitional solution and first authorised registry entity.
- [ ] Ask any operator respondent to distinguish temporary transition exceptions from recurring post-activation workflow; do not build a migration-only product.
- [ ] Keep D-040 exploratory only. Re-score or kill if official Central National/registrar APIs cover the exception or if no recurring budgeted burden exists.


### D-040 boundary decision — 27 November 2026

- [x] Inspect Preks FIDC SaaS public workflow and compare it with the proposed D-040 transfer/diligence/assignment product.
- [x] Review Portaria Conjunta CNJ/BCB 6/2026 mandate for event/status model, audit logs, reconciliation, discharge, duplicate prevention and interoperability.
- [x] Record that generic transfer eligibility, diligence, registry mirror and blockchain assignment overlap existing Preks offering and emerging official infrastructure; do not build.
- [ ] Optional bounded discovery only: test downstream partial-receipt allocation across underlying precatórios to FIDC quotas or contractual token/sub-cession holders with a fund manager/administrator/servicer.
- [ ] Require a current redacted example, exception frequency, manual hours, financial/control impact, named budget owner and paid-pilot path.
- [ ] Kill the downstream question if administrator/custodian/servicer accounting already handles it; do not create a product merely because the workflow exists.
- [ ] No Arbitrum until independent parties demonstrate a shared-state requirement beyond signed APIs and conventional audit records.



## D-040 adjacent validation — partial-receipt allocation (27 Nov 2026)

- [x] Identify three relevant operator interview leads: Oliveira Trust, Hemera DTVM and Monetiza Investimentos; verify public fund/operator relationships and contact channels.
- [x] Prepare separate Brazilian Portuguese discovery email drafts; no outreach sent.
- [ ] Request 20-minute operations interviews with Oliveira Trust (NACIONAL 2 FIDC), Hemera DTVM (Homma Prec administrator/custodian), and Monetiza Investimentos (Homma Prec manager); drafts and public contact channels are in [the buyer-discovery report](research/D040_PARTIAL_RECEIPT_OPERATIONS_BUYER_DISCOVERY_2026-11-27.md). No outreach has been sent; obtain explicit approval before sending.
- [ ] Establish the system of record and process for partial receipts, corrections/reversals, fee/attorney splits, discharge, cash allocation and quota amortisation.
- [ ] Obtain a redacted workflow example and quantify exception frequency/month, manual hours, delays and financial/control impact.
- [ ] Identify the budget owner and whether a paid, read-only pilot is possible.
- [ ] Close this question if existing administrator/servicer/fund-accounting systems already solve it without material recurring manual exceptions. Do not create a candidate or implement absent evidence.
- [ ] Do not force Arbitrum; establish a material shared-state requirement independently or default to conventional APIs/accounting integration.


## D-047 — Brazil critical-mineral traceability and low-carbon certification screen (28 November 2026)

- [x] Review Lei 15.506/2026, Article 44 traceability requirements, private operator accreditation, segregation of collection/verification/audit/certification, and technology-neutral DLT clause.
- [x] Review the 27-mineral priority list and low-carbon mineral certificate framework.
- [x] Map direct/adjacent traceability vendors, including Minespider, MineHub, Circulor, OPTEL, Everledger, Peer Ledger and RCS Global/Better Mining.
- [x] Verify Minespider's mineral passport, custody, API and pricing offer and its prior Brazilian Minery partnership.
- [x] Review OECD evidence that lithium traceability uptake depends on downstream demand or price premiums.
- [x] Record NO-GO for generic mineral traceability/passports/custody ledger on Arbitrum; no product selected and no implementation.
- [ ] Reopen only if a named Brazilian processor/exporter/accredited operator supplies a redacted recurring reconciliation exception beyond existing vendors and future government interfaces, quantifies cost, names budget owner and agrees to a bounded paid pilot.
- [ ] Do not contact new organisations or build without explicit user authorization; do not assume Arbitrum is required.

Full evidence: [research/D047_BRAZIL_CRITICAL_MINERAL_TRACEABILITY_SCREEN_2026-11-28.md](research/D047_BRAZIL_CRITICAL_MINERAL_TRACEABILITY_SCREEN_2026-11-28.md).


## D-048 — Brazil renewable curtailment compensation screen (28 November 2026)

- [x] Read Law 15.269/2025 Art. 1-B and identify eligible event types, historic window, litigation waiver and calculation path.
- [x] Verify MME's eligibility-list update and distinguish eligibility from payable compensation.
- [x] Verify CCEE adapted rules/procedures and its role in the centralized workflow.
- [x] Check whether the law establishes assignment/tokenization of compensation rights; no such basis established in reviewed sources.
- [x] Record NO-GO for tokenized compensation claims, receivables pool, registry or Arbitrum settlement; no buyer evidence or recurring workflow established.
- [ ] Reopen only on a named generator/lender's legally assignable receivable and quantified recurring financing/reconciliation problem, plus pilot willingness and material Arbitrum need.

Full evidence: [research/D048_BRAZIL_CURTAILMENT_COMPENSATION_SCREEN_2026-11-28.md](research/D048_BRAZIL_CURTAILMENT_COMPENSATION_SCREEN_2026-11-28.md).


## D-049 — Brazil bilateral electricity-trading collateral workflow (28 November 2026)

- [x] Verify market-stress and trader-default signals from Reuters 2026 reporting.
- [x] Separate bilateral-contract counterparty risk from CCEE centralized short-term settlement; do not conflate FGV's 18.7% unsettled CCEE amount with bilateral defaults.
- [x] Map local substitutes (Thunders Trading, GRisk, Navarrah) and global energy credit/collateral platforms (Brady, MCG).
- [x] Define a narrow exploratory question: recurring bilateral margin/collateral-call, substitution, dispute or release exceptions beyond existing ETRM/credit-risk tools.
- [ ] Obtain two independent trader/generator operator examples with quantified recurrence, exposure and manual cost.
- [ ] Identify budget owner and paid-pilot willingness; determine whether both counterparties would accept a neutral shared workflow.
- [ ] Obtain legal analysis of enforceable collateral/escrow and insolvency treatment before considering tokenised collateral.
- [ ] Prove Arbitrum shared-state/programmable-settlement necessity over APIs, bank escrow and existing tools; otherwise close.
- [ ] No outreach, product selection or implementation authorized.

Full evidence: [research/D049_BRAZIL_BILATERAL_ENERGY_COLLATERAL_WORKFLOW_2026-11-28.md](research/D049_BRAZIL_BILATERAL_ENERGY_COLLATERAL_WORKFLOW_2026-11-28.md).


## D-050 — Brazil operational-workflow screen (28 November 2026)

- [x] Screen container demurrage/detention dispute workflow and ANTAQ conciliation evidence.
- [x] Map direct competitors: ComexIA/ElloX DetentionZero + DisputAI, e.Mix DemurrageNet and carrier dispute portals.
- [x] Screen hospital/health-plan glosa workflow using Anahp 2025 metrics.
- [x] Map Bionexo, Skedia and GlosaAI/MedOps coverage.
- [x] Screen electronic duplicata rollout, authorised infrastructure owners and ERP/receivables integrators.
- [x] Record NO-GO for generic products in all three tracks; no Arbitrum requirement established.
- [ ] Continue discovery in other sectors/geographies; require a specific uncovered recurring workflow, named budget owner, quantified impact and material shared-state advantage before promoting any lead.
- [ ] Do not contact new organisations or implement without explicit authorization.

Full evidence: [research/D050_BRAZIL_OPERATIONAL_WORKFLOW_SCREEN_2026-11-28.md](research/D050_BRAZIL_OPERATIONAL_WORKFLOW_SCREEN_2026-11-28.md).


## D-051 — Cross-border payment exceptions and eBL interoperability (28 November 2026)

- [x] Review Mastercard/FXC 2026 evidence for SME cross-border payment exceptions; preserve qualitative-panel caveat.
- [x] Map SWIFT GPI/GPI for Corporates, investigation APIs, Visa B2B Connect, Mastercard Move and regional API providers.
- [x] Review FIT Alliance 2026 eBL survey and bank adoption figures.
- [x] Verify DCSA PINT API, MSPIA/Standard Annex and Control Tracking Registry as existing interoperability solution.
- [x] Verify five eBL platforms' DCSA Annex v2 adoption and IGP&I approval.
- [x] Record NO-GO for generic Arbitrum payment tracking/reconciliation and parallel eBL registry/control layer.
- [ ] Continue discovery outside payment tracking and eBL; prioritise legally meaningful multi-party asset/collateral/obligation workflows with demonstrable uncovered exceptions, named budget owners and material Arbitrum fit.
- [ ] No outreach or implementation without explicit authorization.

Full evidence: [research/D051_CROSS_BORDER_PAYMENTS_AND_EBL_INTEROPERABILITY_2026-11-28.md](research/D051_CROSS_BORDER_PAYMENTS_AND_EBL_INTEROPERABILITY_2026-11-28.md).


## D-052 — Private-credit collateral integrity and double-pledge prevention (28 November 2026)

- [x] Review MFS administration and distinguish creditor allegations from adjudicated facts.
- [x] Review EBA private-credit risk evidence and OCC ABL monitoring principles.
- [x] Map direct competitors: Setpoint PledgeCheck, Credibur Verification Agent, Cascade Debt, Validis and UMFR.
- [x] Review warehouse-receipt duplicate-financing risk and physical-verification limitations.
- [x] Record NO-GO for generic private-credit collateral monitoring, borrowing-base, loan-tape reconciliation, double-pledge detection and public collateral registry on Arbitrum.
- [x] Preserve D-029 and D-043 NO-GO decisions; do not reopen without the explicit buyer/legal evidence listed in D-052.
- [ ] Continue discovery outside already crowded collateral-verification software; require named budget owner, uncovered workflow, paid pilot and material Arbitrum advantage.

Full evidence: [research/D052_PRIVATE_CREDIT_COLLATERAL_INTEGRITY_SCREEN_2026-11-28.md](research/D052_PRIVATE_CREDIT_COLLATERAL_INTEGRITY_SCREEN_2026-11-28.md).


## D-053 — Cross-sector RWA workflow screen (28 November 2026)

- [x] Screen commodity trade-finance buyer confirmation and genuine-trade verification; map TFR/SGTraDex, Vabble, Pilon and Commerzbank coverage.
- [x] Screen reinsurance bordereaux/cash reconciliation; map Korra, Brisc, DICEUS and MDS Brasil/IBM/CXP evidence.
- [x] Screen infrastructure milestone certification and project-finance cash waterfalls; review Brazil Plataforma +Brasil.
- [x] Screen private-credit secondary transfers and servicing; map Percent/PCTX, FIS, ClearPar, Citco, Debtdomain, WSO and LoanStreet/Entrilia.
- [x] Record NO-GO for generic Arbitrum product shapes in all four directions; no material chain necessity established.
- [ ] Continue discovery outside already crowded generic tokenisation, payment tracking, trade-document, collateral verification and private-credit servicing categories; seek a named recurring workflow and budget owner.
- [ ] No outreach or implementation without explicit authorization.

Full evidence: [research/D053_CROSS_SECTOR_RWA_WORKFLOW_SCREEN_2026-11-28.md](research/D053_CROSS_SECTOR_RWA_WORKFLOW_SCREEN_2026-11-28.md).


## D-054–D-058 — New RWA workflow screen (28 November 2026)

- [x] Screen EU carbon-farming reversal liability and buffer/insurance operations; map CRCF registry and insurer ecosystem.
- [x] Screen UK North Sea DSA annual security calculation, approvals, objections, expert determination and collateral.
- [x] Screen maritime EU ETS reimbursement; map OceanScore/Data Ocean/BIMCO coverage.
- [x] Screen EU Battery Passport lifecycle and registry proof exchange; map Commission API and vendor coverage.
- [x] Screen US mine reclamation assurance; map GAO evidence, MineralsMind, Costmine, SITEK and surety tools.
- [x] Record D-054/D-055 as exploratory leads only; D-056/D-057/D-058 NO-GO for generic Arbitrum products.
- [ ] Continue desk research on D-055 portfolio scale, operator systems, trustee data exchange and repeatability before considering any product gate.
- [ ] Continue searching for a high-value multi-party obligation where shared state/execution is necessary. No outreach or implementation without explicit authorization.

Full evidence: [research/D054_D058_NEW_RWA_WORKFLOW_SCREEN_2026-11-28.md](research/D054_D058_NEW_RWA_WORKFLOW_SCREEN_2026-11-28.md).


## D-059 — UK offshore CCUS decommissioning fund governance (28 November 2026)

- [x] Review official SI 2026/632, Energy Act 2023 s.92 and parliamentary scrutiny of the new funded decommissioning regime.
- [x] Map statutory roles, fund estimate requirements, shared-cost allocation, contingency, monthly contributions, investment strategy, drawdown controls and reporting.
- [x] Verify Track 1 project context and government expectation that first funds are established nearer commercial operation from 2028.
- [x] Assess likely buyers, substitutes and Arbitrum/legal fit.
- [x] Record exploratory regulatory lead only; NO-GO for generic Arbitrum product.
- [ ] Determine via further desk research whether fund holder/administrator appointments and project procurement have already selected incumbent systems.
- [ ] Seek repeated manual exceptions and a budget owner only if public evidence reveals a credible gap; no outreach without explicit approval.
- [ ] Require a material shared-state/execution requirement before any Arbitrum GO; otherwise reject.

Full evidence: [research/D059_UK_OFFSHORE_CCUS_DECOMMISSIONING_FUND_GOVERNANCE_2026-11-28.md](research/D059_UK_OFFSHORE_CCUS_DECOMMISSIONING_FUND_GOVERNANCE_2026-11-28.md).


## D-060–D-061 — Carbon registry interoperability and EU electricity capacity (28 November 2026)

- [x] Review UNFCCC Article 6 registry roadmap and November 2026 Article 6.2 soft launch.
- [x] Review Article 6 interoperability guidance, Australian CER registry trial and I-REC(E) API governance.
- [x] Map JAO Single Allocation Platform, TSO roles, auction/settlement/collateral and transfer rules.
- [x] Record NO-GO for generic Article 6 registry/bridge and EU capacity-rights ledger/marketplace.
- [ ] Continue searching for a recurring downstream exception not already owned by a registry, regulated platform, bank or operator; require named budget owner and material Arbitrum execution advantage.
- [ ] No outreach or implementation without explicit authorization.

Full evidence: [research/D060_D061_CARBON_REGISTRY_AND_EU_CAPACITY_SCREEN_2026-11-28.md](research/D060_D061_CARBON_REGISTRY_AND_EU_CAPACITY_SCREEN_2026-11-28.md).


## D-062–D-063 — PPA settlement and inter-insurer subrogation (28 November 2026)

- [x] Review EU PPA risk allocation, negative-price clauses and current PPA market platforms.
- [x] Review CFEX enterprise and IPP case studies for contract modelling, meter-data recalculation, settlement and invoice reconciliation.
- [x] Review inter-insurer subrogation, Arbitration Forums scope and bilateral portal automation.
- [x] Record NO-GO for generic Arbitrum PPA settlement and insurer subrogation products.
- [ ] Continue searching for a repeated exception outside incumbent platforms with a named budget owner and legally meaningful shared execution need.
- [ ] No outreach or implementation without explicit authorization.

Full evidence: [research/D062_D063_PPA_SETTLEMENT_AND_INSURER_SUBROGATION_SCREEN_2026-11-28.md](research/D062_D063_PPA_SETTLEMENT_AND_INSURER_SUBROGATION_SCREEN_2026-11-28.md).


## D-064–D-065 — carbon reversal and marine bunker disputes (28 November 2026)

- [x] Screen EU carbon-removal reversal liability, buffer pools, insurers and a recent Verra durability-pilot policy placement.
- [x] Compare carbon-removal claims against scheme-controlled registries, insurance contracts and conventional legal remedies; reject generic onchain permanence/insurance infrastructure.
- [x] Screen marine bunker quantity/quality claims, Rotterdam/Antwerp MFM requirements and the boundary of port-authority involvement.
- [x] Map BSI/ADP Clear/Lloyd's Register, Nereus, BunkerGrid and GlobalBQS as direct or adjacent workflow substitutes.
- [x] Reject generic bunker evidence ledger, BDN registry, claims marketplace and onchain dispute settlement.
- [ ] Reopen either screen only on named buyer primary evidence of a recurring uncovered workflow, quantified impact, budget owner, and material contractual need for shared Arbitrum state.
- [x] Preserve canonical status: no product selected, no WATCH, no GO, no implementation authorized.

Full evidence: [D-064–D-065 report](research/D064_D065_CARBON_REVERSAL_AND_MARINE_BUNKER_DISPUTES_SCREEN_2026-11-28.md).


## D-066 — aircraft engine lease-return and transition workflow (28 November 2026)

- [x] Establish the recurring pain: missing/inconsistent technical records, LLP evidence, open items and lease-return delays.
- [x] Review IATA engine-record checklist and lease-return guidance.
- [x] Map direct platforms: TRecs (MTU MLS investment and deployment), OLEN, GE Aerospace ATS/RMS; map FLYdocs, AerData/STREAM and specialist records/transition providers.
- [x] Verify that the apparent workflow is already commercialized; reject generic engine passport, transition ledger, reserve token or onchain acceptance.
- [ ] Reopen only on a named lessor/operator's redacted cross-platform exception with recurring quantified impact, budget owner, pilot willingness and legally necessary shared state.
- [x] Preserve canonical status: no product selected, no WATCH, no GO, no implementation authorized.

Full evidence: [D-066 report](research/D066_AIRCRAFT_ENGINE_LEASE_RETURN_AND_TRANSITION_WORKFLOWS_2026-11-28.md).

## D-067 — General average security collection and adjustment (28 November 2026)

- [x] Map GA security, cargo-release and later adjustment workflow using CMI guidance and York-Antwerp Rules.
- [x] Verify specialist incumbent portals/technology at RHL and Charles Taylor; review carrier and marine-claims substitutes.
- [x] Assess buyer, recurring economics, legal custody boundary and Arbitrum shared-state necessity.
- [x] Record NO-GO for generic Arbitrum GA portal, registry, tokenized guarantee/deposit or settlement product.
- [ ] Continue discovery outside workflows already covered by appointed specialists and authoritative contractual/banking systems; require named buyer evidence and material chain advantage.
- [ ] No outreach or implementation without explicit authorization.

Full evidence: [research/D067_GENERAL_AVERAGE_SECURITY_COLLECTION_AND_ADJUSTMENT_2026-11-28.md](research/D067_GENERAL_AVERAGE_SECURITY_COLLECTION_AND_ADJUSTMENT_2026-11-28.md).



## Archived research tasks — D-068–D-071 cross-sector synthesis (29 November 2026; D-071 closed by D-081)

- [x] Complete buyer-first dMRV screen across developers, providers, registry access and Arbitrum necessity; record D-068 NO-GO.
- [x] Complete bounded CBAM compliance software screen; record D-069 NO-GO as an Arbitrum thesis.
- [x] Recheck energy-flexibility measurement/reconciliation against Piclo, NODES, Sympower and adjacent providers; record D-070 NO-GO for a generic Arbitrum layer.
- [x] Review AI-agent security, agent payment protocols and cross-organization accountability signals; record D-071 WATCH only.
- [ ] For D-071, identify one real inter-company agent transaction and the party bearing measurable loss/investigation cost when authority, scope or completion is disputed.
- [ ] Identify the economic buyer, current system/workaround, recurring frequency, measurable cost and budget source; do not infer WTP from surveys or vendor marketing.
- [ ] Recheck AP2, x402, machine-payment protocols, agent identity/security vendors and the cited IETF draft before claiming a gap.
- [ ] Prove whether any required shared state/action materially needs Arbitrum rather than signed messages, APIs, conventional databases or existing payment rails.
- [ ] No outreach, code, dependencies, tests, CI, infrastructure or implementation without explicit authorization and a separate GO.

Full synthesis and limitations: [research/D068_D071_LATEST_RESEARCH_SYNTHESIS_2026-11-29.md](research/D068_D071_LATEST_RESEARCH_SYNTHESIS_2026-11-29.md).

## Latest recovered research — 29 November 2026

- [x] Recover additional prior ChatGPT research threads omitted from the earlier D-068–D-071 synthesis.
- [x] Record the recovered D-072 RainShield WATCH as historical; D-080 subsequently closed it NO-GO after source-level competitor, Pix and legal review.
- [x] Record D-073 reinsurance collateral coordination: NO-GO due to bank/trust/custody/platform coverage and legal/operational limits of Arbitrum.
- [x] Record D-074 Conditional B2B Stablecoin Treasury: 68/100 research lead only; narrow importer–supplier–logistics verifier–financier conditional-release scenario.
- [x] Record D-075 Evidence-Bound Trade Settlement: 66/100 WATCH only; contract/eBL/title/inspection/partial-payment/dispute evidence linked to regulated execution.
- [ ] D-075 final validation only: identify a specific payer and budget owner, recurring real transactions and redacted exceptions, accountable verifier, regulated payment/escrow partner, applicable jurisdiction and legal treatment, and prove a material Arbitrum advantage over APIs/signed attestations/conventional escrow.
- [ ] If the D-075 validation gate fails, record NO-GO and stop this candidate. Do not restart broad market scanning.
- [ ] Recover AshnaAI export and original source URLs/underlying source excerpts to complete source-level audit. No credentials or private login are requested.
- No outreach without explicit user permission. No implementation without separate GO.

Full recovered findings and evidence boundaries: [research/RECOVERED_CHAT_RESEARCH_D072_D075_2026-11-29.md](research/RECOVERED_CHAT_RESEARCH_D072_D075_2026-11-29.md).


## D-080 — RainShield red-team follow-up (29 November 2026)

- [x] Verify FGV Agro PSR parametric-insurance figures and read the report's stated adoption barriers.
- [x] Check whether index-triggered automatic payout is genuinely novel; map Etherisc's blockchain-native insurance framework/crop-protection history and Arbol's agricultural parametric product.
- [x] Compare the proposed BRL farmer payout advantage against Banco Central Pix instant 24/7 settlement.
- [x] Review Brazil Law 15.040/2024 Arts. 2, 75–76 for insurer authority and claims-settlement boundary.
- [x] Reject RainShield as selected product / generic Arbitrum parametric settlement rail; preserve multi-beneficiary split settlement only as an unvalidated exploratory lead (not WATCH).
- [ ] Do not reopen without the buyer, workflow, cost, pilot, legal and material Arbitrum evidence specified in D-080.
- [ ] No outreach or implementation without explicit authorization.

Full evidence: [research/D080_RAINSHIELD_RED_TEAM_AND_PARAMETRIC_PAYOUT_RAIL_NO_GO_2026-11-29.md](research/D080_RAINSHIELD_RED_TEAM_AND_PARAMETRIC_PAYOUT_RAIL_NO_GO_2026-11-29.md).
