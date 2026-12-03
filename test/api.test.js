import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { spawnSync } from "node:child_process";
import { request as httpRequest } from "node:http";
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

  const canonicalResponse = await fetch(`${baseUrl}/canonical.js`);
  assert.equal(canonicalResponse.status, 200);
  assert.match(canonicalResponse.headers.get("content-type") ?? "", /javascript/);
  assert.match(await canonicalResponse.text(), /canonicalPackagePayload/);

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
  for (const match of moduleSource.matchAll(/\$\(['"]([^'"]+)['"]\)/g)) {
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


test("API rejects browser requests from non-loopback origins before route execution", async () => {
  const response = await fetch(`${baseUrl}/api/cases`, {
    method: "POST",
    headers: {
      origin: "https://attacker.example",
      "content-type": "text/plain"
    },
    body: JSON.stringify({
      id: "csrf-attempt",
      clientRef: "ATTACKER",
      ccpRef: "ATTACKER",
      deadlineAt: new Date(Date.now() + 3600000).toISOString()
    })
  });
  assert.equal(response.status, 403);
  const lookup = await fetch(`${baseUrl}/api/cases/csrf-attempt`);
  assert.equal(lookup.status, 404);
});

test("API accepts same-origin JSON writes but rejects non-JSON POST bodies", async () => {
  const origin = baseUrl;
  const rejected = await fetch(`${baseUrl}/api/cases`, {
    method: "POST",
    headers: { origin, "content-type": "text/plain" },
    body: JSON.stringify({
      id: "wrong-content-type",
      clientRef: "CLIENT",
      ccpRef: "CCP",
      deadlineAt: new Date(Date.now() + 3600000).toISOString()
    })
  });
  assert.equal(rejected.status, 415);

  const accepted = await fetch(`${baseUrl}/api/cases`, {
    method: "POST",
    headers: { origin, "content-type": "application/json" },
    body: JSON.stringify({
      id: "same-origin-case",
      clientRef: "CLIENT",
      ccpRef: "CCP",
      deadlineAt: new Date(Date.now() + 3600000).toISOString()
    })
  });
  assert.equal(accepted.status, 200);
});

test("API accepts only the configured HTTPS reverse-proxy origin and matching Host", async () => {
  const port = await freePort();
  const proxyBaseUrl = `http://127.0.0.1:${port}`;
  const publicOrigin = "https://demo.example.test";
  const proxyProcess = spawn(process.execPath, ["server/index.js"], {
    cwd: process.cwd(),
    env: {
      ...process.env,
      PORT: String(port),
      PORTAMARGIN_PUBLIC_ORIGIN: publicOrigin
    },
    stdio: ["ignore", "ignore", "pipe"]
  });
  const errors = [];
  proxyProcess.stderr.on("data", chunk => errors.push(String(chunk)));

  try {
    let ready = false;
    for (let attempt = 0; attempt < 40; attempt++) {
      if (proxyProcess.exitCode !== null) {
        throw new Error(`Proxy-configured API process exited: ${errors.join("")}`);
      }
      try {
        const response = await fetch(`${proxyBaseUrl}/api/health`);
        if (response.ok) {
          ready = true;
          break;
        }
      } catch {}
      await new Promise(resolve => setTimeout(resolve, 150));
    }
    assert.equal(ready, true, `Proxy-configured API did not start: ${errors.join("")}`);

    const postWithForwardedHost = ({ id, host, origin }) => new Promise((resolve, reject) => {
      const target = new URL("/api/cases", proxyBaseUrl);
      const request = httpRequest(target, {
        method: "POST",
        headers: {
          host,
          ...(origin ? { origin } : {}),
          "content-type": "application/json"
        }
      }, response => {
        let responseBody = "";
        response.setEncoding("utf8");
        response.on("data", chunk => { responseBody += chunk; });
        response.on("end", () => resolve({ status: response.statusCode, body: responseBody }));
      });
      request.on("error", reject);
      request.end(JSON.stringify({
        id,
        clientRef: "CLIENT",
        ccpRef: "CCP",
        deadlineAt: new Date(Date.now() + 3600000).toISOString()
      }));
    });

    const trusted = await postWithForwardedHost({
      id: "proxy-trusted-origin",
      host: "demo.example.test",
      origin: publicOrigin
    });
    assert.equal(trusted.status, 200, trusted.body);

    const crossOrigin = await postWithForwardedHost({
      id: "proxy-cross-origin",
      host: "demo.example.test",
      origin: "https://attacker.example"
    });
    assert.equal(crossOrigin.status, 403);

    const spoofedHost = await postWithForwardedHost({
      id: "proxy-spoofed-host",
      host: "attacker.example",
      origin: publicOrigin
    });
    assert.equal(spoofedHost.status, 403);

    const insecureOrigin = await postWithForwardedHost({
      id: "proxy-insecure-origin",
      host: "demo.example.test",
      origin: "http://demo.example.test"
    });
    assert.equal(insecureOrigin.status, 403);

    const missingOrigin = await postWithForwardedHost({
      id: "proxy-missing-origin",
      host: "demo.example.test"
    });
    assert.equal(missingOrigin.status, 403);
  } finally {
    if (proxyProcess.exitCode === null) {
      proxyProcess.kill("SIGTERM");
      await new Promise(resolve => proxyProcess.once("exit", resolve));
    }
  }
});

test("API enforces request body size and JSON object shape", async () => {
  const oversized = await fetch(`${baseUrl}/api/cases`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ payload: "x".repeat(110_000) })
  });
  assert.equal(oversized.status, 413);

  const arrayBody = await fetch(`${baseUrl}/api/cases`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify([])
  });
  assert.equal(arrayBody.status, 400);
});

test("API and static responses include baseline browser security headers", async () => {
  const api = await fetch(`${baseUrl}/api/health`);
  assert.equal(api.headers.get("x-content-type-options"), "nosniff");
  assert.equal(api.headers.get("x-frame-options"), "DENY");
  assert.equal(api.headers.get("referrer-policy"), "no-referrer");
  assert.equal(api.headers.get("cache-control"), "no-store");

  const page = await fetch(baseUrl);
  assert.equal(page.headers.get("x-content-type-options"), "nosniff");
  assert.equal(page.headers.get("x-frame-options"), "DENY");
  assert.equal(page.headers.get("referrer-policy"), "no-referrer");
});


test("static file server rejects encoded traversal outside the public directory", async () => {
  const response = await fetch(`${baseUrl}/..%2fserver%2findex.js`);
  assert.equal(response.status, 404);
  assert.match(response.headers.get("content-type") ?? "", /application\/json/);
});
