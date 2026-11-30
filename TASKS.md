# PortaMargin Open House delivery gates

## Hardening PR #3 — merged 30 Nov 2026
- [x] Contract requires all three current-hash/version participant approvals before drill start and completion.
- [x] Role ownership, deadlines, exception/terminal transitions enforced in contract/domain.
- [x] Canonical JSON and Keccak commitment aligned in backend, domain and browser; API exposes preview bytes/hash.
- [x] Dashboard supports synthetic records and onchain wallet-role display/actions, transaction history and explorer links.
- [x] Domain/contract tests updated; project docs and Open House judge-focused plan drafted.
- [x] Deployment script takes explicit distinct participant addresses and reports receipt context.
- [x] CI green on PR #3 head `e8cf46dd7b7a2d48b34d3e8985f3684b438ec223`, workflow run #25 (`46369092911`): domain tests, Solidity compile, contract tests, frontend source assertions passed.
- [x] PR #3 squash-merged: `0e74217c1e61b8c521b1a851c0459910cf2da021`.

## Canonicalization parity fix — merged 30 Nov 2026
- [x] Chain helper stringifies IDs before deterministic sorting, matching domain/browser.
- [x] Regression test compares canonical JSON and Keccak across domain/chain using numeric and Unicode IDs and nested objects.
- [x] `test:all` includes parity test.
- [x] CI green on PR #5 head `6045f0298620c81b437df3d9e4a21bb32297fe50`, workflow run #29 (`46369588777`).
- [x] PR #5 squash-merged: `18f44bac6a381d1476ce6cbcf34637ac7aca4660`.

## API/dashboard integration — merged 30 Nov 2026
- [x] Restored missing HTML shell in `public/index.html`; previous file contained only module JavaScript and was not a usable page.
- [x] Added responsive dashboard layout and required element IDs.
- [x] Wired participant approval buttons in both synthetic and onchain mode.
- [x] Fixed API GET route ordering: generic case lookup had intercepted `/package`, returning case object instead of preview.
- [x] Package preview accepts explicit onchain `caseId` and `packageVersion`; browser verifies canonical JSON/hash against API preview before contract commit.
- [x] HTTP smoke test covers health, dashboard/static route, DOM ID references, browser module syntax, case create/detail, evidence/collateral and domain/API canonical JSON/hash equality, including contract case-id/version override.
- [x] CI green on PR #7 head `05079377edddef5cd558e7c83810f44610fa594f`, workflow runs #54/#55 (`46374819280`, `46374820375`).
- [x] PR #7 squash-merged: `a18cf9f5096cc6d0d7f47168c667a77e8bc32324`.

## Remaining delivery gates
- [ ] Actual browser runtime on desktop/mobile; connect/switch three distinct wallets; test role mismatch, rejected transaction and confirmation handling. CI validates module syntax and DOM references, not browser execution.
- [ ] Golden vector through browser, API and actual contract on local Hardhat.
- [ ] Deploy reviewed contract to Arbitrum Sepolia with fresh test-only keys and three distinct test wallet addresses; verify chain 421614, code, constructor state, receipt and source.
- [ ] Execute successful full lifecycle plus missing approval, wrong wallet, stale version, duplicate hash, exception and deadline equality; capture explorer evidence.
- [ ] Confirm organizer's submission portal, access requirements and deadline. Official deadline from current terms: 28 Feb 2027 11:59 PM BRT; re-confirm before cutoff.
- [ ] Prepare hosted/local demo, 3-minute script, backup recording, impact narrative and dated non-trivial Buildathon changes.
- [ ] Decide whether to apply separately for in-person Founder House.

## Facts and cautions
CI verified all test suites on PR heads, but no browser runtime, RPC preflight, Sepolia deployment or wallet lifecycle has been executed in this environment. API remains unauthenticated and ephemeral; demo-only, not production. Any private key disclosed previously is compromised and must be replaced.
