# PortaMargin

**Verifiable emergency collateral transfer coordination on Arbitrum.**

PortaMargin ensures that counterparties approve the exact same collateral and position package before a transfer drill can proceed. It binds approvals to a canonical hash and version, enforces role and deadline rules, and leaves an independently verifiable event trail on Arbitrum.

This is a synthetic demo MVP. It does not move real assets, replace a CCP or custodian, provide legal assurance, or claim production readiness. Sensitive evidence remains off-chain.

## Judge-facing demo

- **Guided story:** `http://127.0.0.1:3000/demo.html`
- **Independent verifier:** `http://127.0.0.1:3000/verifier.html`
- **Wallet lifecycle dashboard:** `http://127.0.0.1:3000/`

The guided demo shows a completed real Arbitrum Sepolia lifecycle and a separate, explicitly labelled local simulation of a stale approval after package data changes. The simulation sends no transaction.

## Verified Arbitrum Sepolia case

The current completed case is pinned in `PROJECT_CONTEXT.md`. Use the independent verifier rather than trusting this README. The verifier reads the public RPC directly and exports a JSON evidence report with checks, events and explorer links.

## Development

Requires Node.js 20+ and npm.

```sh
npm install
npm run test:domain
npm run test:chain
npm run test:api
npm run test:wallets
npm run test:verifier
npm run compile
npm run test:contracts
npm run verify:frontend
npm run test:e2e
npm run start:api
```

For the full suite, run `npm run test:all`; the browser tests use a mock wallet and do not represent additional live signing.

## Testnet safety

Use Arbitrum Sepolia only for disposable new deployments. Never reset, modify, reuse or send transactions to the completed live case. Do not commit or share private keys. Evidence and collateral in this repository are synthetic.

## Further documentation

- [P0 verifier and guided demo](docs/P0_VERIFIER_DEMO.md)
- [Project context](PROJECT_CONTEXT.md)
- [Delivery tasks](TASKS.md)
- [Open House plan](docs/OPEN_HOUSE_SAO_PAULO_2027.md)
