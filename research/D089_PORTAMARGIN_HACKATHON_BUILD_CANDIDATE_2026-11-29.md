# D-089 — PortaMargin selected as the sole hackathon build candidate (29 November 2026)

## Decision

**Hackathon build candidate: GO — PortaMargin. Commercial status: WATCH. Production deployment: NOT AUTHORIZED.**

PortaMargin is a pre-default client-portability readiness and cross-party drill-evidence layer for CCP clearing members. It does not replace a CCP, clearing platform, collateral optimizer, custodian, or legal process.

The initial user is a clearing-member or institutional-broker collateral/default-management operations team. The MVP uses synthetic data and demonstrates how a portability case is prepared, checked, accepted/rejected by participants, and audited during a simulated default window.

## Product boundary

**Core promise:** before a clearing-member default, prepare and test a portable client package; during a simulated default, make readiness gaps, outstanding approvals, deadlines, and evidence visible across parties.

### Offchain
- Sensitive client positions and account data.
- Collateral schedules and detailed asset data.
- Legal-control documents, legal opinions and custodian records.
- Any personally identifiable or commercially sensitive information.

### Onchain on Arbitrum
- Document/package cryptographic commitments and version identifiers.
- Case state and state-transition events.
- Approved participant addresses/roles.
- Participant approvals and acceptance/rejection events.
- Deadlines and SLA state.
- Exception and evidence-anchor events.

No confidential documents or raw position/collateral data should be placed onchain. Hashes alone do not prove that an underlying document is true, legally effective, or controlled by the named custodian.

## MVP workflow

1. Create a synthetic portability case: client reference, defaulting member, replacement member, CCP reference, deadline and collateral package version.
2. Run deterministic readiness checks:
   - required evidence exists;
   - evidence timestamp is within the configured freshness window;
   - collateral reference is eligible under the demo rule set;
   - legal-control evidence and custodian confirmation are present;
   - replacement member has accepted the relevant asset class;
   - client instruction is signed/approved;
   - document version and collateral reference are not stale or duplicated.
3. Commit the package hash/version and case metadata to Arbitrum.
4. Collect role-gated approvals from synthetic participant wallets.
5. Start a configurable portability-window clock in the demo.
6. Simulate default and show pending approvals, readiness gaps, deadline status, exceptions and event history.
7. Export an evidence package containing case/version identifiers, checks, approvals, timestamps, state transitions and transaction references.

### Required demo paths
- **Successful path:** all required evidence and approvals are present; the case reaches PORTING_COMPLETED before the deadline.
- **Failure path:** at least one required confirmation is missing/stale or a participant rejects; completion is blocked and an exception/SLA outcome is recorded.
- **Integrity path:** changing the package version after commitment is detected as a hash/version mismatch.
- **Authorization path:** an unapproved participant cannot perform a restricted transition.

Use a short configurable demo clock (for example 90–120 seconds). Do not pretend that this is a literal production CCP SLA.

## Contract/domain components (provisional design, not implementation authorization)

- PortabilityCase: case identity, participants, state and deadline.
- CollateralCommitment: package/version hash and synthetic collateral references.
- ParticipantApproval: role-gated approval/acceptance.
- SLAClock: deadline and breach state.
- ExceptionRegistry: structured blockers and exceptions.
- EvidenceAnchor: tamper-evident event/package commitments.

Prefer a minimal internal reference model over ERC-1155 unless the implementation proves a token standard is necessary. Do not create a freely transferable token or imply custody/ownership of collateral.

## Arbitrum rationale and honest boundary

Arbitrum is used as a shared, role-gated state machine and event/evidence layer among independently controlled participant wallets. The demo must show that no single participant can silently rewrite committed case history or unilaterally perform another participant's approval transition.

This demonstrates a credible multi-party coordination use case; it does **not** prove that Arbitrum is legally recognized by a CCP, that onchain records are authoritative default-management records, or that a conventional database plus signed attestations would be commercially insufficient. Production necessity remains an open question.

Target deployment for the hackathon: Arbitrum Sepolia unless official current rules or a concrete requirement dictate another eligible Arbitrum network. No mainnet deployment or real assets.

## Differentiation and positioning

Position narrowly as:

**Pre-default portability readiness and independent cross-party drill evidence.**

Do not position as:
- collateral optimization or margin calculation;
- CCP connectivity or clearing infrastructure;
- a replacement for CME, Eurex, ICE, BNY or a CCP;
- a collateral marketplace, tokenization platform or custody system;
- a legally binding substitute for participant/CCP procedures.

Named alternatives and adjacent systems in the user's supplied summary include Transcend CCP Central, BNY collateral services, ICE and CCP-specific processes. The product gap is a hypothesis, not a verified competitive whitespace. The MVP should demonstrate the narrow workflow without claiming incumbents cannot provide it.

## Commercial status: WATCH

No buyer interview, paid pilot, willingness-to-pay, customer commitment or independent validation is recorded by this decision. The proposed buyer, recurring gap and budget owner remain unverified.

Commercial GO requires evidence such as:
- a clearing member or broker willing to discuss the workflow;
- a second independent operator confirming the same gap;
- a redacted real-world drill/porting exception or equivalent primary evidence;
- measured SLA, operational-cost or failure impact;
- evidence that existing CCP/internal/vendor tools do not already solve the narrow workflow;
- willingness to run a bounded pilot.

No outreach without the user's explicit permission.

## Hackathon facts and validation

The user-provided brief states that Open House São Paulo 2027 runs 8–28 February 2027, submission closes 28 February at 23:59 BRT, and eligible deployment targets include Arbitrum Sepolia, Arbitrum One or custom Orbit Chain. These event terms and the cited prior-winner examples have **not** been independently re-verified in this documentation update. Verify the official current rules before final submission; do not make eligibility claims until checked.

The stated one-hour CME collateral liquidation/committed-liquidity criterion and four-hour Eurex porting window are user-provided research claims in this proposal. Recheck exact source wording, scope, date and applicability before including them in the public pitch. The MVP demo clock is illustrative and must not be conflated with those real-world windows.

## Explicit authorization boundary

- PortaMargin is the sole selected hackathon build candidate.
- Hackathon MVP direction: GO.
- Commercial product: WATCH.
- This decision authorizes product selection and the next design/specification step only.
- **It does not authorize coding, deployment, paid services, external outreach, mainnet use or real-fund handling.**
- The next step is a focused MVP architecture, data model, threat model, screen flow, and demo script. After that, obtain explicit implementation GO.

## Acceptance criteria for implementation phase

- Smallest complete vertical slice on Arbitrum Sepolia.
- Role-gated state transitions and participant approvals.
- Offchain synthetic package with onchain hash/version commitment.
- Deterministic readiness checks with stale/missing/duplicate evidence cases.
- Configurable deadline and demonstrable completion/block/exception outcomes.
- Tamper/version mismatch detection.
- Exportable evidence package and reproducible demo instructions.
- Tests for authorization, state transitions, deadline boundaries, replay/duplicate handling and commitment mismatch.
- No production legal/CCP integration claims.

## Evidence boundary

This decision is based on the user's supplied PortaMargin proposal and its cited prior research. It records a selected hackathon thesis, not independently verified buyer demand, legal effectiveness, market whitespace, production readiness or likely prize success.
