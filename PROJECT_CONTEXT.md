# PortaMargin project context

## Purpose
Pre-default portability-readiness and cross-party drill evidence for synthetic scenarios. Not a CCP replacement, custodian, collateral optimizer, marketplace, legal record, or production default-management service.

## Repository architecture
- `contracts/PortabilityCase.sol`: lifecycle and participant roles, immutable deployment participant addresses, package commitment/version, approvals and event trail.
- `src/domain.js`: synthetic case domain, deterministic canonical JSON and Keccak commitment, readiness, approvals and lifecycle rules.
- `src/chain.js`: ABI, chain state and deterministic package encoding utilities shared by browser integrations.
- `server/index.js`: lightweight Node HTTP API and static site. Case state is in-memory and intended only for demos.
- `public/index.html`: single-page dashboard with synthetic and wallet-connected Arbitrum Sepolia modes.
- `scripts/deploy.js`, `hardhat.config.js`, `test/`: deployment setup and tests.

## Important behavior and limitations
- Canonical commitment: keccak256 of UTF-8 JSON with fixed top-level key order `caseId`, `packageVersion`, `evidence`, `collateral`; recursively stable record keys and each record list sorted by ID. Version is the prospective next version.
- Contract authorizes each role by `msg.sender`; approval carries the live package hash/version. Drill start requires all three approvals. Normal lifecycle actions require timestamp strictly before deadline; SLA evaluation at or after deadline is breach.
- Participant addresses are fixed at deployment; independent participants need separate wallets and the correct deployment addresses.
- Synthetic API uses in-memory state and demo actor labels; it is not suitable for untrusted network access or production identity/security.
- Do not put real client documents, positions, legal opinions, credentials or custody information onchain or in the demo API.

## Dependencies and commands
Node/npm; Hardhat, ethers, toolbox, Node built-ins. `npm install`; `npm run test:domain`; `npm run compile`; `npm run test:contracts`; `npm run verify:frontend`; `npm run start:api`; `npm run test:all`.

## Configuration and deployment
Target is Arbitrum Sepolia chain ID 421614 only. `ARBITRUM_SEPOLIA_RPC_URL` and `DEPLOYER_PRIVATE_KEY` are required for deployment. Never deploy to mainnet. Use a newly rotated test-only key in a secret manager; the key shared in prior conversation is considered exposed. The deployment process and complete onchain lifecycle have not been executed in the current agent environment. No verified contract address is recorded.

## Current state and verification
Current main baseline observed: `f925b760712cc6a1fbe7fb0c6a4d3cdd951535a5`. In this work, a focused product-hardening branch was created and changes were pushed to it (contract approval/deadline enforcement, canonical domain hash, API alignment, expanded tests and documentation). No checks were executable in the available shell during this session; the hardening branch is not yet merged. Do not describe those branch changes as deployed, verified, or present in main.

## Remaining work
1. Review and integrate the product-hardening branch; ensure it compiles and resolves any issues in updated tests and browser code.
2. Refactor dashboard to bind approvals to each actual participant wallet, replace timestamp hash, show participant identities and transaction lifecycle.
3. Add reliable persistence/authentication only if product scope requires a non-demo service; current API must remain clearly demo-only.
4. Run all npm test/build/API/frontend checks in a capable environment; add CI.
5. Use rotated credentials and trusted RPC to deploy to Arbitrum Sepolia; execute and independently verify all lifecycle events and transactions.
6. Update documentation with actual resulting commit, test/deploy results and remaining blockers.
