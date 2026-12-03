import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const read = file => fs.readFileSync(file, "utf8");

test("read-only verifier reads chain state directly and exports evidence", () => {
  const source = read("public/verifier.html");
  assert.match(source, /JsonRpcProvider/);
  assert.match(source, /getCode/);
  assert.match(source, /getCase/);
  assert.match(source, /approvedPackageHash/);
  assert.match(source, /fetchVerifiedLogs/);
  assert.match(read("public/verifier-core.js"), /provider\.getLogs/);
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
  assert.ok(source.includes("fetchVerifiedLogs"));
  assert.ok(source.includes("validateLifecycleEvidence"));
  assert.match(source, /transactionIndex:log\.transactionIndex,logIndex:log\.index/);
  assert.ok(source.includes("PINNED_DEPLOYMENT.deploymentBlock"));
  assert.ok(source.includes("sanitizeVerifierError(error,providerUrl)"));
  assert.ok(read("public/verifier-core.js").includes("unrecognized event from the pinned contract"));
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
    chainId: 421614n,
    deploymentBlock: PINNED_DEPLOYMENT.deploymentBlock
  }), { addressMatches: true, caseMatches: true, chainMatches: true, deploymentBlockMatches: true });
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
    address, blockNumber: 10, transactionIndex: 0, index: 0,
    transactionHash: "0x" + "ab".repeat(32),
    topics: ["0x" + "cd".repeat(32)], data: "0x"
  }];
  assert.equal(validateRpcLogs(valid, { address, fromBlock: 10, toBlock: 20 }).length, 1);
  assert.throws(() => validateRpcLogs(null, { address, fromBlock: 10, toBlock: 20 }), /array/);
  assert.throws(() => validateRpcLogs([{}], { address, fromBlock: 10, toBlock: 20 }), /malformed/);
  assert.throws(() => validateRpcLogs([{ ...valid[0], transactionIndex: undefined }], { address, fromBlock: 10, toBlock: 20 }), /malformed/);
  assert.throws(() => validateRpcLogs([{ ...valid[0], index: undefined }], { address, fromBlock: 10, toBlock: 20 }), /malformed/);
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
    address: PINNED_DEPLOYMENT.address, caseId: PINNED_DEPLOYMENT.caseId, chainId: 1n,
    deploymentBlock: PINNED_DEPLOYMENT.deploymentBlock
  });
  assert.equal(wrongChain.chainMatches, false);
  const wrongCase = validatePinnedIdentity({
    address: PINNED_DEPLOYMENT.address, caseId: "0x" + "00".repeat(32), chainId: 421614n,
    deploymentBlock: PINNED_DEPLOYMENT.deploymentBlock
  });
  assert.equal(wrongCase.caseMatches, false);
});

test("dashboard encodes untrusted RPC transaction hashes before placing them in links", () => {
  const source = read("public/index.html");
  assert.ok(source.includes('encodeURIComponent(String(log.transactionHash))'));
  assert.ok(!source.includes('href="${EXPLORER}/tx/${log.transactionHash}"'));
});


test("verifier pins the deployment block and detects incomplete successful lifecycle history", async () => {
  const { PINNED_DEPLOYMENT, validatePinnedIdentity, validateLifecycleEvidence } = await import("../public/verifier-core.js");
  const identity = validatePinnedIdentity({
    address: PINNED_DEPLOYMENT.address,
    caseId: PINNED_DEPLOYMENT.caseId,
    chainId: 421614n,
    deploymentBlock: 333863577
  });
  assert.equal(identity.deploymentBlockMatches, true);
  assert.equal(validatePinnedIdentity({
    address: PINNED_DEPLOYMENT.address,
    caseId: PINNED_DEPLOYMENT.caseId,
    chainId: 421614n,
    deploymentBlock: 1
  }).deploymentBlockMatches, false);

  const packageHash = "0x" + "ab".repeat(32);
  const complete = [
    { name: "PackageCommitted", packageHash, packageVersion: 1, blockNumber: 100, transactionIndex: 0, logIndex: 0 },
    { name: "StateTransition", from: "DRAFT", to: "COMMITTED", blockNumber: 100, transactionIndex: 0, logIndex: 1 },
    { name: "ParticipantApproved", role: "DEFAULTING_MEMBER", packageHash, packageVersion: 1, blockNumber: 101, transactionIndex: 0, logIndex: 0 },
    { name: "ParticipantApproved", role: "REPLACEMENT_MEMBER", packageHash, packageVersion: 1, blockNumber: 102, transactionIndex: 0, logIndex: 0 },
    { name: "ParticipantApproved", role: "CLIENT", packageHash, packageVersion: 1, blockNumber: 103, transactionIndex: 0, logIndex: 0 },
    { name: "StateTransition", from: "COMMITTED", to: "PORTING_WINDOW_OPEN", blockNumber: 104, transactionIndex: 0, logIndex: 0 },
    { name: "StateTransition", from: "PORTING_WINDOW_OPEN", to: "PORTING_COMPLETED", blockNumber: 105, transactionIndex: 0, logIndex: 0 }
  ];
  const valid = validateLifecycleEvidence(complete, { packageHash, packageVersion: 1 });
  assert.equal(valid.commitHistoryComplete, true);
  assert.equal(valid.approvalHistoryComplete, true);
  assert.equal(valid.lifecycleTransitionsComplete, true);
  assert.equal(valid.eventOrderingConsistent, true);

  const truncated = validateLifecycleEvidence(complete.filter(event =>
    !(event.name === "StateTransition" && event.to === "PORTING_WINDOW_OPEN")
  ), { packageHash, packageVersion: 1 });
  assert.equal(truncated.lifecycleTransitionsComplete, false);
  assert.equal(validateLifecycleEvidence(complete.slice(0, 3), {
    packageHash, packageVersion: 1
  }).approvalHistoryComplete, false);
  const emptyHistory = validateLifecycleEvidence([], { packageHash, packageVersion: 1 });
  assert.equal(emptyHistory.commitHistoryComplete, false);
  assert.equal(emptyHistory.approvalHistoryComplete, false);
  assert.equal(emptyHistory.lifecycleTransitionsComplete, false);
});

test("verifier chunks RPC log reads and fails closed on provider errors or unknown events", async () => {
  const { fetchVerifiedLogs } = await import("../public/verifier-core.js");
  const address = "0x579398Cc1CadCc76669646Bb22800B53ac30274B";
  const makeLog = blockNumber => ({
    address, blockNumber, transactionIndex: 0, index: blockNumber,
    transactionHash: "0x" + "ab".repeat(32),
    topics: ["0x" + "cd".repeat(32)], data: "0x"
  });
  const calls = [];
  const provider = {
    async getLogs(filter) {
      calls.push(filter);
      return [makeLog(filter.fromBlock)];
    }
  };
  const parsed = await fetchVerifiedLogs(provider, address, 10, 14, log => ({ name: "MockEvent", blockNumber: log.blockNumber }), 2);
  assert.deepEqual(calls.map(x => [x.fromBlock, x.toBlock]), [[10, 11], [12, 13], [14, 14]]);
  assert.deepEqual(parsed.map(x => x.parsed.name), ["MockEvent", "MockEvent", "MockEvent"]);
  const empty = await fetchVerifiedLogs({ getLogs: async () => [] }, address, 10, 10, () => ({}), 2);
  assert.deepEqual(empty, []);

  await assert.rejects(
    () => fetchVerifiedLogs({ getLogs: async () => { throw new Error("rate limited"); } }, address, 10, 11, () => ({}), 2),
    /RPC getLogs failed for block range 10-11: rate limited/
  );
  await assert.rejects(
    () => fetchVerifiedLogs({ getLogs: async () => [makeLog(10)] }, address, 10, 11, () => null, 2),
    /unrecognized event/
  );
  await assert.rejects(
    () => fetchVerifiedLogs({ getLogs: async () => null }, address, 10, 11, () => ({}), 2),
    /RPC logs response must be an array/
  );
});


test("verifier error reports redact RPC path and query credentials", async () => {
  const { sanitizeVerifierError } = await import("../public/verifier-core.js");
  const rpcUrl = "https://rpc.example.test/v2/private-api-key?token=secret-value";
  const safe = sanitizeVerifierError(
    new Error(`request failed for ${rpcUrl}: token=secret-value`),
    rpcUrl
  );
  assert.ok(!safe.includes("private-api-key"));
  assert.ok(!safe.includes("secret-value"));
  assert.ok(safe.includes("rpc.example.test"));
});

test("verifier enforces strict block/transaction/log order and the latest package commit", async () => {
  const { validateLifecycleEvidence } = await import("../public/verifier-core.js");
  const packageHash = "0x" + "ab".repeat(32);
  const oldHash = "0x" + "cd".repeat(32);
  const at = (event, blockNumber, transactionIndex, logIndex) => ({
    ...event, blockNumber, transactionIndex, logIndex
  });
  const committed = (version, hash = packageHash) => ({
    name: "PackageCommitted", packageHash: hash, packageVersion: version
  });
  const approval = role => ({
    name: "ParticipantApproved", role, packageHash, packageVersion: 1
  });
  const orderedHistory = [
    at(committed(1), 100, 0, 0),
    at({ name: "StateTransition", from: "DRAFT", to: "COMMITTED" }, 100, 0, 1),
    at(approval("DEFAULTING_MEMBER"), 100, 1, 0),
    at(approval("REPLACEMENT_MEMBER"), 100, 2, 0),
    at(approval("CLIENT"), 100, 3, 0),
    at({ name: "StateTransition", from: "COMMITTED", to: "PORTING_WINDOW_OPEN" }, 101, 0, 0),
    at({ name: "StateTransition", from: "PORTING_WINDOW_OPEN", to: "PORTING_COMPLETED" }, 102, 0, 0)
  ];
  assert.equal(
    validateLifecycleEvidence(orderedHistory, { packageHash, packageVersion: 1 }).eventOrderingConsistent,
    true
  );

  // Block numbers alone cannot distinguish an approval mined earlier in the same block.
  const approvalBeforeCommit = [
    at(approval("DEFAULTING_MEMBER"), 100, 0, 0),
    at(committed(1), 100, 1, 0),
    at({ name: "StateTransition", from: "DRAFT", to: "COMMITTED" }, 100, 1, 1),
    at(approval("REPLACEMENT_MEMBER"), 100, 2, 0),
    at(approval("CLIENT"), 100, 3, 0),
    ...orderedHistory.slice(5)
  ];
  const sameBlockViolation = validateLifecycleEvidence(
    approvalBeforeCommit, { packageHash, packageVersion: 1 }
  );
  assert.equal(sameBlockViolation.eventOrderingConsistent, false);

  // The log index must be monotonic even when block and transaction are identical.
  const nonMonotonicLog = [...orderedHistory];
  nonMonotonicLog[1] = { ...nonMonotonicLog[1], logIndex: 0 };
  assert.equal(
    validateLifecycleEvidence(nonMonotonicLog, { packageHash, packageVersion: 1 }).eventOrderingConsistent,
    false
  );

  // A v2 approval mined after v1 but before the final v2 commit is stale.
  const versionTwoHistory = [
    at(committed(1, oldHash), 100, 0, 0),
    at({ name: "ParticipantApproved", role: "DEFAULTING_MEMBER", packageHash, packageVersion: 2 }, 200, 0, 0),
    at(committed(2), 200, 1, 0),
    at({ name: "ParticipantApproved", role: "REPLACEMENT_MEMBER", packageHash, packageVersion: 2 }, 201, 0, 0),
    at({ name: "ParticipantApproved", role: "CLIENT", packageHash, packageVersion: 2 }, 202, 0, 0)
  ];
  const latestCommitViolation = validateLifecycleEvidence(
    versionTwoHistory, { packageHash, packageVersion: 2 }
  );
  assert.equal(latestCommitViolation.commitHistoryComplete, true);
  assert.equal(latestCommitViolation.approvalHistoryComplete, true);
  assert.equal(latestCommitViolation.eventOrderingConsistent, false);

  const missingCoordinates = orderedHistory.map((event, index) =>
    index === 2 ? { ...event, transactionIndex: undefined } : event
  );
  assert.equal(
    validateLifecycleEvidence(missingCoordinates, { packageHash, packageVersion: 1 }).eventOrderingConsistent,
    false
  );

  const noCommit = orderedHistory.filter(event => event.name !== "PackageCommitted");
  assert.equal(
    validateLifecycleEvidence(noCommit, { packageHash, packageVersion: 1 }).eventOrderingConsistent,
    false
  );
});

test("demo pages compute commitments with the shared canonical serializer", () => {
  for (const file of ["public/demo.html", "public/package-diff.html"]) {
    const source = read(file);
    assert.ok(source.includes("from'./canonical.js'"), `${file} must import the shared canonical serializer`);
    assert.ok(source.includes("packageCommitmentFromPayload"), `${file} must compute commitments through the canonical module`);
    assert.ok(!source.includes("const canonical=x=>JSON.stringify(x)"), `${file} must not hash raw JSON.stringify output`);
  }
});
