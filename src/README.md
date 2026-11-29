# PortaMargin MVP

PortaMargin is a synthetic default-day client-portability drill for CCP clearing-member operations. It is a hackathon prototype, not a CCP, custodian, collateral optimizer, legal record, or production clearing system.

## Current scope

The first vertical slice implements a deterministic domain state machine for:

- creating a portability case;
- adding synthetic collateral and evidence;
- running readiness checks;
- committing a package version/hash;
- collecting role-gated participant approvals;
- starting a portability drill;
- detecting an SLA breach;
- completing or blocking porting.

Sensitive positions, documents, legal opinions and raw collateral data stay offchain in the intended architecture. The Arbitrum adapter will anchor only commitments, approvals, deadlines and state events.

## Run tests

```bash
npm test
```

## Domain states

```text
DRAFT → COMMITTED → PORTING_WINDOW_OPEN → PORTING_COMPLETED
  └──────────────→ EXCEPTION ─────────────→ SLA_BREACHED
```

## Demo story

1. Prepare a synthetic case for `CLIENT-001`.
2. Add legal-control, custodian-confirmation and signed-client-instruction evidence.
3. Add an eligible government-bond collateral reference.
4. Commit the package as `sha256:package-v1`.
5. Start the drill as the replacement member.
6. Approve the package from defaulting member, replacement member and client wallets.
7. Complete porting before the deadline.
8. Repeat with missing/stale evidence to demonstrate an exception and SLA breach.

The deadline in the demo is configurable and illustrative. It must not be represented as a literal CCP or regulatory SLA.

## Implementation boundary

No mainnet, real funds, confidential data, production CCP integration or external outreach is authorized. The next implementation slice is an Arbitrum Sepolia adapter plus a minimal demo UI using synthetic data.
