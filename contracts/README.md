# Onchain boundary

`PortabilityCase.sol` stores synthetic case metadata, participant roles, package commitments, approvals, deadlines and state transitions.

It never stores raw positions, legal opinions, documents, collateral custody data or private keys.

## Networks

- Local Hardhat network for tests and demo development.
- Arbitrum Sepolia (`421614`) when `ARBITRUM_SEPOLIA_RPC_URL` and `DEPLOYER_PRIVATE_KEY` are supplied.
- No mainnet configuration is included.

## Commands

```bash
npm install
npm run compile
npm run test:contracts
npm run node
npm run deploy:local
```
