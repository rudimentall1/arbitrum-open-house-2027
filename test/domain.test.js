import assert from "node:assert/strict";
import test from "node:test";
import {
  CASE_STATES,
  addCollateral,
  addEvidence,
  approve,
  commitPackage,
  completePorting,
  createCase,
  evaluateDeadline,
  runReadinessChecks,
  startDrill,
} from "../src/domain.js";

function fixture(deadlineAt = "2030-01-01T00:00:00.000Z") {
  const portabilityCase = createCase({
    id: "case-001",
    clientRef: "CLIENT-001",
    defaultingMember: "member:alpha",
    replacementMember: "member:beta",
    ccpRef: "ccp:demo",
    deadlineAt,
  });
  for (const [id, type] of [["e1", "LEGAL_CONTROL"], ["e2", "CUSTODIAN_CONFIRMATION"], ["e3", "SIGNED_CLIENT_INSTRUCTION"]]) {
    addEvidence(portabilityCase, { id, type, timestamp: "2029-12-01T00:00:00.000Z" });
  }
  addCollateral(portabilityCase, { id: "asset-001", assetClass: "GOVERNMENT_BOND", reference: "CUSIP-DEMO-001", eligible: true });
  return portabilityCase;
}

test("readiness fails when required evidence is missing", () => {
  const portabilityCase = createCase({ id: "case-001", clientRef: "CLIENT-001", defaultingMember: "member:alpha", replacementMember: "member:beta", ccpRef: "ccp:demo", deadlineAt: "2030-01-01T00:00:00.000Z" });
  const checks = runReadinessChecks(portabilityCase, "2029-01-01T00:00:00.000Z");
  assert.ok(checks.some((check) => check.id === "evidence:LEGAL_CONTROL" && !check.passed));
});

test("complete path requires role-gated approvals", () => {
  const portabilityCase = fixture();
  commitPackage(portabilityCase, "sha256:package-v1", "member:alpha", "2029-12-10T00:00:00.000Z");
  assert.equal(portabilityCase.state, CASE_STATES.COMMITTED);
  assert.throws(() => startDrill(portabilityCase, "member:alpha"), /not authorized/);
  startDrill(portabilityCase, "member:beta");
  approve(portabilityCase, "defaultingMember", "member:alpha", 1);
  approve(portabilityCase, "replacementMember", "member:beta", 1);
  approve(portabilityCase, "client", "client:CLIENT-001", 1);
  completePorting(portabilityCase, "member:beta");
  assert.equal(portabilityCase.state, CASE_STATES.PORTING_COMPLETED);
});

test("stale package approvals are rejected", () => {
  const portabilityCase = fixture();
  commitPackage(portabilityCase, "sha256:package-v1", "member:alpha");
  startDrill(portabilityCase, "member:beta");
  assert.throws(() => approve(portabilityCase, "client", "client:CLIENT-001", 99), /stale package/);
});

test("deadline breach blocks the drill", () => {
  const portabilityCase = fixture("2029-12-01T00:00:00.000Z");
  commitPackage(portabilityCase, "sha256:package-v1", "member:alpha", "2029-11-30T00:00:00.000Z");
  startDrill(portabilityCase, "member:beta");
  evaluateDeadline(portabilityCase, "2029-12-01T00:00:01.000Z");
  assert.equal(portabilityCase.state, CASE_STATES.SLA_BREACHED);
  assert.throws(() => completePorting(portabilityCase, "member:beta"), /not open/);
});

test("duplicate collateral and evidence are rejected", () => {
  const portabilityCase = createCase({ id: "case-dup", clientRef: "CLIENT-DUP", defaultingMember: "member:alpha", replacementMember: "member:beta", ccpRef: "ccp:demo", deadlineAt: "2030-01-01T00:00:00.000Z" });
  addEvidence(portabilityCase, { id: "e1", type: "LEGAL_CONTROL", timestamp: "2029-12-01T00:00:00.000Z" });
  assert.throws(() => addEvidence(portabilityCase, { id: "e1", type: "LEGAL_CONTROL", timestamp: "2029-12-01T00:00:00.000Z" }), /Duplicate evidence/);
  addCollateral(portabilityCase, { id: "asset-002", assetClass: "GOVERNMENT_BOND", reference: "CUSIP-DEMO-002", eligible: true });
  assert.throws(() => addCollateral(portabilityCase, { id: "asset-002", assetClass: "GOVERNMENT_BOND", reference: "CUSIP-DEMO-002", eligible: true }), /Duplicate collateral/);
});
