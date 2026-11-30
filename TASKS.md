# PortaMargin Open House delivery gates

## Hardening work on PR #3 (not yet merged)
- [x] Contract requires all three current-hash/version participant approvals before drill start and completion.
- [x] Role ownership, deadlines, exception/terminal transitions enforced in contract/domain.
- [x] Canonical JSON and Keccak commitment aligned in backend and browser helper; API exposes preview bytes/hash.
- [x] Dashboard supports synthetic records and onchain wallet-role display/actions, transaction history and explorer links.
- [x] Domain/contract tests updated; project docs and Open House judge-focused plan drafted.
- [x] Deployment script takes explicit distinct participant addresses and reports receipt context.

## Blocking verification (not checked off)
- [ ] Run `npm install` and `npm run test:all`; fix every failure; inspect GitHub CI status. Latest fixes: repaired literal newline in `test/domain.test.js` and aligned browser record sorting with domain string-ID ordering; awaiting CI.
- [ ] API HTTP smoke test and static frontend route.
- [ ] Browser run on desktop/mobile; connect/switch three distinct wallets; validate rejected wrong-role action, failed transactions and confirmations.
- [ ] Cross-layer golden test vector: canonical JSON/hash equality in domain, browser, API, and actual contract commitment/version.
- [ ] Deploy reviewed contract to Arbitrum Sepolia using a rotated test key and three distinct test wallet addresses; verify chain 421614, code, constructor state, receipt and source.
- [ ] Execute successful full lifecycle plus missing approval, wrong wallet, stale version, duplicate hash, exception and deadline equality tests; record explorer evidence.
- [ ] Confirm organizer's exact submission portal, access requirements and upload deadline. Buildathon submission deadline from official terms: 28 Feb 2027 11:59 PM BRT; re-confirm before cutoff.
- [ ] Prepare working hosted/local demo, 3-minute script, backup recording, short impact narrative and dated non-trivial Buildathon changes.
- [ ] Decide and document if/when to apply separately for the in-person Founder House.

## Facts and cautions
No tests, build, browser runtime or Sepolia deployment have been performed in this environment. No prize registration/acceptance or customer validation is claimed. The API remains unauthenticated and ephemeral; not production. Any private key disclosed in chat is compromised and must be replaced.
