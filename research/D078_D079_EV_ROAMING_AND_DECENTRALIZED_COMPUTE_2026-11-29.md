# D-078/D-079 — EV charging roaming and decentralized compute (29 November 2026)

## Scope and evidence boundary

This report records the follow-up desk research summarized in the 29 November research conversation. The decision IDs are D-078 (EV charging roaming/clearing) and D-079 (decentralized GPU/compute marketplace); D-076 and D-077 are not assigned by this report. It is not a fresh source-level audit: the conversation's web citation markers did not preserve direct source URLs or full excerpts in the repository-writing session. Competitor names and workflow descriptions below are retained as research leads, not independently reverified claims. No customer interviews, buyer commitments, paid pilots or willingness-to-pay confirmations are claimed.

The report also records an update to D-071 (agentic commerce). It does not create a new candidate or change D-071's WATCH status.

## D-078 — EV charging roaming and clearing

### Hypothesis screened

A shared workflow for reconciling EV charging sessions, roaming records, invoices, payment timing and disputes between charge-point operators (CPOs) and e-mobility service providers (eMSPs).

### Findings from the reviewed research

- The operational problem is credible: multiple roaming counterparties exchange charging-session records and commercial terms; discrepancies can create reconciliation work, delayed revenue and disputes.
- Existing ecosystem and platform providers named in the review include Hubject, Gireve and e-clearing.net for roaming/clearing, and GreenFlux and Virta for charging operations, reconciliation and payment workflows.
- The reviewed material indicated that existing providers already cover significant portions of roaming, clearing, session validation, reconciliation, dispute handling and settlement. This is not a demonstrated greenfield workflow.
- No named CPO/eMSP buyer supplied a redacted recurring exception, incremental cost beyond current platforms, budget owner or pilot willingness.

### Arbitrum test

Charging-session facts originate in chargers, roaming platforms and operator systems. A public chain cannot establish that a charging session occurred, validate meter accuracy or override contractual/network clearing rules. APIs, OCPI records, conventional clearing systems and signed evidence appear better aligned with the demonstrated workflow. No legally meaningful shared-state action requiring Arbitrum was identified.

### Decision

**NO-GO for a generic EV roaming, clearing, reconciliation or settlement product on Arbitrum.**

Reopen only if a named operator demonstrates a recurring exception outside existing roaming/clearing providers, quantifies the incremental cost and identifies a multi-party action for which public shared state is materially better than existing APIs and clearing arrangements.

## D-079 — Decentralized GPU/compute marketplace

### Hypothesis screened

A new marketplace for decentralized GPU/ML compute, potentially differentiated through verification of completed work, escrow and dispute handling.

### Findings from the reviewed research

The competitor set named in the review already includes:

- **Akash Network** — decentralized compute marketplace with provider bidding and onchain payment/escrow mechanisms.
- **VirtEngine** — compute marketplace and resource-usage verification/escrow workflows.
- **Gensyn** — decentralized ML compute and verification-oriented mechanisms.
- **ARL Protocol** — GPU marketplace with escrow and validator/re-execution concepts.

The reviewed comparison suggests that a generic GPU marketplace, provider discovery layer or basic escrow/verification wrapper would overlap existing protocol roadmaps and product capabilities. The existence of these products does not prove that every compute-verification problem is solved; it does mean a new generic marketplace is not a defensible starting point.

No named enterprise buyer, paid workload, unmet verification exception, quantified loss, budget owner or pilot commitment was identified.

### Arbitrum test

A marketplace can use onchain escrow, but that alone does not establish an Arbitrum-specific advantage. Compute quality and correct task execution require verifiable workloads, reproducibility, trusted hardware/attestation or independent verification mechanisms; token escrow does not prove useful output. No buyer workflow was identified where Arbitrum is materially better than the existing networks and protocols already serving this category.

### Decision

**NO-GO for another generic decentralized GPU/compute marketplace or escrow wrapper.**

Do not generalize this decision into a rejection of all compute verification or AI infrastructure. Reopen only on a concrete buyer-side workload and a verified gap beyond existing providers, with measurable economic impact and a material Arbitrum requirement.

## D-071 follow-up — agentic commerce

The follow-up review compared the broad agent-commerce/payment-authority framing with Google AP2, Visa Agentic Commerce, Mastercard Agent Pay Trust Framework and related machine-payment work. These are substantial adjacent efforts. Therefore, do not pursue another general agent payment protocol, agent authorization standard, wallet, payment rail or generic trust framework.

The only residual question remains the narrow D-071 hypothesis: whether two independent organizations using agents need a separately purchased mechanism to connect commercial scope/authority, execution evidence and responsibility when an agent-caused exception occurs. This remains unproven. No buyer, budget, repeatable paid workflow, pilot willingness or Arbitrum necessity has been established.

**Status unchanged: WATCH only.** This is a refinement of D-071, not a new product decision.

## Correction and reconciliation with existing decisions

- Generic energy-flexibility measurement/reconciliation/settlement is already **D-070 NO-GO**. A prior conversational suggestion to keep “energy flexibility assurance” at WATCH conflicts with the repository's competitive recheck and is not adopted. D-070 remains NO-GO unless new primary buyer evidence identifies a specific uncovered exception.
- D-071 remains the only WATCH from D-068–D-071. This report does not promote it to GO or selected status.
- The wider repository also contains D-072 and D-075 WATCH hypotheses; this report does not override them or select among the existing WATCH items.

## Work performed and limitations

- Research/documentation synthesis only.
- No organisations contacted.
- No buyer interviews, paid pilots, WTP confirmations or customer commitments.
- No application code, dependencies, tests, build, CI, deployment or infrastructure changed.
- No tests, lint or build run or claimed.
- Direct source URLs and source-level excerpts for this follow-up were not available in the conversation context; verify primary sources before using these findings in an application or pitch.
