# PortaMargin Open House delivery gates

## Hardening PR #3 — merged 30 Nov 2026
- [x] Contract requires all three current-hash/version participant approvals before drill start and completion.
- [x] Role ownership, deadlines, exception/terminal transitions enforced in contract/domain.
- [x] Canonical JSON and Keccak commitment aligned in backend and browser helper; API exposes preview bytes/hash.
- [x] Dashboard supports synthetic records and onchain wallet-role display/actions, transaction history and explorer links.
- [x] Domain/contract tests updated; project docs and Open House judge-focused plan drafted.
- [x] Deployment script takes explicit distinct participant addresses and reports receipt context.
- [x] GitHub CI green on PR head commit `e8cf46dd7b7a2d48b34d3e8985f3684b438ec223`, workflow run #25 (run ID `46369092911`): domain tests, Solidity compile, contract tests, frontend source assertions all passed.
- [x] PR #3 squash-merged to main: merge commit `0e74217c1e61b8c521b1a851c0459910cf2da021`.

## Remaining delivery gates
- [ ] API HTTP smoke test and static frontend route.
- [ ] Browser run on desktop/mobile; connect/switch three distinct wallets; validate rejected wrong-role action, failed transactions and confirmations.
- [ ] Cross-layer golden test vector: canonical JSON/hash equality in domain, browser, API, and actual contract commitment/version.
- [ ] Deploy reviewed contract to Arbitrum Sepolia using fresh test key and three distinct test wallet addresses; verify chain 421614, code, constructor state, receipt and source.
- [ ] Execute successful full lifecycle plus missing approval, wrong wallet, stale version, duplicate hash, exception and deadline equality tests; record explorer evidence.
- [ ] Confirm organizer's exact submission portal, access requirements and upload deadline. Buildathon submission deadline from official terms: 28 Feb 2027 11:59 PM BRT; re-confirm before cutoff.
- [ ] Prepare working hosted/local demo, 3-minute script, backup recording, short impact narrative and dated non-trivial Buildathon changes.
- [ ] Decide and document if/when to apply separately for the in-person Founder House.

## Facts and cautions
CI verified the code on the PR head, not a local execution in this chat. API smoke, browser runtime, cross-layer golden vector and Sepolia deployment have not yet been performed. The API remains unauthenticated and ephemeral; it is demo-only, not production. Any private key disclosed in chat is compromised and must be replaced.
