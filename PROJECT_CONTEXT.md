# PortaMargin project context

## Mission
Pre-default client portfolio portability readiness and cross-party drill evidence. Synthetic demonstration only. Not a CCP, custodian, legal or regulated workflow replacement, or claim that portfolio transfer actually happens.

## Architecture
- `contracts/PortabilityCase.sol`: Arbitrum lifecycle, three fixed participants, hash/version-bound approvals, deadline guards, transition invariants, exceptions and events.
- `src/domain.js`: synthetic demo domain plus canonical JSON/Keccak package commitment.
- `src/chain.js`: ABI and canonical package helpers shared with wallet flow.
- `server/index.js`: loopback-bound HTTP/static demo, in-memory state. No persistence or real authentication.
- `public/index.html`: responsive synthetic/onchain dashboard, wallet-role controls and participant approvals. Onchain requires injected wallet on Arbitrum Sepolia.
- `scripts/`, `test/`, `hardhat.config.js`: deployment, domain, chain-helper, API smoke and contract tests.

## Canonical invariants
Top-level JSON keys: `caseId`, `packageVersion`, `evidence`, `collateral`; packageVersion is target version. Objects recursively stable-sort keys; record arrays sort by stringified IDs with locale-independent comparator. Hash is Keccak-256 UTF-8. Browser compares canonical bytes and digest to API preview before sending contract commit. API preview may override caseId/version to align with actual deployed contract. Contract enforces participant role, all three current-hash/version approvals, and deadlines: operations strictly before deadline, SLA breach at/after deadline. Hash proves byte integrity only, not truth/completeness/legal status of offchain data.

## Open House São Paulo 2027
Online Buildathon Feb 8–28, 2027; submission must be functional/demonstrable and deployed on allowed Arbitrum network under official terms. Existing code must receive meaningful changes during the event; this work is preparation. Judging includes innovation, technical implementation, Arbitrum use, impact, presentation, novelty. See `docs/OPEN_HOUSE_SAO_PAULO_2027.md`; recheck submission instructions and deadline.

## Commands
Node 20+, npm, ethers, Hardhat/toolbox. `npm install`; `npm run test:domain`; `npm run test:chain`; `npm run test:api`; `npm run compile`; `npm run test:contracts`; `npm run verify:frontend`; `npm run test:all`; `npm run check:sepolia`; `npm run start:api`.

## Sepolia
Chain 421614 only, no mainnet/assets. Env: `ARBITRUM_SEPOLIA_RPC_URL`, `DEPLOYER_PRIVATE_KEY`, `REPLACEMENT_MEMBER_ADDRESS`, `CLIENT_WALLET_ADDRESS`. Fresh test-only keys via secret management; previously pasted keys must not be used. The two other participant secrets are not assumed available. No RPC preflight, deployment or wallet lifecycle transaction has been performed.

## Checkpoint — 30 Nov 2026
- PR #3 hardening merged `0e74217c1e61b8c521b1a851c0459910cf2da021`; CI #25 green.
- PR #5 canonical parity merged `18f44bac6a381d1476ce6cbcf34637ac7aca4660`; CI #29 green.
- PR #7 API/dashboard repair merged `a18cf9f5096cc6d0d7f47168c667a77e8bc32324`; CI runs #54/#55 green. Fixes missing HTML shell, missing approval controls, generic GET route intercepting package-preview requests, and browser/API preview caseId/version mismatch. Added HTTP smoke test with static DOM/module checks and canonical/hash parity including contract case-id/version override.
- API smoke, domain/chain parity, Solidity compile/contracts and frontend source checks passed in CI. Actual browser runtime, cross-layer Hardhat golden test, RPC preflight, Sepolia deploy and wallet lifecycle remain unverified. Backend is demo-only.

## Next
1. Inspect merged main and ensure PR #7 files are present.
2. Run local Hardhat golden test across domain/chain/browser/API and contract commit.
3. Browser runtime smoke on desktop/mobile with wallet-provider mock or actual test wallets.
4. RPC preflight and testnet deploy with fresh test keys.
5. Full lifecycle and negative paths; capture explorer proof.
6. Build demo and dated Buildathon changes.
