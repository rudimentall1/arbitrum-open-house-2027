## D-089 — Select PortaMargin as the sole hackathon build candidate (29 November 2026)

- **Status:** Accepted; hackathon candidate GO.
- **Decision:** Select PortaMargin — Default-Day Client Portability Network — as the sole Arbitrum Open House São Paulo 2027 hackathon build candidate.
- **Product boundary:** Pre-default portability readiness and independent cross-party drill evidence for CCP clearing-member default scenarios. Not a CCP replacement, collateral optimizer, custody product, token marketplace or legal-process replacement.
- **Hackathon status:** GO for product selection and MVP design.
- **Commercial status:** WATCH; no buyer interviews, WTP, pilot or validated market gap are established by this decision.
- **Production status:** NOT AUTHORIZED.
- **Implementation authorization:** This decision authorizes the focused architecture/data-model/threat-model/screen-flow/demo-script phase only. Coding and deployment require a separate explicit GO.
- **Arbitrum role:** Shared state machine and evidence/event layer for package commitments, role-gated approvals, deadlines, state transitions and exceptions; sensitive positions and documents remain offchain.
- **Demo:** Synthetic data; successful porting path, missing/stale evidence block, unauthorized actor rejection, package hash/version mismatch, and deadline/exception outcome.
- **Evidence boundary:** CME/Eurex timing claims, event terms and competitor gap are user-provided research claims and must be checked against primary sources before public use. No legal or production effectiveness is implied.
- **Constraints:** No outreach, paid services, mainnet deployment, real assets or real-fund handling without explicit permission.
- **Rationale:** Strong hackathon demonstration and institutional risk/collateral relevance while keeping a narrow, buildable workflow; commercial whitespace remains a hypothesis.
- See [D-089 report](research/D089_PORTAMARGIN_HACKATHON_BUILD_CANDIDATE_2026-11-29.md).

---

## D-088 — Buildathon-first execution reset (29 November 2026)

- **Status:** Accepted as the current operating mode.
- **Decision:** Prioritize a credible, working Arbitrum-native hackathon MVP and submission over further open-ended market research. Full PMF proof is not required before building a hackathon prototype.
- **Rationale:** The prior workflow over-weighted buyer/PMF proof and repeated NO-GO decisions without producing a working artifact. That process was poorly matched to the user's explicit goal of competing for Open House prize money.
- **Execution:** Review at most three existing directions/assets; choose provisionally using Arbitrum fit, demo clarity, differentiation and delivery feasibility; build an end-to-end vertical slice; prepare the demo and submission in parallel. Do not reopen the selection without material new evidence or a concrete blocker.
- **Constraints:** No paid services, outreach, mainnet deployment, real-fund handling or spending without explicit permission. Keep factual claims about customers, adoption and revenue separate from prototype evidence.
- **Existing exclusions:** D-004 remains in force: Verigate is excluded unless the user explicitly reopens it. D-088 does not silently reverse that user decision.
- **State:** Product not yet selected; implementation not started. See [D-088 report](research/D088_BUILDATHON_FIRST_EXECUTION_RESET_2026-11-29.md).

---

# Decisions

## D-001 — Evidence-first project scaffold

- **Status:** Accepted
- **Decision:** Keep this repository as the source of truth for buildathon preparation, research evidence, technical decisions, and implementation.
- **Rationale:** Avoid losing research context and avoid committing to an idea before demand and feasibility are demonstrated.
- **Consequences:** Research claims must carry sources and confidence; rejected ideas should retain concise reasons; code and related documentation ship in the same commit.

## D-002 — Minimal Node.js baseline

- **Status:** Accepted
- **Decision:** Use Node.js ES modules and the built-in test runner initially, with no runtime dependencies.
- **Rationale:** Keep the scaffold easy to run and maintain. Add dependencies only when a concrete requirement justifies them.

## D-003 — No GO concept until buyer evidence exists

- **Status:** Accepted
- **Decision:** Do not start a buildathon implementation based only on ecosystem fit, technical novelty, previous hackathon winners, or an internally generated score.
- **Rationale:** Previous searches produced plausible ideas but no sufficiently verified buyer demand. This caused repeated analysis without a decision-quality outcome.
- **Consequences:** The next research step is issue-driven discovery from primary reports, followed by direct validation of a narrow workflow with potential buyers. See `TASKS.md`.

## D-004 — Explicitly exclude Verigate from the Buildathon

- **Status:** Accepted at user's explicit direction
- **Decision:** Verigate is removed from the candidate pool. Do not propose it, revive it, repackage it, or spend further Buildathon research time on it.
- **Rationale:** The user has decided to stop pursuing it after a year without a hackathon win.
- **Consequences:** It is not an active candidate or fallback option.

## D-005 — Previously explored directions are closed

- **Status:** Accepted
- **Decision:** Do not repeat broad exploration of GuardRail Wallet, VeriPay/agent escrow, Stylus zkTLS verifier, generic LatAm payment/split flows, retail DCA/Smart Guard, generic AI CFO, or generic tokenized-stock dashboards.
- **Rationale:** These directions were already assessed and found to have weak differentiation, crowded competition, high execution/CAC/regulatory risk, or no buyer validation. See `RESEARCH_LOG.md`.
- **Reopen only if:** New primary evidence or a materially changed market/technical condition directly addresses the recorded rejection reason.

## D-006 — RWA Servicing Copilot is not an active candidate

- **Status:** Superseded by the user's 26 November 2026 research summary
- **Decision:** Retain the earlier repository proposal as historical research only. It is not the current leading hypothesis and must not displace the user's explicit next step: issue-driven discovery from primary GitHub reports.
- **Rationale:** The latest user-approved summary does not select RWA Servicing Copilot and explicitly directs the next stage toward recurring real problems in GitHub Issues/Discussions across Arbitrum/Nitro/Orbit and relevant protocols.
- **Consequences:** Do not conduct buyer validation or implementation planning for this proposal unless the user explicitly reopens it and new primary evidence supports it.

## D-007 — Issue-driven discovery method (superseded)

- **Status:** Superseded by D-026 and D-034
- **Decision:** This was the active research method for the November 2026 technical-discovery phase. It is no longer the current method.
- **Rationale:** The capped issue-driven candidate set was closed NO-GO by D-026. The user subsequently prioritized RWA and authorized separately framed market/problem research.
- **Consequences:** Preserve the issue research as historical evidence. The active task is RWA-focused buyer validation under D-034, not continued Nitro/SDK/Morpho issue mining.

## D-008 — Preserve the then-current candidate statuses (superseded)

- **Status:** Superseded by D-026 and D-034
- **Decision:** At the time, GapGuard was WATCH only, rejected directions remained closed, Verigate was excluded, and product selection was undecided. This is a historical status, not a current WATCH.
- **Rationale:** D-026 closed the prior issue-driven candidate set. D-034 establishes D-029 as the only current WATCH and records the RWA priority.

## D-009 — Do not pursue generic RPC monitoring or provider rankings

- **Status:** Accepted based on first-pass competitor review
- **Decision:** Do not turn the current RPC issues into a generic RPC health dashboard, provider ranking, or latency benchmark product.
- **Rationale:** Official Arbitrum monitoring scripts already cover chain/node liveness and protocol-specific alerts. Goldsky publicly compares providers on Arbitrum One and Robinhood Chain, including latency, errors, bad data, block lag, and traces. Other adjacent RPC benchmark products exist.
- **Reopen only if:** Primary operator evidence identifies a specific unserved Orbit/self-hosted/archive-node workflow beyond these products and confirms a reachable buyer.


## D-010 — Keep Nitro false-ready as a problem lead, not a product candidate

- **Status:** Accepted for current research phase
- **Decision:** Keep Nitro #4733 as the strongest current problem lead, but do not promote it to a product candidate or GO concept without independent operator confirmation and buyer evidence.
- **Rationale:** The report describes a severe quantified outage and the current `SyncMonitor` source is consistent with its warm-database false-ready mechanism. However, the issue has one reporting operator, zero comments, and no independent matching report was found in the follow-up search. Historical fixes #3180 and #3538 do not appear to close this edge case.
- **Consequences:** Continue targeted validation of recurrence, topology, cost, and buyer. Prefer an upstream Nitro correctness fix if that fully resolves the issue; do not build a generic monitoring product.

## D-011 — Do not productize isolated Orbit archive-node bugs

- **Status:** Accepted for current research phase
- **Decision:** Treat Nitro #4736, #4766, and #4785 as separate technical leads to monitor for upstream resolution, not as a unified archive-node reliability product.
- **Rationale:** The trace race in #4736 appears fixed upstream and present in Nitro v3.12.1; the log-range cap and archive capability metadata fixes have open upstream PRs; feed reconnect behavior has an open Nitro PR. Independent evidence is limited and no buyer or willingness to pay is established.
- **Consequences:** Recheck merge/release status and current-version behavior. Reopen product exploration only if operators demonstrate a recurring, unserved workflow that persists after upstream fixes and has a reachable budget owner.

## D-012 — Keep Morpho Blue block-time mismatch as a code-level WATCH item

- **Status:** Accepted for current research phase
- **Decision:** Do not promote Morpho bots #4 into a product candidate. Keep it as a technical lead until independent operators report the same timing problem and its operational cost is measured.
- **Rationale:** Current Morpho bots main still applies fixed 2/64-block backoff to Base and Robinhood, but the same repository's block-time table records 200 ms and 100 ms respectively. Replaying the current backoff rule at the issue's 2-second polling cadence gives about 47 versus 79 attempts per 10 minutes (about 1.68x), not the issue's claimed 9x. The current Blue kernel also uses an 8-second wall-clock stuck threshold, and an existing `blocksFor()` helper is already used by another bot in the repository.
- **Consequences:** Prefer the narrow code-level fix of deriving block counts from wall-clock intent. Do not infer a market or willingness to pay from this single issue.

## D-013 — Track RPC log-range friction, but do not create a generic range-adapter product

- **Status:** Accepted for current research phase
- **Decision:** Record repeated `eth_getLogs` range-limit failures as developer friction, but do not build a generic RPC service or indexer around the current evidence.
- **Rationale:** Arbitrum SDK #609, chain SDK #642, and Nitro #4736 contain reports from distinct contexts; the Nitro thread also has a second account reporting range refusal on the same chain endpoint. The direct remedies are adaptive client-side range splitting, SDK fixes, configurable server-side limits, or existing indexing services. No buyer, paid workflow, or unmet requirement beyond these remedies has been demonstrated. OffchainLabs/go-ethereum #668 remains open and unmerged.
- **Consequences:** Reopen only if an identifiable Orbit operator workflow remains costly or broken after the available SDK, provider, and indexing alternatives are tested.

## D-014 — Keep indexer RPC cost/reliability as WATCH; do not build a generic proxy

- **Status:** Accepted for current research phase
- **Decision:** Promote multi-chain indexer RPC cost and reliability to the strongest recurring commercial pain signal found in this pass, but do not select it as a product or start implementation.
- **Rationale:** Independent reports now span Envio, Ponder, Nuthatch, and rindexer. Ponder #2525 reports about 66,000 `eth_getLogs` calls/day on Robinhood Chain, with zero blooms in 8.7% of a 2,000-block sample; a different Ponder contributor's #2491 PR measures factory-filter log requests on Base falling from 99.3% to 80.5% and on Base Sepolia from 64.8% to 0.3%. Nuthatch and rindexer have also documented measured Arbitrum CU/request amplification, but their direct fixes shipped in their own indexers; Nuthatch's several reports are one maintainer/operator, not independent customers. Envio has merged throttle and 429 fixes and has open optimization PRs. eRPC provides request splitting, reorg-aware caching, failover, cross-validation, per-method observability, and CU budget guards. Provider-native quotas and managed indexers are further substitutes. The evidence supports a recurring technical problem, not a standalone product gap.
- **Consequences:** Keep WATCH only. Validate the remaining gap with independent Arbitrum/Orbit indexer teams and named budget owners. Do not build a generic RPC proxy, usage dashboard, or indexer replacement. Reopen only for a specific workload-aware capability not covered by eRPC, provider controls, or indexer-native fixes.

## D-015 — Keep fast-L2 event completeness as a separate correctness WATCH lead

- **Status:** Accepted for current research phase
- **Decision:** Track silent event loss near the tip on fast Orbit/L2 chains as a distinct technical problem, but do not promote it to a product candidate without independent operator reports and a buyer.
- **Rationale:** Ponder #2359 reported that a 30-block reorg window represented only about three seconds on Robinhood Chain, but current Ponder main uses a timestamp-based `reorgWindow` in seconds (default 180, max 600), so the old block-count issue is stale against current code. A commenter from HCTDIP linked a separate listener commit describing a 61-fill loss when two RPC nodes both returned empty logs for a recent block; the listener added a hard minimum safe depth of five blocks. This is a credible data-integrity lead, but only one independent linked incident on one chain was found.
- **Consequences:** Seek independent incidents where lagging replicas return empty/stale logs and indexers incorrectly advance checkpoints. Prefer provider/indexer correctness fixes if they fully close the gap. No implementation until buyer and recurrence evidence exist.


## D-016 — Keep RAILGUN/Squid event omission as a protocol-specific WATCH lead

- **Status:** Accepted for current research phase
- **Decision:** Track RAILGUN TXID omissions and downstream PPOI checkpoint divergence as a separate indexer-integrity lead, but do not promote it to a general product candidate or GO.
- **Rationale:** Railgun-Community/engine #142/#143 describe a missing Arbitrum Nullified event that caused TXID synchronization to stop and a private output to remain unspendable. A separate wallet developer reported three omitted transactions and a diverged PPOI index; the upstream data was corrected and the affected wallet recovered after a full resync. A separate Sepolia follow-up in #142 reports the same omission shape. These are meaningful integrity signals, but the Arbitrum reports are one shared incident cluster, the Sepolia follow-up is not another Arbitrum customer, and no budget owner or willingness to pay is established.
- **Consequences:** Monitor the RAILGUN Squid/PPOI reconciliation and rebuild workflow; seek independent incidents and buyer evidence. Do not build a generic RPC monitor or indexer replacement. See `research/INDEXER_INTEGRITY_AND_CHECKPOINT_FOLLOWUP_2026-11-26.md`.


## D-017 — Do not pursue generic RAILGUN liveness or PPOI proxy

- **Status:** Accepted
- **Decision:** Treat generic RAILGUN service monitoring, lag dashboards, and PPOI proxying as covered categories, not product candidates.
- **Rationale:** Anon Wallet publishes a public no-auth RAILGUN liveness API with roughly 30-second snapshots and 14-day history, covering PPOI, its own indexer, Subsquid, broadcasters, and Waku. It also documents a PPOI proxy with read caching. The proxy itself forwards proof submissions once and does not queue them; the paymaster has a separate in-memory retry path for proofs bundled with private fees. These are real existing substitutes. The API is beta and explicitly does not prove per-wallet spendability or event-level index completeness.
- **Remaining hypothesis:** Reconciliation of TXID/indexer records against canonical receipts, including detection of downstream PPOI state built from incomplete data, may be a narrower technical gap. No buyer, willingness to pay, or cross-protocol recurrence is established.
- **Consequences:** Keep RAILGUN/Squid at WATCH only. Do not build a generic liveness dashboard or PPOI proxy. See `research/INDEXER_INTEGRITY_AND_CHECKPOINT_FOLLOWUP_2026-11-26.md`.


## D-018 — Keep hosted-explorer completeness failures at WATCH; do not count one operator as multiple buyers

- **Status:** Accepted
- **Decision:** Track Blockscout's hosted Robinhood/Base indexer gaps and scaling issues as one operator-level evidence cluster. Do not promote this to GO or count each public issue as an independent customer.
- **Rationale:** Blockscout reported 190.78M Robinhood transactions processed in month one and database/indexer pressure requiring query optimization and hardening. Public issues documented a ~7,704-block Robinhood gap, transient API failures/lag, a token-data display issue, and thousands of missing Base blocks despite a 100% indexing-status indicator. Maintainers confirmed backfills or service recovery and closed the issues. No spend, engineering-hours, SLA penalties, churn, or willingness to pay is disclosed.
- **Remaining hypothesis:** An external completeness auditor could detect holes and false-green indexing status across explorer/indexer stacks, but no buyer or differentiated workflow is validated. SQD/HyperSync, provider data products, and platform-native repair remain substitutes.
- **Consequences:** Interview an owner at Blockscout or Robinhood; seek another independent indexer operator and quantify repair cost before considering a product. See `research/BLOCKSCOUT_ROBINHOOD_INDEXER_OPERATIONS_2026-11-26.md`.


## D-019 — Independent indexer incident reports strengthen technical recurrence, not product evidence

- **Status:** Accepted for current research phase
- **Decision:** Keep hosted-explorer/indexer completeness and false-ready recovery at WATCH. Treat Ergo #2600 and Ponder #1008 as additional independent technical reports, but do not count them as qualified hosted-explorer buyers or evidence of willingness to pay.
- **Rationale:** Ergo #2600 describes a roughly 285-block indexing lag, downstream rejected transactions, and recovery after node restart within minutes. Ponder #1008 describes missing blocks after RPC failure and recovery after database pruning/restart, but it is historical and associated with an already-reviewed framework. The Graph Q3 report describes a three-hour gateway outage and delayed allocation recovery, an adjacent dependency incident rather than proven canonical event loss. None quantifies recovery engineering labor, spend, or buyer commitment. Existing substitutes include indexer-native gap audit/backfill, monitoring, checkpoint and reindex workflows.
- **Consequences:** Continue the WATCH hypothesis only. The open validation task remains finding an independent hosted explorer/indexer incident with a reproducible gap and explicit recovery cost, and interviewing a named owner. See `research/INDEPENDENT_INDEXER_COMPLETENESS_SIGNALS_2026-11-26.md`.


## D-020 — Hosted indexer completeness remains WATCH despite a second operator cluster

- **Status:** Accepted for current research phase
- **Decision:** Add Flop Labs Devnet explorer/faucet #8/#339 as an independent hosted-service incident cluster; do not promote completeness auditing to GO.
- **Rationale:** Public reports document a ~61k–71k-block backlog, onboarding/faucet grant blockage for at least six hours, estimated catch-up around 40 hours (an extrapolation), and recurring 5–60 minute lag/readiness windows after closure. This strengthens recurrence across hosted operators beyond Blockscout. However, engineer-hours, infrastructure spend, SLA/customer cost, and WTP are absent. Ekubo already implements direct verification, event-gap audit, guarded backfill, and webhook monitoring; DALP provides indexer health, checkpoints, backfill and reindex controls.
- **Consequences:** Keep WATCH only. Replace the open evidence task with a named owner interview and explicit remediation labor/spend/budget evidence. Complete the Blockscout/SQD-HyperSync/Alchemy comparison. See research/FLOP_HOSTED_INDEXER_INCIDENT_2026-11-26.md.


## D-021 — Completeness auditing is crowded by upstream validation; WATCH narrowed to neutral cross-provider workflow

- **Status:** Accepted for current research phase
- **Decision:** Do not pursue a generic hosted-indexer completeness auditor. Keep WATCH only for a vendor-neutral reconciliation/evidence workflow across providers, and only if operators show a recurring cost or budgeted requirement that native tools do not satisfy.
- **Rationale:** SQD Portal documents multi-RPC, cryptographic and worker validation; Envio HyperSync documents full-block transaction/receipt-root verification, parent-hash checks, and source fallback. Blockscout has catch-up/retry/specialized repair; Alchemy has request diagnostics and subscriptions; Ekubo has gap-audit/verify/backfill/monitor; DALP has operational checkpoint/backfill/reindex. No buyer or WTP is proven for duplicating these.
- **Consequences:** Complete the vendor comparison task. The open evidence work is now a named operator interview and cost/WTP validation. See research/INDEXER_COMPLETENESS_SUBSTITUTES_COMPARISON_2026-11-26.md.


## D-022 — Do not promote generic Morpho borrower alert feeds without independent demand

- **Status:** Accepted for current research phase
- **Decision:** Do not promote a generic Morpho borrower-health scanner or alert feed to a product candidate based on the current public evidence. Keep only a narrow validation question around missing send-time inputs for active liquidators.
- **Rationale:** Morpho Blue liquidation-bot issue #118 is one operator's supply-side offer for a 20-minute Base feed covering 2,586 borrowers across 212 markets. The post asks whether operators would use it; no subscriber, payment, pilot commitment, or independent demand is shown. The Morpho bot documents Morpho API and hosted Envio HyperIndex data providers, making broad borrower discovery an existing capability. A 20-minute snapshot is also not proof of send-time freshness for liquidation execution.
- **Consequences:** Do not build a generic scanner, dashboard, or webhook feed. Reopen only if an independent liquidator identifies a specific recurring gap in coverage/freshness beyond Morpho API, HyperIndex, and direct RPC, quantifies the cost or missed opportunity, and commits to a bounded test. See `research/ISSUE_RESEARCH_FOLLOWUP_2026-11-27.md`.


## D-023 — Do not treat Aave #926 sentinel false positives as a current Arbitrum product gap

- **Status:** Accepted
- **Decision:** Close the legacy Aave #926 sequencer-sentinel false-positive as a current Arbitrum v3.7 product opportunity. Do not build a monitor or alerting product around this issue.
- **Rationale:** The 2023 issue reports daily false-positive blocking of borrow/liquidation due to the sentinel timestamp check. Aave v3.7 removes the sentinel from Pool borrow/liquidation validation because inconsistent L2 uptime signals produced false positives. Governance proposal 489 Part 2 was executed on 28 May 2026 and includes Arbitrum; it unsets configured sentinels and upgrades the Pool/PoolConfigurator. Current Aave docs state that the sentinel address is no longer read by the Pool since v3.7.
- **Consequences:** Treat the issue as historical evidence of a real class of operational failure, not an active buyer problem on upgraded Arbitrum Aave v3.7 deployments. Older v3.6 forks/deployments require separate proof before reconsideration. See `research/ISSUE_RESEARCH_FOLLOWUP_2026-11-27.md`.

## D-024 — Track silent RPC log-result corruption as a narrow WATCH hypothesis

- **Status:** Accepted for current research phase
- **Decision:** Track wrong-height and valid-looking empty `eth_getLogs` responses that can be accepted by routers/indexers and persisted as complete ranges. Do not promote this to a product candidate or build a generic RPC correctness proxy.
- **Rationale:** Nitro #4788 documents out-of-range requests returning head logs on Arbitrum One and Robinhood Chain; Lasso RPC #460 independently reproduces a lagging upstream returning null/empty results in a mock harness; DefiLlama SDK #302 documents a pruned RPC returning `[]` and a cache treating that as complete, with six short entries found among 545 checked and reported downstream metric/fee impact. These are three separate codebases and distinct failure mechanisms, but only the DefiLlama report quantifies production business impact. The Base cache gap is adjacent L2 evidence, not an Arbitrum-chain incident. Existing SQD/Envio and indexer-native validation/backfill substitutes are substantial.
- **Consequences:** Keep WATCH only. Seek one independent Arbitrum/Orbit operator with a production silent omission, quantified recovery/business cost, and an unmet workflow. Verify Nitro #4788's actual source/release resolution and DefiLlama #302 remediation. Do not count multiple issues from one DefiLlama incident cluster as independent buyers. See `research/ISSUE_RESEARCH_SILENT_RPC_LOG_CORRUPTION_2026-11-27.md`.

## D-025 — End open-ended discovery; run a capped three-pass final validation

- **Status:** Accepted
- **Decision:** Product discovery is no longer open-ended. Allow only three remaining evidence passes: (A) direct operator validation of the two strongest existing technical/workflow hypotheses — silent RPC/indexer integrity and send-time liquidation execution data; (B) validate one adjacent segment already present in WINNER_MAP, post-origination servicing of tokenized private credit; (C) score at most three finalists and make GO/NO-GO.
- **GO gate:** At least one candidate must have a named buyer/user role, independently corroborated recurring pain, measurable economic or operational cost, a workflow not adequately served by current substitutes, and a credible bounded-pilot commitment or explicit willingness to test. Technical novelty, issue volume, AI usage, and implementation feasibility are insufficient.
- **Stop rule:** If no candidate meets the gate after Pass C, record NO-GO for the current search set and stop researching these segments. Change the market/problem frame rather than extending discovery. Never keep weak ideas alive merely to avoid a decision.
- **Candidate cap:** No more than three finalists at any time. A stronger candidate may replace a weak one; the list may not expand.
- **Competitive correction:** Silent RPC log completeness remains WATCH but is now a weak finalist: Envio HyperSync already verifies complete-block roots and refetches mismatches; eRPC provides upstream health, consensus, and integrity controls; SQD/Ponder has cross-validation and fail-loud schema guards. A filtered eth_getLogs completeness gap is structurally real, but no independent buyer/WTP has been validated. See the expanded 27 Nov silent-RPC report.


## D-026 — NO-GO for the current discovery set after Pass B and Pass C

- **Status:** Accepted
- **Decision:** Stop the current product-discovery cycle. None of the three evaluated candidates meets the GO gate. Do not start implementation and do not add another sector/candidate to prolong this search.
- **Candidates evaluated:** (1) silent RPC/indexer event integrity; (2) Morpho/Aave send-time liquidation data gap; (3) post-origination servicing of tokenized private credit.
- **Rationale:** Pass A found credible technical failure classes but no independent operator confirmation with quantified cost or pilot willingness. Morpho issue #121, which explicitly offered a sponsored 90-day endpoint experiment, remains unanswered. Pass B found real general private-credit operations pain, but established loan-servicing, fund-accounting, private-debt and tokenization platforms already address major portions of the workflow. No tokenized-credit-specific unmet workflow, named buyer, independently quantified cost, or bounded-pilot commitment was established.
- **GO gate result:** No candidate has a named buyer, independently corroborated recurring product-specific pain, measurable cost, unmet workflow despite substitutes, and credible pilot willingness. Technical novelty and general market pain do not override these missing conditions.
- **Consequences:** Record NO-GO for this current search set. No product selection, no code, no implementation. Reopen only on new primary evidence meeting the buyer/problem/cost/substitute/pilot gate, or begin a separately framed market/problem discovery cycle. Do not continue broad issue/sector scanning as a substitute for buyer access.
- **Evidence:** [Pass A operator evidence](research/PASS_A_OPERATOR_EVIDENCE_2026-11-27.md) and [Pass B + final NO-GO](research/PASS_B_AND_FINAL_NO_GO_2026-11-27.md).


## D-027 — Open one bounded new discovery cycle: B2B stablecoin payment operations

- **Status:** Accepted
- **Decision:** Following D-026's NO-GO for the prior candidate set, open a separately framed, tightly bounded discovery cycle focused on operational reconciliation and exception investigation for B2B stablecoin payments. This does not reopen any D-026 candidate and does not authorize implementation.
- **Scope:** Validate only two buyer segments: (a) stablecoin payment processors/fintechs operating their own payment stack; (b) businesses receiving direct stablecoin payments into self-custody wallets and applying them to invoices.
- **Problem hypothesis:** Payment state is fragmented across business obligation/payment intent, provider/gateway, blockchain, recipient delivery, treasury/bank records and accounting ledger. Exceptions include unmatched, partial, duplicate, late, wrong-network/asset and funds-in-transit cases.
- **Evidence status:** WATCH. Utila/Cordant's 19 Nov 2026 design-partner program directly targets cross-system stablecoin/fiat reconciliation and discrepancy investigation; Fipto/Kyriba has a named Ledger production case and reports ~15 minutes saved per payment; Circle documents its own >$10M first-month intercompany USDC flow. These support problem relevance but also show strong competition. No independent prospect has agreed to a pilot or stated WTP.
- **Competitive constraint:** Generic dashboard, invoice matcher, crypto subledger or reconciliation queue is not a candidate. Request Finance, Stripe, Fipto/Kyriba, Circle, Utila/Cordant, Ripple Treasury and crypto accounting vendors overlap materially.
- **Hard stop:** One bounded validation pass only. Seek a named buyer, real/redacted exception examples, recurring frequency, quantified manual cost or loss/SLA impact, a specific gap beyond current substitutes, and explicit willingness to run a two-week read-only pilot. If no such buyer evidence is obtained, record NO-GO and stop this cycle. Do not add segments or extend research with generic market scans.
- **Excluded adjacent theme:** Agentic payment authorization/control is not part of this cycle; it risks reviving the user's explicitly excluded Verigate problem frame. Arbitrum x402 activity is not yet evidence of meaningful autonomous-agent payment demand.
- **Evidence:** [New Cycle 01 research report](research/NEW_CYCLE_01_STABLECOIN_PAYMENT_OPERATIONS_2026-11-27.md).


## D-028 — NO-GO for D-027 stablecoin payment operations

- **Status:** Accepted
- **Decision:** Close D-027 as NO-GO for product selection and implementation. Do not build a generic stablecoin reconciliation dashboard, invoice matcher, crypto subledger or exception queue.
- **Rationale:** The bounded public buyer-access pass identified real operational responsibilities at Due, Pockyt, BPN, Taptap Send and BVNK. However, these signals are job descriptions and company materials, not buyer interviews. Due, Pockyt and BPN describe internal ledger/API/control/automation work; BVNK is a direct incumbent with dedicated reconciliation and product teams; Fipto/Kyriba and Coinbase show integrated substitutes. The direct-wallet receiver segment produced no named buyer with recurring quantified unresolved pain; Abundance360's Coinbase Business case instead reports reduced manual reconciliation through an integrated invoice/settlement workflow.
- **GO gate:** Not met. No buyer supplied redacted production exceptions, monthly recurrence, quantified manual cost/loss/SLA impact, a differentiated unmet workflow and explicit willingness for a two-week read-only pilot.
- **Consequences:** Stop D-027. No product selected, no code and no implementation. This does not assert that the workflow has no operational pain; it means public evidence did not establish an external product opportunity. Reopen only on new primary buyer evidence that satisfies the complete gate. Do not continue generic public research to avoid the decision.
- **Evidence:** [D-027 buyer-access validation and final NO-GO](research/NEW_CYCLE_01_STABLECOIN_PAYMENT_OPERATIONS_2026-11-27.md).

## D-029 — Global non-payment niche scan (27 November 2026)

- **Status:** Superseded; closed NO-GO by D-044.
- **Decision:** The initial scan opened cross-border commodity collateral / warehouse-lien verification as a WATCH hypothesis. The subsequent competitive recheck found direct product overlap and no differentiated, buyer-validated workflow. D-029 is closed; CollateralLink must not be built.
- **Finding:** The underlying warehouse-receipt fraud and duplicate-financing problem is real, but Secro and Crodax directly overlap warehouse-receipt, lender-check and collateral-control workflows; FACTOS and TradeTrust cover adjacent collateral orchestration and cross-platform document verification. Singapore's Trade Finance Registry is an established bank utility. The adjacent invoice/receivables-verification pivot is also served by multiple providers and has no validated buyer gap.
- **Rationale:** No two independent buyers/operators, redacted customer incidents, quantified impact, budget owner, willingness-to-pay or pilot commitment have been obtained. A participating network cannot see non-participants, a ledger cannot establish physical stock truth or cross-border legal priority, and no material Arbitrum shared-state requirement is demonstrated.
- **Consequences:** Do not implement or relabel the same concept as proof-of-stock, invoice verification, registry interoperability or generic RWA infrastructure. Reopen only on a named buyer's specific uncovered workflow, redacted incident, measured impact, budget owner, pilot path and material Arbitrum requirement.
- **Evidence:** [Initial global niche scan](research/GLOBAL_NONPAYMENT_NICHE_SCAN_2026-11-27.md); [D-044 competitive recheck](research/D029_COMPETITIVE_RECHECK_NO_GO_2026-11-27.md).

## D-030 — Second global niche scan (27 November 2026)

- **Status:** NO-GO for the six generic product theses screened; global discovery continues.
- **Scope:** Construction-loan progress/payment verification; GPU-cloud SLA evidence/dispute ledger; durable CDR offtake delivery assurance; CBAM supplier data collection; voluntary biodiversity-credit market infrastructure; ocean freight demurrage/detention audit.
- **Findings:** Each category has a direct incumbent, official platform, close competing project, or insufficient demand. IPEX directly markets the construction payment-gap workflow; GPU Sentinel is a direct pre-alpha project for signed GPU SLA evidence; CDR.fyi/Frontier/Senseible cover delivery intelligence or milestone evidence; EU CBAM Registry/O3CI plus multiple SaaS providers cover supplier data exchange; biodiversity-credit demand remains weak and the market is very small; logistics vendors already cover demurrage/detention monitoring and invoice disputes.
- **Decision:** Do not build generic products in these categories. This is not a claim that the underlying operational problems do not exist. No buyer interviews, production datasets, buyer-specific quantified costs, paid pilots or willingness-to-pay were obtained.
- **Relationship to prior decisions:** D-026 and D-028 remain closed. D-029 commodity-collateral remains WATCH only; the fact that two LinkedIn contacts did not accept messages is an access/channel failure, not a negative market signal. Verigate remains excluded.
- **Next step:** Continue global discovery in distinct problem spaces not covered by this pass. Any candidate must have a named budget owner, independently corroborated recurring problem, quantified cost, clear gap beyond existing products, accessible buyer and a credible reason for shared Arbitrum state.
- **Evidence:** [Second global niche scan](research/GLOBAL_NICHE_SCAN_02_2026-11-27.md).


## D-031 — Third global niche scan (27 November 2026)

- **Status:** NO-GO for five generic product theses; no new WATCH candidate.
- **Scope:** Insurance claims/subrogation evidence; manufacturing supplier-quality and warranty recovery; distributed-energy flexibility verification/settlement; cross-border eBL interoperability; SME receivables/SCF fraud.
- **Findings:** Claims evidence and cargo chronology are covered by claims cores and specialist evidence/cargo products; parametric sensor-triggered cargo insurance has a live 2026 commercial launch. Supplier nonconformance and warranty recovery are covered by ERP/QMS integrations, supplier portals, warranty suites and RMA platforms. Energy flexibility has documented multi-BRP allocation/compensation complexity, but Piclo provides settlement reports/dispute handling and Elexon has formal verification/settlement rules; no independent buyer gap was found. DCSA interoperability v2 is implemented by five eBL providers, while bank adoption remains low but no specific bank workflow gap was validated. MonetaGo directly covers duplicate financing, receivables/collateral verification and invoice validation.
- **Decision:** Do not build generic claims evidence, warranty/QMS, flexibility marketplace/settlement ledger, eBL registry/interoperability, or SME invoice/receivables registry products. No new candidate met buyer, cost, differentiated gap, and pilot gates.
- **Residual question:** Multi-BRP allocation/compensation disputes in energy remain a research question only, not WATCH. Promote only if an operator provides a real disputed settlement, recurrence, quantified impact, and a pilot path.
- **Arbitrum fit:** None of the generic theses established why shared Arbitrum state is necessary over standards, signed messages, existing platforms, or conventional databases.
- **Evidence limits:** Public desk research only. No buyer interviews, production datasets, buyer-specific cost, paid pilots, or WTP commitments.
- **Relationship:** D-029 commodity collateral remains the sole WATCH hypothesis. D-026, D-028, and D-030 remain closed. Verigate remains excluded.
- **Next step:** Continue discovery in a different problem space, but identify economic buyer and credible access path before deep research. Require two independent operator confirmations, real examples, recurrence, quantified impact, differentiated unmet workflow, and willingness to test.
- **Evidence:** [Third global niche scan](research/GLOBAL_NICHE_SCAN_03_2026-11-27.md).


## D-032 — Fourth global niche scan (27 November 2026)

- **Status:** NO-GO for three generic product theses; no new WATCH candidate.
- **Scope:** Aircraft component lifecycle / LLP records and transfer; battery second-life SoH, residual value and repurposing evidence; FuelEU Maritime compliance-balance pooling and settlement.
- **Findings:** ATA's Aircraft Transfer Records Working Group is developing a Component Passport / back-to-birth history dataset; IATA's September 2026 guidance clarifies that current-status confirmation, not a complete back-to-birth archive, is the relevant regulatory objective for LLP life status. GE RMS, FLYdocs, transition.aero, TARA and newer AI audit tools cover digitisation, transfer and audit. EU Battery Regulation Article 14 and Battery Passport requirements, the Commission registry/FAQ and numerous passport/BMS vendors cover battery data and second-life access. FuelEU's official database supports formal pool registration/allocation verification, while OceanScore, BetterSea, Zero44 and other providers cover marketplace, pricing and compliance workflows.
- **Decision:** Do not build generic aircraft component passport/records ledger, battery passport/SoH registry/second-life marketplace, or FuelEU pool marketplace/settlement ledger.
- **Residual questions (not candidates):** (1) whether LLP/rotable traders pay for neutral current-status evidence packages that reduce unnecessary back-to-birth requests; (2) whether second-life buyers experience legally permitted but operationally unusable OEM BMS data access; (3) whether FuelEU parties still suffer contract-failure or charterer/owner allocation disputes after existing tools. None is promoted to WATCH without independent buyer examples, quantified impact and pilot willingness.
- **Arbitrum fit:** None of the generic theses requires shared Arbitrum state over existing standards, signed records, regulatory databases, or vendor systems.
- **Evidence limits:** Public desk research only; no interviews, customer-specific cost, production datasets, paid pilots or WTP commitments.
- **Relationship:** D-029 commodity collateral remains the sole WATCH. D-026, D-028 and D-030 remain closed; D-031 and D-032 are NO-GO scans. Verigate remains excluded.
- **Next step:** Continue discovery outside aviation records, battery passports and maritime compliance pools. Start with a reachable economic buyer and observable failure/cost. Require two independent operator confirmations, redacted real examples, recurrence, quantified impact, a differentiated gap and willingness to test.
- **Evidence:** [Fourth global niche scan](research/GLOBAL_NICHE_SCAN_04_2026-11-27.md).


## D-033 — RWA infrastructure scan (27 November 2026)

- **Status:** NO-GO for four generic RWA product shapes; no new WATCH or GO candidate.
- **Scope:** Tokenised fund servicing / transfer agency / NAV reconciliation; tokenised private-credit servicing / loan-pool reporting; tokenised collateral eligibility / monitoring / realisation; independent asset backing / NAV / investor transparency.
- **Findings:** RWA is a real and growing market, and Arbitrum has meaningful deployment activity. However, BNY Digital Transfer Agency, Chainlink DTA, Libertum T-Suite Funds and other providers cover generic fund servicing and reconciliation. D-026 already closed generic post-origination private-credit servicing; Coretos, Brickken and the Black Lake/Nuva Labs mortgage-loan example further demonstrate coverage of servicing and loan-level verification. Chainlink Fulcrum and existing collateral platforms cover generic collateral monitoring and cross-chain repo workflows. Chronicle, RedStone, Dune and other providers cover asset backing, NAV and investor transparency.
- **Residual problem area (not a candidate):** Whether banks/CCPs have an unmet, repeatable need to verify that tokenised collateral can be legally accessed, transferred, converted and realised within a defined stress window. The Bank of England's 2026 consultation provides strong evidence of the risk class, but no software budget, distinct vendor gap, named buyer, quantified incident or pilot willingness was identified.
- **Decision:** Do not build generic tokenised fund administration, NAV oracle, private-credit servicing, waterfall automation, collateral dashboard, proof-of-reserves or RWA analytics products. A blockchain is not justified unless a buyer requires multiple independent parties to rely on shared state for a live workflow that existing APIs, signed attestations or central systems cannot handle.
- **Relationship to prior decisions:** D-026 private-credit servicing remains closed. D-029 cross-border commodity collateral / warehouse-lien verification remains the sole existing WATCH; this scan does not reopen or promote it. D-028, D-030, D-031 and D-032 remain closed for their respective scopes. Verigate remains excluded.
- **Evidence limits:** Public-source desk research only. No buyer interviews, production datasets, buyer-specific quantified costs, paid pilots or WTP commitments were obtained.
- **Next step:** If continuing in RWA, validate only a specific collateral realisability-under-stress workflow with two independent economic buyers, real incidents, quantified exposure/cost, a gap beyond existing providers and explicit willingness to test. Do not perform another broad generic vendor scan or start implementation.
- **Evidence:** [RWA infrastructure scan](research/RWA_INFRASTRUCTURE_SCAN_2026-11-27.md).


## D-034 — Repository-wide audit and canonical project state (27 November 2026)

- **Status:** Accepted.
- **Decision:** The canonical current state is: no product selected; no GO; no implementation authorized; RWA is the user's priority research sector; D-029 cross-border commodity collateral / warehouse-lien verification is the only current WATCH. D-029 is RWA-adjacent asset-finance infrastructure, not a validated tokenised-RWA product. The collateral-realisability-under-stress question from D-033 remains a problem area only, not a second WATCH.
- **Supersession:** D-007 and D-008 are superseded: issue-driven discovery is no longer the active method and GapGuard is not a current WATCH. D-026 closed the prior issue-driven candidate set. D-010 through D-024 remain preserved as historical technical decisions and evidence, but none is an active product candidate or current WATCH after D-026. D-025's capped validation protocol was completed by D-026. D-027/D-028 and D-030/D-031/D-032/D-033 remain closed for their respective scopes. This supersession does not erase historical technical findings.
- **RWA boundary:** The user's RWA priority does not reopen the generic RWA Servicing Copilot (D-006) or generic private-credit servicing (D-026). It authorizes targeted RWA problem discovery only. Generic fund servicing/transfer agency/NAV reconciliation, private-credit servicing/waterfalls, collateral dashboards/orchestration, and proof-of-asset/NAV products remain NO-GO under D-033.
- **Rationale:** A repository-wide review found conflicting current-state summaries: README, TASKS, RESEARCH_LOG and PROJECT_CONTEXT still contained stale issue-driven/GapGuard WATCH language after D-026 and D-033. The decision ledger also did not explicitly retire D-010–D-024 as active product candidates. The review consolidates the current state without deleting historical evidence.
- **Immediate work:** No broad market scan. For the user's strict RWA priority, validate D-033's residual collateral-realisability-under-stress question with two independent banks, CCPs or clearing members. Require real redacted incidents, recurrence, quantified exposure/delay, a named budget owner, a differentiated gap beyond existing collateral platforms, and explicit bounded-pilot willingness. D-029 remains the only WATCH overall, but is RWA-adjacent asset-finance infrastructure rather than a validated tokenised-RWA product; validate it only if relevant buyer evidence emerges.
- **GO gate:** Named economic buyer; two independent confirmations; redacted production examples; measured frequency and cost; differentiated unmet workflow; explicit bounded-pilot willingness; and a material reason Arbitrum shared state is needed over APIs, signed attestations, standards or a conventional database.
- **Evidence:** [Final repository review](docs/FINAL_PROJECT_REVIEW_2026-11-27.md), [D-029 report](research/GLOBAL_NONPAYMENT_NICHE_SCAN_2026-11-27.md), [D-033 report](research/RWA_INFRASTRUCTURE_SCAN_2026-11-27.md).


## D-035 — Targeted RWA collateral realisability operator evidence check (27 November 2026)

- **Status:** Problem validation remains open; no product candidate, GO or new WATCH.
- **Scope:** Targeted follow-up to D-033/D-034. Test whether banks and CCPs have a recurring, costly gap between legal control of tokenised collateral and conversion into usable liquidity after a clearing-member default. No broad market scan was performed.
- **Evidence:** Bank of England's 29 October 2026 CCP consultation and ESMA's 9 October 2026 Call for Evidence explicitly identify legal access, transfer, conversion, custody/CSD/bridge dependencies, default management and stressed realisation. Eurex/HQLAx/Clearstream has a live DLT-assisted mobilisation workflow; DTCC/DTC has a production tokenisation service and demonstrated CCP-margin workflows in its July 2026 production event.
- **Important distinction:** Eurex's current HQLAx flow mobilises securities from a clearing member's custodian to Clearstream Banking Luxembourg, which remains the CCP collateral location. Eurex states it does not participate in the HQLAx ledger and has no legal relationship with HQLAx. This is not proof that the CCP must liquidate an on-ledger token after default. DTCC's public production materials likewise do not disclose a failed default liquidation or attribute each participant to the CCP-margin leg.
- **Buyer validation:** No interviews, outreach, redacted incidents, buyer-specific quantified losses/delays, named budget owner or pilot willingness were obtained. Eurex Clearing, J.P. Morgan, DTCC/DTC, CME Clearing and BNP Paribas Securities are research/interview targets only, with the participation caveats recorded in the report.
- **Competition/substitutes:** Eurex/HQLAx/Clearstream and DTCC/DTC/Collateral AppChain cover material institutional mobilisation/tokenisation infrastructure. Existing CSD, custody, collateral-management and internal default-management controls may already cover the relevant workflow. A software product gap is not established.
- **Arbitrum fit:** Not established. Publicly described live designs use traditional CSD/custody, HQLAx, Canton and Besu. No buyer has stated a need for Arbitrum shared state.
- **Decision:** Keep collateral realisability under stress as a problem-validation question only. Do not promote to WATCH or candidate, do not reopen generic collateral dashboards/orchestration, and do not implement.
- **Next step:** Obtain two independent operator interviews (CCP and clearing-member/bank) with one redacted default drill, near-miss or operational exception each; record step-level timestamps, legal basis, custody/ledger dependencies, impact, workaround, budget owner and bounded-pilot willingness. If existing controls already prove timely realisation, close the question.
- **Evidence:** [Targeted operator evidence check](research/RWA_COLLATERAL_REALISABILITY_BUYER_CHECK_2026-11-27.md).


## D-036 — Direct operator outreach initiated (27 November 2026)

- **Status:** Outreach sent; awaiting response. No buyer validation or GO.
- **Action:** Sent two focused research emails from the user's connected Gmail account to the publicly listed Eurex Clearing Default Management Team mailbox (DMP_Inbox@deutsche-boerse.com) and CME Clearing Risk Management (clearing.riskmanagement@cmegroup.com).
- **Purpose:** Request routing to collateral operations/risk/default-management staff and a short discussion of the path from posted collateral to usable liquidity after a clearing-member default.
- **Disclosure and boundaries:** The message identified the sender as an AI assistant supporting independent product-discovery research, requested only anonymised fire-drill/tabletop/near-miss/exception information, and explicitly stated that confidential member data or live-default details were not requested.
- **Evidence:** Eurex publicly directs voluntary fire-drill/default-management inquiries to DMP_Inbox@deutsche-boerse.com. CME publicly lists clearing.riskmanagement@cmegroup.com for Risk Management and performance-bond/margin inquiries.
- **Not done:** No email was sent to an unverified personal address. DTCC's official Tokenization Service page offers a contact form; no submission was made in this pass. LinkedIn name searches did not return reliable profiles for the other targeted executives; Laura Bayley's profile was found but no message was sent.
- **Decision:** Outreach is a discovery action only. No reply or meeting has yet been received; no product candidate, WATCH, GO or implementation is authorized.
- **Next step:** Track replies, follow up once if appropriate, and expand to verified DTCC/J.P. Morgan contacts. Record every response with date, role, evidence quality and whether it independently corroborates a real operational failure.


## D-037 — CCP default-management operational criteria and targeted outreach follow-up (27 November 2026)

- **Status:** Problem validation only; no candidate, no GO, no new WATCH.
- **New evidence:** CME Clearing's official collateral acceptance guidance requires a perfected security interest and states that if collateral cannot be liquidated to cash within one hour, arrangements such as a committed liquidity facility must support rapid deployment after a clearing-member default.
- **Eurex evidence:** Circular 066/26 says the 2026 EMIR Fire Drill begins 2 December 2026 and includes default-management and client-porting simulations. Voluntary participation is for clearing members and eligible disclosed direct clients; the registration deadline for the specific client-porting simulation was 30 October 2026. We are not a clearing member/client and have not requested access.
- **Timing distinction:** Eurex's four-business-hour porting period is the window for clients and replacement clearing members to fulfil porting prerequisites after the relevant notice/default event. It is not a cash-liquidation SLA.
- **Outreach:** No response was found to D-036's two initial messages. On 27 November, additional focused messages were sent to Eurex Client Services (client.services@eurex.com) and CME Clearing Collateral Risk (CollateralRisk@cmegroup.com). The former requests a non-confidential discussion with staff or a clearing-member DMP coordinator after the exercise; the latter asks how the one-hour/legal criteria apply to tokenised collateral and whether existing liquidity facilities/control frameworks already cover it.
- **Evidence limits:** These official operating criteria establish real constraints, not a tokenisation-specific failure, buyer pain, budget or demand. A committed liquidity facility may already neutralise the timing problem. No interview or meeting has occurred.
- **Decision:** Keep D-033 collateral realisability under stress as a problem-validation question only. D-029 remains the only WATCH. Arbitrum shared-state necessity is not established.
- **Next step:** Track replies from the four official Eurex/CME mailboxes; after the 2 December Eurex exercise, inspect public non-confidential outcomes and seek one independent clearing-member DMP Coordinator/Collateral Operations account. Require two independent operator examples before any product gap is considered.
- **Evidence:** [CCP default-management operational evidence follow-up](research/RWA_CCP_DEFAULT_OPERATIONS_FOLLOWUP_2026-11-27.md).


## D-038 — Parallel hypothesis: CVM DLT pilot evidence operations (27 November 2026)

- **Status:** Exploratory hypothesis only; not selected, not WATCH, no GO, no implementation.
- **Why opened:** User rejected waiting for D-033 operator replies as the sole active path. Continue parallel RWA product discovery while existing CCP outreach remains pending.
- **Primary evidence:** CVM received 11 proposals for its DLT Pilot from ABBC, ABcripto, ABFintech, ABToken multichain, ABToken Stellar, ANBIMA, B3, BEE4 & Núclea, CSD, Liqi, and Real Price & Registro de Imóveis do Brasil. Proposal review was still underway; these submitters must not be assumed to be admitted networks or network managers.
- **Specific workflow:** Resolução CVM 249 requires network managers to maintain read-only real-time regulator access, structured machine-readable extraction/API, timestamped audit trails, continuous availability, fortnightly reports, immediate incident notifications and a final report detailing off-chain activities, oracles and off-chain governance.
- **Hypothesis:** A focused evidence-operations kit could collect and correlate on-chain/off-chain test events, preserve provenance and produce regulator-ready evidence/report inputs for network managers or infrastructure operators.
- **Important constraints:** The pilot is 60 days (extendable by up to 30); no real securities, investor funds or client personal data; participation is voluntary and unpaid and costs fall on participants. Eligible network managers are restricted by Art. 7. These facts create a concentrated workflow but may limit procurement and recurring revenue.
- **Outreach:** Sent Portuguese-language research requests to public contact channels at CSD BR, Liqi, Núclea and BEE4. No replies or meetings yet. Message IDs and exact scope are in the D-038 research report.
- **Kill criteria:** Existing API/audit/GRC/SIEM/data tooling already satisfies requirements; no recurring manual burden; no budget owner; no procurement path; or no post-pilot recurring use.
- **Arbitrum fit:** Unproven. A signed event store/API may suffice. No chain-specific architecture until shared state or independent verification is shown to be materially necessary.
- **Decision:** Run D-038 in parallel with D-033; do not wait for Eurex/CME replies to continue discovery. D-029 remains the only WATCH. D-038 is not a new WATCH or GO.
- **Evidence:** [CVM DLT pilot evidence operations report](research/CVM_DLT_PILOT_EVIDENCE_OPERATIONS_2026-11-27.md).


## D-039 — Brazil SBCE carbon-asset and MRV infrastructure screen (27 November 2026)

- **Status:** NO-GO as an Arbitrum product thesis at this stage; no new WATCH, no GO, no implementation.
- **Scope:** Screened (A) SBCE MRV compliance workspace for regulated industrial operators, (B) escriturador/exchange/custody integration with the SBCE Central Registry, and (C) onchain carbon-credit issuance/registry/double-counting layer.
- **Verified market facts:** Serpro and the Ministry of Finance are already developing the government Central Registry. The rollout begins with operator preparation in 2027, compulsory monitoring plans and annual reports in 2028–2029, and the first CBE asset market from 2030. Initial MRV applies to operators at or above 10,000 tCO2e/year and is expected to cover less than 1% of CNPJs. Law 15.042 provides for regulated escrituradores and interoperability with the Central Registry.
- **Competitive/substitute evidence:** Brazilian MRV vendors already market emissions data collection, traceability and reporting; ANP's CBIO platform provides a domestic central-registry/escriturador precedent; Gold Standard/Trovio's API-first registry targets connectivity with national registries, exchanges and marketplaces. These facts do not prove the SBCE will have no gaps, but weaken a generic new-platform thesis.
- **Buyer evidence:** No named buyer, budget owner, redacted integration failure, quantified cost, paid procurement signal or pilot commitment was identified. This is public-source desk research, not customer discovery.
- **Arbitrum fit:** Poor/unproven. Government central registry, regulated book-entry and APIs are the documented architecture. No need for permissionless shared state or Arbitrum was identified; a conventional integration/API would be more defensible if a gap emerges.
- **Decision:** Do not build an MRV dashboard, registry mirror, carbon token bridge or generic carbon ledger. No new WATCH. D-029 remains the only WATCH; D-033 and D-038 continue in parallel.
- **Reopen only if:** an authorised escriturador/depositary/exchange identifies a recurring uncovered integration/reconciliation failure with quantified cost and a budget owner; or two independent operators identify an MRV evidence gap that existing platforms do not solve and a material multi-party shared-state requirement; or published SBCE API specifications reveal a concrete, buyer-backed interoperability gap.
- **Evidence:** [Brazil SBCE carbon-asset and MRV infrastructure screen](research/BRAZIL_SBCE_CARBON_INFRASTRUCTURE_SCREEN_2026-11-27.md).


## D-040 — Precatório transfer-eligibility and token-allocation control (27 November 2026)

- **Status:** Exploratory hypothesis only; not selected, not WATCH, no GO, no implementation.
- **Why opened:** CNJ Resolução 705/2026 (issued 16 Nov, published 17 Nov; Art. 67 provides entry into force 30 days after publication) formalises the assignment chain and creates the Central National Cessões module. Art. 6 requires public deed, notarial notice where applicable, electronic registration, Central National communication, debtor notification and court homologation. Arts. 19–20 prohibit treating certain rights before presentation as transferable fractions, registered assets/guarantees, unique electronic identifiers or payment positions before the court. Art. 35 establishes title-chain/status tracking and duplicate-prevention controls; Art. 65 stages mandatory Central National operation pending deployment and at least one authorised registry entity.
- **Potential product:** a narrow eligibility/reconciliation API for professional acquirers, FIDCs and tokenisation platforms to reconcile issued/presented status, title chain, fraction, deeds, registry events, liens/guarantees, court homologation, debtor notification, net available value and token/fund-unit allocation. It must complement, not replace, CNJ/SisPreq, authorised registrars, courts, notaries or legal counsel.
- **Market signal:** CNJ public dashboard reports ~1.15m precatórios awaiting payment and >R$319B outstanding in amounts already included in budgets. This is public receivables stock, not TAM or freely assignable/tokenisable supply. Tokenised/structured precatório activity exists (Mercado Bitcoin + Adianta Jus; Preks; other structures), confirming identifiable operator classes, not product demand.
- **Competition/substitutes:** CNJ/SisPreq is being built with B3, CERC, Núclea and the notarial sector; JURISCAN covers court/list sourcing and multi-check due diligence; JUDIT offers court-data APIs and precatório mining; Preks offers acquisition, legal diligence, digital assignment and blockchain records; Adianta Jus is an active originator/acquirer and partnered with Mercado Bitcoin. Existing coverage is substantial.
- **Buyer evidence:** public operating companies identified; no interviews or replies yet. Research emails sent 27 Nov: Preks (info@preks.com.br, message 1a21c65b7af1fd8a) and Adianta Jus (atendimento@adiantajus.com.br, message 1a21c65c1cc127d5). These are outreach attempts, not customer validation.
- **Arbitrum fit:** unproven/weak. Official judicial and registry systems are authoritative; signed APIs may suffice. A chain is only potentially relevant if independent parties need shared, independently verifiable limits between legal fractions and token supply. Never issue an onchain identifier for a pre-precatório right as if it were a court-recognised transferable fraction.
- **Kill criteria:** CNJ/registrar APIs and existing vendors cover the flow; no material manual exception burden; no named budget owner; no repeatable gap beyond legal review; or Arbitrum is not materially needed.
- **Next:** validate the actual workflow with two independent operators; clarify legal wrapper (direct assignment vs fund share/investment contract); map transitional sources of truth before Central National activation; identify budget owner and repeatable exception; monitor CNJ/BCB implementation and registrar authorisation.
- **Evidence:** [Precatório transfer-compliance and tokenisation workflow](research/PRECATORIOS_TRANSFER_COMPLIANCE_AND_TOKENIZATION_2026-11-27.md).


## D-041 — Brazil duplicata escritural operational-gap screen (27 November 2026)

- **Status:** NO-GO as an Arbitrum Open House product thesis; no new WATCH, no product selection, no GO, no implementation.
- **Market/regulatory evidence:** BCB's electronic trade-receivables ecosystem entered assisted production in July 2026. Resolução BCB 540/2025 and IN BCB 775/2026 govern migration of pre-existing financing contracts over future receivables, ten-business-day submission, routing to the issuer's bookkeeper, application under legal priority criteria and dispute handling. B3's current rollout page says cross-bookkeeper issuance expanded in September 2026, boleto dinâmico is expected from February 2027, and mandatory adoption is phased from July 2027 (large), January 2028 (medium) and July 2028 (small).
- **Pain evidence:** V360's mapping of one real corporate operation identified eight risk types, including duplicate payments, unsupported payments, amount/title discrepancies and obligations related to cancelled invoices; it observed 30–90 day physical goods-receipt confirmation delays against a ten-day response window. V360 explicitly said the mapping was not statistical; do not extrapolate prevalence or loss rates.
- **Adoption signal:** 8 Nov reporting citing APIIMF showed at least 233 establishments registered as issuers at that date. This is a dated snapshot, not total adoption or TAM. The widely reported R$13T potential is not a validated software TAM.
- **Competition:** V360 directly markets ERP-to-registrar validation, payer-side response deadline control and correct-holder payment routing; Monkey markets issuer/ERP/registrar/financing orchestration; Núclea offers issuer/payer agendas, ERP integration and collateral/financing workflows; B3 operates the authorised core infrastructure and partner integrations. The obvious software gap is already served by direct incumbents.
- **Arbitrum fit:** poor/unproven. The process relies on authorised bookkeepers/registrars, regulated interoperability, issuer consent, ERP data and payment direction. Signed APIs and audit logs suffice; a public chain does not establish title, priority or payment destination.
- **Decision:** Do not build an onchain duplicate registry, B3/CERC/Núclea mirror, generic ERP connector, dynamic-boleto router or generic receivables tokenisation product. Keep pre-existing contract migration/tombamento as a discovery question only; no candidate/WATCH.
- **Reopen only if:** a named buyer identifies a recurring uncovered failure not addressed by V360, Monkey, Núclea, B3 and its ERP; quantifies cost; names a budget owner; and shows a bounded segment. Test conventional API/SaaS first; Arbitrum needs independent proof.
- **Evidence:** [Brazil duplicata escritural operational-gap screen](research/BRAZIL_DUPLICATA_ESCRITURAL_OPERATIONAL_GAP_SCREEN_2026-11-27.md).


## D-042 — Brazil CPR agricultural-collateral infrastructure screen (27 November 2026)

- **Status:** NO-GO as an Arbitrum product thesis; no new WATCH.
- **Evidence:** B3's CPR interoperability/uniqueness system has been live since 29 April 2024, sharing data across authorised registrars to prevent duplicate pledging. B3 CPR Guarantee went live 21 January 2026 and supports Master CPR / linked CPR collateral splitting, separately identified parts, API integration, querying and lifecycle management. Bolsa Brasileira de Mercadorias already offers electronic CPR issuance, signature, registry submission, verification and registrar interfaces.
- **Market:** CPR is a major Brazilian agribusiness financing instrument. OECD cites BRL 298B delivered in the stock market by end-2023; this is a historical market figure, not current TAM or product whitespace.
- **Product shapes rejected:** generic CPR issuance/registry, uniqueness service, collateral splitting/pledge monitoring, onchain CPR mirror and generic commodity-collateral dashboard.
- **Arbitrum fit:** not established. Legal registration, inter-registry uniqueness and collateral lifecycle are already provided through regulated infrastructure and APIs. No buyer requirement for public-chain state found.
- **Reopen only if:** a named lender/cooperative/warehouse/originator quantifies an uncovered CPR collateral workflow not handled by B3, BBM or authorised registrars, identifies budget and explains why registry APIs are insufficient.
- **Evidence:** [Brazil CPR agricultural-collateral infrastructure screen](research/BRAZIL_CPR_AGRICULTURAL_COLLATERAL_SCREEN_2026-11-27.md).


## D-043 — Brazil warehouse receipts and physical inventory collateral screen (27 November 2026)

- **Status:** NO-GO as a standalone Brazil Arbitrum product thesis; no new WATCH, no product selection, no GO, no implementation.
- **Evidence:** Brazil already has statutory CDA/WA instruments, mandatory central-depositary custody through a Banco Central-authorised central depositary, B3 Central Depository/product rules, and Conab/SICARM warehouse identification/inspection. Conab's CDA (*Código de Cadastro do Armazém*) must not be confused with the financial instrument CDA (*Certificado de Depósito Agropecuário*).
- **Competition:** Bureau Veritas Brazil markets independent agricultural collateral monitoring, storage/quantity/quality/delivery verification and reporting; Somar Agro offers stock monitoring, periodic guarantee verification, warehouse/silo audits and stock-movement reports; INTEGRO markets field-to-warehouse custody evidence and CDA/WA/CPR collateral governance.
- **Underlying pain:** HFW's November 2026 briefing documents warehouse receipt fraud, duplicated financing, weak inspections, missing/overstated stock, commingling and competing claims. This supports the broad D-029 problem frame but does not establish a Brazilian buyer gap beyond existing regulated infrastructure and specialist providers.
- **Arbitrum fit:** none demonstrated for local CDA/WA, warehouse accreditation or stock monitoring. Signed inspection attestations, APIs and conventional audit trails suffice unless independent multi-party claim-state participation is proven.
- **Decision:** Do not build a Brazilian CDA/WA registry mirror, warehouse directory, generic proof-of-stock app, inventory/collateral dashboard or onchain lien ledger.
- **Reopen only if:** a named buyer identifies a recurring gap beyond B3/authorised depositaries, Conab/SICARM and specialist providers, quantifies cost, names a budget owner and explains why conventional signed APIs are insufficient.
- **Relationship to D-029:** D-029 remains the sole WATCH. D-043 adds Brazil-specific regulatory and competitive context; it does not validate D-029's cross-border commercial opportunity.
- **Evidence:** [Brazil warehouse receipts and physical inventory collateral screen](research/BRAZIL_WAREHOUSE_RECEIPTS_AND_INVENTORY_COLLATERAL_SCREEN_2026-11-27.md).


## D-044 — D-029 competitive recheck and closure (27 November 2026)

- **Status:** NO-GO; supersedes D-029 WATCH. No replacement candidate, no GO, no implementation.
- **Decision:** Close the proposed cross-border warehouse-receipt / lien-conflict verification product (CollateralLink). Do not build or repackage it as proof-of-stock, invoice verification or generic registry interoperability.
- **Evidence:** Secro and Crodax directly overlap warehouse-receipt digitisation, lender checks and collateral control. FACTOS WareVault covers adjacent warehouse-credit collateral orchestration; TradeTrust covers cross-platform digital trade-document verification; Singapore's Trade Finance Registry is an established bank utility. HFW's briefing supports the underlying fraud problem but does not establish demand for another platform.
- **Buyer gap:** No independent buyer/operator confirmations, redacted incidents, measured costs, budget owner, willingness-to-pay or pilot commitment were obtained. Previously identified senior contacts remain access leads only.
- **Technical/commercial limits:** Participation-limited data cannot produce global lien visibility; a ledger cannot prove physical stock or legal priority across jurisdictions; signed APIs and conventional audit records may suffice. No material Arbitrum requirement is demonstrated.
- **Adjacent pivot:** Invoice/receivables verification has overlapping providers (including MonetaGo, TFI TradeCore, TradeSun, AssureLocker and Riskernel) and no validated buyer gap; it is not promoted to a candidate.
- **Reopen only if:** a named buyer supplies a recurring redacted failure beyond current providers, quantifies impact, names the budget owner, commits to a bounded pilot with an independent counterparty, and demonstrates why shared Arbitrum state is materially necessary.
- **Evidence:** [D-044 competitive recheck](research/D029_COMPETITIVE_RECHECK_NO_GO_2026-11-27.md).


## D-045 — Comparative RWA hypothesis scorecard (27 November 2026)

- **Status:** Accepted for prioritisation only; no product selected, no WATCH, no GO, no implementation.
- **Decision:** Compare the remaining live tracks D-033 (collateral realisability under stress), D-038 (CVM DLT pilot evidence operations) and D-040 (precatório transfer-eligibility/token-allocation control). D-040 is the strongest next discovery lead at 2.7/5, followed by D-033 at 2.4/5 and D-038 at 2.2/5. Scores are qualitative and evidence-weighted, not market measurements.
- **Why D-040 leads:** It has a concrete recent regulatory workflow, identifiable commercial operators and outreach already sent. That is a stronger near-term validation path than D-038's unpaid short pilot or D-033's severe but unvalidated collateral-realisation problem.
- **Why no product is selected:** D-040 still faces CNJ/SisPreq/Central National and B3/CERC/Núclea integration, JURISCAN/JUDIT and operator-side substitutes, no buyer replies/interviews, no quantified manual burden, no budget owner, no pilot willingness and no material Arbitrum requirement. No track scores 3/5 overall.
- **Narrow D-040 wedge to test:** reconciliation exceptions between official judicial/registry state and an operator's internal fund-unit/token allocation. Do not build another registry, court-data API, diligence portal or marketplace.
- **Next:** check existing Preks/Adianta Jus outreach, obtain a redacted workflow and quantified exception, verify official API coverage and test whether independent parties truly require shared state. Kill if existing systems or legal review suffice, or if no budget owner/pilot path emerges.
- **Relationship:** D-029 remains closed NO-GO under D-044. D-033 and D-038 remain problem-validation/exploratory tracks. D-040 is a prioritised discovery lead only, not a candidate or WATCH.
- **Evidence:** [D-045 comparative RWA scorecard](research/RWA_HYPOTHESIS_COMPARATIVE_SCORECARD_2026-11-27.md).


## D-040 evidence update — CNJ implementation and operator outreach (27 November 2026)

- **No decision change:** D-040 remains the leading discovery lead only; not selected, not WATCH, no GO, no implementation.
- Resolução CNJ 705/2026 Art. 35 establishes the Central Nacional as a mandatory module linked to SisPreq. Art. 65 makes exclusive Central National registration/homologation dependent on a future joint CNJ/BCB activation date after deployment (or compatible transitional solution) and authorisation of at least one registry entity.
- CNJ's 3 November announcement confirms cooperation with CNB/CF, B3, CERC and Núclea to develop SisPreq. The official layer is therefore under development; current public evidence does not prove its exclusive API/workflow is live.
- Transitional reconciliation work is a possible temporary pain, not evidence of a recurring product gap. Do not build a migration-only tool.
- Outreach: Preks has not replied. Adianta Jus sent only an automated receipt (protocol 44); no substantive operational response, referral or meeting. No follow-up sent.
- **Next:** monitor CNJ/BCB activation and technical specifications; seek one redacted operator exception that persists beyond activation, with measured burden, named budget owner and bounded pilot willingness. Require material shared-state need before Arbitrum; otherwise kill.
- Sources: https://atos.cnj.jus.br/atos/detalhar/7184 ; https://www.cnj.jus.br/judiciario-e-mercado-financeiro-se-unem-para-modernizar-gestao-de-precatorios/ ; https://www.cnj.jus.br/nova-resolucao-do-cnj-cria-central-de-controle-e-protege-credores-de-precatorios/


## D-040 boundary clarification — 27 November 2026

- **Decision:** do not build the original generic precatório transfer-eligibility / diligence / registry / blockchain assignment proposition.
- **Reason:** Preks publicly offers FIDC SaaS covering digital assignment, seller and case diligence, 20+ certificates, e-signature, Ethereum assignment recording, conditional escrow and FIDC origination/diligence. CNJ/BCB Portaria Conjunta 6/2026 also explicitly scopes national event/status identifiers, audit trails, logs, reconciliation, discharge, duplicate prevention and interoperability into the official SisPreq/Central National programme.
- **Only adjacent discovery question:** downstream allocation/reconciliation of partial receipts from a multi-claim precatório portfolio to FIDC quotas or contractual token/sub-cession holders. A historical Foxbit product document demonstrates that multi-claim baskets and partial payouts have existed, but does not prove a current operational gap.
- **Validation gate:** current redacted workflow + exception frequency + manual hours + measurable financial/control impact + named budget owner + paid pilot path. Kill if existing fund administrator/custodian/servicer accounting already solves it.
- **Status:** this adjacent question is not a candidate, WATCH or GO. No implementation. Arbitrum fit unproven; conventional accounting/API integration is the default.
- **Sources:** https://preks.com.br/para-gestoras/ ; https://atos.cnj.jus.br/atos/detalhar/6958 ; https://statics.foxbit.com.br/tokens/FTPCL-0053.pdf



## D-059 — UK offshore CCUS decommissioning fund governance (28 November 2026)

- **Status:** Exploratory regulatory workflow only; no candidate, WATCH, GO or implementation.
- **Decision:** NO-GO for a generic Arbitrum decommissioning-fund registry, tokenised fund, custody rail or payout contract.
- **Evidence:** SI 2026/632 establishes mandatory ring-fenced funds for offshore CO2 T&S licensees, with approved fund holders/administrators, detailed cost estimates and shared-cost evidence, at least 10% contingency, approved funding/investment strategies, monthly contributions, restricted fund activities and controlled payments. First Track 1 funds are expected nearer commercial operation from 2028.
- **Potential SaaS workflow:** estimate and evidence versioning, monthly contribution reconciliation, investment-strategy compliance, drawdown approval evidence, deficit alerts and regulator audit packs.
- **Why no Arbitrum:** UK legal fund arrangements, independent regulated fund management/custody, bank deposit-taking and Secretary of State approvals are the authoritative control points. A signed API/audit-log SaaS is more appropriate. No multi-party on-chain execution requirement is evidenced.
- **Buyer gap:** no interviews, budget owner, paid pilot, system gap or willingness to pay. Fund administrators, trustees, investment managers and existing finance systems are strong substitutes. The absence of a dedicated vendor found in desk research is not proof of whitespace.
- **Reopen only if:** two independent licensees/administrators identify the same quantified workflow exception beyond their selected systems, name a budget owner and demonstrate that multiple independent parties need a legally meaningful shared state that cannot be handled by approved off-chain arrangements.
- **Evidence:** [D-059 research](research/D059_UK_OFFSHORE_CCUS_DECOMMISSIONING_FUND_GOVERNANCE_2026-11-28.md); SI 2026/632 https://www.legislation.gov.uk/uksi/2026/632/contents/made ; parliamentary scrutiny https://publications.parliament.uk/pa/jt5902/jtselect/jtstatin/47/report.html .


## D-060–D-061 — Carbon registry interoperability and EU capacity rights (28 November 2026)

- **D-060 decision:** NO-GO for a generic Article 6 registry, carbon-credit bridge, tokenized ITMO marketplace or parallel delivery-versus-payment layer. UNFCCC's Article 6.2 International Registry soft-launched on 17 November 2026; national/UNFCCC registries and interoperability guidance already own authoritative accounting and transfer status. Australian CER and I-REC(E) also provide governed registry integration paths. No buyer gap or Arbitrum necessity established.
- **D-061 decision:** NO-GO for a generic EU cross-border electricity capacity-rights ledger, tokenized marketplace, collateral ledger or settlement contract. JAO operates the Single Allocation Platform for EU TSOs and provides auctions, contracts, settlement and collateral management under the EU allocation framework.
- **Evidence gap:** no recurring uncovered exception, quantified manual/financial impact, named budget owner, paid pilot or material shared-state execution requirement.
- **Reopen only if:** a specific downstream workflow outside the authoritative registry/platform is documented by multiple independent buyers, with measurable cost and a legally valid shared execution step that existing APIs or conventional systems cannot provide.
- **Status:** no product selected, no WATCH, no GO, no implementation. No outreach.
- **Evidence:** [D-060–D-061 research](research/D060_D061_CARBON_REGISTRY_AND_EU_CAPACITY_SCREEN_2026-11-28.md).


## D-062–D-063 — PPA settlement and insurer subrogation (28 November 2026)

- **D-062 decision:** NO-GO for generic PPA settlement, invoice reconciliation, negative-price allocation, renewable certificate inventory or tokenized energy marketplace on Arbitrum. There is real manual settlement pain, but CFEX already offers contract modelling, meter-data integration, daily settlement, invoice reconciliation and EAC inventory; ACER lists multiple operating PPA platforms. No uncovered buyer exception or chain requirement established.
- **D-063 decision:** NO-GO for generic inter-insurer subrogation ledger, arbitration marketplace, recovery registry or tokenized settlement layer. Arbitration Forums, carrier claims systems and bilateral insurer portals already cover core arbitration, evidence, recovery and settlement workflows.
- **Evidence gap:** no recurring uncovered exception, quantified incremental cost beyond existing tools, named budget owner, paid pilot or material shared-state execution requirement.
- **Reopen only if:** multiple independent buyers identify the same specific workflow failure outside existing platforms and demonstrate a legally valid shared execution step that is materially better than permissioned SaaS and existing payment rails.
- **Status:** no product selected, no WATCH, no GO, no implementation. No outreach.
- **Evidence:** [D-062–D-063 research](research/D062_D063_PPA_SETTLEMENT_AND_INSURER_SUBROGATION_SCREEN_2026-11-28.md).


## D-064 — Carbon-removal reversal liability (28 November 2026)

- **Status:** Rejected — NO-GO.
- **Decision:** Do not build a generic carbon-removal reversal registry, tokenized buffer pool, permanence ledger or onchain insurance/claims layer.
- **Rationale:** EU Delegated Regulation 2026/2617 defines scheme buffer-pool and insurance mechanisms within its scope; existing certification schemes and insurers control the relevant obligations and claims. CarbonPool, Kita, Oka, CFC and Artio offer adjacent risk-transfer products, and a Verra durability-pilot reversal policy was announced in October 2026. Carbon-storage leasing proposals rely on contract/property law and do not establish a public-ledger need.
- **Reopen only if:** A named scheme, insurer or buyer provides primary evidence of a recurring cross-scheme exception that existing registries/contracts cannot handle, with quantified impact, budget owner and a material shared-state requirement.

## D-065 — Marine bunker quantity/quality disputes (28 November 2026)

- **Status:** Rejected — NO-GO.
- **Decision:** Do not build a generic bunker evidence ledger, BDN registry, claims marketplace, surveyor network or onchain dispute-settlement layer.
- **Rationale:** The problem is real, but the BSI/ADP Clear/Lloyd's Register initiative, Nereus, BunkerGrid and GlobalBQS already address multi-party delivery evidence, survey reporting and claims workflows. Port authorities do not decide private disputes, but commercial workflow gaps can be served by conventional software; Arbitrum does not make measurements or samples truthful.
- **Reopen only if:** A named buyer outside existing coverage demonstrates a recurring, costly interoperability/evidence-acceptance failure that current systems cannot solve and requires legally shared state.

Canonical state unchanged: no product selected, no WATCH, no GO, no implementation authorized.


## D-066 — Aircraft engine lease-return and transition workflow (28 November 2026)

- **Status:** Rejected — NO-GO.
- **Decision:** Do not build a generic engine maintenance-record ledger, LLP passport, lease-return open-item marketplace, maintenance-reserve token or cross-lessor transition registry.
- **Rationale:** Direct commercial platforms already cover the workflow. MTU MLS invested in and deployed TRecs; GE Aerospace ATS is used by Avolon across 1,000+ assets; OLEN offers engine lifecycle/shop-visit/reserve workflows; FLYdocs, AerData/STREAM, Oliver Wyman Vector and specialist services cover adjacent records and transition work. Public-chain state cannot establish maintenance facts, technical acceptance or regulatory airworthiness; controlled SaaS/API systems are a better fit.
- **Reopen only if:** A named lessor/operator supplies a recent redacted cross-platform exception with recurring quantified impact, a budget owner and pilot willingness, and proves legally required shared state cannot be delivered by API, signed evidence or permissioned SaaS.

Canonical state unchanged: no product selected, no WATCH, no GO, no implementation authorized.

## D-067 — General average security collection and adjustment (28 November 2026)

- **Status:** Rejected — NO-GO.
- **Decision:** Do not build a generic GA security-collection portal, parallel registry, tokenized bond/guarantee, onchain cash-deposit custody, contribution settlement or adjustment marketplace.
- **Rationale:** RHL already operates a security-collection portal; Charles Taylor describes dedicated collection technology and a client portal; CMI/IUMI/ICS publish approved standard forms; carriers and marine claims administrators provide adjacent workflows. The adjuster makes the professional adjustment; contractual guarantees and bank/trust accounts provide legal security/custody. Public-chain state cannot establish casualty facts, compel physical cargo release or replace legal custody.
- **Evidence gap:** no residual exception across incumbents, quantified incremental cost, named budget owner, WTP, paid pilot or material Arbitrum shared-state requirement.
- **Reopen only if:** a named adjuster/insurer/carrier supplies a recent redacted cross-system exception with measurable recurring impact, budget owner/pilot willingness and a legally valid shared execution requirement unavailable through portals, APIs, e-signatures and bank/trust arrangements.
- **Evidence:** [D-067 research](research/D067_GENERAL_AVERAGE_SECURITY_COLLECTION_AND_ADJUSTMENT_2026-11-28.md).

Canonical state unchanged: no product selected, no WATCH, no GO, no implementation authorized.



## D-068 — Digital MRV as an Arbitrum product thesis (29 November 2026)

- **Status:** Rejected — NO-GO.
- **Decision:** Do not build a generic dMRV platform, evidence layer, registry integration layer or carbon-credit workflow on Arbitrum.
- **Rationale:** The market and recurring operating costs are real, but Charm/Mangrove, PowerSolve, EP Carbon/Drawn Carbon, Perennial, BlueLayer, Restoration Scope, Open Forest Protocol and registry ecosystems already cover substantial dMRV workflows. The reviewed Charm/Mangrove case is evidence of incumbent value, not whitespace. Registry production integrations are governed; Arbitrum does not validate physical measurements, methodology, VVB conclusions or issuance.
- **Evidence gap:** no independent buyer gap, two-buyer corroboration, paid pilot, willingness to pay for another layer or material public shared-state requirement.
- **Evidence:** [D-068–D-071 synthesis](research/D068_D071_LATEST_RESEARCH_SYNTHESIS_2026-11-29.md). Source URLs and numeric claims require recovery/re-audit before external citation.

## D-069 — EU CBAM compliance operations (29 November 2026)

- **Status:** Rejected — NO-GO as an Arbitrum thesis.
- **Decision:** Do not build generic CBAM supplier-data collection, embedded-emissions calculation, declaration preparation or compliance workflow on Arbitrum.
- **Rationale:** Recurring compliance work and software budgets exist, but the declarant remains legally responsible; sensitive supplier data and calculations fit conventional compliance SaaS, ERP, customs and EU registry workflows. No material public shared-state or on-chain execution need was identified.
- **Scope caveat:** bounded market screen only; not a claim that every CBAM vendor or procurement segment was exhaustively audited.
- **Evidence:** [D-068–D-071 synthesis](research/D068_D071_LATEST_RESEARCH_SYNTHESIS_2026-11-29.md).

## D-070 — Energy flexibility verification and settlement (29 November 2026)

- **Status:** Rejected — NO-GO for a generic Arbitrum product.
- **Decision:** Do not build a generic flexibility measurement, verification, reconciliation or settlement layer on Arbitrum.
- **Rationale:** The operational problem is real, but Piclo, NODES, Sympower and other market platforms/aggregators already cover material parts of meter-data processing, delivery verification, reporting, invoicing, reconciliation and settlement. No specific uncovered buyer exception or legally meaningful Arbitrum shared-state requirement was established.
- **Reopen only if:** a named buyer supplies a recent, recurring, quantified exception outside incumbent coverage and demonstrates pilot willingness and a material shared-state requirement.
- **Evidence:** [D-068–D-071 synthesis](research/D068_D071_LATEST_RESEARCH_SYNTHESIS_2026-11-29.md).

## D-071 — AI-agent security and cross-organization commercial accountability (29 November 2026; closed by D-081)

- **Status:** Rejected — NO-GO.
- **Decision:** Do not build a generic cross-company agent negotiation, mandate/authority, signed transaction/evidence or accountability protocol on Arbitrum.
- **Rationale:** A2CN directly covers agent-to-agent B2B commercial negotiation, mandate/approval context, signed offers and acceptances, deterministic bilateral TransactionRecords, terminal SessionEvidenceRecords, external completion references, and post-commitment delivery/dispute messages. AP2, Visa and Mastercard cover substantial adjacent payment/authorization trust. A2CN's published Shopware work is explicitly development-environment testing with simulated buyers, not production adoption; this is evidence of technical competition, not proven commercial traction.
- **Residual gap:** independent evidence custody, legal interpretation, dispute adjudication and contractual loss allocation are not fully solved by A2CN. However, no recurring production dispute, quantified loss, named buyer/budget owner, pilot willingness, differentiated workflow or material Arbitrum requirement was found. Signed records/hashes can be implemented off-chain; anchoring them on Arbitrum does not determine contract meaning or legal responsibility.
- **Reopen only if:** a buyer supplies a concrete recurring post-commitment dispute outside A2CN and conventional CLM/identity/evidence workflows, quantifies the cost, identifies budget ownership and pilot willingness, and demonstrates a necessary shared on-chain state/execution function.
- **Evidence:** [D-081 A2CN direct-competitor recheck](research/D081_A2CN_DIRECT_COMPETITOR_RECHECK_AND_D071_NO_GO_2026-11-29.md).

Canonical state after D-081: **NO PRODUCT SELECTED · NO GO · NO IMPLEMENTATION AUTHORIZED.** D-071 is closed NO-GO; D-075 remains WATCH only.

## D-072 — Arbitrum Parametric Protection Rail / RainShield (29 November 2026)

- **Status:** Closed — NO-GO by D-080; the earlier WATCH was provisional and is superseded by the source-level red-team.
- **Decision:** Do not build generic parametric climate insurance, oracle-triggered crop payouts or a generic stablecoin settlement rail on Arbitrum. The core workflow is not novel; existing providers include Etherisc (blockchain-native parametric insurance/crop protection) and Arbol (agricultural parametric products with automatic weather-triggered payouts).
- **Rationale:** FGV confirms an incipient Brazilian PSR market, not demand for a separate settlement layer, and identifies basis risk/data quality/farmer-understanding barriers. Pix weakens a speed-only stablecoin thesis. Law 15.040/2024 reserves insurance contracting and claims/coverage decisions to authorised insurers. No buyer, measurable residual workflow, WTP, pilot or material Arbitrum requirement was evidenced.
- **Residual lead:** Multi-beneficiary split settlement of an insurer-approved payout remains exploratory only, not WATCH, not selected and not GO. Reopen only on buyer evidence and legal/technical proof as detailed in D-080.
- **Evidence:** [D-080 red-team](research/D080_RAINSHIELD_RED_TEAM_AND_PARAMETRIC_PAYOUT_RAIL_NO_GO_2026-11-29.md); earlier recovered conversation research: [D-072–D-075](research/RECOVERED_CHAT_RESEARCH_D072_D075_2026-11-29.md).
- **No implementation or outreach authorized.**

## D-073 — Reinsurance collateral coordination (29 November 2026)

- **Status:** Rejected — NO-GO.
- **Decision:** Do not build generic reinsurance collateral management, collateral registry or tokenized collateral layer on Arbitrum.
- **Rationale:** Banks/trustees/custodians and specialist platforms named in the research include BNY, Wilmington Trust, Truist, U.S. Bank, Computershare, HSBC, Resolve, ILS One, OnRe, Re/Cover Re and Tyche/dClimate. Arbitrum cannot replace trustees, custody, legal collateral rights, regulatory recognition, fiat settlement or insolvency protections. No paid-pilot demand or material shared-state need was established.
- **Evidence boundary:** Conversation-recovered findings; original source URLs and full competitor evidence were not preserved. See [recovered research](research/RECOVERED_CHAT_RESEARCH_D072_D075_2026-11-29.md).

## D-074 — Conditional B2B Stablecoin Treasury (29 November 2026)

- **Status:** Research lead only; score 68/100; not selected as a product, no GO.
- **Decision:** Retain only the narrow importer → supplier payment scenario with independent logistics confirmation and financier-controlled conditional release as the precursor hypothesis to D-075. Do not reopen generic stablecoin treasury, payment rails or reconciliation.
- **Rationale:** The scenario may connect commercial performance evidence to payment release and multi-party distribution, but no named buyer, budget, transaction volume, regulated execution route, legal applicability or Arbitrum requirement was validated.
- **Evidence:** [Recovered conversation research](research/RECOVERED_CHAT_RESEARCH_D072_D075_2026-11-29.md).

## D-075 — Evidence-Bound Trade Settlement (29 November 2026)

- **Status:** WATCH only; score 66/100; not GO.
- **Decision:** Retain a narrow execution-layer hypothesis linking commercial contract conditions, eBL/title attestations, inspection/logistics evidence, partial payments and dispute holds/refunds to execution by a regulated payment/escrow provider. Do not build an eBL registry, generic trade-finance platform, stablecoin wallet or replacement for regulated providers.
- **Competitors/adjacencies named:** Ripple + Unloq, Caravel, Cadabra, Trustless Work, CargoX, STANDAGE, DCP, Circle, BVNK, Bitso and Fireblocks. Capabilities and geography require a fresh competitor audit.
- **Market signals mentioned but unverified:** 80–85% open-account trade; 30–90-day terms; HKMA manual/fraud/duplicate-financing issues; Brazilian freight-forwarder financing cycles of 40–60 days. Original URLs and definitions were not preserved; do not cite these figures externally.
- **GO blockers:** named payer/budget owner; recurring transaction volume and redacted cases; differentiated gap beyond current providers; accountable verifier; regulated payment/escrow/custody partner; defined jurisdiction/legal treatment; material Arbitrum advantage over signed attestations/APIs/conventional escrow; explicit bounded-pilot willingness.
- **Next step:** one compact validation of payer/budget, controlled execution mechanism and Arbitrum necessity. If those fail, close NO-GO. No outreach without explicit permission; no implementation without separate GO.
- **Evidence:** [Recovered research](research/RECOVERED_CHAT_RESEARCH_D072_D075_2026-11-29.md).

Historical status at the time of the recovered D-072–D-075 conversation (superseded by D-081, D-083 and D-087): D-071/D-075 were then WATCH; D-072/D-073 were NO-GO; D-074 was then a research lead. Current canonical state is recorded by the latest D-087 entry: no active WATCH, no product selected, no GO.



### Primary-source competitor recheck — 29 November 2026

Official materials now confirm substantial overlap with the broad product shape: STANDAGE/Digitrad Payments describes conditional release of payment against eBL/title and shipment/inspection conditions (its page says the payment product is being built with a Japanese bank); Trustless Work documents role-based milestone escrow, evidence, tranche release and disputes; CargoX documents blockchain-backed transfer of eBL and other title documents; BVNK provides API-based stablecoin payment and conversion infrastructure. Caravel's search-indexed page describes documentary escrow and atomic title/payment swap, but its live site is private preview, so availability/deployment is unverified. STANDAGE's 500+ clients and 7,060 buyers are Boueki Cloud figures, not Digitrad Payments traction.

This does not prove all trade corridors are served, but it invalidates a generic evidence-bound trade-settlement positioning. **D-075 remains WATCH only pending one specific underserved corridor and recurring buyer exception.** If the buyer, repeat cases, accountable verifier, lawful regulated execution or material Arbitrum requirement cannot be established, close NO-GO. See [D-071/D-075 primary-source recheck](research/D071_D075_PRIMARY_SOURCE_COMPETITOR_RECHECK_2026-11-29.md).
## D-080 — RainShield red-team follow-up (29 November 2026)

- **Status:** NO-GO; closes the earlier D-072 WATCH.
- **Decision:** Do not select or build RainShield / a generic Arbitrum parametric climate-insurance payout rail. Oracle-triggered parametric crop payouts already exist, including blockchain-native offerings. FGV's early-market figures do not demonstrate demand for another settlement layer; basis risk, data quality and farmer understanding remain more fundamental adoption barriers. Pix already provides instant 24/7 BRL settlement, and Law 15.040/2024 reserves insurance contracting and coverage/liquidation decisions to authorised insurers.
- **Residual lead:** multi-beneficiary split settlement of an insurer-approved payout (farmer/lender/input supplier) is exploratory only, not WATCH. No evidence of material volume, buyer budget, recurring cost, incumbent gap, pilot willingness or Arbitrum necessity.
- **Reopen only with:** named budget owner, two independent buyer confirmations, redacted real workflows, measured frequency/cost, proof existing claims/ERP/bank/Pix systems fail, explicit pilot willingness, legal/capital/custody review and material shared-state requirement.
- **Evidence:** [D-080](research/D080_RAINSHIELD_RED_TEAM_AND_PARAMETRIC_PAYOUT_RAIL_NO_GO_2026-11-29.md).
- **Canonical state:** NO PRODUCT SELECTED · NO GO · NO IMPLEMENTATION AUTHORIZED. D-071 and D-075 remain WATCH; D-072 is closed NO-GO. No outreach.



## D-078 — EV charging roaming and clearing (29 November 2026)

- **Status:** Rejected — NO-GO for a generic Arbitrum product.
- **Decision:** Do not build a generic EV charging roaming, clearing, reconciliation or settlement layer on Arbitrum.
- **Rationale:** The reviewed market already includes roaming/clearing providers Hubject, Gireve and e-clearing.net, plus operational platforms such as GreenFlux and Virta. They cover material portions of session exchange, clearing, reconciliation, dispute handling and settlement. Charging-session truth originates off-chain; no legally meaningful shared-state action requiring Arbitrum was identified.
- **Evidence gap:** No named CPO/eMSP buyer, redacted recurring exception outside incumbent coverage, incremental cost, budget owner, pilot willingness or material Arbitrum requirement.
- **Reopen only if:** A named operator proves a recurring exception outside existing platforms, quantifies the incremental cost and demonstrates why APIs/signed evidence/clearing systems are insufficient.
- **Evidence boundary:** Conversation-recovered desk research; direct URLs and source excerpts were not preserved. See [D-078/D-079 follow-up](research/D076_D077_EV_ROAMING_AND_DECENTRALIZED_COMPUTE_2026-11-29.md).

## D-079 — Decentralized GPU/compute marketplace (29 November 2026)

- **Status:** Rejected — NO-GO for a generic marketplace.
- **Decision:** Do not build another generic decentralized GPU/ML compute marketplace, provider-discovery layer or escrow wrapper.
- **Rationale:** Akash Network, VirtEngine, Gensyn and ARL Protocol already offer overlapping compute marketplace, escrow, usage verification or task-verification concepts. Token escrow alone does not prove useful or correct compute output. No differentiated buyer workflow or Arbitrum-specific advantage was established.
- **Scope caveat:** This does not reject all compute verification or AI infrastructure. A concrete buyer workload and a gap beyond existing providers would be required to reopen.
- **Evidence gap:** No named enterprise buyer, paid workload, quantified loss, budget owner, pilot commitment or material Arbitrum requirement.
- **Evidence boundary:** Conversation-recovered desk research; direct URLs and source excerpts were not preserved. See [D-076/D-077 follow-up](research/D076_D077_EV_ROAMING_AND_DECENTRALIZED_COMPUTE_2026-11-29.md).

Canonical state after D-078/D-079: **NO PRODUCT SELECTED · NO GO · NO IMPLEMENTATION AUTHORIZED.** D-071 and D-075 remain WATCH; D-072, D-073, D-078 and D-079 are NO-GO. D-076 and D-077 are not assigned in this decision ledger.


## D-081 — A2CN direct-competitor recheck and D-071 closure (29 November 2026)

- **Status:** Completed — D-071 NO-GO.
- **Decision:** Close the generic inter-company agentic commercial accountability thesis. Do not build a competing negotiation/mandate/signed-evidence protocol or generic Arbitrum audit layer.
- **Evidence:** A2CN repository and protocol/evidence documentation directly cover commercial negotiation, mandate context, signed acts, bilateral transaction records, terminal evidence, external completion references and post-commitment dispute messages. Its Shopware case study explicitly describes development-environment tests with simulated buyers, not production adoption. Current implementation limits are documented by A2CN itself; they do not establish buyer demand for a separate product.
- **Unresolved but insufficient:** neutral evidence custody, legal interpretation, dispute adjudication and contractual liability allocation remain possible gaps, but no real recurring production incident, buyer, budget, quantified loss, pilot willingness or material Arbitrum requirement was identified.
- **Evidence:** [D-081 report](research/D081_A2CN_DIRECT_COMPETITOR_RECHECK_AND_D071_NO_GO_2026-11-29.md); primary sources at https://github.com/A2CN-protocol/A2CN, https://a2cn.io/protocol, https://a2cn.io/evidence and https://a2cn.io/case-studies/shopware.
- **Consequence:** D-075 Evidence-Bound Trade Settlement is now the sole WATCH hypothesis. No product selected, no implementation GO.


## D-082 — Brazil–China soybean trade corridor preliminary screen (29 November 2026)

- **Status:** Preliminary corridor lead under D-075; not selected, no GO.
- **Finding:** USDA's Brazil Soybean Transportation Guide reports 85.4 million metric tons and $34.5 billion in Brazilian soybean exports to China in 2025. Reuters documented a March 2026 phytosanitary inspection disruption that delayed certificates at Brazilian ports and increased demurrage costs. Brazil's official Siscomex guidance already describes open-account, documentary collection and letter-of-credit mechanisms.
- **Interpretation:** The corridor is large and a real operating disruption occurred, but the evidence is one disruption cluster, not proof of recurring settlement failure or a buyer-funded software gap. Existing banks, inspection/certification bodies, eBL and ERP workflows remain to be tested against a specific case.
- **Arbitrum fit:** not demonstrated. Physical cargo quality and official certification remain off-chain; signed evidence/API workflows may be sufficient. No multi-party on-chain execution requirement is established.
- **Next test:** named exporter/importer/financier with multiple redacted shipments, quantified demurrage/document/financing loss, budget owner, current workflow failure, accountable verifier and lawful execution route. No outreach without explicit permission.
- **Evidence:** [D-082 report](research/D082_BRAZIL_CHINA_SOYBEAN_TRADE_CORRIDOR_PRELIMINARY_SCREEN_2026-11-29.md); USDA https://ams-prod.azureedge.us/sites/default/files/media/Brazil_Soybean_Transportation_Guide_2025_.pdf; Reuters https://www.reuters.com/world/china/tighter-checks-disrupt-brazilian-soybean-exports-china-2026-03-13/; Siscomex https://www.gov.br/siscomex/pt-br/servicos/aprendendo-a-exportar/7-negociacao-com-o-importador/modalidades-de-pagamento.


## D-083 — Brazil–China soybean corridor kill-test and D-075 closure (29 November 2026)

- **Status:** D-082 corridor NO-GO; D-075 Evidence-Bound Trade Settlement NO-GO.
- **Finding:** The March 2026 phytosanitary disruption was real, but MAPA's plant-health defence secretary told CNN Brasil on 8 September 2026 that the bilateral issue had been resolved through technical alignment and subsequent shipments would be monitored. MAPA's certification documentation describes SIGVIG 3.0 and SHIVA, electronic phytosanitary certificates, unique identifiers, official authenticity checks and SHIVA's connection to the IPPC ePhyto Hub using standardized UN/CEFACT e-CERT/XML. USDA's September 2026 mid-year report attributes rising freight rates to record production/exports, demand, minimum freight policy, restricted truck availability and corridor congestion—not a documentary settlement failure.
- **Interpretation:** Corridor scale does not create software demand. The only concrete D-075 corridor test did not establish a persistent recurring buyer problem. The generic D-075 shape already overlaps STANDAGE/Digitrad Payments, Caravel, CargoX, Trustless Work, BVNK and incumbent banks/eBL/ERP systems.
- **Arbitrum fit:** not demonstrated. Official digital certificate authenticity is already verifiable; no cross-company state transition requiring public shared execution was identified. APIs, signed documents and conventional workflows remain sufficient absent contrary buyer evidence.
- **Decision:** close D-075 NO-GO. No buyer, budget owner, repeat-case frequency, quantified addressable loss, pilot willingness, regulated execution route or material Arbitrum requirement was established. Reopen only on new primary evidence from a named buyer showing a recurring exception outside existing systems.
- **Sources:** [D-083 report](research/D083_BRAZIL_CHINA_SOYBEAN_CORRIDOR_KILL_TEST_AND_D075_NO_GO_2026-11-29.md); MAPA https://www.gov.br/agricultura/pt-br/assuntos/sanidade-animal-e-vegetal/sanidade-vegetal/exigencias-fitossanitarias/certificacao-fitossanitaria; CNN Brasil https://www.cnnbrasil.com.br/agro/impasse-sobre-embarques-de-soja-a-china-foi-superado-diz-secretario/; USDA https://ams-prod.azureedge.us/sites/default/files/media/1st-2nd_Quarter_2026.pdf.


## D-084 — Orbit upgrade readiness and cross-operator compatibility (29 November 2026)

- **Status:** **NO-GO by D-085; closed.** Not WATCH or selected.
- **Signal:** Nitro issue #4717 records a July 2026 Robinhood testnet release mismatch that caused six independent nodes to diverge; a second operator reported the same failure. Offchain Labs confirmed the incident affected its public RPC, sequencer nodes, Alchemy, QuickNode, Tenderly and Fireblocks, and said it was resolved after deploying a fixed release. Other Orbit operator issues report archive-node crashes/RPC memory growth (#4736), tracing correctness (#4771), and missing resumable deployment checkpoints (#287). The theoretical staker-refund cap (#430) is not counted as a real incident.
- **Potential workflow:** collect signed readiness evidence from independent node/validator operators before a chain owner schedules an irreversible ArbOS upgrade, covering Nitro build, nitro-contracts version, WASM module root, validator machine availability and post-upgrade checks.
- **Existing coverage:** official Arbitrum upgrade runbook, monitoring scripts, Prometheus metrics, WIP chain verification script, Chain SDK/Chain Actions, and RaaS providers QuickNode, Caldera, Conduit, AltLayer, Gelato, Asphere, Alchemy and Zeeve. Gelato's official Rollups page explicitly advertises 24/7 monitoring/management, automated upgrades, autoscalable RPCs and unified monitoring/alerts; this materially narrows the generic gap (marketing claims, not independently verified outcomes).
- **Commercial status:** no named buyer, recurring purchase decision, quantified loss, budget owner, WTP, pilot or evidence that RaaS providers do not already solve the workflow.
- **Arbitrum fit:** possible if independent operators require an enforceable shared readiness state; not established. Signed attestations/CI/dashboard may be sufficient.
- **Kill-test result:** Robinhood Chain's official docs identify a permissioned/allowlisted validator set and multiple RPC/data providers, but do not establish independently operated validators coordinating upgrades or a buyer for neutral attestations. Official Arbitrum runbook, monitoring and RaaS coverage further narrow the gap. No named buyer, recurring cost, budget owner, WTP, pilot or material on-chain quorum need was found.
- **Decision:** close D-084 NO-GO. Reopen only on new primary evidence from a chain owner showing a recurring multi-operator failure, quantified cost, buyer budget and need beyond provider/internal workflows. No outreach without explicit permission.
- **Evidence:** [D-084 report](research/D084_ORBIT_UPGRADE_READINESS_AND_CROSS_OPERATOR_COMPATIBILITY_2026-11-29.md); Nitro #4717 https://github.com/OffchainLabs/nitro/issues/4717; #4736 https://github.com/OffchainLabs/nitro/issues/4736; #4771 https://github.com/OffchainLabs/nitro/issues/4771; nitro-contracts #287 https://github.com/OffchainLabs/nitro-contracts/issues/287; official upgrade runbook https://developer.arbitrum.io/launch-arbitrum-chain/operate/upgrade-runbook; monitoring https://developer.arbitrum.io/launch-arbitrum-chain/operate/monitoring.


## D-085 — D-084 Orbit readiness buyer/operator-model kill-test (29 November 2026)

- **Status:** NO-GO; closes D-084.
- **Decision:** Do not build a generic Orbit upgrade-readiness dashboard, checklist, attestation registry or on-chain quorum gate.
- **Evidence:** Robinhood Chain's official node guide documents a permissioned BoLD validator set requiring allowlist inclusion and a 1 WETH bond. Its separate RPC provider list names infrastructure endpoints but does not establish independent validator operators coordinating upgrades. Arbitrum's official RaaS directory, upgrade runbook and monitoring suite cover substantial operations scope; Gelato also markets automated upgrades and 24/7 management. The July 2026 Robinhood Nitro release mismatch was real and maintainer-confirmed, but it does not prove a recurring buyer-paid readiness gap.
- **Missing:** named buyer, multi-operator validator workflow, repeated costly incidents, quantified loss, budget owner, WTP, pilot willingness and material Arbitrum quorum requirement.
- **Evidence boundary:** public docs and GitHub issue evidence only; no customer contact, interview, pilot or spend data. Failure to find public evidence is not proof no private pain exists.
- **Primary report:** [D-085](research/D085_ORBIT_UPGRADE_READINESS_BUYER_KILL_TEST_AND_D084_NO_GO_2026-11-29.md).

Canonical state remains **NO PRODUCT SELECTED · NO GO · NO IMPLEMENTATION AUTHORIZED. No active WATCH hypothesis.** Next discovery must be a bounded, issue-driven search for a new Arbitrum operational problem; do not revive closed hypotheses or conduct outreach without explicit permission.


## D-086 — Nitro issue-scan reconciliation (29 November 2026)

- **Status:** NO-GO for a new generic Nitro/RPC reliability product; no new WATCH created.
- **Decision:** Recent Nitro reports do not create a differentiated product candidate. #4736 tracing race/archive memory and #4785 feed reconnect behavior are node/client defects with upstream fix paths (D-011); wide log-range friction remains covered by D-013; #4788 wrong-height logs remains within D-024's narrow historical technical lead; #4770 was already found not to be a true execution stall. #4729 is a disk/inode exhaustion and freezer-recovery defect, not an external product gap.
- **Competition/substitutes:** official Arbitrum monitoring, Nitro metrics and sequencer troubleshooting; RouteMesh multi-provider data freshness/correctness; Alchemy benchmarks; RPCNode.IO method-level provider reliability.
- **Missing:** new independent buyer, quantified recurring loss, budget owner, willingness to pay, pilot, and unmet workflow beyond upstream/provider/indexer controls.
- **Primary report:** [D-086](research/D086_NITRO_ISSUE_SCAN_RECONCILIATION_NO_NEW_PRODUCT_2026-11-29.md).
- **Stop:** do not continue scanning Nitro issues to manufacture a candidate. Reopen only on new buyer-backed evidence.


## D-087 — D-074 conditional B2B stablecoin treasury competitor and Arbitrum kill-test (29 November 2026)

- **Status:** CLOSED — NO-GO.
- **Decision:** Close D-074 as a standalone product direction. Do not revive generic stablecoin treasury, conditional payments, trade escrow, payment orchestration or reconciliation as a new Arbitrum product.
- **Rationale:** PayKeeper directly markets segregated escrow, independent condition verification, conditional release, cross-border trade using fiat/stablecoins, multi-party disbursement, dispute holds and an API/sandbox. Tempest markets the same trade-finance bundle with eBL, inspection and ERP integration. Taysiro markets signed PO conditions, ring-fenced payment, delivery-triggered release and receivables financing, while explicitly stating its architecture requires no blockchain. Circle and Fireblocks cover generic treasury movement, policy controls and approvals. These are vendor-published capability claims, not independently verified market traction, but they make the proposed generic product shape undifferentiated.
- **Buyer evidence:** No named buyer, budget owner, recurring real cases, quantified workflow cost, WTP, pilot, accountable verifier or corridor-specific legal/escrow route was established.
- **Arbitrum fit:** Smart-contract escrow is technically feasible, but no buyer need for neutral public shared state or execution beyond regulated escrow/API workflows was demonstrated. Custody, licensing, inspection liability, disputes, fiat conversion and ERP integration remain off-chain dependencies.
- **Consequences:** D-074 is closed NO-GO. D-075 was already closed NO-GO by D-083; this closes its predecessor hypothesis as well. No active WATCH, no product selected, no GO, no implementation authorization.
- **Primary report:** [D-087](research/D087_D074_CONDITIONAL_B2B_STABLECOIN_TREASURY_NO_GO_2026-11-29.md).
- **Limits:** PayKeeper licensing/banking/SOC 2/integration statements and Tempest/Taysiro/SRC customer or deployment claims were not independently verified. No outreach, buyer interviews, WTP or pilots are claimed.
