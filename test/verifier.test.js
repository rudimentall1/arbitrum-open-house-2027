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

test("verifier uses tested RPC guards, pins deployment identity and redacts RPC secrets", () => {
  const source = read("public/verifier.html");
  assert.ok(source.includes("validateRpcUrl(providerUrl)"));
  assert.ok(source.includes("validatePinnedIdentity"));
  assert.ok(source.includes("validateRpcLogs"));
  assert.ok(source.includes("unrecognized event from the pinned contract"));
  assert.ok(source.includes("rpcEndpointLabel(rpcUrl)"));
  assert.ok(source.includes("not independent of that RPC provider"));
  assert.ok(source.includes("PASS — configured checks passed"));
});

test("verifier escapes RPC-derived values before inserting check markup", () => {
  const source = read("public/verifier.html");
  assert.match(source, /const \$=id=>document\.getElementById\(id\),esc=v=>String\(v\)\.replace/);
  assert.match(source, /esc\(c\.name\)/);
  assert.match(source, /esc\(c\.detail\)/);
  assert.match(source, /\$\('report'\)\.textContent=JSON\.stringify\(lastReport,null,2\)/);
});


test("verifier core rejects non-HTTPS and credential-bearing RPC endpoints", async () => {
  const { validateRpcUrl } = await import("../public/verifier-core.js");
  assert.equal(validateRpcUrl("https://rpc.example.test").protocol, "https:");
  assert.throws(() => validateRpcUrl("http://rpc.example.test"), /HTTPS/);
  assert.throws(() => validateRpcUrl("https://user:secret@rpc.example.test"), /credentials/);
  assert.throws(() => validateRpcUrl("not a URL"), /valid URL/);
});

test("verifier pins the intended deployment and case identity", async () => {
  const { PINNED_DEPLOYMENT, validatePinnedIdentity } = await import("../public/verifier-core.js");
  assert.deepEqual(validatePinnedIdentity({
    address: PINNED_DEPLOYMENT.address,
    caseId: PINNED_DEPLOYMENT.caseId,
    chainId: 421614n
  }), { addressMatches: true, caseMatches: true, chainMatches: true });
  const wrong = validatePinnedIdentity({
    address: "0x0000000000000000000000000000000000000001",
    caseId: PINNED_DEPLOYMENT.caseId,
    chainId: 421614n
  });
  assert.equal(wrong.addressMatches, false);
  assert.equal(wrong.caseMatches, true);
});

test("verifier rejects malformed, out-of-range and wrong-contract RPC log responses", async () => {
  const { validateRpcLogs } = await import("../public/verifier-core.js");
  const address = "0x579398Cc1CadCc76669646Bb22800B53ac30274B";
  const valid = [{
    address, blockNumber: 10, transactionHash: "0x" + "ab".repeat(32),
    topics: ["0x" + "cd".repeat(32)], data: "0x"
  }];
  assert.equal(validateRpcLogs(valid, { address, fromBlock: 10, toBlock: 20 }).length, 1);
  assert.throws(() => validateRpcLogs(null, { address, fromBlock: 10, toBlock: 20 }), /array/);
  assert.throws(() => validateRpcLogs([{}], { address, fromBlock: 10, toBlock: 20 }), /malformed/);
  assert.throws(() => validateRpcLogs([{ ...valid[0], address: "0x0000000000000000000000000000000000000001" }], { address, fromBlock: 10, toBlock: 20 }), /unexpected contract/);
  assert.throws(() => validateRpcLogs([{ ...valid[0], blockNumber: 21 }], { address, fromBlock: 10, toBlock: 20 }), /outside requested block range/);
});

test("verifier RPC evidence label never exposes URL path, query or API key", async () => {
  const { rpcEndpointLabel } = await import("../public/verifier-core.js");
  assert.equal(rpcEndpointLabel("https://rpc.example.test/v2/private-api-key?token=secret"), "https://rpc.example.test");
});

test("verifier checks fail closed when pinned chain or case identity differs", async () => {
  const { PINNED_DEPLOYMENT, validatePinnedIdentity } = await import("../public/verifier-core.js");
  const wrongChain = validatePinnedIdentity({
    address: PINNED_DEPLOYMENT.address, caseId: PINNED_DEPLOYMENT.caseId, chainId: 1n
  });
  assert.equal(wrongChain.chainMatches, false);
  const wrongCase = validatePinnedIdentity({
    address: PINNED_DEPLOYMENT.address, caseId: "0x" + "00".repeat(32), chainId: 421614n
  });
  assert.equal(wrongCase.caseMatches, false);
});

test("dashboard encodes untrusted RPC transaction hashes before placing them in links", () => {
  const source = read("public/index.html");
  assert.ok(source.includes('encodeURIComponent(String(log.transactionHash))'));
  assert.ok(!source.includes('href="${EXPLORER}/tx/${log.transactionHash}"'));
});
