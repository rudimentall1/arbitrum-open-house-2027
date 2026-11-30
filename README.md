# PortaMargin

**Pre-default client portfolio portability readiness and cross-party drill evidence.** Synthetic demo only; not a CCP, custodian, legal workflow or regulated default-management replacement.

## Open House São Paulo 2027
Online Buildathon planned 8–28 February 2027; Founder House is separate and in person. Reconfirm official terms, eligibility and deadline before submission. See [execution plan](docs/OPEN_HOUSE_SAO_PAULO_2027.md) and [official terms](https://openhouse.arbitrum.io/sao_paulo_version_open_house_buildathon_terms_and_conditions.pdf).

## Current development
Merged PRs #3, #5, #7, #8, #9, #10, #12 and #14: lifecycle hardening, canonical sorting, dashboard/API repairs, cross-layer golden commitment, desktop/mobile Chromium E2E, mock-wallet lifecycle and UI authorization regression E2E, fresh wallet generator and read-only RPC preflight. **Server full suite: PASS (30 Nov 2026): 24 test cases (10 domain, 1 chain, 1 API, 1 wallet generator, 7 contract/golden, 4 Playwright E2E), compile and frontend source checks.** Mock-wallet browser tests do not represent real wallet signing or deployed transactions. The live testnet lifecycle is separately verified by read-only RPC.

See `PROJECT_CONTEXT.md` and `TASKS.md` for delivery status.

## Local verification and demo
Requires Node.js 20+ and npm.

```sh
npm install
npm run test:domain
npm run test:chain
npm run test:api
npm run test:wallets
npm run compile
npm run test:contracts
npm run verify:frontend
npm run test:e2e
npm run test:all
npm run start:api
```

Open `http://127.0.0.1:3000`. The API binds to loopback and stores ephemeral demo state. It is not production-ready.

## Testnet wallets and deployment
Use Arbitrum Sepolia only (chain ID 421614). Generate three fresh test-only role wallets locally:

```sh
npm run wallets:testnet
source .env.testnet
npm run check:sepolia
npm run compile
npm run deploy:sepolia
```

The generator writes .env.testnet and .portamargin-test-wallets.json with permissions 0600; both are git-ignored. Do not share/commit them or reuse previously exposed keys. Fund all three role addresses with test ETH before deploying and signing approvals. [Official Arbitrum RPC and faucet list](https://docs.arbitrum.io/chain-info). The [Alchemy Arbitrum Sepolia faucet](https://www.alchemy.com/faucets/arbitrum-sepolia) currently lists 0.1 test ETH per 24 hours but eligibility requires mainnet balance/activity; if unavailable, use another faucet from official network docs.

**Live testnet lifecycle verified 30 Nov 2026:** the deployed Arbitrum Sepolia case reached `PORTING_COMPLETED` after package v1 was committed and approved by all three registered participants. The contract, case ID, transaction hashes and independent RPC verification are recorded in `PROJECT_CONTEXT.md`. Repeat the read-only verification with `npm run compile && npm run verify:live-case`. This verifies on-chain lifecycle only; evidence/collateral are synthetic and no real assets moved.

After deployment, inspect contract address/receipt, configure dashboard, execute full lifecycle and capture explorer evidence.

## Remaining
- Further contract negative-path testing on a separate disposable case (only if needed; never mutate the completed live case). UI role-authorization negatives are covered by E2E.
- Package the verified explorer evidence and rehearse the demo.
- Explorer evidence and rehearsed demo/backup recording.

API is unauthenticated/in-memory: demo MVP, not production.
