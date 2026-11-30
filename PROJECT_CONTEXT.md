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

## Arbitrum Sepolia deployment — verified 30 Nov 2026
Chain 421614 only; no mainnet/assets. RPC URL: `https://sepolia-rollup.arbitrum.io/rpc`. Deployed `PortabilityCase` at `0x579398Cc1CadCc76669646Bb22800B53ac30274B`; caseId `0x182373e1863f053ae262765431940969e232ff79d2dd7cd975c2a47a54a2956b`; deployment tx `0xbf0bd25d89fd1ff6bde93731b412f943809bb6f0d3c328b2cc6b05630cff58c2`; block `333863577`. On-chain bytecode, caseId and all three constructor participant addresses were read back and verified. Roles: defaulting `0x1429906b663608DB6aDeAb8F975B47aFbbe8c68C`, replacement `0xc55ae4780895d945542143568b4B27c2aCE087EE`, client `0x6D28E1396A158a2F0A7E36F0A32d9488Ac37DB81`. Deployer signer matches the defaulting-member address. Contract deadline is immutable and is approximately 24 hours after deployment; operations guarded by `beforeDeadline` must be mined before it. Do not redeploy or replace this contract during the lifecycle test. Deployment secrets remain in the server-local `.env.testnet` (0600) and are never committed. The UI is configured to load this exact deployment and validate chain, caseId and participant addresses before enabling onchain mode.

## Checkpoint — 30 Nov 2026
PRs #3, #5, #7, #8, #9, #10, #12 and #14 merged with green CI. Latest PR #14 merge `7addceb19587199304580351a228e648bbe1bc4e`; live preflight workflow verified public RPC. Browser E2E synthetic desktop/mobile and mock-wallet lifecycle pass. Wallet generator tests pass; generated secrets are local-only and ignored.

Actual deployment and constructor-state verification are complete. Real injected-wallet signing and full three-party lifecycle remain unverified. API is demo-only.

## Next
1. Complete real injected-wallet signing with each registered participant and capture transaction receipts.
2. Exercise full onchain lifecycle and negative paths before the immutable deadline; preserve explorer evidence.
3. Real-wallet browser flow and complete onchain lifecycle/negative paths; capture explorer evidence.
4. Build presentation/demo and documented Buildathon-specific changes.
