# PortaMargin

**Default-day client-portability drill for CCP clearing-member operations.**

PortaMargin is a hackathon MVP for Arbitrum Open House São Paulo 2027. It uses synthetic data to prepare a portability package, validate readiness, collect participant approvals, run a timed drill, and record the result. It is not a CCP, custodian, collateral optimizer, legal record, or production clearing system.

## Current status

- Hackathon candidate: PortaMargin
- Branch: `feature/portamargin-mvp-foundation`
- Network target: local Hardhat and Arbitrum Sepolia (`421614`)
- Mainnet: not configured
- Real assets/private data: not supported
- Commercial status: WATCH; no buyer validation is claimed

## Implemented MVP

- Domain state machine: `DRAFT → COMMITTED → PORTING_WINDOW_OPEN → PORTING_COMPLETED / EXCEPTION / SLA_BREACHED`
- Synthetic evidence and collateral readiness checks
- Versioned package commitments and duplicate protection
- Role-gated defaulting member, replacement member and client approvals
- Deadline enforcement and SLA breach transition
- Solidity `PortabilityCase` contract with events and custom errors
- Hardhat local network and optional Arbitrum Sepolia configuration
- Reproducible deployment script
- Node HTTP API backed by the domain model
- Usable dashboard in `public/index.html`
- Successful drill, blocked readiness, stale package, unauthorized actor and breach paths
- GitHub Actions verification workflow is planned; local verification commands are authoritative until the workflow is visible

## Run locally

```bash
npm install
npm run test:domain
npm run compile
npm run test:contracts
npm start:api
```

Open <http://localhost:3000>.

The dashboard creates a synthetic `case-001`, adds evidence and collateral, and lets you run the successful drill or simulate an SLA breach.

## Deploy locally

Terminal 1:

```bash
npm run node
```

Terminal 2:

```bash
npm run deploy:local
```

## Arbitrum Sepolia

Set these locally; never commit them:

```bash
export ARBITRUM_SEPOLIA_RPC_URL="https://your-provider.example"
export DEPLOYER_PRIVATE_KEY="0x..."
npm run compile
npm run deploy:sepolia
```

No private key is required for local tests. Do not use a real-funds wallet.

## Onchain data boundary

The contract stores only case metadata, hashes, participant roles, approvals, deadlines, state transitions and events. Raw positions, legal opinions, documents and custody records remain offchain.

## Research boundary

The original research and decision history remains in the repository. PortaMargin was selected as a hackathon build candidate under D-089, while commercial validation remains open. Do not describe this prototype as a production CCP integration or as legally authoritative.
