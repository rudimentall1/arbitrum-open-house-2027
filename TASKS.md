# PortaMargin Open House delivery gates

## Hardening PR #3 — merged 30 Nov 2026
- [x] Contract requires all three current-hash/version participant approvals before drill start and completion.
- [x] Role ownership, deadlines, exception/terminal transitions enforced in contract/domain.
- [x] Canonical JSON and Keccak commitment aligned in backend, domain and browser; API exposes preview bytes/hash.
- [x] Dashboard supports synthetic records and onchain wallet-role display/actions, transaction history and explorer links.
- [x] Domain/contract tests updated; project docs and Open House judge-focused plan drafted.
- [x] Deployment script takes explicit distinct participant addresses and reports receipt context.
- [x] CI green on PR #3 head `e8cf46dd7b7a2d48b34d3e8985f3684b438ec223`, run #25 (`46369092911`).
- [x] PR #3 merged: `0e74217c1e61b8c521b1a851c0459910cf2da021`.

## Canonicalization parity — merged 30 Nov 2026
- [x] Chain helper stringifies IDs before deterministic sorting, matching domain/browser.
- [x] Regression test compares canonical JSON and Keccak across domain/chain using numeric and Unicode IDs and nested objects.
- [x] `test:all` includes parity test.
- [x] CI green on PR #5 head `6045f0298620c81b437df3d9e4a21bb32297fe50`, run #29 (`46369588777`).
- [x] PR #5 merged: `18f44bac6a381d1476ce6cbcf34637ac7aca4660`.

## API/dashboard integration — merged 30 Nov 2026
- [x] Restored missing HTML shell in `public/index.html`; previous file contained only module JavaScript.
- [x] Responsive dashboard and all required DOM elements added.
- [x] Participant approval controls wired in synthetic/onchain modes.
- [x] Fixed API GET route ordering that intercepted `/package`.
- [x] API preview supports contract caseId/version and exact package payload.
- [x] Browser sends actual evidence/collateral records to `POST /api/package/preview`, preventing API demo state mismatch.
- [x] Synthetic-case startup no longer triggers expected 404; it checks case collection first.
- [x] API HTTP smoke tests: health, dashboard/static, DOM IDs, ESM syntax, case create/detail, evidence/collateral, GET/POST preview, invalid version and domain/API commitment equality.
- [x] CI green on PR #7 head `05079377edddef5cd558e7c83810f44610fa594f`, runs #54/#55 (`46374819280`, `46374820375`).
- [x] PR #7 merged: `a18cf9f5096cc6d0d7f47168c667a77e8bc32324`.

## Cross-layer golden commitment — merged 30 Nov 2026
- [x] Golden package canonical bytes/hash match across domain, chain helper, HTTP API direct preview and Solidity contract commitment.
- [x] Vector includes numeric IDs, Unicode ID and nested object; API preview receives exact package data and contract caseId/version.
- [x] Contract test script includes golden integration test.
- [x] CI green on PR #8 head `00845c34733835cef875e3b1d06d604aa3d64890`, runs #63/#64 (`46375209418`, `46375220544`).
- [x] PR #8 merged: `b1ffd0d56df5950273f47b6a7cd38679ead597b5`.

## Browser E2E — merged 30 Nov 2026
- [x] Playwright Chromium installed in CI and included in `test:all`.
- [x] Desktop synthetic dashboard runtime verified: page loads, readiness, enabled commit, participant approval disabled-state, adding evidence/collateral, canonical payload updates and no console/page/network errors.
- [x] Mobile viewport responsive layout verified.
- [x] E2E isolates the Ethers CDN module with a stub; it does not simulate or claim real wallet/onchain browser transactions.
- [x] PR #9 merged: `8d4847c360bcfda2a6053546f7c464a3980d621b`. CI run #81 green (`46376506625`).

## Remaining delivery gates
- [ ] Browser onchain runtime with wallet provider: connect/switch three distinct test wallets, role ownership, transaction rejection/confirmation and receipt handling.
- [ ] Local Hardhat full lifecycle from UI or direct wallet flow, plus wrong-role, missing/stale approval, duplicate commitment, exception and deadline negative paths.
- [ ] RPC preflight and deploy to Arbitrum Sepolia with fresh test-only keys and three distinct test wallets; verify chain 421614, contract code, constructor state, receipt and source.
- [ ] Execute onchain successful lifecycle and negative paths; capture explorer evidence.
- [ ] Confirm submission portal, access requirements and deadline; current terms note 28 Feb 2027 11:59 PM BRT—reconfirm before cutoff.
- [ ] Prepare hosted/local demo, 3-minute script, backup recording, impact narrative and meaningful dated Buildathon changes.
- [ ] Decide whether to apply separately for in-person Founder House.

## Facts and cautions
CI is green for all current suites, including real Chromium desktop/mobile synthetic runtime. Onchain browser wallet flow, RPC preflight, Sepolia deployment and participant-wallet lifecycle remain unverified. API is unauthenticated/in-memory; demo only, not production. Previously exposed private keys must not be used.
