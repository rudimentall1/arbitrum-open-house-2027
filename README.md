# PortaMargin

**Pre-default portfolio portability readiness and cross-party drill evidence.** PortaMargin helps clearing-member and institutional broker teams rehearse client portfolio portability before a default and create a shared, verifiable record of readiness, approvals, timing, and drill outcomes. Demos use synthetic data only.

PortaMargin is not a CCP, custodian, collateral optimizer, marketplace, legal record, or replacement for regulated default-management procedures. It does not prove offchain evidence is truthful, complete, legally valid, or that assets moved.

## Open House São Paulo 2027
Online Buildathon planned 8–28 February 2027; Founder House is separate and in person. Reconfirm official terms, eligibility and deadline before submission. See [competition execution plan](docs/OPEN_HOUSE_SAO_PAULO_2027.md) and [official terms](https://openhouse.arbitrum.io/sao_paulo_version_open_house_buildathon_terms_and_conditions.pdf).

## Architecture
- Solidity lifecycle contract: three participant roles, package commitment/version, exact approvals, deadlines, transitions/events.
- Node API/domain: synthetic data and deterministic canonical package commitment; ephemeral memory only.
- Browser dashboard: synthetic and injected-wallet modes for Arbitrum Sepolia; transaction success only after mined receipt.
- Sensitive positions, documents, personal identifiers and keys stay offchain.

## Current development state
Merged PRs #3, #5, #7, #8, #9 and #10: lifecycle hardening, canonical sorting, dashboard/API repairs, cross-layer golden commitment, desktop/mobile Chromium E2E and mock-wallet lifecycle E2E. **CI is green.** Mock-wallet browser flow tests connect/load, commit, switch three roles, approvals, start/complete and outsider blocking. This is mocked provider/contract behavior; real signing and testnet deployment are not yet verified.

See `PROJECT_CONTEXT.md` and `TASKS.md` for current status.

## Local verification and demo
Node.js 20+ and npm:

```sh
npm install
npm run test:domain
npm run test:chain
npm run test:api
npm run compile
npm run test:contracts
npm run verify:frontend
npm run test:e2e
npm run test:all
npm run start:api
```

Open `http://127.0.0.1:3000`. The API binds to loopback and stores ephemeral demo state. Do not expose it publicly or treat synthetic demo actors as authentication.

## Canonical commitment
Payload keys: `caseId`, `packageVersion`, `evidence`, `collateral`; version is target contract version. Object keys recursively sort, records sort by stringified ID using locale-independent comparator, and commitment is Keccak-256 of UTF-8 canonical JSON. Browser sends exact onchain records to API preview and checks bytes/hash before contract submission. A hash proves byte identity, not truth or legal status of offchain evidence.

## Arbitrum Sepolia
Use chain ID `421614` only; no mainnet or real assets. Deployment requires three distinct test wallets and test ETH. Use fresh test-only keys; do not reuse previously disclosed keys.

Generate three fresh local wallets (defaulting member, replacement member, client). The generator writes a shell environment file and JSON with private keys, both mode `0600` and git-ignored:

```sh
npm run wallets:testnet
source .env.testnet
npm run check:sepolia
npm run compile
npm run deploy:sepolia
```

Fund all three addresses with Arbitrum Sepolia test ETH before deploying and signing participant approvals. The generated environment file includes the participant private keys for importing into test wallets; keep it private and delete it when the test is complete. Public RPC URL: `https://sepolia-rollup.arbitrum.io/rpc`.

After deployment, inspect contract address/receipt, configure dashboard, execute full lifecycle and capture explorer evidence.

## Remaining
- Real injected wallet interaction on Sepolia (sign/reject/receipt).
- RPC preflight and testnet deployment.
- Successful three-party lifecycle and negative paths.
- Explorer proof and rehearsed demo/backup recording.

API is unauthenticated/in-memory: demo MVP, not production.
