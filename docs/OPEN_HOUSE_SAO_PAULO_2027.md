# Open House São Paulo 2027 — PortaMargin competition plan

**Target:** online Buildathon, 8–28 February 2027. Keep Founder House as a second, separate application opportunity if the team has a compelling working product and can attend in person in São Paulo. Registration is shown as open on the program page supplied by the team; eligibility and application acceptance must be confirmed through the official application.

## Program facts to plan against

The program page supplied by the team describes two independent phases: Buildathon (online, 8–28 Feb 2027; $100K prizes/grants) and Founder House (in person in São Paulo, dates TBA; $235K prizes/grants). Buildathon categories shown are General ($30K/$15K/$10K), Promising Products ($7K/$5K/$3K), and case-by-case grants ($30K). Founder House is separate and has its own Champions, Robinhood Chain, Promising Products and grants categories. These amounts and categories are organizer-announced and can change; re-check prior to registration/submission.

The official Buildathon terms surfaced through search state event dates 8–28 February 2027, submission deadline 28 February at 11:59 PM BRT, winner announcement 8 March 2027, online format, and Arbitrum/South America focus while open to all eligible participants. Submission must be functional, demonstrable, submitted on time, and deployed to Arbitrum Sepolia, Arbitrum One or a custom Orbit chain. Existing work can qualify only if meaningfully adjusted during the Buildathon; trivial code changes do not satisfy that requirement. Judging includes innovation, technical implementation, Arbitrum use, impact, presentation, and a novelty bonus. Official source: [São Paulo Buildathon Terms](https://openhouse.arbitrum.io/sao_paulo_version_open_house_buildathon_terms_and_conditions.pdf). The official landing page supplied by the team is https://openhouse.arbitrum.io/.

## Positioning

**One-sentence pitch:** PortaMargin lets clearing-member and broker teams rehearse client-portfolio portability before a default, and gives every party a shared, independently verifiable record of readiness, approvals, timing and drill outcomes—without publishing sensitive portfolio data.

**Wedge:** pre-default operational portability drills and verifiable cross-party evidence; not a CCP replacement, custodian, collateral optimizer, legal workflow or claim of regulatory certification.

**Differentiator to prove, not merely claim:** one canonical synthetic package commitment approved by three separate participant wallets, with an Arbitrum lifecycle record that independent viewers can verify while private operational data remains offchain.

## Judging rubric translated into evidence

| Criterion | PortaMargin proof to show | Must be true before submission |
|---|---|---|
| Innovation / novelty | A portability readiness drill that can be repeated before default; independent cross-party sign-off and auditable exception/SLA trail | Clearly distinguish this from generic document checklist, escrow or post-default CCP process; show a real drill outcome |
| Technical implementation | Canonical package, deterministic commitment, exact-version approvals, access control, lifecycle/deadline invariants, readable event timeline | CI green; independently reproducible test; no fake success; failure cases shown; deployed source/artifact matched to the address |
| Use of Arbitrum | Real participant transactions and state/event evidence on Arbitrum Sepolia; use explorer links in demo | Actual Sepolia deployment and complete lifecycle executed from participant wallets; never substitute mocked transaction hashes |
| Potential impact | Explain how earlier readiness and rehearsal can reduce coordination uncertainty during a member default | Label all benefits as hypotheses until validated; obtain non-confidential feedback from prospective operators, do not imply endorsements |
| Presentation | A short, rehearsed end-to-end narrative with visible roles, package hash/version, approvals, state, events and exceptions | Reliable deployed demo, backup recording, concise architecture/privacy boundary and failure fallback that does not fabricate chain state |

## Demo script (target 3 minutes)

1. Start with a synthetic case and show all three participant roles, the future deadline and explicit offchain-data boundary.
2. Add or review synthetic evidence and collateral; show readiness results and canonical JSON/hash/version.
3. Commit from the defaulting-member wallet; independently inspect the real Sepolia transaction.
4. Switch to replacement and client wallets; approve the exact displayed hash/version with each role’s account.
5. Show that a wrong wallet, stale hash, missing approval or expired deadline is rejected; then start and complete a successful drill.
6. Open the indexed event timeline and explorer record. Reset only the synthetic case; preserve real transaction evidence.
7. If time allows, show an isolated second case raising an exception or reaching SLA breach. Never let the failure scenario jeopardize the success-path demo.

## Delivery gates and calendar

### Before Buildathon (now through 7 Feb 2027)
- Integrate and run the lifecycle hardening; implement a dependable synthetic demo and wallet-switching onchain UI.
- Establish deterministic commitment test vectors shared by browser/domain and contract callers.
- Make the contract easy to verify and the Sepolia deployment repeatable; run a full lifecycle with three distinct test wallets.
- Prepare a hosted/static demo or documented local fallback, recording, one-page architecture diagram, and judge-ready README.
- Gather only permissible non-confidential discovery feedback; do not imply partner/customer commitments.

### During Buildathon (8–28 Feb 2027)
- Make a meaningful, documented product increment during the event (not just polish): prioritize a user-valued capability such as signed offchain evidence manifests, independently verifiable event export, or a guided multi-party drill, chosen after mentor feedback.
- Keep a dated changelog/demo evidence showing what was built during the event.
- Deploy the event build to an allowed Arbitrum network; confirm organizer submission checklist and access details.
- Freeze and rehearse by 26 Feb; submit well before 28 Feb 11:59 PM BRT. Verify exact upload requirements with the event platform.

### Founder House (separate phase)
- Watch for application dates and in-person attendance requirements. Apply only if the product is demonstrable and the team can participate in São Paulo. Prepare a sharper PMF wedge, buyer/operator interview evidence, GTM plan and milestone roadmap; do not assume Buildathon participation or winning automatically guarantees product-market fit.

## Risks that matter to judging

- The current backend is unauthenticated in-memory demo state; never represent it as secure production persistence.
- A deployed contract with hard-coded participant addresses is not a multi-tenant product. Present it as a synthetic pilot instance; a production path needs vetted identity, permissioning, key custody and governance design.
- A hash alone proves integrity of submitted bytes, not truth, legality, custody or completeness of offchain evidence.
- Onchain data is public and persistent. Keep all real client positions, documents, personal data and sensitive references offchain; submit synthetic fixtures only.
- Pasting a private key into chat compromises it. Rotate exposed keys; use environment secrets and never commit keys.
- No contest entry, registration acceptance, testnet deployment, customer validation, prize eligibility or funding is implied by this plan.

## Sources and retrieval note

- Event dates, submission rules and judging: official terms PDF linked above; checked 29 Nov 2026 through web search. Direct page fetch may be protected by a website checkpoint.
- Phase framing, announced prize breakdown, registration-open status and Founder House TBA: program page text supplied by the team in chat on 29 Nov 2026. Reconfirm directly with organizers before relying on it.
