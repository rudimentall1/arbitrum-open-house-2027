# PortaMargin P0 verifier and guided demo

## Product positioning

**PortaMargin is a verifiable emergency collateral transfer coordination system.** It ensures counterparties approve the exact same collateral and position package before a transfer drill can proceed, with deadlines and evidence enforced on Arbitrum.

It does not move real assets, replace a CCP or custodian, provide legal assurance, or claim production readiness. Current evidence and collateral fixtures are synthetic.

## Pages

- `/verifier.html` — independent, read-only verification directly against an Arbitrum RPC. It does not call the PortaMargin backend.
- `/demo.html` — judge-facing guided narrative: a real completed Sepolia success case plus an explicitly labelled local simulation of a stale package approval.
- `/` — existing dashboard and wallet lifecycle demo.

## Verifier checks

The verifier checks chain ID, bytecode, case ID, participant addresses, package hash/version, current approvals, approval-event consistency, commitment event, lifecycle state, deadline readability and state-transition history. It exports the report as JSON and includes explorer links for transaction events.

A PASS means the configured on-chain case satisfies those checks. A PASS does not prove the truth, legal status or completeness of off-chain evidence.

## Demo safety

The guided failure scenario is local-only. It intentionally does not send a transaction and must never be presented as an on-chain failure. The completed live case is read-only and must not be reset, redeployed or reused for negative-path transactions.

## Local run

```sh
npm install
npm run start:api
```

Open `http://127.0.0.1:3000/demo.html` or `http://127.0.0.1:3000/verifier.html`.

The static verifier can also be hosted separately from the backend because it reads the public RPC directly. A browser wallet is not required for verification.
