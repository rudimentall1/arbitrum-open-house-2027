import { test, expect } from "@playwright/test";

const ethersBrowserStub = `export class BrowserProvider { constructor() {} }
export class Contract { constructor() {} }
export const keccak256 = () => "0x" + "00".repeat(32);
export const toUtf8Bytes = (value) => value;
export const getAddress = (value) => value;`;

async function mockEthersCdn(page) {
  await page.route("https://cdn.jsdelivr.net/npm/ethers@6.13.5/+esm", route =>
    route.fulfill({ status: 200, contentType: "text/javascript", body: ethersBrowserStub })
  );
}

test("synthetic dashboard loads, readiness renders, and records update through HTTP", async ({ page }) => {
  const pageErrors = [];
  const consoleErrors = [];
  const failedResponses = [];
  page.on("response", response => { if (response.status() >= 400) failedResponses.push(`${response.status()} ${response.url()}`); });
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("console", message => { if (message.type() === "error") consoleErrors.push(message.text()); });
  await mockEthersCdn(page);
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "PortaMargin" })).toBeVisible();
  await expect(page.locator("#mode")).toHaveText("SYNTHETIC DEMO");
  await expect(page.locator("#state")).toHaveText("DRAFT");
  await expect(page.locator("#checks")).toContainText("READY");
  await expect(page.locator("#commit")).toBeEnabled();
  await expect(page.locator(".approve")).toHaveCount(3);
  for (let roleIndex = 0; roleIndex < 3; roleIndex++) await expect(page.locator(".approve").nth(roleIndex)).toBeDisabled();

  await page.locator("#evidenceType").selectOption("OTHER_SYNTHETIC");
  await page.locator("#addEvidence").click();
  await expect(page.locator("#checks")).toContainText("4 / 1");

  await page.locator("#collateralRef").fill("E2E-SYNTHETIC-REF");
  await page.locator("#addCollateral").click();
  await expect(page.locator("#checks")).toContainText("4 / 2");
  await expect(page.locator("#canonical")).toContainText("OTHER_SYNTHETIC");

  expectNoRuntimeErrors(pageErrors, consoleErrors, failedResponses);
});

test("dashboard layout remains usable at a mobile viewport", async ({ page }) => {
  const pageErrors = [];
  const consoleErrors = [];
  const failedResponses = [];
  page.on("response", response => { if (response.status() >= 400) failedResponses.push(`${response.status()} ${response.url()}`); });
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("console", message => { if (message.type() === "error") consoleErrors.push(message.text()); });
  await page.setViewportSize({ width: 390, height: 844 });
  await mockEthersCdn(page);
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "PortaMargin" })).toBeVisible();
  await expect(page.locator("#approvals")).toBeVisible();
  const gridColumn = await page.locator(".span8").evaluate(element => getComputedStyle(element).gridColumn);
  expect(gridColumn).toContain("12");
  expectNoRuntimeErrors(pageErrors, consoleErrors, failedResponses);
});

function expectNoRuntimeErrors(pageErrors, consoleErrors, failedResponses) {
  expect(failedResponses, "failed browser responses").toEqual([]);
  expect(pageErrors, "browser page errors").toEqual([]);
  expect(consoleErrors, "browser console errors").toEqual([]);
}
