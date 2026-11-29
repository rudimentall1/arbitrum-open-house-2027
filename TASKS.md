# PortaMargin implementation tasks

## Completed on `feature/portamargin-product-hardening` (not yet merged)
- [x] Make the contract require all three version/hash-bound approvals before starting.
- [x] Bind approvals to each participant caller through role checks.
- [x] Enforce strict-before-deadline transaction boundary and SLA breach at equality or later.
- [x] Add deterministic canonical JSON + Keccak package commitment in domain and shared chain helpers.
- [x] Make demo API call shared canonical domain functions; require explicit demo participant labels.
- [x] Expand unit tests for canonical serialization, actors, approvals, deadline equality, duplicate records, contract authorization and terminal states.
- [x] Update README and project context with safety boundaries and actual limitations.

## Remaining before product acceptance
- [ ] Review/fix frontend integration: use canonical package data/hash (no timestamp input), show three actual registered participant wallets, and require each role's own wallet transaction.
- [ ] Ensure UI reads authoritative onchain role/state/approval data and renders loading/error/transaction history honestly.
- [ ] Run tests, Solidity compile, frontend verification and API HTTP smoke tests in a functioning runtime; fix failures.
- [ ] Add and verify CI.
- [ ] Deploy only to Arbitrum Sepolia using newly rotated test key and trusted RPC, then verify constructor participants, address, events, lifecycle and explorer transactions.
- [ ] Decide separately whether to build production persistence/authentication; current API is an ephemeral synthetic demo and must not be internet-exposed as production.
- [ ] Merge this hardening work to main once reviewed and validated.

## Execution facts
GitHub writes are committed on the feature branch. No tests or deployment were run by the current implementation agent. No Sepolia address/transaction is verified. The private key previously pasted into chat is exposed; rotate it before use.
