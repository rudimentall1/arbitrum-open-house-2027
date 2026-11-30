import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const read = file => fs.readFileSync(file, "utf8");

test("independent verifier reads chain state directly and exports evidence", () => {
  const source = read("public/verifier.html");
  assert.match(source, /JsonRpcProvider/);
  assert.match(source, /getCode/);
  assert.match(source, /getCase/);
  assert.match(source, /approvedPackageHash/);
  assert.match(source, /provider\\.getLogs/);
  assert.match(source, /readOnly:true/);
  assert.match(source, /Export evidence JSON/);
});

test("guided demo labels synthetic failure path honestly", () => {
  const source = read("public/demo.html");
  assert.match(source, /REAL ARBITRUM SEPOLIA LIFECYCLE/);
  assert.match(source, /EXPLICIT SIMULATION/);
  assert.match(source, /STALE_APPROVAL_BLOCKED/);
  assert.match(source, /No assets moved/);
});

test("package diff exposes changed collateral and fresh approvals", () => {
  const source = read("public/package-diff.html");
  assert.match(source, /Package v1/);
  assert.match(source, /Package v2/);
  assert.match(source, /haircutBps/);
  assert.match(source, /STALE_APPROVAL_BLOCKED/);
  assert.match(source, /FRESH_APPROVALS_REQUIRED/);
  assert.match(source, /NO TRANSACTION/);
});
