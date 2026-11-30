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
  assert.match(source, /provider\.getLogs/);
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

test("verifier requires HTTPS RPC and records the selected endpoint as an evidence limitation", () => {
  const source = read("public/verifier.html");
  assert.match(source, /new URL\(providerUrl\)/);
  assert.match(source, /rpcUrl\.protocol!=='https:'/);
  assert.match(source, /rpc:\{endpoint:providerUrl/);
  assert.match(source, /independently cross-check critical evidence/);
});

test("verifier escapes RPC-derived values before inserting check markup", () => {
  const source = read("public/verifier.html");
  assert.match(source, /const \$=id=>document\.getElementById\(id\),esc=v=>String\(v\)\.replace/);
  assert.match(source, /esc\(c\.name\)/);
  assert.match(source, /esc\(c\.detail\)/);
  assert.match(source, /\$\('report'\)\.textContent=JSON\.stringify\(lastReport,null,2\)/);
});
