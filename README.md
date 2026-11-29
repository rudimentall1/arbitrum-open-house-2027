# PortaMargin

**Pre-default portfolio portability readiness and cross-party drill evidence.** PortaMargin helps clearing-member and institutional broker teams rehearse client portfolio portability before a default and create a shared, verifiable record of readiness, approvals, timing, and drill outcomes. Product demos use synthetic data only.

PortaMargin is not a CCP, custodian, collateral optimizer, marketplace, legal record, or replacement for regulated default-management procedures. It does not establish that offchain evidence is truthful, complete, legally valid, or that assets have moved.

## Why build it for Open House São Paulo 2027

The team-provided program page describes an online Buildathon, 8–28 February 2027, and a separate in-person Founder House with dates to be announced. Official Buildathon terms state work must be functional, demonstrable, submitted on time, and deployed to Arbitrum Sepolia, Arbitrum One, or a custom Orbit chain. Judging includes innovation, technical implementation, Arbitrum use, potential impact, presentation, and a novelty bonus. See [the competition execution plan](docs/OPEN_HOUSE_SAO_PAULO_2027.md) and [official Buildathon terms](https://openhouse.arbitrum.io/sao_paulo_version_open_house_buildathon_terms_and_conditions.pdf). Program and award details can change; verify the organizer's current application and submission checklist.

**Demo proof:** one synthetic package with a deterministic commitment; three distinct participant wallets each approve the exact hash/version; Arbitrum records the commitment, drill transitions and evidence events; the dashboard links to actual testnet transactions. Never describe a hash as proof of underlying evidence truth.

## Current technical shape

- Solidity lifecycle contract with role ownership, version/hash-bound approvals, deadlines, exception handling, transitions and events.
- Shared canonical package serialization in the domain and browser helpers; package hash is `keccak256(UTF8(canonical JSON))`.
- Node API and in-memory synthetic state for local demonstration only; it has no real authentication or durable persistence.
- Browser dashboard with synthetic mode and injected-wallet Arbitrum Sepolia mode. Onchain actions should only be reported successful after a mined transaction receipt.
- Sensitive positions, customer identifiers, legal documents, collateral custody facts, and private keys remain offchain.

This repository's latest hardening work is in open [PR #3](https://github.com/rudimentall1/portamargin/pull/3), not yet merged to `main`. Do not treat the PR or current dashboard as production ready.

## Local setup

Use Node.js 20+ and npm.

```sh
npm install
npm run test:domain
npm run compile
npm run test:contracts
npm run verify:frontend
npm run test:all
npm run start:api
```

Open `http://localhost:3000`. Synthetic mode is an ephemeral, local-only demo. Restart/reset may clear data. Do not expose the current API publicly or use its demo actor labels as authentication.

## Canonical package commitment

The payload is JSON with ordered top-level keys `caseId`, `packageVersion`, `evidence`, `collateral`. The version is the next version to be committed. Every record object uses recursively sorted keys; the two record arrays are sorted by bytewise record `id`. Commitment: Keccak-256 of the UTF-8 encoded canonical JSON. Backend API exposes canonical bytes and a proposed hash; browser should independently derive the same value before submitting. Any package update requires a new version and fresh approvals. Do not put secrets or sensitive operational data in a package.

## Arbitrum Sepolia deployment

Target chain ID: `421614` only. Never use mainnet or real assets. Use a new test-only deployment wallet and two distinct participant wallet addresses. The private key disclosed in previous chat is compromised; rotate it and do not use it.

```sh
export ARBITRUM_SEPOLIA_RPC_URL="https://<trusted-provider>"
export DEPLOYER_PRIVATE_KEY="<fresh-testnet-key>"
export REPLACEMENT_MEMBER_ADDRESS="0x..."
export CLIENT_WALLET_ADDRESS="0x..."
npm run compile
npm run deploy:sepolia
```

Keep all credentials in a secret manager or local environment excluded from Git. Deployment and the full Sepolia lifecycle have not been performed or verified in this execution. No live contract address or transaction is claimed.

## Status and next gates

The PR adds lifecycle guards, package commitment consistency, a wallet-aware dashboard, expanded tests, and contest preparation. **None of its tests or compile checks have been run here**, and it is not in `main`. Next gates: run checks/CI; fix issues; verify API and frontend in a browser; deploy the reviewed contract to Sepolia using rotated credentials; complete and independently verify a three-wallet lifecycle; record the actual address and transaction links; rehearse the event demo. See `PROJECT_CONTEXT.md`, `TASKS.md`, and `docs/OPEN_HOUSE_SAO_PAULO_2027.md`.
