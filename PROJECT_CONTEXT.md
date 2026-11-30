# PortaMargin project context

## Mission
Pre-default client portfolio portability readiness and cross-party drill evidence. Synthetic demonstration only. Not a CCP, custodian, legal or regulated workflow replacement, or claim that portfolio transfer actually happens.

## Architecture
- `contracts/PortabilityCase.sol`: Arbitrum lifecycle, three fixed participants, hash/version-bound approvals, deadline guards, transition invariants, exceptions and events.
- `src/domain.js`: synthetic demo domain plus canonical JSON/Keccak package commitment.
- `src/chain.js`: ABI and canonical package helpers shared with wallet flow.
- `server/index.js`: loopback-bound HTTP/static demo, in-memory state, no persistence/auth. Includes `POST /api/package/preview` to canonicalize supplied caseId/version/evidence/collateral.
- `public/index.html`: responsive synthetic/onchain dashboard, wallet-role controls and participant approvals. Onchain requires injected wallet on Arbitrum Sepolia.
- `scripts/`, `test/`, `e2e/`, `playwright.config.js`: domain, chain-helper, API smoke, Solidity, golden commitment and Chromium E2E.

## Canonical invariants
Top-level JSON keys: `caseId`, `packageVersion`, `evidence`, `collateral`; packageVersion is target version. Objects recursively stable-sort keys; record arrays sort by stringified IDs using locale-independent comparator. Hash is Keccak-256 UTF-8. Browser sends exact local onchain records to API preview and compares canonical bytes/hash before contract commit. Contract enforces participant role, all three current-hash/version approvals, and deadlines: operations strictly before deadline, SLA breach at/after deadline. Hash proves byte integrity only, not truth/completeness/legal status of offchain data.

## Open House São Paulo 2027
Online Buildathon Feb 8–28, 2027; submission must be functional/demonstrable and deployed on allowed Arbitrum network under official terms. Existing code must receive meaningful changes during the event; this work is preparation. See `docs/OPEN_HOUSE_SAO_PAULO_2027.md`; recheck submission instructions and deadline.

## Commands
Node 20+, npm, ethers, Hardhat/toolbox and Playwright. `npm install`; `npm run test:domain`; `npm run test:chain`; `npm run test:api`; `npm run compile`; `npm run test:contracts`; `npm run verify:frontend`; `npm run test:e2e`; `npm run test:all`; `npm run check:sepolia`; `npm run start:api`. CI installs Chromium.

## Sepolia
Chain 421614 only, no mainnet/assets. Env: `ARBITRUM_SEPOLIA_RPC_URL`, `DEPLOYER_PRIVATE_KEY`, `REPLACEMENT_MEMBER_ADDRESS`, `CLIENT_WALLET_ADDRESS`. Fresh test-only keys via secret management; previously pasted keys must not be used. No RPC preflight, deployment or wallet lifecycle transaction has been performed.

## Checkpoint — 30 Nov 2026
PR #3 lifecycle hardening, PR #5 canonical parity, PR #7 API/dashboard repair, PR #8 cross-layer golden vector, PR #9 Chromium synthetic desktop/mobile E2E and PR #10 mock-wallet lifecycle UI are all merged to main with green CI. Latest PR #10 merge: `0dda90f2cfb64a8f98bc154392c0dca83aa32eba`, CI #92. E2E mock flow covers wallet connect/load, commitment, three-role approvals, drill start/completion and outsider denial; test also caught and fixed approval controls remaining disabled after a transaction because UI refreshed before clearing busy state.

Actual wallet signing, RPC preflight, Sepolia deployment and participant-wallet lifecycle remain unverified. API is demo-only.

## Next
1. Inspect merged main for final file state.
2. RPC preflight and Arbitrum Sepolia test deployment using fresh test keys.
3. Full lifecycle and negative paths on the testnet, capture explorer evidence.
4. Build presentation/demo and documented Buildathon-specific changes.
