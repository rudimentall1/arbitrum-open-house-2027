> **Canonical status (29 November 2026; latest buyer-first update): NO PRODUCT SELECTED · NO GO · NO IMPLEMENTATION AUTHORIZED.** D-075 Evidence-Bound Trade Settlement = NO-GO; D-081 audited-baseline drift monitoring = WATCH, one bounded kill test only; D-082 financial-integrity monitoring and D-083 Stylus cache operations are not advanced. D-071 remains a separate historical WATCH, not the current active workstream. See [D-081–D-083 research](research/D081_D083_ARBITRUM_BUYER_FIRST_DISCOVERY_2026-11-29.md).


# Arbitrum Open House 2027 — Buildathon Lab

Research and product-discovery workspace for Arbitrum Open House São Paulo 2027.

## Current project state

**No product selected. No GO decision. No MVP or implementation authorized. The active validation focus is D-081 audited-baseline drift monitoring; all other current candidates are parked or closed. Do not restart broad sector discovery.**

- D-029 cross-border commodity collateral / warehouse-lien verification was closed NO-GO by D-044 after a competitive recheck found direct overlap with Secro and Crodax and no validated differentiated buyer workflow. There is currently no WATCH or selected product.
- D-033 rejected generic tokenised-fund servicing, private-credit servicing, collateral monitoring/orchestration, and asset/NAV verification because existing institutional and specialist providers cover the obvious workflows.
- The D-033 collateral-realisability-under-stress question remains a problem area only, not a candidate or WATCH. D-038 now runs in parallel: an exploratory hypothesis for evidence operations around the Brazilian CVM DLT Pilot (regulator read-only access, audit trails, APIs, incident evidence and off-chain/oracle reporting). Four research requests were sent to CSD BR, Liqi, Núclea and BEE4; no replies yet. D-038 is not a candidate, WATCH or GO, and Arbitrum fit remains unproven. D-039 screened Brazil's SBCE carbon-asset/MRV infrastructure: the Central Registry is being built by Serpro, the first MRV obligations start in 2027 and the first CBE asset market is planned from 2030. Existing MRV and registry platforms plus no demonstrated Arbitrum requirement led to NO-GO as an Arbitrum product thesis; no new WATCH. D-040 opened an exploratory lead on precatório transfer-eligibility and token-allocation reconciliation after CNJ Resolução 705/2026. CNJ/SisPreq and B3/CERC/Núclea are building the official registry; JURISCAN, JUDIT and operator platforms already cover much of the adjacent workflow. Outreach sent to Preks and Adianta Jus; no replies yet. D-040 is not selected, not WATCH and has no Arbitrum fit established. D-041 screened duplicatas escriturais: real operational pain exists, but V360, Monkey, Núclea and B3 directly cover the obvious workflows, while regulated bookkeepers/registrars and ERP systems leave no demonstrated Arbitrum role. D-041 is NO-GO as an Arbitrum thesis. D-042 screened CPR collateral: B3/BBM and authorised registrars already cover uniqueness, collateral splitting and lifecycle APIs, so it is NO-GO. D-043 screened Brazil CDA/WA and physical inventory collateral: B3/authorised depositaries, Conab/SICARM, Bureau Veritas, Somar Agro and INTEGRO overlap the obvious registry, warehouse-identification and monitoring products; it is NO-GO as a standalone Arbitrum thesis. D-044 superseded D-029's earlier WATCH with NO-GO after competitive review; there is currently no WATCH. D-036 initiated outreach to Eurex and CME; D-037 added CME's one-hour liquidation / committed-liquidity-facility criterion and Eurex's 2 December default-management exercise. No operator reply or customer validation has yet been obtained.
- D-026 private-credit servicing and D-028 stablecoin payment operations remain NO-GO. D-030, D-031 and D-032 remain closed for their screened scopes.
- D-007/D-008 (issue-driven method and old GapGuard WATCH) and D-010–D-024 technical leads are historical research, not active product candidates after D-026.
- Verigate is explicitly excluded. The earlier generic RWA Servicing Copilot is not reopened.

## Read this first

1. AGENTS.md — mandatory project and engineering rules.
2. PROJECT_CONTEXT.md — canonical current state and architecture/research context.
3. DECISIONS.md — durable decisions and superseded hypotheses.
4. TASKS.md — the only active work queue.
5. docs/FINAL_PROJECT_REVIEW_2026-11-27.md — full repository audit and final conclusion.
6. RESEARCH_LOG.md and WINNER_MAP.md — consolidated evidence and hackathon context.
7. docs/SESSION-CHECKPOINT.md — latest handoff.

## Repository map

- AGENTS.md — working rules.
- PROJECT_CONTEXT.md — canonical project state.
- TASKS.md — active work queue and GO gate.
- DECISIONS.md — decision history D-001 onward.
- RESEARCH_LOG.md — consolidated historical and current research.
- HISTORY_RECONSTRUCTION.md — recovered earlier project history and evidence limits.
- WINNER_MAP.md — selected Arbitrum/Open House winner analysis.
- docs/FINAL_PROJECT_REVIEW_2026-11-27.md — repository-wide audit.
- docs/SESSION-CHECKPOINT.md — session handoff.
- research/ — 30 supporting research reports.
- package.json — minimal Node.js metadata; no runtime dependencies.
- src/README.md and tests/README.md — intentional placeholders.

## Current next step

Run one bounded kill test for D-081 **Audited Baseline Integrity Monitor** only. Establish whether Hexens Glider, OpenZeppelin Defender or Tenderly already cover audited-baseline-to-live-state drift detection; verify technical feasibility and baseline provenance; identify one recurring buyer-valued workflow and budget owner; and state honestly whether Arbitrum provides distribution only or a technical advantage. If no differentiated gap and credible recurring budget survive, close NO-GO. No outreach or implementation is authorized.

D-075 Evidence-Bound Trade Settlement is closed NO-GO. D-082 financial-integrity monitoring and D-083 Stylus cache operations are screened alternatives, not active candidates. D-071 remains a separate historical WATCH and is parked for this workstream. No product is selected.

## Implementation GO gate

Product selection may be provisional and evidence-weighted before all interviews are complete; unresolved assumptions must be explicit. The following gate applies before MVP/product implementation:

- Named economic buyer and budget-owning role.
- Two independent buyer/operator confirmations of the same recurring pain.
- Redacted real incidents or workflow examples.
- Measured frequency and economic/operational impact.
- A differentiated gap beyond current vendors, standards and internal workarounds.
- Explicit willingness to run a bounded pilot.
- A material reason Arbitrum shared state is required; do not force blockchain if APIs, signed attestations or conventional databases suffice.

## Open House São Paulo 2027

The official program currently lists an online Buildathon for 8–28 February 2027 ($100K in prizes/grants) and a separate São Paulo Founder House with dates to be announced ($235K). They are independent phases. Recheck official dates, eligibility, deployment and prize conditions before applying.

- Official program: https://openhouse.arbitrum.io/
- Buildathon terms: https://openhouse.arbitrum.io/sao_paulo_version_open_house_buildathon_terms_and_conditions.pdf

## Engineering status

This is currently a research/documentation repository. There is no product implementation, application test suite, runtime dependency, build pipeline or CI workflow. package.json exposes npm test via Node's built-in test runner, but no tests have been added. Do not claim tests pass. No code should be added until a GO decision and explicit implementation authorization.

## Evidence discipline

Public-source desk research is not customer discovery. Vendor statements, regulations, GitHub issues, job postings, hackathon wins and ecosystem growth are not buyer interviews or willingness-to-pay. Keep facts, hypotheses, historical leads and decisions distinct.