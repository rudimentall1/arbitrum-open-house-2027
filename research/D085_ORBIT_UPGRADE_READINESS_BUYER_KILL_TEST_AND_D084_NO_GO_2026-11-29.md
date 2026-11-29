# D-085 — Orbit upgrade-readiness buyer and operator-model kill-test

**Date:** 29 November 2026  
**Parent:** D-084 Orbit upgrade readiness / cross-operator compatibility  
**Decision:** **NO-GO — close D-084 as a standalone product thesis.**  
**Scope:** Public-source buyer/workflow test only. No outreach or customer validation.

## Executive decision

The operational failure class is real: Nitro release incompatibility has caused a multi-operator divergence incident, and ArbOS upgrades have a strict compatibility sequence with an irreversible activation point. However, the proposed buyer workflow—independent readiness attestations from multiple operators before an upgrade—was not established for a named chain owner.

The most concrete named chain examined was Robinhood Chain:
- Its official operator guide says validators participate through a **permissioned allowlist** and require a 1 WETH bond. This is not evidence of an open multi-operator validator coordination market.
- Its official connection guide recommends Alchemy and lists other RPC/data providers (Chainstack, QuickNode, Blockdaemon, dRPC, Validation Cloud, GlobalStake and Pinax). These are infrastructure/RPC alternatives, not proof that each provider independently validates upgrades or that the chain owner coordinates them as validators.
- Its node guide already documents node startup, configuration, sync, feeds, monitoring and upgrade version requirements. It states that nodes on old versions stop cleanly and resume after updating, which narrows the specific outage-risk story for ordinary full nodes; it does not eliminate validator/consensus compatibility risks.

Official Arbitrum documentation recommends RaaS providers for production chains and already publishes the upgrade runbook, monitoring scripts, chain-verification tooling (WIP), Chain SDK and Chain Actions. Gelato's own product material advertises automated upgrades and 24/7 monitoring/management. The available evidence does not establish that a chain owner needs a neutral third-party readiness attestation outside those provider services.

**No named budget owner, recurring purchase decision, quantified loss, willingness to pay, pilot commitment or material Arbitrum quorum requirement was found.** D-084 therefore fails its own explicit validation gate. This is a failure of evidence for this product thesis, not proof that Orbit operators never experience upgrade coordination problems.

## Primary sources and what they establish

### Robinhood Chain operator model
1. Run a full node: https://docs.robinhood.com/chain/run-a-full-node/
   - Lines 40–48: Robinhood Chain runs Nitro; official guide points users needing RPC to public endpoint or Alchemy.
   - Lines 82–84: provider alternatives are described as RPC providers.
   - Lines 155–158: BoLD validators are permissioned; operators need allowlist inclusion and 1 WETH bond.
   - Lines 181–185: chain-specific configuration and ArbOS upgrade version guidance; old nodes stop cleanly and resume after updating.
2. Connect to Robinhood Chain: https://docs.robinhood.com/chain/connecting/
   - Lines 54–76: Alchemy is recommended; other listed services provide chain access/RPC infrastructure.
   - These provider listings do not identify independent validator operators or an upgrade-readiness buyer workflow.

### Arbitrum's existing operations surface
3. Third-party infrastructure providers: https://developer.arbitrum.io/launch-arbitrum-chain/integrations/infrastructure-providers
   - Lines 46–61: official recommendation to use RaaS providers for most production deployments; names QuickNode, Caldera, Conduit, AltLayer, Gelato, Asphere, Alchemy and Zeeve.
4. Upgrade runbook: https://developer.arbitrum.io/launch-arbitrum-chain/operate/upgrade-runbook
   - Five compatibility dimensions, pre-upgrade checks, execution order, post-upgrade checks and rollback boundaries are documented. Activated ArbOS cannot be downgraded.
5. Monitoring: https://developer.arbitrum.io/launch-arbitrum-chain/operate/monitoring
   - Official monitoring scripts and node/validator metrics cover substantial operational visibility. The chain verification script remains WIP and can produce false positives.
6. Gelato Rollups: https://gelato.cloud/rollups
   - Provider marketing advertises 24/7 monitoring/management and automated upgrades. This is a vendor claim, not independent evidence of customer outcomes.

### Original operational incident
7. Nitro issue #4717: https://github.com/OffchainLabs/nitro/issues/4717
   - Confirms a real multi-operator release-divergence incident on Robinhood testnet, later resolved by Offchain Labs and relevant infrastructure providers. It does not show a recurring customer-paid readiness failure or an unmet workflow.

## Kill-test result

| Required evidence | Result |
|---|---|
| Named chain owner with a public multi-operator upgrade workflow | Not established |
| Multiple independent validator operators needing shared readiness coordination | Not established; Robinhood validators are permissioned |
| Repeated costly compatibility/upgrade incidents for one buyer | Not established |
| Budget owner and recurring purchase decision | Not found |
| RaaS/provider gap beyond current scope | Not established |
| Demand for independent signed readiness attestations | Not found |
| Material reason to enforce quorum on Arbitrum | Not found; signed reports/CI/provider operations may suffice |

## Decision

**D-084 = NO-GO.** Do not build a generic Orbit upgrade dashboard, readiness checklist, attestation registry or on-chain quorum gate.

Reopen only if a chain owner or RaaS customer supplies a concrete recurring case with:
- multiple independently operated validators/providers in the same upgrade;
- a redacted incident or near miss and quantified cost;
- a named budget owner;
- evidence that existing RaaS and internal runbooks do not solve the coordination;
- willingness to pilot independent attestations; and
- a reason a conventional signed workflow is insufficient and Arbitrum shared state is materially required.

No outreach was performed. No customer interviews, pilot, WTP or implementation are claimed.

## Next project step

There is now **no active WATCH or selected product**. The next discovery cycle must start from a fresh, specific Arbitrum operational problem with public primary evidence and a plausible buyer—not from rebranding D-084 or reviving closed concepts. Keep the next scan bounded and issue-driven; do not start implementation without explicit GO.
