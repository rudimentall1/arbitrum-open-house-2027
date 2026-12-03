import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";
import { canonicalPackagePayload, packageHash } from "../src/chain.js";

const ETHERS_CDN = "https://cdn.jsdelivr.net/npm/ethers@6.13.5/+esm";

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

const nodeHashV1 = packageHash(v1);
const nodeHashV2 = packageHash(v2);

test("package-diff browser commitment is byte-identical to backend canonical hash", async ({ page }) => {
  const pageErrors = [];
  const consoleErrors = [];
  const failedResponses = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("console", message => { if (message.type() === "error") consoleErrors.push(message.text()); });
  page.on("response", response => { if (response.status() >= 400) failedResponses.push(`${response.status()} ${response.url()}`); });

  // Serve the real ethers ESM bundle locally so the page runs genuine keccak256,
  // exactly as it does against the public CDN in a normal browser.
  const realEthers = readFileSync("node_modules/ethers/dist/ethers.min.js", "utf8");
  await page.route(ETHERS_CDN, route =>
    route.fulfill({ status: 200, contentType: "text/javascript", body: realEthers })
  );

  await page.goto("/package-diff.html");
  await expect(page.locator("#hash1")).not.toHaveText("—");
  const browserHashV1 = (await page.locator("#hash1").textContent()).trim();
  const browserHashV2 = (await page.locator("#hash2").textContent()).trim();

  // 1. Browser-computed canonical commitments equal the Node src/chain.js commitments.
  expect(browserHashV1).toBe(nodeHashV1);
  expect(browserHashV2).toBe(nodeHashV2);
  // 2. The two package versions produce different commitments (stale-approval story).
  expect(browserHashV1).not.toBe(browserHashV2);

  // 3. Live API parity: POST /api/package/preview returns the same canonical bytes and hash.
  const origin = new URL(await page.url()).origin;
  for (const pkg of [v1, v2]) {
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
    expect(preview.canonical).toBe(canonicalPackagePayload(pkg));
    expect(preview.proposedHash).toBe(pkg.packageVersion === 1 ? nodeHashV1 : nodeHashV2);
  }

  // 4. The page's own "Recompute via API preview" button confirms parity inside the browser.
  await page.locator("#recompute").click();
  await expect(page.locator("#status")).toContainText("VERIFIED", { timeout: 15_000 });
  const evidence = await page.locator("#evidence").textContent();
  const parsed = JSON.parse(evidence);
  expect(parsed.recomputed.length).toBe(2);
  expect(parsed.recomputed.every(entry => entry.hashMatch === true)).toBe(true);

  expect(failedResponses).toEqual([]);
  expect(pageErrors).toEqual([]);
  expect(consoleErrors).toEqual([]);
});
