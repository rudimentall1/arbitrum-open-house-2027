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
Canonical JSON top keys: `caseId`, `packageVersion`, `evidence`, `collateral`; version means next contract version. Object keys stable-sort recursively, record arrays sort by bytewise ID. Hash: Keccak-256 of UTF-8 JSON. Frontend checks bytes/hash against API preview before submitting. Contract caller must match a registered role. All roles approve current package hash+version before drill start. Operational calls require time `< deadline`, SLA evaluation at `>= deadline`. Hash proves integrity of bytes, not the truth/completeness/legality of offchain documents.

## Open House São Paulo 2027
Buildathon: online Feb 8–28, 2027; submitted project must be functional/demonstrable and deployed on allowed Arbitrum network under official terms. Existing code must be meaningfully improved during event; work done now is preparation, not the Buildathon contribution. Judging includes innovation, technical implementation, Arbitrum use, impact, presentation, novelty. See `docs/OPEN_HOUSE_SAO_PAULO_2027.md`; recheck live submission instructions.

## Commands / tools
Node 20+, npm, ethers, Hardhat/toolbox. `npm install`; `npm run test:domain`; `npm run compile`; `npm run test:contracts`; `npm run verify:frontend`; `npm run test:all`; `npm run check:sepolia`; `npm run start:api`.

## Sepolia deployment
Chain 421614 only, no mainnet/assets. Env: `ARBITRUM_SEPOLIA_RPC_URL`, `DEPLOYER_PRIVATE_KEY`, `REPLACEMENT_MEMBER_ADDRESS`, `CLIENT_WALLET_ADDRESS`. Use fresh, test-only keys via secret management. The two other participant secrets are not included; never assume participant addresses imply keys are accessible. Previously pasted keys are compromised; rotate before use. Official Arbitrum Sepolia chain info: https://docs.arbitrum.io/for-devs/dev-tools-and-resources/chain-info. No RPC preflight, deployment, or lifecycle transaction has been executed in this session.

## State checkpoint
Working repository branch: `feature/portamargin-product-hardening`; PR #3 open and not merged to main. Latest known main baseline `f925b760712cc6a1fbe7fb0c6a4d3cdd951535a`. Latest PR head `95f3541b1462cc2948299d0577a9a3368cd88469`; fixed the literal newline syntax in the domain test and aligned browser canonical record ordering with domain string-ID ordering. GitHub CI for these latest commits has not yet returned a run. No local install/test/compile, browser or API run occurred. Do not treat as checked, production-quality or deployed.

## Next steps
1. Run aggregate tests and API smoke in Node 20 runtime; fix syntax/runtime regressions.
2. Validate canonical golden vectors across API/UI/domain and actual contract.
3. Deploy final code on Sepolia with rotated deployer key and separate participant wallets; verify all state/events and denial paths.
4. Capture proof and record actual artifact hashes, txs, deployment address.
5. Rehearse short judge-facing demo and make meaningful additional work during official Buildathon period.
