import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { spawnSync } from "node:child_process";
import { canonicalPackage, packageCommitment } from "../src/domain.js";

let serverProcess;
let baseUrl;

async function freePort() {
  const probe = createServer();
  await new Promise((resolve, reject) => probe.once("error", reject).listen(0, "127.0.0.1", resolve));
  const port = probe.address().port;
  await new Promise(resolve => probe.close(resolve));
  return port;
}

before(async () => {
  const port = await freePort();
  baseUrl = `http://127.0.0.1:${port}`;
  serverProcess = spawn(process.execPath, ["server/index.js"], {
    cwd: process.cwd(),
    env: { ...process.env, PORT: String(port) },
    stdio: ["ignore", "ignore", "pipe"]
  });
  const errors = [];
  serverProcess.stderr.on("data", chunk => errors.push(String(chunk)));
  for (let attempt = 0; attempt < 40; attempt++) {
    if (serverProcess.exitCode !== null) throw new Error(`API process exited: ${errors.join("")}`);
    try {
      const response = await fetch(`${baseUrl}/api/health`);
      if (response.ok) return;
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 150));
  }
  serverProcess.kill("SIGTERM");
  throw new Error(`API did not start in time: ${errors.join("")}`);
});

after(async () => {
  if (!serverProcess || serverProcess.exitCode !== null) return;
  serverProcess.kill("SIGTERM");
  await new Promise(resolve => serverProcess.once("exit", resolve));
});

test("HTTP API serves dashboard and preview canonical bytes/hash match domain", async () => {
  const health = await fetch(`${baseUrl}/api/health`);
  assert.equal(health.status, 200);
  assert.equal((await health.json()).storage, "in-memory demo only");

  const verifierCoreResponse = await fetch(`${baseUrl}/verifier-core.js`);
  assert.equal(verifierCoreResponse.status, 200);
  assert.match(verifierCoreResponse.headers.get("content-type") ?? "", /javascript/);
  assert.match(await verifierCoreResponse.text(), /PINNED_DEPLOYMENT/);

  const page = await fetch(baseUrl);
  assert.equal(page.status, 200);
  const html = await page.text();
  assert.match(html, /<title>PortaMargin/);
  assert.match(html, /id="state"/);
  assert.match(html, /type="module"/);
  const moduleSource = html.match(/<script type="module">([\s\S]*?)<\/script>/)?.[1];
  assert.ok(moduleSource, "dashboard module exists");
  const syntax = spawnSync(process.execPath, ["--input-type=module", "--check", "-"], { input: moduleSource, encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);
  const ids = new Set([...html.matchAll(/id="([^"]+)"/g)].map(match => match[1]));
  for (const match of moduleSource.matchAll(/\\$\\(['"]([^'"]+)['"]\\)/g)) {
    assert.ok(ids.has(match[1]), `dashboard references missing element id: ${match[1]}`);
  }

  const id = "api-smoke-case";
  const created = await fetch(`${baseUrl}/api/cases`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ id, clientRef: "API-SMOKE-CLIENT", ccpRef: "SYNTHETIC-CCP", deadlineAt: new Date(Date.now() + 3600000).toISOString() })
  });
  assert.equal(created.status, 200);
  const c = await created.json();
  const detail = await fetch(`${baseUrl}/api/cases/${id}`);
  assert.equal(detail.status, 200);
  assert.equal((await detail.json()).id, id);

  for (const [recordId, type] of [["e1", "LEGAL_CONTROL"], ["e2", "CUSTODIAN_CONFIRMATION"], ["e3", "SIGNED_CLIENT_INSTRUCTION"]]) {
    const response = await fetch(`${baseUrl}/api/cases/${id}/evidence`, {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: recordId, type, timestamp: new Date().toISOString() })
    });
    assert.equal(response.status, 200);
  }
  const collateralResponse = await fetch(`${baseUrl}/api/cases/${id}/collateral`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ id: "c1", assetClass: "GOVERNMENT_BOND", reference: "SYNTHETIC-REF", eligible: true })
  });
  assert.equal(collateralResponse.status, 200);

  const previewResponse = await fetch(`${baseUrl}/api/cases/${id}/package`);
  assert.equal(previewResponse.status, 200);
  const preview = await previewResponse.json();
  const domainCase = { id: c.id, packageVersion: c.packageVersion, evidence: preview.evidence, collateral: preview.collateral };
  assert.equal(preview.nextVersion, 1, JSON.stringify(preview));
  assert.equal(preview.canonical, canonicalPackage(domainCase, 1));
  assert.equal(preview.proposedHash, packageCommitment(domainCase, 1));

  const chainCaseId = "0x" + "ab".repeat(32);
  const onchainPreviewResponse = await fetch(`${baseUrl}/api/cases/${id}/package?caseId=${chainCaseId}&packageVersion=7`);
  assert.equal(onchainPreviewResponse.status, 200);
  const onchainPreview = await onchainPreviewResponse.json();
  const chainDomainCase = { ...domainCase, id: chainCaseId };
  assert.equal(onchainPreview.nextVersion, 7);
  assert.equal(onchainPreview.canonical, canonicalPackage(chainDomainCase, 7));
  assert.equal(onchainPreview.proposedHash, packageCommitment(chainDomainCase, 7));

  const directPreviewResponse = await fetch(`${baseUrl}/api/package/preview`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ caseId: chainCaseId, packageVersion: 3, evidence: preview.evidence, collateral: preview.collateral })
  });
  assert.equal(directPreviewResponse.status, 200);
  const directPreview = await directPreviewResponse.json();
  assert.equal(directPreview.canonical, canonicalPackage(chainDomainCase, 3));
  assert.equal(directPreview.proposedHash, packageCommitment(chainDomainCase, 3));
  const invalidPreview = await fetch(`${baseUrl}/api/package/preview`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ caseId: chainCaseId, packageVersion: 0, evidence: [], collateral: [] })
  });
  assert.equal(invalidPreview.status, 400);
});
