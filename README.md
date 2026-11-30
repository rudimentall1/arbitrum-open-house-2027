# PortaMargin

**Pre-default portfolio portability readiness and cross-party drill evidence.** PortaMargin helps clearing-member and institutional broker teams rehearse client portfolio portability before a default and create a shared, verifiable record of readiness, approvals, timing, and drill outcomes. Demos use synthetic data only.

PortaMargin is not a CCP, custodian, collateral optimizer, marketplace, legal record, or replacement for regulated default-management procedures. It does not prove offchain evidence is truthful, complete, legally valid, or that assets moved.

## Open House São Paulo 2027

The online Buildathon is planned for 8–28 February 2027; Founder House is a separate in-person phase with dates TBA. Official terms require functional, demonstrable work deployed to an allowed Arbitrum network, and a meaningful during-event contribution to existing work. See the [competition execution plan](docs/OPEN_HOUSE_SAO_PAULO_2027.md) and [official terms](https://openhouse.arbitrum.io/sao_paulo_version_open_house_buildathon_terms_and_conditions.pdf). Reconfirm organizer instructions, eligibility, deadlines, categories and awards before submission.

## Architecture

- **Solidity lifecycle contract:** three participant roles, package commitment/version, exact approvals, deadlines, state transitions and events.
- **Node API/domain:** synthetic case data and deterministic canonical package commitment; ephemeral in-memory storage, demo-only.
- **Browser dashboard:** synthetic mode and injected wallet mode for Arbitrum Sepolia; transaction success only after mined receipt.
- **Privacy boundary:** client positions, private documents, personal identifiers, custody details and keys remain offchain; demo records are synthetic.

## Current development state

Merged to `main`:
- PR #3 lifecycle hardening and tests.
- PR #5 canonicalization ordering parity.
- PR #7 dashboard/API repair (restored HTML shell, participant approval controls, correct package-preview routing and case/version parity).
- PR #8 cross-layer golden commitment proof across domain, chain helper, HTTP API and local Solidity contract.
- PR #9 Playwright Chromium browser smoke tests for desktop/mobile synthetic mode.

**CI is green.** API integration, frontend module syntax/DOM checks, domain/chain tests, Solidity compile/contract tests, cross-layer golden commitment and real Chromium synthetic UI tests pass. Wallet-provider/onchain browser flow and Arbitrum Sepolia deployment/lifecycle are not yet verified.

See `PROJECT_CONTEXT.md` and `TASKS.md` for current status and delivery gates.

## Local verification and demo

Requires Node.js 20+ and npm.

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

## Canonical package commitment

Payload top-level keys, in order: `caseId`, `packageVersion`, `evidence`, `collateral`. The version is the target contract version. Object keys recursively sort; record arrays sort by stringified ID using a locale-independent comparator. The commitment is Keccak-256 of UTF-8 canonical JSON.

The browser sends its exact onchain evidence/collateral package to the API preview endpoint and checks canonical bytes/hash before submitting. A commitment proves the exact bytes, not the truth, completeness, legality or custody of offchain evidence.

## Arbitrum Sepolia deployment

Use chain ID `421614` only; no mainnet or real assets. Deployment requires three distinct test wallets and test ETH. Use fresh test-only keys kept in untracked environment variables or a secret manager. Do not reuse previously disclosed private keys.

```sh
export ARBITRUM_SEPOLIA_RPC_URL="https://sepolia-rollup.arbitrum.io/rpc"
export DEPLOYER_PRIVATE_KEY="<fresh-testnet-key>"
export REPLACEMENT_MEMBER_ADDRESS="0x..."
export CLIENT_WALLET_ADDRESS="0x..."
npm run check:sepolia
npm run compile
npm run deploy:sepolia
```

After deployment, inspect the printed contract address, receipt and explorer details; configure the dashboard; then perform the full three-wallet lifecycle and capture verifiable evidence.

## Remaining before a demo-ready testnet MVP

- Wallet-provider/onchain browser test: connect/switch roles, confirm/reject transactions and receipt state.
- Arbitrum Sepolia RPC preflight and deployment.
- Successful three-party lifecycle and negative paths (wrong role, missing/stale approval, duplicate commitment, exception, deadline).
- Explorer evidence, rehearsed short demo and backup recording.

The API is unauthenticated and in-memory: this is a demo MVP, not production software.
