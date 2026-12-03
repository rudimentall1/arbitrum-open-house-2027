import { test, expect } from "@playwright/test";
import { canonicalPackagePayload, packageHash } from "../src/chain.js";

const v1 = {
  caseId: "PM-SIM-001",
  packageVersion: 1,
  evidence: [{ id: "e1", type: "SIGNED_CLIENT_INSTRUCTION" }],
  collateral: [{ id: "c1", asset: "USDG", value: "10000000", haircutBps: 1800, positions: 14, maturity: "2027-06-30" }]
};
const v2 = { ...v1, packageVersion: 2, collateral: [{ ...v1.collateral[0], value: "9750000", haircutBps: 2200 }] };

const ethersBrowserStub = `
export class BrowserProvider { constructor() {} }
export class Contract { constructor() {} }
export const keccak256 = (value) => globalThis.__pmEthers.keccak256(value);
export const toUtf8Bytes = (value) => value;
export const getAddress = (value) => value;`;

test("package-diff commitments match domain, chain helper and API preview byte-for-byte", async ({ page, request }) => {
  const pageErrors = [];
  const consoleErrors = [];
  const failedResponses = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("console", message => { if (message.type() === "error") consoleErrors.push(message.text()); });
  page.on("response", response => { if (response.status() >= 400) failedResponses.push(`${response.status()} ${response.url()}`); });

  await page.addInitScript(() => {
    const nodeEthers = await import("node:portamargin-ethers");
    globalThis.__pmEthers = { keccak256: nodeEthers.keccak256 };
  });

  await page.route("https://cdn.jsdelivr.net/npm/ethers@6.13.5/+esm", route =>
    route.fulfill({ status: 200, contentType: "text/javascript", body: ethersBrowserStub })
  );

  await page.goto("/package-diff.html");

  const expectedV1 = packageHash(v1);
  const expectedV2 = packageHash(v2);
  const domainCanonicalV1 = canonicalPackagePayload(v1);
  const domainCanonicalV2 = canonicalPackagePayload(v2);

  await expect(page.locator("#hash1")).toHaveText(expectedV1);
  await expect(page.locator("#hash2")).toHaveText(expectedV2);

  await page.locator("#block").click();
  const evidence = await page.locator("#evidence").textContent();
  const parsed = JSON.parse(evidence);
  expect(parsed.v1.hash).toBe(expectedV1);
  expect(parsed.v2.hash).toBe(expectedV2);
  expect(parsed.v1.canonical).toBe(domainCanonicalV1);
  expect(parsed.v2.canonical).toBe(domainCanonicalV2);
  expect(parsed.decision).toBe("STALE_APPROVAL_BLOCKED");

  const preview = await request.post("/api/package/preview", {
    data: { caseId: v1.caseId, packageVersion: v1.packageVersion, evidence: v1.evidence, collateral: v1.collateral }
  });
  expect(preview.status()).toBe(200);
  const previewBody = await preview.json();
  expect(previewBody.canonical).toBe(domainCanonicalV1);
  expect(previewBody.proposedHash).toBe(expectedV1);

  expect(failedResponses).toEqual([]);
  expect(pageErrors).toEqual([]);
  expect(consoleErrors).toEqual([]);
});
