import { expect } from "chai";
import hre from "hardhat";
import { canonicalPackage, packageCommitment } from "../src/domain.js";
import { canonicalPackagePayload, packageHash } from "../src/chain.js";
import { spawn } from "node:child_process";
import { createServer } from "node:net";

const { ethers } = hre;

async function getFreePort() {
  const probe = createServer();
  await new Promise((resolve, reject) => probe.once("error", reject).listen(0, "127.0.0.1", resolve));
  const port = probe.address().port;
  await new Promise(resolve => probe.close(resolve));
  return port;
}

async function startApi() {
  const port = await getFreePort();
  const child = spawn(process.execPath, ["server/index.js"], {
    cwd: process.cwd(), env: { ...process.env, PORT: String(port) }, stdio: ["ignore", "ignore", "pipe"]
  });
  const errors = [];
  child.stderr.on("data", chunk => errors.push(String(chunk)));
  const base = `http://127.0.0.1:${port}`;
  for (let attempt = 0; attempt < 50; attempt++) {
    if (child.exitCode !== null) throw new Error(`API process exited: ${errors.join("")}`);
    try { if ((await fetch(`${base}/api/health`)).ok) return { child, base }; } catch {}
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  child.kill("SIGTERM");
  throw new Error(`API failed to start: ${errors.join("")}`);
}

describe("Cross-layer golden commitment", function () {
  it("matches domain, chain helper, HTTP API preview and Solidity contract commitment", async function () {
    const [defaulting, replacement, client] = await ethers.getSigners();
    const caseId = ethers.id("PORTAMARGIN-GOLDEN-CROSS-LAYER-001");
    const payload = {
      caseId,
      packageVersion: 1,
      evidence: [
        { id: 2, type: "NUMERIC_ID_2", details: { z: 1, a: 2 }, timestamp: "2026-11-30T00:00:00.000Z" },
        { id: 10, type: "NUMERIC_ID_10", timestamp: "2026-11-30T00:01:00.000Z" },
        { id: "ä", type: "UNICODE_ID", timestamp: "2026-11-30T00:02:00.000Z" },
        { id: "z", type: "ASCII_ID", timestamp: "2026-11-30T00:03:00.000Z" }
      ],
      collateral: [
        { id: "collateral-b", assetClass: "GOVERNMENT_BOND", reference: "SYNTHETIC-B" },
        { id: "collateral-a", assetClass: "GOVERNMENT_BOND", reference: "SYNTHETIC-A" }
      ]
    };
    const domainCase = { id: caseId, packageVersion: 0, evidence: payload.evidence, collateral: payload.collateral };
    const domainCanonical = canonicalPackage(domainCase, 1);
    const domainHash = packageCommitment(domainCase, 1);
    expect(canonicalPackagePayload(payload)).to.equal(domainCanonical);
    expect(packageHash(payload)).to.equal(domainHash);

    const now = (await ethers.provider.getBlock("latest")).timestamp;
    const Factory = await ethers.getContractFactory("PortabilityCase");
    const contract = await Factory.deploy(caseId, defaulting.address, replacement.address, client.address, now + 3600);
    await contract.waitForDeployment();

    let api;
    try {
      api = await startApi();
      const caseIdApi = "golden-api-case";
      const create = await fetch(`${api.base}/api/cases`, {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ id: caseIdApi, clientRef: "GOLDEN-CLIENT", ccpRef: "SYNTHETIC-CCP", deadlineAt: new Date(Date.now() + 3600000).toISOString() })
      });
      expect(create.status).to.equal(200);
      for (const record of payload.evidence) {
        const response = await fetch(`${api.base}/api/cases/${caseIdApi}/evidence`, {
          method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(record)
        });
        expect(response.status).to.equal(200);
      }
      for (const record of payload.collateral) {
        const response = await fetch(`${api.base}/api/cases/${caseIdApi}/collateral`, {
          method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(record)
        });
        expect(response.status).to.equal(200);
      }
      const previewResponse = await fetch(`${api.base}/api/cases/${caseIdApi}/package?caseId=${caseId}&packageVersion=1`);
      expect(previewResponse.status).to.equal(200);
      const preview = await previewResponse.json();
      expect(preview.canonical).to.equal(domainCanonical);
      expect(preview.proposedHash).to.equal(domainHash);

      await contract.connect(defaulting).commitPackage(domainHash);
      const committed = await contract.getCase();
      expect(committed.packageHash).to.equal(domainHash);
      expect(committed.packageVersion).to.equal(1n);
    } finally {
      if (api?.child && api.child.exitCode === null) {
        api.child.kill("SIGTERM");
        await new Promise(resolve => api.child.once("exit", resolve));
      }
    }
  });
});
