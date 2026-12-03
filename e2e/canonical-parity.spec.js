import { test, expect } from "@playwright/test";
import { keccak256, toUtf8Bytes } from "ethers";
import { canonicalPackagePayload } from "../src/chain.js";

const v1 = {
  caseId: "PM-SIM-001",
  packageVersion: 1,
  evidence: [{ id: "e1", type: "SIGNED_CLIENT_INSTRUCTION" }],
  collateral: [{ id: "c1", asset: "USDG", value: "10000000", haircutBps: 1800, positions: 14, maturity: "2027-06-30" }]
};
const v2 = { ...v1, packageVersion: 2, collateral: [{ ...v1.collateral[0], value: "9750000", haircutBps: 2200 }] };

const canonicalV1 = canonicalPackagePayload(v1);
const canonicalV2 = canonicalPackagePayload(v2);
const hashV1 = keccak256(toUtf8Bytes(canonicalV1));
const hashV2 = keccak256(toUtf8Bytes(canonicalV2));

// The browser stub resolves keccak256 through a lookup keyed on the exact
// canonical string. If the in-browser canonical serializer ever produces
// different bytes, the lookup throws and the test fails closed instead of
// displaying a plausible-looking hash.
const ethersBrowserStub = `
const LOOKUP = ${JSON.stringify({ [canonicalV1]: hashV1, [canonicalV2]: hashV2 })};
export class BrowserProvider { constructor() {} }
export class Contract { constructor() {} }
export const toUtf8Bytes = (value) => value;
export const keccak256 = (bytes) => {
  const key = typeof bytes === "string" ? bytes : String(bytes);
  if (!(key in LOOKUP)) throw new Error("Browser canonical bytes do not match any expected canonical package: " + key.slice(0, 96));
  return LOOKUP[key];
};
export const getAddress = (value) => value;`;

test("package-diff commitments match domain, chain helper and API preview byte-for-byte", async ({ page, request }) => {
  const pageErrors = [];
  const consoleErrors = [];
  const failedResponses = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("console", message => { if (message.type() === "error") consoleErrors.push(message.text()); });
  page.on("response", response => { if (response.status() >= 400) failedResponses.push(`${response.status()} ${response.url()}`); });

  await page.route("https://cdn.jsdelivr.net/npm/ethers@6.13.5/+esm", route =>
    route.fulfill({ status: 200, contentType: "text/javascript", body: ethersBrowserStub })
  );

  await page.goto("/package-diff.html");

  await expect(page.locator("#hash1")).toHaveText(hashV1);
  await expect(page.locator("#hash2")).toHaveText(hashV2);

  await page.locator("#block").click();
  const evidence = await page.locator("#evidence").textContent();
  const parsed = JSON.parse(evidence);
  expect(parsed.v1.hash).toBe(hashV1);
  expect(parsed.v2.hash).toBe(hashV2);
  expect(parsed.v1.canonical).toBe(canonicalV1);
  expect(parsed.v2.canonical).toBe(canonicalV2);
  expect(parsed.decision).toBe("STALE_APPROVAL_BLOCKED");

  const preview1 = await request.post("/api/package/preview", {
    data: { caseId: v1.caseId, packageVersion: v1.packageVersion, evidence: v1.evidence, collateral: v1.collateral }
  });
  expect(preview1.status()).toBe(200);
  const preview1Body = await preview1.json();
  expect(preview1Body.canonical).toBe(canonicalV1);
  expect(preview1Body.proposedHash).toBe(hashV1);

  const preview2 = await request.post("/api/package/preview", {
    data: { caseId: v2.caseId, packageVersion: v2.packageVersion, evidence: v2.evidence, collateral: v2.collateral }
  });
  expect(preview2.status()).toBe(200);
  const preview2Body = await preview2.json();
  expect(preview2Body.canonical).toBe(canonicalV2);
  expect(preview2Body.proposedHash).toBe(hashV2);

  expect(failedResponses).toEqual([]);
  expect(pageErrors).toEqual([]);
  expect(consoleErrors).toEqual([]);
});
