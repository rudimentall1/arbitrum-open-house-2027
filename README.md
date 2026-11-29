# PortaMargin

PortaMargin is a synthetic default-day client-portability drill for CCP clearing-member operations and an Arbitrum Open House hackathon MVP.

## Implemented

- Solidity `PortabilityCase` lifecycle with role authorization, package version/hash commitments, approvals, deadlines, exceptions and events.
- Hardhat local testing and optional Arbitrum Sepolia configuration (`421614`).
- Node API and browser dashboard with two explicit modes:
  - `SYNTHETIC MODE`: local API, no wallet/RPC required.
  - `ONCHAIN MODE · ARBITRUM SEPOLIA`: injected wallet, real contract reads/writes, pending/confirmed/failed transaction states and Arbiscan links.
- Browser actions never report synthetic success after a failed blockchain transaction.

## Run

```bash
npm install
npm run test:domain
npm run compile
npm run test:contracts
npm run verify:frontend
npm run start:api
```

Open `http://localhost:3000`.

## Sepolia deployment

```bash
export ARBITRUM_SEPOLIA_RPC_URL="https://your-provider.example"
export DEPLOYER_PRIVATE_KEY="0x..."
npm run compile
npm run deploy:sepolia
```

Use only a testnet wallet. Never commit credentials. Mainnet and real assets are not configured.

The contract stores synthetic metadata, hashes, roles, approvals, deadlines, state transitions and events only. Sensitive positions, documents and custody records remain offchain.

This is a hackathon prototype, not a CCP, custodian, collateral optimizer, legal record or production clearing integration. Commercial status remains WATCH.
