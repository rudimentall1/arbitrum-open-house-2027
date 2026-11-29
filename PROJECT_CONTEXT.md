# PortaMargin project context

## Mission
Pre-default portfolio portability readiness and cross-party drill evidence for clearing-member and institutional broker teams. The demo uses synthetic information only. Not a CCP, custodian, legal record, collateral optimizer, or substitute for default-management procedures.

## Architecture
- Solidity `contracts/PortabilityCase.sol`: participant roles, commitment/version, approvals, state transitions, deadline, exceptions and events.
- `src/domain.js`: synthetic domain, canonical JSON and Keccak package commitment, readiness and lifecycle validation.
- `src/chain.js`: browser contract ABI, normalization and shared canonical-payload helpers.
- `server/index.js`: lightweight HTTP API/static serving, process-memory synthetic state; local demo only, unauthenticated and non-durable.
- `public/index.html`: synthetic/onchain dashboard, injected-wallet transaction flow, Sepolia event history.
- Hardhat deployment and tests in `hardhat.config.js`, `scripts/`, and `test/`.

## Security and commitment rules
- Never store sensitive case information or private keys onchain/in the demo API. A hash demonstrates byte integrity, not truth or legality.
- The package JSON has ordered top-level keys `caseId`, `packageVersion`, `evidence`, `collateral`; next package version is committed. Record keys are recursively sorted; record arrays sorted by bytewise ID. Hash is Keccak-256 of UTF-8 serialization.
- The contract associates the transaction sender with one fixed deployment role. All three distinct registered participants approve the exact current hash/version before drill start. Normal transitions require `block.timestamp < deadline`; breach is evaluated at `>= deadline`.
- Synthetic actor labels are demonstration conveniences, not authentication. Do not expose the in-memory API publicly.

## Open House São Paulo 2027 alignment
Team-provided event page identifies the online Buildathon as 8–28 February 2027 and Founder House as a separate phase with dates TBA. Official terms specify an on-time, functional, demonstrable project deployed to Arbitrum Sepolia/One/Orbit; judging includes innovation, technical execution, Arbitrum use, impact and presentation, with novelty bonus. Details, eligibility and submission requirements must be rechecked with organizers. See `docs/OPEN_HOUSE_SAO_PAULO_2027.md`.

## Dependencies and commands
Node.js 20+, npm, ethers, Hardhat, hardhat-toolbox. Commands: `npm install`; `npm run test:domain`; `npm run compile`; `npm run test:contracts`; `npm run verify:frontend`; `npm run test:all`; `npm run start:api`.

## Arbitrum configuration
Use Arbitrum Sepolia chain ID `421614` only. Deployment variables: `ARBITRUM_SEPOLIA_RPC_URL`, `DEPLOYER_PRIVATE_KEY`, `REPLACEMENT_MEMBER_ADDRESS`, `CLIENT_WALLET_ADDRESS`. Never mainnet or real assets. Previous chat-exposed test key is compromised and must be rotated. No Sepolia deployment/address/transaction has been verified in this work.

## Current state
Baseline `main` was `f925b760712cc6a1fbe7fb0c6a4d3cdd951535a5`. Product-hardening work is in PR #3 (`feature/portamargin-product-hardening`), latest inspected head at 12:34 UTC on 29 Nov 2026 was `a4cd6fd35abd5aee4127c6f5ebd63fd21323d712`, with GitHub reporting mergeable. PR contains code, tests and contest preparation, but **no local test execution, CI results, runtime validation or deployment is available**. Do not claim it works until verified.

## Remaining gates
1. Run npm install/test:all in a capable runtime, fix errors, add/enable CI, and run API smoke tests plus browser interaction checks.
2. Independently verify that frontend, backend and contract implement exactly the same canonical payload/hash/version with fixtures.
3. Deploy the reviewed contract to Sepolia using rotated test credentials and three distinct participant wallets; verify deployment, all lifecycle paths and failed calls on-chain.
4. Record deployment and transaction proofs in docs, polish demo reliability, rehearsal and submission materials before Buildathon.
5. Keep production persistence/authentication outside the synthetic prototype until security and operational requirements are designed.
