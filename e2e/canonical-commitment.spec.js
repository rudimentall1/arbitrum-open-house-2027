import { test, expect } from "@playwright/test";
import { canonicalPackagePayload, packageHash } from "../src/chain.js";

const v1 = {
  caseId: "PM-SIM-001",
  packageVersion: 1,
  evidence: [{ id: "e1", type: "SIGNED_CLIENT_INSTRUCTION" }],
  collateral: [{ id: "c1", asset: "USDG", value: "10000000", haircutBps: 1800, positions: 14, maturity: "2027-06-30" }]
};
const v2 = {
  ...v1,
  packageVersion: 2,
  collateral: [{ ...v1.collateral[0], value: "9750000", haircutBps: 2200 }]
};

const nodeCanonicalV1 = canonicalPackagePayload(v1);
const nodeCanonicalV2 = canonicalPackagePayload(v2);
const nodeHashV1 = packageHash(v1);
const nodeHashV2 = packageHash(v2);

test("package-diff browser canonicalization is byte-identical to the backend", async ({ page }) => {
  const pageErrors = [];
  const consoleErrors = [];
  const failedResponses = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("console", message => { if (message.type() === "error") consoleErrors.push(message.text()); });
  page.on("response", response => { if (response.status() >= 400) failedResponses.push(`${response.status()} ${response.url()}`); });

  await page.goto("/package-diff.html");

  // The page publishes its canonical package bytes; compare them to Node src/chain.js.
  // Byte equality in a real Chromium proves the browser module produces the exact
  // canonical string the backend and the contract commit. Hash equality follows from
  // keccak256(bytes) and is additionally enforced by test/canonical-parity.test.js
  // (real ethers keccak) and the golden cross-layer commitment test (Solidity).
  const canonical = await page.locator("#canonical").textContent();
  const parsed = JSON.parse(canonical);
  expect(parsed.v1).toBe(nodeCanonicalV1);
  expect(parsed.v2).toBe(nodeCanonicalV2);

  // Live API parity: POST /api/package/preview returns the same canonical bytes and hash.
  const origin = new URL(await page.url()).origin;
  for (const [pkg, nodeCanonical, nodeHash] of [[v1, nodeCanonicalV1, nodeHashV1], [v2, nodeCanonicalV2, nodeHashV2]]) {
    const response = await fetch(`${origin}/api/package/preview`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        caseId: pkg.caseId,
        packageVersion: pkg.packageVersion,
        evidence: pkg.evidence,
        collateral: pkg.collateral
      })
    });
    expect(response.status).toBe(200);
    const preview = await response.json();
    expect(preview.canonical).toBe(nodeCanonical);
    expect(preview.proposedHash).toBe(nodeHash);
  }

  // The page's own "Recompute via API preview" button confirms parity inside the browser
  // using genuine ethers keccak256 from the CDN module graph.
  await page.locator("#recompute").click();
  await expect(page.locator("#status")).toContainText("VERIFIED", { timeout: 15_000 });
  const evidence = await page.locator("#evidence").textContent();
  const recomputed = JSON.parse(evidence).recomputed;
  expect(recomputed.length).toBe(2);
  expect(recomputed.every(entry => entry.hashMatch === true)).toBe(true);
  expect(recomputed.every(entry => entry.apiHash === entry.browserHash)).toBe(true);

  expect(failedResponses).toEqual([]);
  expect(pageErrors).toEqual([]);
  expect(consoleErrors).toEqual([]);
});
