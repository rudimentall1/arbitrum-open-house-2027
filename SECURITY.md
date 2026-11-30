# Security posture and verification

## Scope

PortaMargin is a synthetic testnet demonstration of multi-party package commitments and lifecycle coordination. It is not production financial infrastructure, a custodian, CCP, settlement system, identity provider, or legal source of truth. The HTTP demo API remains unauthenticated and stores state in process memory; it is bound to 127.0.0.1 only. It now rejects browser Origin values outside the matching loopback origin, accepts only JSON POST bodies, caps request bodies at 100 KB and demo cases at 100, applies request timeouts, and sends baseline anti-framing/referrer/content-sniffing headers. These are local-demo safeguards, not authentication or production access control. Do not expose it to untrusted users or connect real customer/financial data.

The completed Arbitrum Sepolia live case is read-only for this project. Security tests deploy fresh local Hardhat fixtures. They must never reset, mutate, or submit transactions to the completed live case.

## Controls exercised in automated tests

The dedicated `npm run test:security` suite exercises:

- constructor rejection of zero case IDs, zero participant addresses, and duplicate participant addresses;
- role separation for package commitment, drill start, and completion;
- rejection of outsider approval/exception attempts;
- empty and duplicate commitment rejection;
- stale package hash/version rejection;
- invalidation of effective approvals after a new package version is committed;
- requirement for all three current approvals before drill start;
- deadline equality behavior and deadline evaluation;
- invalid state transitions and terminal-state protection;
- rejection of empty/repeated exception transitions.

The suite is included in `npm run test:all` and CI. CI installs exactly from `package-lock.json` using `npm ci` and runs `npm audit --omit=dev` against production dependencies.

## Important limits and open risks

- These are project-authored tests, not an independent audit or proof of correctness.
- The API has no user authentication, durable storage, tenant isolation, distributed rate limiting, or production operational controls. Its actor/role values are caller-supplied demo inputs, not verified identities. Keep it demo-only and loopback-bound; do not proxy it publicly.
- The contract records package fingerprints and workflow assertions; a hash does not prove that off-chain source data is true, complete, legally valid, or authorized.
- The browser verifier pins the expected Arbitrum Sepolia contract address and case ID, validates RPC log response shape/address/block range, rejects unknown event signatures from the pinned contract, and redacts RPC URL paths and query strings from exported evidence.
- The dashboard URL-encodes RPC-derived transaction hashes before placing them in explorer link paths; dynamic event labels and actor values remain HTML-escaped. It still depends on the selected RPC provider; a malicious or faulty provider can misreport state or omit logs. Cross-check critical evidence through a second independent provider.
- No EIP-712 signed approval protocol or production key-management model is implemented.
- Dependency audit covers production dependencies only. Development-tool vulnerabilities and Solidity-specific static-analysis findings require separate triage.
- Slither 0.11.6 is run against the Hardhat project with Solidity 0.8.24; CI fails on High findings and retains a JSON report. Initial scan (30 November 2026) found no High/Critical findings and reported two Low findings (the deadline timestamp comparisons) and one Informational finding (the unindexed address in `DeadlineEvaluated`). The timestamp checks are intentional for deadline/SLA semantics and remain subject to chain timestamp behavior; the event indexing result is a non-security optimization and is left unchanged to avoid changing the deployed contract's event layout.
- No third-party Solidity audit, formal verification, penetration test, or production threat-model sign-off is claimed.

## Response policy for findings

- **Critical/High:** stop release and do not deploy the affected revision. Reproduce locally, fix in a disposable/local fixture or new deployment, add a regression test, and document the resolution. Never patch or reuse the completed live case.
- **Medium:** assess exploitability and demo exposure; fix before public exposure where practical, otherwise document a concrete mitigation and residual risk.
- **Low/Informational:** record and prioritize without claiming that the system is audited.

A green CI run means only that the configured automated checks passed for that commit. It is not a security certification.


## Secret scanner triage

The first full-history Gitleaks prototype scan reported three `generic-api-key` matches in prose, not credentials: the security test inventory in `docs/SESSION-CHECKPOINT.md` and the official product name “Visa Token Service” in a competitor research note. The matched lines contain no API keys, passwords, tokens or credential material. The checkpoint wording was simplified, the exact Visa product-name line is marked with the documented inline allow directive, and only the three historical fingerprints are listed in `.gitleaksignore`. No broad rule or path exclusion was added. Re-run both history and working-tree scans after these narrow suppressions.

## Full-history secret scanning

- Gitleaks 8.30.1 runs from a digest-pinned Linux/amd64 container on pull requests, main/security pushes and a weekly schedule.
- CI scans all commits reachable from all refs with `--all --full-history` and separately scans the current working tree. Output is redacted; SARIF reports are retained as a short-lived artifact.
- Initial full-history scan reported three generic-api-key false positives in two documentation lines. Those exact historical fingerprints were allowlisted, one current prose line was marked with the documented inline allow directive, and checkpoint wording was simplified. No broad path or rule exclusion was introduced.
- Final scan run **46474606481** succeeded: **898 commits scanned**, followed by a successful working-tree scan; both reported **no leaks found**. Reports were uploaded as artifact **15404039194**.
- A clean scan does not guarantee that credentials were never exposed outside the scanned Git refs or in external systems. Any confirmed exposed credential must be rotated.


## Verifier runtime hardening

- The browser verifier pins the deployment block (333863577) in addition to the Arbitrum Sepolia chain ID, contract address and case ID.
- RPC event retrieval is extracted into a unit-testable helper. It uses bounded block chunks, validates each returned log's address, block range and shape, wraps provider errors with the affected block range, and fails closed on unknown event signatures.
- The verifier validates event-history completeness for the configured successful case: commit event count must match package version, all three participant roles must have a current approval event, and the required DRAFT → COMMITTED → PORTING_WINDOW_OPEN → PORTING_COMPLETED transition sequence must be present in order.
- RPC errors are sanitized before display/export so endpoint paths, query parameters and common credential assignments are not echoed into evidence JSON.
- Automated verifier tests cover wrong deployment block, empty/truncated history, incomplete role approvals, provider errors, malformed logs, unknown events, chunk boundaries and RPC credential redaction.
- Residual trust limitation: a malicious RPC provider can still fabricate or selectively omit data while returning internally consistent responses. This verifier does not implement cryptographic log-inclusion proofs or a multi-provider quorum; critical evidence must be cross-checked with another provider.
