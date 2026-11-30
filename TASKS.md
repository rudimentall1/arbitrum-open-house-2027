# PortaMargin Open House delivery gates

## Merged and verified
- **PR #3** lifecycle hardening; CI #25 green; merge `0e74217c1e61b8c521b1a851c0459910cf2da021`.
- **PR #5** canonical ID ordering parity; CI #29 green; merge `18f44bac6a381d1476ce6cbcf34637ac7aca4660`.
- **PR #7** dashboard/API repair; CI #54/#55 green; merge `a18cf9f5096cc6d0d7f47168c667a77e8bc32324`.
- **PR #8** cross-layer golden commitment; CI #63/#64 green; merge `b1ffd0d56df5950273f47b6a7cd38679ead597b5`.
- **PR #9** Playwright desktop/mobile synthetic dashboard E2E; CI #81 green; merge `8d4847c360bcfda2a6053546f7c464a3980d621b`.
- **PR #10** simulated-wallet lifecycle E2E; CI #92 green; merge `0dda90f2cfb64a8f98bc154392c0dca83aa32eba`.
- **PR #12** secure fresh test-wallet generator; CI #97 green; merge `37f24588d1cea88a2f536beacf3868027e688950`.
- **PR #14** separate read-only live RPC preflight workflow; CI #104/#105 green, preflight #3/#4 green; merge `7addceb19587199304580351a228e648bbe1bc4e`.

## Live network checkpoint — 30 Nov 2026
Read-only preflight on official public Arbitrum Sepolia RPC succeeded:
- chainId `421614`
- latest block `333857820`
- block age `1 second` at check time
- gas price `20,000,000 wei` (0.02 gwei)
- read-only, no keys/signing/deployment
- participant addresses/balances were not checked in that preflight because no wallet addresses were configured; balances were verified separately before deployment.

## Remaining delivery gates
- [x] Configure three participant role addresses and verify their Sepolia balances.
- [x] Deploy contract to Arbitrum Sepolia; verify receipt, bytecode, caseId and all constructor participant addresses.
- [x] Pin the deployed contract address/caseId/participants in the UI and validate them before onchain mode.
- [x] Real injected-wallet interaction on Sepolia: connect participant wallets, sign and confirm the live testnet lifecycle transactions.
- [x] Successful full on-chain lifecycle completed and independently verified by RPC.
- [ ] Test remaining contract negative paths (wrong role, stale/missing approval, duplicate commitment, exception and deadline) on a separate disposable case only. UI role-authorization negatives are covered by Playwright E2E.
- [ ] Confirm submission portal, access requirements and deadline; current terms note 28 Feb 2027 11:59 PM BRT—reconfirm before cutoff.
- [ ] Prepare hosted/local demo, 3-minute script, backup recording, impact narrative and meaningful dated Buildathon changes.
- [ ] Decide whether to apply separately for in-person Founder House.

## Limitations
Deployment, actual injected-wallet signing, all three approvals and successful lifecycle are complete and independently verified. Remaining contract negative paths have not been run against a separate disposable deployed case. Local browser E2E includes UI role-authorization negatives; these use a mock provider and simulated contract state, not live signing. API is unauthenticated/in-memory; demo only, not production. The deployed case is complete. Do not redeploy, reset or submit further transactions to this completed case. Use a separate disposable case for contract negative-path testing.

## Server bootstrap checkpoint — historical notes, 30 Nov 2026
- Repo clone: `/opt/portamargin`. npm dependencies installed. Production npm audit (`--omit=dev`) found 0 vulnerabilities; full dev-tree audit reported 45 issues at that checkpoint. Review before broad dependency updates.
- Initial local setup reported a missing `wallets:testnet` script, Playwright port configurability work, generated output ignore rules and unset git author identity. Later main-branch commits and the passing full-suite checkpoint supersede the initial test-environment blocker.
- Playwright browser installation initially timed out; this was subsequently resolved. Chromium/headless shell were installed and the complete `PORT=3002 npm run test:all` suite passed (see later checkpoints).

## Verified live lifecycle milestone — 30 Nov 2026
- [x] Live case completed: `PORTING_COMPLETED` on Arbitrum Sepolia (chainId 421614).
- [x] Contract `0x579398Cc1CadCc76669646Bb22800B53ac30274B`; case ID `0x182373e1863f053ae262765431940969e232ff79d2dd7cd975c2a47a54a2956b`.
- [x] Package v1 committed: hash `0x15a2acee8e36a4144d9e4a60dafd0cd18ba01d6f150b6d73144aa3fbc156930a`; commit tx `0xc1a3e988d2eb96cd6871e68e89158f438d0c3cf8ec444e849b4a5aad08482186` (block 333874439).
- [x] Defaulting approval: `0xc89eeaa3ecbcbd68d4d53cca16fd24a41b472625c86e7a6952eaea689fe9e180` (block 333874629).
- [x] Replacement approval: `0x3670e955f7a0a263c851439ad0ae01edfab9446854941df525cbaf2acd054521` (block 333876887).
- [x] Client approval: `0x571e30d5e740ecb8deb575ad9771dcdf6a5c594bde6b256d82c199785c1c144a` (block 333877034).
- [x] Drill started: `0x24b746dfeb7ac94c33b936012c93e88a5ecd498d7878b506013d87ba986276dc` (block 333877195).
- [x] Porting completed: `0xc56980e1b1a03994adbcaeb60e1a0a3a898d1379399b29953df2fafc2ad22f5d` (block 333877409).
- [x] Direct read-only RPC verification: 12 checks passed; 7 events found (1 package commit, 3 approvals, 3 state transitions).
- [x] Added `scripts/verify-live-case.js` and `npm run verify:live-case` for repeatable read-only verification.
- [x] Dashboard labels distinguish live Arbitrum Sepolia mode from local synthetic mode and identify canonical JSON as a next-version preview, not a committed package.
- [x] Server sync to GitHub main; `npm run compile`, `npm run verify:live-case` (read-only PASS) and `npm run verify:frontend` passed on server.
- [x] Playwright Chromium/headless shell installed and E2E executed on port 3002.

Evidence note: all recorded approvals and transitions are real testnet transactions. Portfolio/collateral evidence remains synthetic; no real assets were moved and this is not a production CCP/custodian integration.

## Browser E2E verified — 30 Nov 2026
- [x] Updated mock-wallet fixture to use the pinned deployed contract address, case ID and actual three participant addresses. The previous failure was caused by stale placeholder fixture identities; UI identity validation remains enabled.
- [x] Server E2E run: `PORT=3002 npm run test:e2e` — 3 passed (6.8s), 0 failed.
- [x] Existing service on port 3001 was not used for this test; E2E ran on port 3002.
- [x] Full `PORT=3002 npm run test:all`: exit code 0; compile passed, 7 contract/golden tests passed, frontend source assertions passed, Playwright E2E passed.
- [x] Mock-wallet browser test uses a mock injected provider and simulated contract state. It demonstrates front-end workflow and authorization handling, not another live chain transaction or real asset transfer.

## UI authorization regression checkpoint — 30 Nov 2026
- [x] Reproduced outsider UI defect: non-participant could see Commit enabled despite contract role enforcement.
- [x] Frontend role-gates onchain actions: Commit (Defaulting Member); Start drill and Complete (Replacement Member plus all approvals); Raise exception (participant). Deadline evaluation stays permissionless.
- [x] Added Playwright negative-path assertions for outsider, Defaulting Member, Replacement Member and outsider action controls.
- [x] Focused Playwright onchain-flow: 2/2 passed.
- [x] Full `PORT=3002 npm run test:all`: 24 tests/cases passed; domain 10, chain 1, API 1, wallets 1, contract/golden 7, E2E 4; compile and frontend source assertions passed.
- [x] No live contract transaction; test used mock provider/contract and completed case was not modified. Port 3001 demo service untouched.

## Next
1. Continue contract negative-path audit using a separate disposable case only; never mutate the completed live case.
2. Finish frontend action/state consistency audit.
3. Prepare the Buildathon demo, evidence bundle, backup recording and event-period changes.
4. Productionization remains separate scope: authentication/authorization, durable persistence, tenant isolation, operational monitoring, real CCP/custodian integrations, security review and compliance validation.
