# PortaMargin

**Pre-default portfolio portability readiness and cross-party drill evidence.** PortaMargin helps clearing-member and institutional broker teams rehearse client portfolio portability before a default and create a shared, verifiable record of readiness, approvals, timing, and drill outcomes. Product demos use synthetic data only.

PortaMargin is not a CCP, custodian, collateral optimizer, marketplace, legal record, or replacement for regulated default-management procedures. It does not prove offchain evidence is truthful, complete, legally valid, or that assets moved.

## Open House São Paulo 2027
The supplied program page describes an online Buildathon, 8–28 Feb 2027, and a separate in-person Founder House with dates TBA. Official terms require work to be functional, demonstrable, on time, and deployed to an allowed Arbitrum network; judging includes innovation, implementation, Arbitrum use, impact, presentation and novelty. See the [competition execution plan](docs/OPEN_HOUSE_SAO_PAULO_2027.md) and [official terms](https://openhouse.arbitrum.io/sao_paulo_version_open_house_buildathon_terms_and_conditions.pdf). Organizer application, submission checklist and awards may change. Project changes made before the Buildathon do not replace the requirement for a meaningful during-event contribution to existing work.

## Architecture
- Solidity lifecycle contract: participant roles, commitment/version, exact approvals, deadline, transitions and events.
- Node API/domain: synthetic case data and canonical commitment; in-memory only and demo-only.
- Browser dashboard: synthetic mode and injected wallet mode on Arbitrum Sepolia; onchain success requires mined receipt.
- Sensitive positions, personal identifiers, private documents, custody details and keys stay offchain.

Current hardening is in open [PR #3](https://github.com/rudimentall1/portamargin/pull/3), not `main`. Do not call this production-ready.

## Local demo
Requires Node.js 20+ and npm.

```sh
npm install
npm run test:domain
npm run compile
npm run test:contracts
npm run verify:frontend
npm run test:all
npm run start:api
```

Open `http://127.0.0.1:3000`. API binds loopback and stores ephemeral demo state. Never expose it publicly or treat demo labels as authentication.

## Canonical package commitment
Payload top-level JSON keys are `caseId`, `packageVersion`, `evidence`, `collateral`, in that order. Version is the next contract version. Each record object's keys are recursively sorted; evidence and collateral arrays are sorted by bytewise `id`. Hash is Keccak-256 of UTF-8 JSON. The browser checks its canonical bytes and hash against the backend package preview before contract submission. A commitment only identifies exact bytes; it does not validate the truth of referenced evidence.

## Arbitrum Sepolia deployment
Use only chain ID `421614`, no mainnet or real assets. Use three distinct test wallet addresses. The private key pasted in prior chat is compromised; rotate it and do not use it. Keep new secrets in a secret manager or untracked environment variables.

```sh
export ARBITRUM_SEPOLIA_RPC_URL="https://sepolia-rollup.arbitrum.io/rpc"
export DEPLOYER_PRIVATE_KEY="<fresh-testnet-key>"
export REPLACEMENT_MEMBER_ADDRESS="0x..."
export CLIENT_WALLET_ADDRESS="0x..."
npm run check:sepolia
npm run compile
npm run deploy:sepolia
```

A public testnet faucet may provide worthless Sepolia ETH subject to its rules. Never transfer mainnet assets to fund this prototype. After deployment, inspect the printed contract address and receipt, configure the dashboard, then perform the full three-wallet lifecycle.

## Verification status
No local tests, compile, HTTP smoke test, browser session or Sepolia deployment has been run in this execution. No deployed address or verified transaction is claimed. See `PROJECT_CONTEXT.md`, `TASKS.md`, and `docs/OPEN_HOUSE_SAO_PAULO_2027.md` for limits and acceptance gates.
