import test from "node:test";
import assert from "node:assert/strict";
import { canonicalPackage, packageCommitment } from "../src/domain.js";
import { canonicalPackagePayload, packageHash } from "../src/chain.js";
import { canonicalPackagePayload as browserCanonical } from "../public/canonical.js";

const payloads = [
  {
    caseId: "PM-SIM-001",
    packageVersion: 1,
    evidence: [{ id: "e1", type: "SIGNED_CLIENT_INSTRUCTION" }],
    collateral: [{ id: "c1", asset: "USDG", value: "10000000", haircutBps: 1800, positions: 14, maturity: "2027-06-30" }]
  },
  {
    caseId: "PORTAMARGIN-GOLDEN-001",
    packageVersion: 4,
    evidence: [
      { id: 2, type: "NUMERIC_ID_2", details: { z: 1, a: 2 } },
      { id: 10, type: "NUMERIC_ID_10" },
      { id: "ä", type: "UNICODE_ID" },
      { id: "z", type: "ASCII_ID" }
    ],
    collateral: [
      { id: "collateral-b", reference: "SYNTHETIC-B" },
      { id: "collateral-a", reference: "SYNTHETIC-A" }
    ]
  }
];

test("browser canonical serializer matches domain and chain byte-for-byte", () => {
  for (const payload of payloads) {
    const domainCase = { id: payload.caseId, packageVersion: payload.packageVersion - 1, evidence: payload.evidence, collateral: payload.collateral };
    const expectedCanonical = canonicalPackage(domainCase, payload.packageVersion);
    assert.equal(browserCanonical(payload), expectedCanonical);
    assert.equal(canonicalPackagePayload(payload), expectedCanonical);
  }
});

test("package-diff v1 fixture commitment is reproducible across all layers", () => {
  const v1 = payloads[0];
  const v2 = { ...v1, packageVersion: 2, collateral: [{ ...v1.collateral[0], value: "9750000", haircutBps: 2200 }] };
  const domainV1 = { id: v1.caseId, packageVersion: 0, evidence: v1.evidence, collateral: v1.collateral };
  const domainV2 = { id: v2.caseId, packageVersion: 1, evidence: v2.evidence, collateral: v2.collateral };
  assert.equal(browserCanonical(v1), canonicalPackage(domainV1, 1));
  assert.equal(browserCanonical(v2), canonicalPackage(domainV2, 2));
  assert.notEqual(browserCanonical(v1), browserCanonical(v2));
  const hashV1 = packageHash(v1);
  const hashV2 = packageHash(v2);
  assert.equal(hashV1, packageCommitment(domainV1, 1));
  assert.equal(hashV2, packageCommitment(domainV2, 2));
  assert.match(hashV1, /^0x[0-9a-f]{64}$/);
});

test("browser serializer is deterministic under record and key reordering", () => {
  const payload = payloads[1];
  const first = browserCanonical(payload);
  const reordered = {
    caseId: payload.caseId,
    packageVersion: payload.packageVersion,
    evidence: [...payload.evidence].reverse().map(record => Object.fromEntries(Object.entries(record).reverse())),
    collateral: [...payload.collateral].reverse()
  };
  assert.equal(browserCanonical(reordered), first);
});
