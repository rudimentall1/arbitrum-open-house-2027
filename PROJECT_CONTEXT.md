# PortaMargin project context

## Mission
Pre-default client portfolio portability readiness and cross-party drill evidence. Synthetic demonstration only. Not a CCP, custodian, legal or regulated workflow replacement, or claim that portfolio transfer actually happens.

## Architecture
- `contracts/PortabilityCase.sol`: Arbitrum lifecycle, three fixed participants, hash/version-bound approvals, deadline guards, transition invariants, exceptions and events.
- `src/domain.js`: synthetic demo domain plus canonical JSON/Keccak package commitment.
- `src/chain.js`: ABI and canonical package helpers shared with wallet flow.
- `server/index.js`: loopback-bound HTTP/static demo, in-memory state. No persistence or real authentication. Routes include case CRUD/demo actions and `POST /api/package/preview` for direct canonicalization of supplied caseId/version/evidence/collateral.
- `public/index.html`: responsive synthetic/onchain dashboard, wallet-role controls and participant approvals. Onchain requires injected wallet on Arbitrum Sepolia.
- `scripts/`, `test/`, `e2e/`, `playwright.config.js`: domain, chain-helper, API smoke, Solidity, golden commitment and Chromium E2E tests.

## Canonical invariants
Top-level JSON keys: `caseId`, `packageVersion`, `evidence`, `collateral`; packageVersion is target version. Objects recursively stable-sort keys; record arrays sort by stringified IDs with locale-independent comparator. Hash is Keccak-256 UTF-8. Browser sends exact local onchain records to API preview and compares canonical bytes/hash before sending contract commit. Contract enforces participant role, all three current-hash/version approvals, and deadlines: operations strictly before deadline, SLA breach at/after deadline. Hash proves byte integrity only, not truth/completeness/legal status of offchain data.

## Open House São Paulo 2027
Online Buildathon Feb 8–28, 2027; submission must be functional/demonstrable and deployed on allowed Arbitrum network under official terms. Existing code must receive meaningful changes during the event; this work is preparation. Judging includes innovation, technical implementation, Arbitrum use, impact, presentation, novelty. See `docs/OPEN_HOUSE_SAO_PAULO_2027.md`; recheck submission instructions and deadline.

## Commands
Node 20+, npm, ethers, Hardhat/toolbox and Playwright. `npm install`; `npm run test:domain`; `npm run test:chain`; `npm run test:api`; `npm run compile`; `npm run test:contracts`; `npm run verify:frontend`; `npm run test:e2e`; `npm run test:all`; `npm run check:sepolia`; `npm run start:api`. CI installs Chromium via Playwright.

## Sepolia
Chain 421614 only, no mainnet/assets. Env: `ARBITRUM_SEPOLIA_RPC_URL`, `DEPLOYER_PRIVATE_KEY`, `REPLACEMENT_MEMBER_ADDRESS`, `CLIENT_WALLET_ADDRESS`. Fresh test-only keys via secret management; previously pasted keys must not be used. The two other participant secrets are not assumed available. No RPC preflight, deployment or wallet lifecycle transaction has been performed.

## Checkpoint — 30 Nov 2026
- PR #3 hardening merged `0e74217c1e61b8c521b1a851c0459910cf2da021`; CI #25 green.
- PR #5 canonical parity merged `18f44bac6a381d1476ce6cbcf34637ac7aca4660`; CI #29 green.
- PR #7 API/dashboard repair merged `a18cf9f5096cc6d0d7f47168c667a77e8bc32324`; CI #54/#55 green. Restored HTML shell/approval controls; fixed package-preview route and caseId/version mismatch. API preview uses exact browser onchain records.
- PR #8 cross-layer golden test merged `b1ffd0d56df5950273f47b6a7cd38679ead597b5`; CI #63/#64 green. Golden canonical JSON/hash checked across domain, chain helper, HTTP API direct preview and local Solidity contract; vector includes numeric/Unicode IDs and nested data.
- PR #9 Playwright E2E merged `8d4847c360bcfda2a6053546f7c464a3980d621b`; CI #81 green. Chromium runtime verifies synthetic dashboard on desktop/mobile, readiness/control states, HTTP evidence/collateral changes, and clean console/network. Ethers CDN is stubbed for this synthetic test; no actual wallet transactions tested.
- All current CI suites pass. Onchain browser wallet flow, RPC preflight, Sepolia deploy and participant-wallet lifecycle remain unverified. API is demo-only.

## Next
1. Inspect merged main for final file state.
2. Browser onchain runtime with mock/injected test provider and role wallet switching; test rejected/confirmed transaction states.
3. RPC preflight and Arbitrum Sepolia test deployment using fresh test keys.
4. Full lifecycle and negative paths onchain, capture explorer evidence.
5. Build presentation/demo and documented Buildathon-specific changes.
