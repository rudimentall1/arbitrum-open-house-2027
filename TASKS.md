# PortaMargin Open House delivery gates

## Completed — verified 30 Nov 2026
- [x] Independent read-only RPC verifier with chain, bytecode, case, participant-role, package, approval, event-history and lifecycle checks.
- [x] Verifier scans event logs in bounded RPC chunks and exports evidence JSON.
- [x] Guided success/failure demo with explicit simulation labels.
- [x] Package v1/v2 diff showing changed collateral and haircut plus stale-approval block.
- [x] Dashboard navigation links to guided demo, package diff and independent verifier.
- [x] CI runs on `main`, `feat/open-house-verifier-demo`, pull requests to main and manual dispatch.
- [x] Full `npm run test:all` passed in CI on the feature branch (run `46464322526`) and after merge to main (run `46464844418`).
- [x] PR #16 merged into main; merge commit `0bd2ba48e92e732adcf07c14b22098e49532a95b`.
- [x] USDG research completed; current use is honestly synthetic denomination, not token custody or transfer.
- [x] Existing Arbitrum Sepolia lifecycle independently verified; live case is complete and must remain read-only.

## Completed — 3 Dec 2026, branch `feat-canonical-demo-integrity` (pending PR review and CI)
- [x] Demo pages (`demo.html`, `package-diff.html`) compute commitments through the shared `public/canonical.js` serializer; displayed hashes are now byte-for-byte reproducible from the domain model, API preview and contract commitment path.
- [x] Node parity test `test:canonical` proves browser ≡ domain ≡ chain canonical bytes/hashes (fixtures with numeric, unicode and reordered IDs); registered in `test:all`.
- [x] Playwright E2E `e2e/canonical-parity.spec.js` proves the hashes rendered in `package-diff.html` DOM equal Node `packageHash()` and both `/api/package/preview` responses, with a fail-closed ethers stub.
- [x] Verifier checks strict (block, transactionIndex, logIndex) order and requires every current-package approval to follow the latest commit; missing coordinates fail closed.
- [x] Server supports a TLS reverse proxy only when `PORTAMARGIN_PUBLIC_ORIGIN=https://<public-host>` is explicitly configured; the forwarded Host must match, cross-origin and missing-Origin writes fail closed.
- [x] CI failure root cause identified from Actions logs: `npm audit --omit=dev` stopped before tests because ethers resolved vulnerable `ws@8.21.0` (GHSA-37g9-w4hg-h9qr). Scoped overrides and lockfile now pin affected 8.x copies to `8.23.1`; Hardhat's patched `7.5.14` remains unchanged. CI must still verify this fix.

## Remaining delivery gates — execute next
- [x] On PR #25 head `8a677dd5b9b94caf2af421ec69eddf03b541e28a`, `npm audit --omit=dev` reported 0 vulnerabilities and `npm run test:all` passed (38 Node tests, 17 Solidity tests, 5 Playwright E2E; frontend checks passed). CI, Slither, Gitleaks and Arbitrum Sepolia read-only preflight all succeeded.
- [ ] Close the duplicate PR #24 (same scope, parallel session) after PR #25 is green, or vice versa — keep exactly one canonical-integrity PR.
- [x] Consolidate canonical-integrity work in PR #25 and close duplicate PR #24. PR #25 is the only open implementation PR; independent review and merge remain pending.
- [ ] Obtain independent review of PR #25 before merge.
- [ ] Inspect the hosted server's current checkout, running process, deployment mechanism and health checks before changing anything.
- [ ] Stage the verified main release separately and deploy/switch without interrupting the current service on port 3001; preserve a rollback path and all server-local secrets.
- [ ] Verify the hosted dashboard and `/demo.html`, `/package-diff.html`, `/verifier.html` in a real browser.
- [ ] Runtime-check public RPC access/CORS, bounded log scanning, JSON evidence export, explorer links and REAL/SIMULATION labels. A source smoke test or mocked Playwright test is not a substitute.
- [ ] **In parallel with deployment and browser validation, record the approximately 3-minute judge demo** on the updated hosted version; include the completed real on-chain case, independent verifier, package v1/v2 diff and clearly labelled stale-approval simulation.
- [ ] Create and verify a backup demo recording.
- [ ] Prepare the final short judge pitch covering the problem, workflow, Arbitrum's role, off-chain boundary, hash/version-bound approvals, stale approval rejection and product limitations.
- [ ] Validate market assumptions with genuine non-confidential operator feedback; do not claim customers or demand without evidence.
- [ ] Before the Buildathon, reconfirm official eligibility, allowed networks, submission portal and exact deadline.
- [ ] During the official Feb 8–28, 2027 Buildathon, make and document a meaningful event-period improvement and deploy it to an allowed Arbitrum network.

## Protected live case
The completed Arbitrum Sepolia case remains read-only. Do not reset, redeploy, reuse or send transactions to it. Use local fixtures or a separate disposable deployment for negative-path contract transactions.

## Product boundary
PortaMargin coordinates and proves agreement about a package. It does not custody assets, perform legal transfer, replace a CCP, or prove that off-chain collateral data is true or complete. The backend remains unauthenticated and in-memory demo infrastructure. USDG is a synthetic denomination only; no real token transfer or custody integration is implemented.
