import test from "node:test";
import assert from "node:assert/strict";
import { keccak256, toUtf8Bytes } from "ethers";
import { canonicalPackage, packageCommitment } from "../src/domain.js";
import { canonicalPackagePayload, packageHash } from "../src/chain.js";
import { canonicalPackagePayload as browserCanonicalPackagePayload, stableSortKeys } from "../public/canonical.js";

// Fixtures cover unordered object keys, numeric and non-ASCII record IDs,
// nested objects and the exact package shapes used by the demo pages.
const fixtures = [
  {
    label: "diff-page v1 package",
    caseId: "PM-SIM-001",
    version: 1,
    evidence: [{ id: "e1", type: "SIGNED_CLIENT_INSTRUCTION" }],
    collateral: [{ id: "c1", asset: "USDG", value: "10000000", haircutBps: 1800, positions: 14, maturity: "2027-06-30" }]
  },
  {
    label: "diff-page v2 package",
    caseId: "PM-SIM-001",
    version: 2,
    evidence: [{ id: "e1", type: "SIGNED_CLIENT_INSTRUCTION" }],
    collateral: [{ id: "c1", asset: "USDG", value: "9750000", haircutBps: 2200, positions: 14, maturity: "2027-06-30" }]
  },
  {
    label: "unordered keys, numeric and unicode IDs",
    caseId: "PM-PARITY-003",
    version: 7,
    evidence: [
      { timestamp: "2026-11-30T00:00:00.000Z", type: "NUMERIC_ID_10", id: 10 },
      { id: 2, type: "NUMERIC_ID_2", details: { z: 1, a: 2 }, timestamp: "2026-11-30T00:01:00.000Z" },
      { id: "ä", type: "UNICODE_ID", timestamp: "2026-11-30T00:02:00.000Z" }
    ],
    collateral: [
      { reference: "SYNTHETIC-B", assetClass: "GOVERNMENT_BOND", id: "collateral-b" },
      { id: "collateral-a", assetClass: "GOVERNMENT_BOND", reference: "SYNTHETIC-A" }
    ]
  }
];

const payloadOf = fixture => ({
  caseId: fixture.caseId,
  packageVersion: fixture.version,
  evidence: fixture.evidence,
  collateral: fixture.collateral
});

test("browser canonicalization is byte-identical to domain and chain canonicalization", () => {
  for (const fixture of fixtures) {
    const payload = payloadOf(fixture);
    const domainCase = { id: fixture.caseId, packageVersion: fixture.version - 1, evidence: fixture.evidence, collateral: fixture.collateral };
    const domainBytes = canonicalPackage(domainCase, fixture.version);
    const chainBytes = canonicalPackagePayload(payload);
    const browserBytes = browserCanonicalPackagePayload(payload);
    assert.equal(browserBytes, domainBytes, `browser canonical bytes diverge from src/domain.js for fixture "${fixture.label}"`);
    assert.equal(chainBytes, browserBytes, `src/chain.js canonical bytes diverge from public/canonical.js for fixture "${fixture.label}"`);
  }
});

test("browser canonical commitment hashes match domain packageCommitment", () => {
  for (const fixture of fixtures) {
    const payload = payloadOf(fixture);
    const domainCase = { id: fixture.caseId, packageVersion: fixture.version - 1, evidence: fixture.evidence, collateral: fixture.collateral };
    const expectedHash = packageCommitment(domainCase, fixture.version);
    const browserHash = keccak256(toUtf8Bytes(browserCanonicalPackagePayload(payload)));
    assert.equal(browserHash, expectedHash, `browser commitment diverges from domain commitment for fixture "${fixture.label}"`);
    assert.equal(packageHash(payload), expectedHash);
  }
});

test("browser canonicalization is deterministic regardless of record insertion order", () => {
  for (const fixture of fixtures) {
    const payload = payloadOf(fixture);
    const shuffled = { ...payload, evidence: [...payload.evidence].reverse(), collateral: [...payload.collateral].reverse() };
    assert.equal(browserCanonicalPackagePayload(shuffled), browserCanonicalPackagePayload(payload));
  }
});

test("browser canonicalization rejects malformed package payloads", () => {
  assert.throws(() => browserCanonicalPackagePayload(null), /requires a package object/);
  assert.throws(() => browserCanonicalPackagePayload({}), /requires caseId/);
  assert.throws(() => browserCanonicalPackagePayload({ caseId: "x", packageVersion: 0, evidence: [], collateral: [] }), /positive integer/);
  assert.throws(() => browserCanonicalPackagePayload({ caseId: "x", packageVersion: 1, evidence: {}, collateral: [] }), /must be arrays/);
  assert.throws(() => browserCanonicalPackagePayload({ caseId: "x", packageVersion: 1, evidence: [{}], collateral: [] }), /requires an id/);
});

test("verifier lifecycle evidence enforces causal event ordering", async () => {
  const { validateLifecycleEvidence } = await import("../public/verifier-core.js");
  const packageHashHex = "0x" + "ab".repeat(32);
  const complete = [
    { name: "PackageCommitted", packageHash: packageHashHex, packageVersion: 1, blockNumber: 100 },
    { name: "StateTransition", from: "DRAFT", to: "COMMITTED", blockNumber: 100 },
    { name: "ParticipantApproved", role: "DEFAULTING_MEMBER", packageHash: packageHashHex, packageVersion: 1, blockNumber: 101 },
    { name: "ParticipantApproved", role: "REPLACEMENT_MEMBER", packageHash: packageHashHex, packageVersion: 1, blockNumber: 102 },
    { name: "ParticipantApproved", role: "CLIENT", packageHash: packageHashHex, packageVersion: 1, blockNumber: 103 },
    { name: "StateTransition", from: "COMMITTED", to: "PORTING_WINDOW_OPEN", blockNumber: 104 },
    { name: "StateTransition", from: "PORTING_WINDOW_OPEN", to: "PORTING_COMPLETED", blockNumber: 105 }
  ];
  const valid = validateLifecycleEvidence(complete, { packageHash: packageHashHex, packageVersion: 1 });
  assert.equal(valid.commitPrecedesApprovals, true);
  assert.equal(valid.eventsOrderedByBlock, true);

  // Approval mined before the commit it approves: causality violation.
  const preCommitApproval = complete.map(event =>
    event.name === "ParticipantApproved" && event.role === "CLIENT"
      ? { ...event, blockNumber: 99 }
      : event
  );
  const violated = validateLifecycleEvidence(preCommitApproval, { packageHash: packageHashHex, packageVersion: 1 });
  assert.equal(violated.commitPrecedesApprovals, false);
  assert.equal(violated.approvalHistoryComplete, true, "role coverage is still complete; only ordering fails");

  // Event blocks returned out of order: the RPC history is not a trustworthy timeline.
  const reversed = [...complete].reverse();
  const unordered = validateLifecycleEvidence(reversed, { packageHash: packageHashHex, packageVersion: 1 });
  assert.equal(unordered.eventsOrderedByBlock, false);

  // No commit at all: approvals cannot be validated as current.
  const noCommit = validateLifecycleEvidence(
    complete.filter(event => event.name !== "PackageCommitted"),
    { packageHash: packageHashHex, packageVersion: 1 }
  );
  assert.equal(noCommit.commitPrecedesApprovals, false);
});

test("stableSortKeys performs a deep recursive key sort", () => {
  const sorted = stableSortKeys({ b: 1, a: { d: 4, c: 3, nested: { z: 1, a: 2 } }, list: [{ y: 2, x: 1 }] });
  assert.deepEqual(Object.keys(sorted), ["a", "b", "list"]);
  assert.deepEqual(Object.keys(sorted.a), ["c", "d", "nested"]);
  assert.deepEqual(Object.keys(sorted.a.nested), ["a", "z"]);
  assert.deepEqual(Object.keys(sorted.list[0]), ["x", "y"]);
});
