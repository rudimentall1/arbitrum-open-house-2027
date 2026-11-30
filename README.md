# PortaMargin

**Verifiable emergency collateral transfer coordination on Arbitrum.**

PortaMargin coordinates an emergency transfer drill without claiming to transfer assets: counterparties approve the exact same collateral and position package, while Arbitrum enforces role, version, deadline and event-history invariants.

This is a synthetic demo MVP. It does not move real assets, replace a CCP or custodian, provide legal assurance, or claim production readiness. Sensitive evidence remains off-chain.

## Judge-facing demo

- **Guided story:** `http://127.0.0.1:3000/demo.html`
- **Package diff:** `http://127.0.0.1:3000/package-diff.html`
- **Independent verifier:** `http://127.0.0.1:3000/verifier.html`
- **Wallet lifecycle dashboard:** `http://127.0.0.1:3000/`

Recommended sequence: guided story → package diff → independent verifier. The success case is a completed real Arbitrum Sepolia lifecycle; the failure and v2 package scenarios are explicitly labelled local simulations and send no transactions.

## Why Arbitrum

Arbitrum supplies a shared, low-cost and independently readable state for the commitment, three participant approvals, deadline-sensitive lifecycle and event trail. The application keeps sensitive evidence off-chain and commits only the canonical package fingerprint and workflow state.

## USDG scope

USDG is currently a synthetic collateral denomination in the demo, not a custody or settlement integration. Paxos documents USDG availability on Arbitrum Sepolia testnet; a future token interaction must remain isolated to a disposable test case and use only an official testnet deployment. We do not claim token balances or transfers in the current demo.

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

For the full suite, run `npm run test:all`. Browser tests use a mock wallet and do not represent additional live signing.

## Testnet safety

Use Arbitrum Sepolia only for disposable new deployments. Never reset, modify, reuse or send transactions to the completed live case. Do not commit or share private keys. Evidence and collateral in this repository are synthetic.

## Further documentation

- [P0/P1 demo surface](docs/P0_VERIFIER_DEMO.md)
- [Project context](PROJECT_CONTEXT.md)
- [Delivery tasks](TASKS.md)
- [Open House plan](docs/OPEN_HOUSE_SAO_PAULO_2027.md)
