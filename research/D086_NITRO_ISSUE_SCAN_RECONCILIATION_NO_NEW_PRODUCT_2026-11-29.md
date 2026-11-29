# D-086 — Nitro issue-scan reconciliation: no new product candidate

**Date:** 29 November 2026  
**Decision:** **NO-GO for a new generic Nitro/RPC reliability product.** This reconciles the latest issue scan with prior decisions D-009–D-026 and D-084–D-085; it does not create a new WATCH or reopen closed leads.

## Executive result

The latest Nitro issue scan surfaced real technical reports, but each maps to an already-recorded problem class or a node-level defect with a direct upstream/library remedy. The scan does not justify another monitoring, RPC proxy, provider ranking, archive-node reliability, or event-completeness product.

The repository had already investigated much of this territory. D-009 rejects generic RPC monitoring/provider rankings; D-011 says not to productize isolated Orbit archive-node bugs; D-013 rejects a generic log-range adapter; D-014 rejects a generic indexer RPC proxy; D-024 tracks silent RPC log corruption only as a narrow technical WATCH; D-026 closed the previous candidate set after buyer validation failed. D-086 preserves those decisions rather than restarting the same research loop.

## Fresh issue review

### Nitro #4736 — archive-node tracing race and unbounded eth_getLogs memory
Source: https://github.com/OffchainLabs/nitro/issues/4736

The reporter describes five independent Orbit archive nodes on Robinhood Chain, with a path-scheme state database:
- debug_traceBlockByNumber could trigger a concurrent-map fatal runtime abort in historical state readers. The reporter observed repeated node restarts and roughly 2,000 blocks of catch-up after a crash.
- Wide/abandoned eth_getLogs ranges could retain large receipt/log allocations and grow memory without a plateau. The reporter measured up to 77 GB heap on one node.
- A second commenter described range-limit refusals on the same chain/operator ecosystem, not a second paying customer.
- A commenter proposed an upstream range-limit flag. Another identified a race fix and linked an upstream Geth PR. These are natural node/fork fixes, not a durable third-party product gap.

The issue remained open in the reviewed API snapshot. Measurements are reporter-provided and were not independently reproduced. The thread itself indicates the likely remedy is in Nitro/OffchainLabs go-ethereum, not an external proxy: a proxy cannot stop allocations made inside the node.

### Nitro #4785 — feed reconnect retry behavior
Source: https://github.com/OffchainLabs/nitro/issues/4785

The report describes reconnect attempts with no effective exponential backoff/jitter after short-lived connections or repeated failures, potentially causing synchronized reconnect storms. A commenter said they were preparing a scoped fix using existing settings and deterministic tests. This is a transport/client implementation defect with a direct upstream fix path. No buyer workflow or recurring external product requirement was established.

### Nitro #4729 — disk/inode exhaustion and freezer corruption
Source: https://github.com/OffchainLabs/nitro/issues/4729

A Robinhood operator reported freezer corruption after disk/inode exhaustion, leaving the node in a crash/restart loop and requiring a full resync. The issue was closed; the only maintainer-side response advised preventing disk exhaustion and did not offer a product gap. This is an infrastructure capacity/operational hygiene and database-recovery problem, not evidence for a new Arbitrum-native product.

### Nitro #4788 — wrong-height eth_getLogs response
Source: https://github.com/OffchainLabs/nitro/issues/4788

The issue described requests above the current head returning current-head logs. It was closed as completed on 24 November 2026. The reviewed public issue snapshot did not identify a linked fix commit or release confirmation. This is already covered by D-024 and the 27 November silent-RPC report. Closure alone is not treated as proof of a shipped fix.

### Nitro #4770 — suspected stuck batch
Source: https://github.com/OffchainLabs/nitro/issues/4770

This was already rechecked in the 27 November follow-up. Time-aligned snapshots showed execution advanced 1,500 blocks in 3m05s, the node was fully caught up to its inbox, and the maintainer closed the report as not a bug. Do not count it as an outage or recurrence.

## Competitive / substitute check

1. Arbitrum official monitoring documents node-sync comparison against an independent reference, ArbOS version checks, retryable-ticket tracking, DAS health checks, validator metrics and alerts: https://developer.arbitrum.io/launch-arbitrum-chain/operate/monitoring
2. Nitro node monitoring exposes Prometheus metrics, RPC liveness guidance and key memory/feed/sequencer/batch-poster signals: https://docs.arbitrum.io/run-a-node/nitro/node-monitoring
3. Sequencer troubleshooting documents feed stalls, backlog errors, coordinator/URL mismatches and diagnostic actions: https://developer.arbitrum.io/launch-arbitrum-chain/operate/sequencer-troubleshooting
4. RPC correctness and freshness is already an active vendor category. RouteMesh describes production multi-provider freshness/correctness validation across Alchemy, QuickNode and Chainstack: https://routeme.sh/blog/rpc-data-quality-update
5. RPC benchmarks and reliability are published by Alchemy, including method-specific tests, failure rates, regions and transparent methodology: https://www.alchemy.com/benchmarks
6. RPCNode.IO publishes method-level provider success/latency and incident comparisons: https://rpcnode.io/incidents

These sources do not prove every operator need is solved. They show that a generic monitor, benchmark, provider scorecard or cross-provider correctness dashboard would enter an existing category with substantial substitutes.

## Mapping to existing decision ledger

| New observation | Existing decision | Treatment |
|---|---|---|
| #4736 tracing race / archive-node memory | D-011 | Upstream node bug; do not productize |
| #4736 wide eth_getLogs ranges | D-013 | No generic range adapter/proxy |
| #4785 feed reconnect behavior | D-011 | Upstream transport fix; no product candidate |
| #4729 freezer corruption after disk exhaustion | D-011 | Isolated storage/node defect; no product |
| #4788 wrong-height/empty logs | D-024 | Existing narrow technical WATCH only; no generic proxy |
| #4770 suspected stuck batch | D-084 follow-up | False positive; do not count as incident |
| Generic RPC monitoring/provider quality | D-009, D-014, D-021 | Rejected as generic product shape |

## Decision and stop rule

**D-086 = NO-GO for adding a new Nitro/RPC reliability product candidate.** No new WATCH is created. D-024 remains only a historical narrow technical lead under its existing decision record; D-026's buyer-validation stop rule remains applicable. The latest issue scan did not identify a new named buyer, independent recurring production loss, budget owner, WTP or pilot commitment.

Do not continue scanning Nitro issues to manufacture another product candidate. Reopen only on new primary evidence from an independent operator showing a recurring production failure, quantified cost, an unmet workflow beyond upstream/provider/indexer fixes, a named budget owner and willingness to test.

## Verification boundary

- Reviewed GitHub issue bodies/comments for #4736, #4785, #4729, #4788 and #4770, plus current Arbitrum monitoring/troubleshooting documentation and public RPC quality alternatives.
- Issue descriptions and performance figures are reporter claims unless explicitly identified as maintainer-confirmed.
- No customer interviews, outreach, independent reproduction, pilot, WTP or buyer budget are claimed.
- No code, dependencies, tests, CI, infrastructure or deployment changed.