# PortaMargin project context

## Mission
Pre-default client portfolio portability readiness and cross-party drill evidence. Synthetic demonstration only. Not a CCP, custodian, legal or regulated workflow replacement, or claim that portfolio transfer actually happens.

## Architecture
- `contracts/PortabilityCase.sol`: Arbitrum lifecycle, three fixed participants, hash/version-bound approvals, deadline guards, transition invariants, exceptions and events.
- `src/domain.js`: synthetic demo domain plus canonical JSON/Keccak package commitment.
- `src/chain.js`: ABI and canonical package helpers shared with wallet flow.
- `public/canonical.js`: browser-side canonical package serializer, byte-for-byte mirror of `src/chain.js` canonicalization (stable-sorted keys, ID-sorted records, Keccak-256 over UTF-8). Demo pages must import this module instead of hashing raw `JSON.stringify` output.
- `server/index.js`: loopback-bound HTTP/static demo, in-memory state, no persistence/auth. Includes `POST /api/package/preview` for direct canonicalization of supplied caseId/version/evidence/collateral. Same-origin browser requests are accepted for both `http:` and `https:` schemes so the demo works behind a TLS reverse proxy; cross-origin and non-loopback origins remain rejected.
- `public/index.html`: responsive synthetic/onchain dashboard, wallet-role controls and participant approvals. Onchain requires injected wallet on Arbitrum Sepolia.
- `scripts/`, `test/`, `e2e/`, `playwright.config.js`: domain, chain-helper, canonical-parity, API smoke, Solidity, golden commitment, wallet-generator and Chromium E2E tests.
- `scripts/generate-testnet-wallets.js`: generates three fresh role keys, writes `.env.testnet` and `.portamargin-test-wallets.json` with 0600 permissions, ignored by git. `source .env.testnet` loads deployer and role settings.
- `scripts/check-sepolia.js`: read-only chain, latest block, gas price and optional participant-balance preflight. Separate workflow is manual, weekly and PR-triggered.

## Canonical invariants
Top-level JSON keys: `caseId`, `packageVersion`, `evidence`, `collateral`; packageVersion is target version. Objects recursively stable-sort keys; record arrays sort by stringified IDs with locale-independent comparator. Hash is Keccak-256 UTF-8. Browser sends exact local onchain records to API preview and compares canonical bytes/hash before contract commit. Contract enforces participant role, all three current-hash/version approvals, and deadlines: operations strictly before deadline, SLA breach at/after deadline. Hash proves byte integrity only, not truth/completeness/legal status of offchain data. All commitment surfaces — domain, chain helper, API preview, Solidity golden test, browser pages via `public/canonical.js` — must produce identical canonical bytes and hashes; this parity is enforced by `test/canonical-parity.test.js` and `e2e/canonical-parity.spec.js`.

## Open House São Paulo 2027
Online Buildathon Feb 8–28, 2027; submission must be functional/demonstrable and deployed on allowed Arbitrum network under official terms. Existing code must receive meaningful changes during the event; this work is preparation. See `docs/OPEN_HOUSE_SAO_PAULO_2027.md`; recheck submission instructions and deadline.

## Commands
Node 20+, npm, ethers, Hardhat/toolbox and Playwright. `npm install`; `npm run test:domain`; `npm run test:chain`; `npm run test:canonical`; `npm run test:api`; `npm run test:wallets`; `npm run compile`; `npm run test:contracts`; `npm run verify:frontend`; `npm run test:e2e`; `npm run test:all`; `npm run wallets:testnet`; `npm run check:sepolia`; `npm run deploy:sepolia`; `npm run start:api`. CI installs Chromium.

## Arbitrum Sepolia deployment — verified 30 Nov 2026
Chain 421614 only; no mainnet/assets. RPC URL: `https://sepolia-rollup.arbitrum.io/rpc`. Deployed `PortabilityCase` at `0x579398Cc1CadCc76669646Bb22800B53ac30274B`; caseId `0x182373e1863f053ae262765431940969e232ff79d2dd7cd975c2a47a54a2956b`; deployment tx `0xbf0bd25d89fd1ff6bde93731b412f943809bb6f0d3c328b2cc6b05630cff58c2`; block `333863577`. On-chain bytecode, caseId and all three constructor participant addresses were read back and verified. Roles: defaulting `0x1429906b663608DB6aDeAb8F975B47aFbbe8c68C`, replacement `0xc55ae4780895d945542143568b4B27c2aCE087EE`, client `0x6D28E1396A158a2F0A7E36F0A32d9488Ac37DB81`. Deployer signer matches the defaulting-member address. Contract deadline is immutable and is approximately 24 hours after deployment; operations guarded by `beforeDeadline` must be mined before it. Do not redeploy or replace this contract during the lifecycle test. Deployment secrets remain in the server-local `.env.testnet` (0600) and are never committed. The UI is configured to load this exact deployment and validate chain, caseId and participant addresses before enabling onchain mode.

## Checkpoint — 30 Nov 2026
PRs #3, #5, #7, #8, #9, #10, #12 and #14 merged with green CI. Latest PR #14 merge `7addceb19587199304580351a228e648bbe1bc4e`; live preflight workflow verified public RPC. Browser E2E synthetic desktop/mobile and mock-wallet lifecycle pass. Wallet generator tests pass; generated secrets are local-only and ignored.

Actual deployment, real injected-wallet signing, all three participant approvals, and the complete live lifecycle are verified. The API remains demo-only.

## Live lifecycle milestone — 30 Nov 2026

**Status: VERIFIED directly against Arbitrum Sepolia RPC (read-only verification script).**

- Final state: `PORTING_COMPLETED`.
- Contract: `0x579398Cc1CadCc76669646Bb22800B53ac30274B`.
- Case ID: `0x182373e1863f053ae262765431940969e232ff79d2dd7cd975c2a47a54a2956b`.
- Committed package: version `1`, hash `0x15a2acee8e36a4144d9e4a60dafd0cd18ba01d6f150b6d73144aa3fbc156930a`.
- Participants: Defaulting Member `0x1429906b663608DB6aDeAb8F975B47aFbbe8c68C`; Replacement Member `0xc55ae4780895d945542143568b4B27c2aCE087EE`; Client `0x6D28E1396A158a2F0A7E36F0A32d9488Ac37DB81`.
- Deployment transaction: `0xbf0bd25d89fd1ff6bde93731b412f943809bb6f0d3c328b2cc6b05630cff58c2`, block `333863577`.
- Package commit: `0xc1a3e988d2eb96cd6871e68e89158f438d0c3cf8ec444e849b4a5aad08482186`, block `333874439`.
- Defaulting approval: `0xc89eeaa3ecbcbd68d4d53cca16fd24a41b472625c86e7a6952eaea689fe9e180`, block `333874629`.
- Replacement approval: `0x3670e955f7a0a263c851439ad0ae01edfab9446854941df525cbaf2acd054521`, block `333876887`.
- Client approval: `0x571e30d5e740ecb8deb575ad9771dcdf6a5c594bde6b256d82c199785c1c144a`, block `333877034`.
- Start drill: `0x24b746dfeb7ac94c33b936012c93e88a5ecd498d7878b506013d87ba986276dc`, block `333877195`.
- Complete porting: `0xc56980e1b1a03994adbcaeb60e1a0a3a898d1379399b29953df2fafc2ad22f5d`, block `333877409`.
- Independent RPC verification returned `PASS`: contract bytecode, chain ID, case ID, participant addresses, final state, package hash/version, all three on-chain approvals bound to the committed package, one commit event, three approval events and final transition event. Seven total contract events were read from deployment block.
- Repeat with `npm run verify:live-case`. The script is read-only and defaults to the public Arbitrum Sepolia RPC; it accepts `ARBITRUM_SEPOLIA_RPC_URL` and optional `PORTAMARGIN_*` overrides. It does not load or use private keys.
- Evidence limitation: collateral/evidence records are synthetic; no real portfolio, collateral or assets were transferred. This verifies contract lifecycle and participant authorization only, not CCP/custodian integration or production readiness.

## Browser E2E checkpoint — 30 Nov 2026
- Server checkout synchronized to GitHub main commit `0cd9c8347ead1c36481a21ad35cd0e5e4da94c9c`; previous server-only commit preserved as `backup/server-before-main-sync-20261130`.
- Playwright 1.65.1 Chromium, headless shell and FFmpeg are installed on the server.
- `PORT=3002 npm run test:e2e`: **3 passed (6.8s)**. Synthetic dashboard HTTP flow, mobile viewport, and mock-wallet commit/three approvals/drill/complete/outsider-denial all passed.
- The initial mock-wallet E2E failure was a stale fixture: it used placeholder contract/case/participant addresses, while the UI correctly rejects identities that do not match the pinned deployment. Updated `e2e/onchain-flow.spec.js` to use the actual deployed contract, case ID and three participant addresses. Production UI validation was not weakened.
- This browser flow is still a mock provider and synthetic in-memory contract simulation; it is not a second live-wallet signing run. The real Sepolia lifecycle remains independently verified by `npm run verify:live-case`.
- `npm run verify:frontend` passed as a source assertion; it is not a browser runtime test.
- Full server suite `PORT=3002 npm run test:all` passed on 30 Nov 2026 with exit code 0: compile (nothing to compile), 7 contract/golden tests, frontend source assertions, and all 4 Playwright E2E tests (8.6s). No failures. The command ran on port 3002 and did not require stopping the existing demo service on port 3001.

## UI authorization checkpoint — 30 Nov 2026
- Found and fixed a frontend authorization gap: the onchain Commit button had been enabled for non-participants despite the contract rejecting unauthorized callers.
- Onchain UI now gates Commit to Defaulting Member; Start drill and Complete porting to Replacement Member plus all approvals; Raise exception to participants. Deadline evaluation remains permissionless as implemented by the contract. Synthetic demo controls retain their local behavior.
- Added Playwright negative-path assertions for outsider, Defaulting Member, Replacement Member and outsider action controls.
- Focused `PORT=3002 npx playwright test e2e/onchain-flow.spec.js`: **2 passed**.
- Full `PORT=3002 npm run test:all`: **24 test cases passed** (10 domain, 1 chain, 1 API, 1 wallet generator, 7 contract/golden, 4 E2E). Frontend source assertions passed; compile passed; no failures. Existing app on port 3001 was not stopped or restarted.
- Tests use mocked browser wallet and simulated contract state. No additional live-chain transaction was sent; completed live case remains untouched.

## Open House demo-surface checkpoint — 30 Nov 2026
- PR #16, `feat: Open House verifier and package diff demo`, was merged into `main` by squash merge. Merge commit: `0bd2ba48e92e732adcf07c14b22098e49532a95b`.
- Main dashboard now links to Guided demo (`/demo.html`), Independent verifier (`/verifier.html`) and Package version diff (`/package-diff.html`).
- CI was expanded to run on `main`, `feat/open-house-verifier-demo`, pull requests to main, and manual dispatch.
- Full `npm run test:all` passed in GitHub Actions on the feature branch (run `46464322526`) and after merge on main (run `46464844418`). This confirms CI test execution, not hosted-site runtime behavior.
- The completed Arbitrum Sepolia live case remains read-only. No additional transactions were sent. USDG remains a synthetic collateral denomination; no token transfer or custody integration is claimed.
- The failure scenario and package-version stale-approval scenario are simulations and must remain explicitly labelled as such.

## Canonical integrity checkpoint — 3 Dec 2026 (branch `feat-canonical-demo-integrity`)
- Fixed a judge-visible integrity gap: `demo.html` and `package-diff.html` previously hashed raw `JSON.stringify(x)` output, so displayed commitments were not reproducible from the domain model, `POST /api/package/preview` or the contract. Both pages now compute commitments through the new shared `public/canonical.js` module, which is a byte-for-byte mirror of `src/chain.js` canonicalization.
- Added `test/canonical-parity.test.js` (node:test): browser serializer must equal domain and chain canonical bytes and hashes on the package-diff v1/v2 fixtures and on the golden fixtures with numeric and unicode record IDs, and must be deterministic under record and key reordering.
- Added `e2e/canonical-parity.spec.js` (Playwright/Chromium): the hashes rendered in `package-diff.html` DOM must equal the Node-computed `packageHash()` values and both `/api/package/preview` responses (v1 and v2). The ethers stub resolves keccak256 through an exact canonical-string lookup and fails closed if browser bytes diverge.
- Verifier strengthening: `validateLifecycleEvidence` checks strict chain position (`blockNumber`, `transactionIndex`, `logIndex`), selects the latest commit by chain position, and requires every current-version approval to occur strictly after it. Missing or malformed log coordinates fail closed. The verifier includes these coordinates in exported evidence JSON.
- Server: local mode accepts only same-origin loopback HTTP. A TLS reverse proxy must set `PORTAMARGIN_PUBLIC_ORIGIN=https://<public-host>`; the forwarded Host must match this configured origin exactly. Cross-origin, host-mismatch, insecure HTTP and missing-Origin write requests are rejected. The service remains bound to loopback.
- Tests added: `test:canonical` script registered in `package.json` and included in `test:all`; verifier ordering-regression tests and demo-canonical source assertions in `test/verifier.test.js`; https same-origin acceptance and cross-origin rejection in `test/api.test.js` (also asserts `/canonical.js` is served).
- CI failure diagnosis and resolution: Actions logs showed `npm audit --omit=dev` failed before tests because production ethers resolved vulnerable `ws@8.21.0`. Scoped overrides and lockfile pin the affected 8.x dependencies to `8.23.1`; Hardhat's patched `ws@7.5.14` remains on its compatible major line. On head `8a677dd5b9b94caf2af421ec69eddf03b541e28a`, audit reported 0 vulnerabilities and the full `npm run test:all` passed: 38 Node tests, 17 Solidity tests, 5 Playwright E2E, plus frontend source checks. CI, Slither, Gitleaks and Arbitrum Sepolia read-only preflight were all successful. PR #24 was closed as a duplicate; PR #25 remains open for independent review. Main was not changed.
- The completed Arbitrum Sepolia live case was not touched; no transactions were sent. All changes are local to the demo surface, verifier checks, server origin policy, dependencies and tests.

## Remaining delivery checkpoint — 30 Nov 2026
1. Safely publish the verified `main` version to the hosted server without interrupting the existing service on port 3001. Inspect the current process, checkout, deployment mechanism and health checks first; stage the new release separately, preserve rollback, then switch only after validation. Do not overwrite `.env.testnet`, wallet files or the protected live case.
2. Verify the hosted dashboard, `/demo.html`, `/package-diff.html` and `/verifier.html` in a real browser. Test public RPC/CORS, bounded log scanning, JSON evidence export, chain/explorer links and both real-vs-simulation labels. Do not treat source smoke tests or mocked Playwright E2E as proof of hosted runtime behavior.
3. Record the approximately 3-minute judge demo **in parallel with deployment and browser validation**, not afterward. Use the hosted release once it is available; capture the completed real on-chain case and independent verifier, then package v1/v2 diff and stale-approval simulation, with simulation clearly labelled. Produce a backup recording. No new transaction on the completed case.
4. Prepare the concise judge pitch: problem, workflow, what Arbitrum verifies, what remains off-chain, package hash/version-bound approvals, stale approval rejection, and explicit boundaries (not CCP, custody, settlement, or proof of off-chain truth).
5. Obtain and document genuine operator feedback; do not invent customer validation or market demand.
6. Before the Feb 8–28, 2027 Buildathon, recheck official eligibility, allowed deployment networks, submission portal and exact deadline. During the event, make and document a meaningful event-period product improvement and deploy it under the official rules.

## Productionization boundary
The hosted buildathon demo is not production-ready infrastructure. Authentication/authorization, durable persistence, tenant isolation, operational monitoring, real CCP/custodian integrations, security review and compliance validation remain separate future scope.
