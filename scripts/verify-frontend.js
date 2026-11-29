import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
const html = readFileSync(resolve("public/index.html"), "utf8");
const required = ["BrowserProvider", "ONCHAIN", "SYNTHETIC", "transaction", "Arbitrum Sepolia", "canonical", "packageVersion", "approvePackage", "roleOf"];
const missing = required.filter((token) => !html.toLowerCase().includes(token.toLowerCase()));
if (missing.length) { console.error(`Frontend source validation failed; missing: ${missing.join(", ")}`); process.exit(1); }
if (html.includes("Date.now()")) { console.error("Frontend still contains time-derived identifiers; inspect before claiming deterministic package identity."); process.exit(1); }
console.log("Frontend source contract and wallet workflow checks passed");
