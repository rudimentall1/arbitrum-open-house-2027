import { readFileSync } from "node:fs";
import { resolve } from "node:path";
const html = readFileSync(resolve("public/index.html"), "utf8");
const required = ["BrowserProvider", "ONCHAIN", "SYNTHETIC", "await tx.wait()", "Arbitrum Sepolia", "canonical", "packageVersion", "approvePackage", "roleOf", "PENDING", "CONFIRMED", "FAILED", "switchEthereumChain"];
const missing = required.filter((token) => !html.toLowerCase().includes(token.toLowerCase()));
if (missing.length) { console.error(`Frontend source validation failed; missing: ${missing.join(", ")}`); process.exit(1); }
if (/keccak256\s*\(\s*toUtf8Bytes\s*\(\s*`[^`]*Date\.now/.test(html)) { console.error("A wall-clock timestamp must not be used to derive a package commitment."); process.exit(1); }
console.log("Frontend static workflow checks passed; this does not replace browser runtime testing.");
