# PortaMargin architecture decisions

- Product scope is pre-default portability readiness and independent drills using synthetic information, not clearing, custody, legal advice or production default management.
- Sensitive operational facts and credentials stay offchain.
- Target test network is Arbitrum Sepolia (421614) only; no mainnet deployment.
- Commitment is Keccak-256 of UTF-8 canonical JSON including case ID, prospective version, evidence and collateral. Record keys stable-sorted; arrays sorted by record ID.
- Three distinct deployed participant addresses approve the same hash and version. Contract enforces role by transaction sender and requires all approvals before drill.
- Deadline boundary is strict: normal lifecycle actions require timestamp less than deadline; SLA breach can be evaluated at or after deadline.
- In-memory backend is demo-only and not production persistence or authentication.
- The testnet private key disclosed in prior chat is compromised; rotate it and keep replacements in a secret manager.
- Current implementation changes live on `feature/portamargin-product-hardening`, based on baseline main `f925b760712cc6a1fbe7fb0c6a4d3cdd951535a`. Tests/deployment were not executed and changes are not yet merged to main.
