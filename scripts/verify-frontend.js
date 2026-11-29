import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const html = readFileSync(resolve("public/index.html"), "utf8");
const required = ["connectWallet", "ONCHAIN", "SYNTHETIC", "Transaction", "wrong network", "Metamask"];
const missing = required.filter((token) => !html.toLowerCase().includes(token.toLowerCase()));
if (missing.length) {
  console.error(`Frontend validation failed; missing: ${missing.join(", ")}`);
  process.exit(1);
}
console.log("Frontend source validation passed");
