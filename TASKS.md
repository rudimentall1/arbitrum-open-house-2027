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
- participant addresses/balances not checked because no wallet addresses were configured.

## Remaining delivery gates
- [x] Configure three participant role addresses and verify their Sepolia balances.
- [x] Deploy contract to Arbitrum Sepolia; verify receipt, bytecode, caseId and all constructor participant addresses.
- [x] Pin the deployed contract address/caseId/participants in the UI and validate them before onchain mode.
- [ ] Real injected-wallet browser interaction on Sepolia: connect/switch roles, sign transactions, test rejection/confirmation/receipt states.
- [ ] Full onchain lifecycle and negative paths (wrong role, missing/stale approval, duplicate commitment, exception, deadline); capture explorer evidence.
- [ ] Confirm submission portal, access requirements and deadline; current terms note 28 Feb 2027 11:59 PM BRT—reconfirm before cutoff.
- [ ] Prepare hosted/local demo, 3-minute script, backup recording, impact narrative and meaningful dated Buildathon changes.
- [ ] Decide whether to apply separately for in-person Founder House.

## Limitations
Contract deployment and constructor-state verification are complete; actual injected-wallet signing and full participant lifecycle are still pending. Local browser E2E is blocked until Playwright Chromium headless shell is installed (the CDN download timed out); this is an environment limitation, not a confirmed application test failure. API is unauthenticated/in-memory; demo only, not production. The contract deadline is immutable; complete the lifecycle before expiry or deploy a new case only if this one expires before testing.


## Server bootstrap checkpoint — 30 Nov 2026
- Repo clone: /opt/portamargin. npm dependencies installed. Production npm audit (--omit=dev) found 0 vulnerabilities; full dev-tree audit reports 45 issues, review before broad dependency updates.
- Local fixes: missing wallets:testnet npm script added; Playwright port configurable with PORT; generated output ignored. Local edits and lockfile are uncommitted; git author identity is unset.
- Domain, chain-helper, API, wallet-generator tests passed; Solidity compile and 7 contract/golden tests passed; frontend source verification passed. E2E blocked by Playwright browser/headless-shell install/CDN timeout.
