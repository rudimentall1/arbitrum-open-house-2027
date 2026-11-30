# PortaMargin project context

## Mission
Pre-default client portfolio portability readiness and cross-party drill evidence. Synthetic demonstration only. Not a CCP, custodian, legal or regulated workflow replacement, or claim that portfolio transfer actually happens.

## Architecture
- `contracts/PortabilityCase.sol`: Arbitrum lifecycle, three fixed participants, hash/version-bound approvals, deadline guards, transition invariants, exceptions and events.
- `src/domain.js`: synthetic demo domain plus canonical JSON/Keccak package commitment.
- `src/chain.js`: ABI and canonical package helpers shared with wallet flow.
- `server/index.js`: loopback-bound HTTP/static demo, in-memory state, no persistence/auth. Includes `POST /api/package/preview` for direct canonicalization of supplied caseId/version/evidence/collateral.
- `public/index.html`: responsive synthetic/onchain dashboard, wallet-role controls and participant approvals. Onchain requires injected wallet on Arbitrum Sepolia.
- `scripts/`, `test/`, `e2e/`, `playwright.config.js`: domain, chain-helper, API smoke, Solidity, golden commitment, wallet-generator and Chromium E2E tests.
- `scripts/generate-testnet-wallets.js`: generates three fresh role keys, writes `.env.testnet` and `.portamargin-test-wallets.json` with 0600 permissions, ignored by git. `source .env.testnet` loads deployer and role settings.
- `scripts/check-sepolia.js`: read-only chain, latest block, gas price and optional participant-balance preflight. Separate workflow is manual, weekly and PR-triggered.

## Canonical invariants
Top-level JSON keys: `caseId`, `packageVersion`, `evidence`, `collateral`; packageVersion is target version. Objects recursively stable-sort keys; record arrays sort by stringified IDs with locale-independent comparator. Hash is Keccak-256 UTF-8. Browser sends exact local onchain records to API preview and compares canonical bytes/hash before contract commit. Contract enforces participant role, all three current-hash/version approvals, and deadlines: operations strictly before deadline, SLA breach at/after deadline. Hash proves byte integrity only, not truth/completeness/legal status of offchain data.

## Open House São Paulo 2027
Online Buildathon Feb 8–28, 2027; submission must be functional/demonstrable and deployed on allowed Arbitrum network under official terms. Existing code must receive meaningful changes during the event; this work is preparation. See `docs/OPEN_HOUSE_SAO_PAULO_2027.md`; recheck submission instructions and deadline.

## Commands
Node 20+, npm, ethers, Hardhat/toolbox and Playwright. `npm install`; `npm run test:domain`; `npm run test:chain`; `npm run test:api`; `npm run test:wallets`; `npm run compile`; `npm run test:contracts`; `npm run verify:frontend`; `npm run test:e2e`; `npm run test:all`; `npm run wallets:testnet`; `npm run check:sepolia`; `npm run deploy:sepolia`; `npm run start:api`. CI installs Chromium.

## Sepolia
Chain 421614 only, no mainnet/assets. RPC URL: `https://sepolia-rollup.arbitrum.io/rpc`. PR #14 live preflight succeeded 30 Nov 2026: chainId 421614, block 333857820, block age 1 second, gasPrice 20,000,000 wei, read-only. No participant addresses/balances were checked. Fresh test-only wallet keys are generated locally; previously disclosed keys must not be reused. No contract deployment or participant-wallet lifecycle has been performed.

## Checkpoint — 30 Nov 2026
PRs #3, #5, #7, #8, #9, #10, #12 and #14 merged with green CI. Latest PR #14 merge `7addceb19587199304580351a228e648bbe1bc4e`; live preflight workflow verified public RPC. Browser E2E synthetic desktop/mobile and mock-wallet lifecycle pass. Wallet generator tests pass; generated secrets are local-only and ignored.

Actual wallet signing, deployment and participant-wallet lifecycle remain unverified. API is demo-only.

## Next
1. Generate/fund test wallets; run preflight with participant addresses to confirm balances.
2. Deploy and verify contract on Arbitrum Sepolia.
3. Real-wallet browser flow and complete onchain lifecycle/negative paths; capture explorer evidence.
4. Build presentation/demo and documented Buildathon-specific changes.
