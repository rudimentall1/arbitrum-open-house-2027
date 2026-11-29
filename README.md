# PortaMargin

PortaMargin is a pre-default client portability readiness and independent cross-party drill evidence network for synthetic demonstrations. It is not a CCP, custodian, collateral optimizer, marketplace, legal record, or replacement for default-management procedures.

## Architecture and boundaries

- Solidity lifecycle contract: participant authorization, canonical commitment hash + version, approvals, deadline and auditable lifecycle events.
- Node API/domain: in-memory synthetic demo only. It is not persistent storage, production authentication, or a trusted wallet identity service.
- Browser dashboard: synthetic API mode or real injected-wallet mode for Arbitrum Sepolia. Onchain actions submit transactions; there is no synthetic fallback after transaction failure.
- Positions, legal documents, instructions, collateral custody details and private keys must remain offchain. Use only non-sensitive synthetic values.

## Requirements and local run

Node.js 20 or newer and npm are recommended.

```sh
npm install
npm run test:domain
npm run compile
npm run test:contracts
npm run verify:frontend
npm run start:api
```

Open `http://localhost:3000`. Synthetic mode is an ephemeral demo; reset or restart can clear state. The API currently accepts demo actor labels and must not be exposed as an authenticated production service.

## Canonical commitment

The commitment is `keccak256(UTF8(canonical JSON))`. The canonical JSON has keys in this order: `caseId`, `packageVersion`, `evidence`, `collateral`. Each record has recursively sorted object keys; evidence and collateral are sorted by `id`. The package version included in the JSON is the next contract version (`current version + 1`). Backend and browser helper must use the same package shape and serialization. Verify hashes before commit; never include private or personal operational data.

## Arbitrum Sepolia only

Network chain ID is `421614`. Use a dedicated test wallet and a funded testnet address for the three distinct participant roles. The exposed key from prior chat history must not be used; rotate it and store the replacement in an environment secret manager.

```sh
export ARBITRUM_SEPOLIA_RPC_URL="https://<trusted-arbitrum-sepolia-rpc>"
export DEPLOYER_PRIVATE_KEY="<rotated-testnet-private-key>"
npm run compile
npm run deploy:sepolia
```

The deployment script prints the contract address and deployment context. Configure the dashboard with that deployed address, connect the appropriate participant wallet, and confirm the Sepolia network before enabling onchain mode. Never use mainnet or real assets. Never commit `.env` or keys.

## Product limitations

The current backend is process-memory synthetic state. There is no production persistence or authenticated API. Smart contract participant addresses are fixed at deployment; to demonstrate the full three-party flow each role must use its own configured wallet. Contract deployment and onchain flow must be independently tested on Sepolia before claiming a live deployment. This is a demonstration system, not a production clearing integration or legal/regulatory workflow.
