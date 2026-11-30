# PortaMargin Open House delivery gates

## Merged and verified
- **PR #3** lifecycle hardening (30 Nov 2026), CI #25 green; merge `0e74217c1e61b8c521b1a851c0459910cf2da021`.
- **PR #5** canonical ID ordering parity and numeric/Unicode regression vector; CI #29 green; merge `18f44bac6a381d1476ce6cbcf34637ac7aca4660`.
- **PR #7** dashboard/API repair: restored missing HTML shell, responsive UI, participant approve buttons, API GET route ordering, contract caseId/version preview; API browser sends exact local package to preview; no expected startup 404; CI #54/#55 green; merge `a18cf9f5096cc6d0d7f47168c667a77e8bc32324`.
- **PR #8** cross-layer golden commitment: domain, chain helper, HTTP API direct preview and Solidity contract commitment match canonical bytes/hash for numeric IDs, Unicode and nested data; CI #63/#64 green; merge `b1ffd0d56df5950273f47b6a7cd38679ead597b5`.
- **PR #9** Playwright Chromium E2E: desktop synthetic dashboard, readiness/control states, HTTP evidence/collateral changes, mobile viewport, no browser/console/network errors; CI #81 green; merge `8d4847c360bcfda2a6053546f7c464a3980d621b`.
- **PR #10** simulated-wallet onchain dashboard E2E: connect/load, canonical preview/commit, switch defaulting/replacement/client roles, approvals, start/complete drill, outsider blocked. Fixed transaction refresh to unlock and recompute approval controls after receipt. CI #92 green; merge `0dda90f2cfb64a8f98bc154392c0dca83aa32eba`.
- **PR #12** fresh test-wallet generator: generates three distinct test-only wallets and secure ignored env/JSON files, refuses overwrite unless explicit `--force`; unit tests check role order, address uniqueness, permissions and overwrite guard. CI #97 green; merge `37f24588d1cea88a2f536beacf3868027e688950`.

## Remaining delivery gates
- [ ] Connect server or local environment to live Arbitrum Sepolia RPC; run read-only preflight (chain ID 421614, latest block and RPC connectivity).
- [ ] Generate fresh test-only wallet file, fund all three role addresses with test ETH; deploy contract and verify address, receipt, code, constructor state and explorer.
- [ ] Real injected wallet/browser interaction on Arbitrum Sepolia: connect/switch three test wallets, sign transactions, test rejection/confirmation/receipt states.
- [ ] Full onchain lifecycle and negative paths (wrong role, missing/stale approval, duplicate commitment, exception, deadline); capture explorer evidence.
- [ ] Confirm submission portal, access requirements and deadline; current terms note 28 Feb 2027 11:59 PM BRT—reconfirm before cutoff.
- [ ] Prepare hosted/local demo, 3-minute script, backup recording, impact narrative and meaningful dated Buildathon changes.
- [ ] Decide whether to apply separately for in-person Founder House.

## Limitations
All CI suites pass, including Chromium desktop/mobile synthetic and mock-wallet lifecycle UI. No actual wallet signing, live RPC preflight, Sepolia deployment or participant-wallet lifecycle on a real network has occurred. API is unauthenticated/in-memory; demo only, not production. Previously exposed private keys must not be used.
