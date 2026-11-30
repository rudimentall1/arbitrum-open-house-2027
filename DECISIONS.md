# PortaMargin architecture decisions

- Product scope is pre-default portability readiness and independent drills using synthetic information, not clearing, custody, legal advice or production default management.
- Sensitive operational facts and credentials stay offchain.
- Target test network is Arbitrum Sepolia (421614) only; no mainnet deployment.
- Commitment is Keccak-256 of UTF-8 canonical JSON including case ID, prospective version, evidence and collateral. Record keys stable-sorted; arrays sorted by record ID.
- Three distinct deployed participant addresses approve the same hash and version. Contract enforces role by transaction sender and requires all approvals before drill.
- Deadline boundary is strict: normal lifecycle actions require timestamp less than deadline; SLA breach can be evaluated at or after deadline.
- In-memory backend is demo-only and not production persistence or authentication.
- The testnet private key disclosed in prior chat is compromised; rotate it and keep replacements in a secret manager.

## Verified baseline — 30 November 2026

- The active delivery baseline is GitHub `main`, not the historical `feature/portamargin-product-hardening` branch mentioned in an obsolete note.
- The latest reviewed documentation baseline before this update is `e19ef2d63b60efc2e35beeda86401471841b972b`.
- The live Arbitrum Sepolia case reached `PORTING_COMPLETED` and was independently checked with read-only RPC. Its evidence and transaction references are recorded in `PROJECT_CONTEXT.md`.
- The server-side full suite was reported passing on 30 November 2026: 24 test cases, compile, frontend source assertions, and Playwright E2E. These results are a recorded server checkpoint; they were not rerun as part of this documentation review.
- The browser wallet lifecycle tests use a mock provider and simulated contract state. They do not constitute live-wallet signing or a real asset transfer.
- Portfolio and collateral evidence remains synthetic. The application is a demo MVP, not production-ready.
