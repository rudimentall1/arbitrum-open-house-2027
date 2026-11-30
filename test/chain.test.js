import assert from "node:assert/strict";
import test from "node:test";
import { canonicalPackage } from "../src/domain.js";
import { canonicalPackagePayload, packageHash } from "../src/chain.js";
import { packageCommitment } from "../src/domain.js";

const payload = {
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
};

test("domain and chain helpers produce identical canonical bytes and hashes", () => {
  const domainCase = {
    id: payload.caseId,
    packageVersion: payload.packageVersion - 1,
    evidence: payload.evidence,
    collateral: payload.collateral
  };
  const expectedCanonical = canonicalPackage(domainCase, payload.packageVersion);
  assert.equal(canonicalPackagePayload(payload), expectedCanonical);
  assert.equal(packageHash(payload), packageCommitment(domainCase, payload.packageVersion));
});
