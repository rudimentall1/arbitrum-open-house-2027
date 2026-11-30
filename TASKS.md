# PortaMargin Open House delivery gates

## Hardening PR #3 — merged 30 Nov 2026
- [x] Contract requires all three current-hash/version participant approvals before drill start and completion.
- [x] Role ownership, deadlines, exception/terminal transitions enforced in contract/domain.
- [x] Canonical JSON and Keccak commitment aligned in backend, domain and browser; API exposes preview bytes/hash.
- [x] Dashboard supports synthetic records and onchain wallet-role display/actions, transaction history and explorer links.
- [x] Domain/contract tests updated; project docs and Open House judge-focused plan drafted.
- [x] Deployment script takes explicit distinct participant addresses and reports receipt context.
- [x] GitHub CI green on PR #3 head commit `e8cf46dd7b7a2d48b34d3e8985f3684b438ec223`, workflow run #25 (run ID `46369092911`): domain tests, Solidity compile, contract tests, frontend source assertions passed.
- [x] PR #3 squash-merged to main: `0e74217c1e61b8c521b1a851c0459910cf2da021`.

## Canonicalization parity fix — merged 30 Nov 2026
- [x] Chain helper now stringifies IDs before deterministic sorting, matching domain/browser behavior.
- [x] Regression test compares canonical JSON and Keccak commitment across domain and chain helper using numeric and Unicode IDs and nested objects.
- [x] `test:all` now runs the parity test.
- [x] CI green on PR #5 head `6045f0298620c81b437df3d9e4a21bb32297fe50`, workflow run #29 (run ID `46369588777`).
- [x] PR #5 squash-merged to main: `18f44bac6a381d1476ce6cbcf34637ac7aca4660`.

## Remaining delivery gates
- [ ] API HTTP smoke test and static frontend route.
- [ ] Browser run on desktop/mobile; connect/switch three distinct wallets; validate rejected wrong-role action, failed transactions and confirmations.
- [ ] Cross-layer golden vector including browser, API, and actual contract commitment/version (domain/chain helper parity test is now covered).
- [ ] Deploy reviewed contract to Arbitrum Sepolia using fresh test key and three distinct test wallet addresses; verify chain 421614, code, constructor state, receipt and source.
- [ ] Execute successful full lifecycle plus missing approval, wrong wallet, stale version, duplicate hash, exception and deadline equality tests; record explorer evidence.
- [ ] Confirm organizer's exact submission portal, access requirements and upload deadline. Buildathon submission deadline from official terms: 28 Feb 2027 11:59 PM BRT; re-confirm before cutoff.
- [ ] Prepare working hosted/local demo, 3-minute script, backup recording, short impact narrative and dated non-trivial Buildathon changes.
- [ ] Decide and document if/when to apply separately for the in-person Founder House.

## Facts and cautions
CI verified the code on the PR heads, not a local execution in this chat. API smoke, browser runtime, complete browser/API/contract golden vector and Sepolia deployment have not yet been performed. The API remains unauthenticated and ephemeral; it is demo-only, not production. Any private key disclosed in chat is compromised and must be replaced.
