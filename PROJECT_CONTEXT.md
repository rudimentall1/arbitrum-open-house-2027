# PortaMargin project context

## Mission
Pre-default client portfolio portability readiness and cross-party drill evidence. Synthetic demonstration only. Not a CCP, custodian, legal or regulated workflow replacement, or claim that portfolio transfer actually happens.

## Architecture
- `contracts/PortabilityCase.sol`: Ethereum-compatible Arbitrum lifecycle, three fixed participant identities, hash/version-bound approvals, deadlines, transition invariants, exceptions and events.
- `src/domain.js`: synthetic demo domain plus canonical JSON/Keccak package commitment.
- `src/chain.js`: ABI and canonical package helpers shared with wallet flow.
- `server/index.js`: loopback-bound HTTP/static demo with ephemeral process-memory state. No persistence or real authentication.
- `public/index.html`: synthetic/onchain dashboard; onchain work requires injected participant wallet on Arbitrum Sepolia.
- `scripts/`, `test/`, `hardhat.config.js`: deployment and local tests.

## Invariants
Canonical JSON top keys: `caseId`, `packageVersion`, `evidence`, `collateral`; version means next contract version. Object keys stable-sort recursively, record arrays sort by stringified IDs using locale-independent comparisons. Hash: Keccak-256 of UTF-8 JSON. Frontend checks bytes/hash against API preview before submitting. Contract caller must match a registered role. All roles approve current package hash+version before drill start. Operational calls require time `< deadline`, SLA evaluation at `>= deadline`. Hash proves integrity of bytes, not the truth/completeness/legality of offchain documents.

## Open House São Paulo 2027
Buildathon: online Feb 8–28, 2027; submitted project must be functional/demonstrable and deployed on allowed Arbitrum network under official terms. Existing code must be meaningfully improved during event; work done now is preparation, not the Buildathon contribution. Judging includes innovation, technical implementation, Arbitrum use, impact, presentation, novelty. See `docs/OPEN_HOUSE_SAO_PAULO_2027.md`; recheck live submission instructions.

## Commands / tools
Node 20+, npm, ethers, Hardhat/toolbox. `npm install`; `npm run test:domain`; `npm run test:chain`; `npm run compile`; `npm run test:contracts`; `npm run verify:frontend`; `npm run test:all`; `npm run check:sepolia`; `npm run start:api`.

## Sepolia deployment
Chain 421614 only, no mainnet/assets. Env: `ARBITRUM_SEPOLIA_RPC_URL`, `DEPLOYER_PRIVATE_KEY`, `REPLACEMENT_MEMBER_ADDRESS`, `CLIENT_WALLET_ADDRESS`. Use fresh, test-only keys via secret management. The two other participant secrets are not included; never assume participant addresses imply keys are accessible. Previously pasted keys are compromised; rotate before use. Official Arbitrum Sepolia chain info: https://docs.arbitrum.io/for-devs/dev-tools-and-resources/chain-info. No RPC preflight, deployment, or lifecycle transaction has been executed.

## State checkpoint — 30 Nov 2026
PR #3 hardening merged: `0e74217c1e61b8c521b1a851c0459910cf2da021`; CI run #25 succeeded. PR #5 canonical parity fix merged: `18f44bac6a381d1476ce6cbcf34637ac7aca4660`; CI run #29 succeeded. The chain canonicalization helper now stringifies IDs before sorting, matching domain/browser. Regression tests compare domain and chain canonical bytes/hash for numeric IDs, Unicode IDs and nested objects; aggregate CI includes the test. Contract/domain invalid repeated-exception transitions are tested.

Not yet verified in this environment: API HTTP smoke, actual browser runtime, complete browser/API/contract golden vector, RPC preflight, Sepolia deployment or real test-wallet lifecycle. Backend remains memory-only and unauthenticated; not production-ready.

## Next steps
1. Run API HTTP/static-route smoke test and inspect browser runtime behavior.
2. Finish browser/API/contract canonical golden-vector checks.
3. Deploy to Arbitrum Sepolia with fresh test-only keys and three distinct participant wallets; verify receipt, code, constructor state and source.
4. Execute successful full lifecycle and denial/failure paths, capture explorer evidence.
5. Rehearse short judge-facing demo and make a meaningful documented increment during the official Buildathon.
