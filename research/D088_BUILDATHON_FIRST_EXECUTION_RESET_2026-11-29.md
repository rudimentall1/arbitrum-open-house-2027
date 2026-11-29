# D-088 — Buildathon-first execution reset (29 November 2026)

## Decision

**Change the operating mode from open-ended product discovery to a time-boxed buildathon delivery process.** The primary objective is to submit a credible, working Arbitrum-native MVP for Open House São Paulo 2027 and compete for prizes. Commercial potential remains relevant, but complete PMF proof is not a prerequisite for starting a hackathon prototype.

This decision records a process correction; it does not claim that a product has already been selected, that implementation has started, or that a prize is likely.

## What changes now

1. Stop broad market scans, repeated generic competitor searches, and serial NO-GO loops.
2. Reuse existing research and existing code/assets before inventing another product.
3. Compare at most three concrete directions using hackathon-specific criteria: demonstrable Arbitrum necessity, working-demo feasibility, technical differentiation, judge-visible impact, and delivery risk within the event window.
4. Select a provisional direction once this bounded comparison is complete. Do not reopen the choice without material new evidence or a concrete implementation blocker.
5. Build an end-to-end vertical slice first. Validate assumptions through the prototype and demo, not through another prolonged research phase.
6. Prepare the submission narrative, architecture, demo script, and evidence alongside implementation.
7. Keep market claims honest: prototype progress is not customer validation, production adoption, revenue, or a guarantee of winning.
8. No external outreach, paid services, paid infrastructure, or spending without explicit user permission.

## Existing constraints preserved

- The user's prior explicit exclusion of Verigate (D-004) remains in force unless the user explicitly reopens it. It may not be silently reintroduced as the selected product.
- Closed product theses remain closed for their recorded scopes. A materially different implementation can be evaluated only through the bounded comparison above, not by relabelling a rejected idea.
- No deployment to mainnet, handling of real funds, or irreversible external action without explicit approval.
- Avoid new dependencies, infrastructure, CI, or services unless the selected MVP demonstrably requires them.

## Responsibility and process correction

The previous workflow over-weighted buyer/PMF proof and repeated rejection decisions before producing a buildable artifact. That was poorly matched to the user's stated objective of competing for hackathon prize money. The project must now optimize for a credible, working submission, while preserving factual honesty and avoiding unnecessary spending.

## Current state

- Product: not yet selected.
- Implementation: not started in this repository.
- Current action: bounded review of existing candidate records and reusable project assets, then provisional selection.
- Event window recorded in prior project context: 8–28 February 2027; recheck official terms before submission.
- No tests/build run for this documentation-only update.

## Acceptance criteria for the next phase

- One selected, sharply scoped product direction with an explicit Arbitrum-native role.
- A working end-to-end testnet demo with at least one successful path and one meaningful rejected/failed path.
- Reproducible setup and demo instructions.
- Architecture and security limitations documented.
- Submission-ready README, concise pitch, and demo script.
- Tests actually run and results recorded; no unsupported claims.
