# PortaMargin Open House delivery gates

## Current branch checkpoint — P0/P1 demo surface
- [x] Independent read-only RPC verifier with chain, bytecode, case, participant-role, package, approval, event-history and lifecycle checks.
- [x] Verifier scans event logs in bounded RPC chunks and exports evidence JSON.
- [x] Guided success/failure demo with explicit simulation labels.
- [x] Package v1/v2 diff showing changed collateral and haircut plus stale-approval block.
- [x] Dashboard entrypoints documented; no live-case mutation introduced.
- [x] USDG research completed; current use is honestly synthetic denomination, not token custody or transfer.
- [x] Smoke tests cover verifier, simulation labelling and package diff.

## Remaining delivery gates
- [ ] Run `npm run test:all` locally or in CI on `feat/open-house-verifier-demo` and record the result.
- [ ] Add a hosted static deployment for `/demo.html`, `/package-diff.html` and `/verifier.html`.
- [ ] Rehearse and record a backup demo video.
- [ ] Validate market assumptions with non-confidential operator feedback; do not claim customers or demand without evidence.
- [ ] During the official Buildathon, make and document a meaningful event-period improvement and deploy it to an allowed Arbitrum network.
- [ ] Reconfirm official submission portal, eligibility and deadline before submission.

## Protected live case

The completed Arbitrum Sepolia case remains read-only. Do not reset, redeploy, reuse or send transactions to it. Use local fixtures or a separate disposable deployment for negative-path contract transactions.

## Product boundary

PortaMargin coordinates and proves agreement about a package. It does not custody assets, perform legal transfer, replace a CCP, or prove that off-chain collateral data is true or complete. The backend remains unauthenticated and in-memory demo infrastructure.

## USDG decision

Paxos documentation lists USDG on Arbitrum Sepolia testnet. The current branch uses USDG only as a synthetic collateral denomination in the package-diff narrative. No token address is hardcoded and no token transaction is claimed. A future real testnet interaction is optional and must be isolated from the protected live case.
