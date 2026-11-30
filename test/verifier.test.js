import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("independent verifier is a direct RPC read-only page", () => {
  const source = fs.readFileSync("public/verifier.html", "utf8");
  assert.match(source, /JsonRpcProvider/);
  assert.match(source, /getCode/);
  assert.match(source, /getCase/);
  assert.match(source, /approvedPackageHash/);
  assert.match(source, /provider\.getLogs/);
  assert.match(source, /readOnly:true/);
  assert.match(source, /Export evidence JSON/);
});

test("guided demo labels simulation and preserves the real success case", () => {
  const source = fs.readFileSync("public/demo.html", "utf8");
  assert.match(source, /REAL ARBITRUM SEPOLIA LIFECYCLE/);
  assert.match(source, /EXPLICIT SIMULATION/);
  assert.match(source, /STALE_APPROVAL_BLOCKED/);
  assert.match(source, /No assets moved/);
});
