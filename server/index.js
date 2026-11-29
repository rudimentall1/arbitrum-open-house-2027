import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { addCollateral, addEvidence, approve, canonicalPackage, commitPackage, completePorting, createCase, evaluateDeadline, packageCommitment, raiseException, runReadinessChecks, startDrill } from "../src/domain.js";

const PORT = Number(process.env.PORT ?? 3000);
const PUBLIC_DIR = resolve(fileURLToPath(new URL("../public", import.meta.url)));
const cases = new Map();
const json = (res, status, payload) => { res.writeHead(status, { "content-type": "application/json; charset=utf-8", "access-control-allow-origin": "*" }); res.end(JSON.stringify(payload)); };
function readBody(req) {
 return new Promise((resolveBody, reject) => { let body = ""; req.on("data", (chunk) => { body += chunk; if (body.length > 100_000) { reject(new Error("Request body too large")); req.destroy(); } }); req.on("end", () => { try { resolveBody(body ? JSON.parse(body) : {}); } catch { reject(new Error("Invalid JSON")); } }); req.on("error", reject); });
}
function caseOrThrow(id) { const value = cases.get(id); if (!value) { const error = new Error("Case not found"); error.status = 404; throw error; } return value; }
function resetDemo() { cases.delete("case-001"); return { ok: true, notice: "In-memory demo data reset" }; }
function route(req, body) {
 const url = new URL(req.url, `http://${req.headers.host ?? "localhost"}`); const parts = url.pathname.split("/").filter(Boolean);
 if (req.method === "GET" && parts[0] === "api" && parts[1] === "health") return { ok: true, storage: "in-memory demo only" };
 if (req.method === "GET" && parts[0] === "api" && parts[1] === "cases") return parts[2] ? caseOrThrow(parts[2]) : [...cases.values()];
 if (req.method === "POST" && url.pathname === "/api/reset") return resetDemo();
 if (req.method === "POST" && url.pathname === "/api/cases") {
  if (!body.id || !body.clientRef || !body.ccpRef || !body.deadlineAt || !body.defaultingMember || !body.replacementMember) throw new Error("id, references, deadline and both member identities are required");
  if (cases.has(body.id)) throw new Error("Case already exists");
  const value = createCase(body); cases.set(value.id, value); return value;
 }
 if (parts[0] !== "api" || parts[1] !== "cases" || !parts[2]) throw new Error("Route not found");
 const value = caseOrThrow(parts[2]);
 if (req.method === "GET" && parts[3] === "package") {
  const nextVersion = value.packageVersion + 1;
  return { canonical: canonicalPackage(value, nextVersion), nextVersion, proposedHash: packageCommitment(value, nextVersion), evidence: value.evidence, collateral: value.collateral };
 }
 if (req.method !== "POST") throw new Error("Method not allowed");
 if (parts[3] === "evidence") return addEvidence(value, body);
 if (parts[3] === "collateral") return addCollateral(value, body);
 if (parts[3] === "readiness") return { checks: runReadinessChecks(value) };
 if (parts[3] === "commit") return commitPackage(value, body.packageHash, body.actor, body.now ?? new Date());
 if (parts[3] === "drill") return startDrill(value, body.actor, body.now ?? new Date());
 if (parts[3] === "approve") return approve(value, body.role, body.actor, body.packageVersion, body.packageHash, body.now ?? new Date());
 if (parts[3] === "complete") return completePorting(value, body.actor, body.now ?? new Date());
 if (parts[3] === "deadline") return evaluateDeadline(value, body.now ?? new Date());
 if (parts[3] === "exception") return raiseException(value, body.actor, body.code, body.now ?? new Date());
 throw new Error("Route not found");
}
function serveStatic(req, res) { const requested = req.url === "/" ? "index.html" : req.url.slice(1); const file = resolve(join(PUBLIC_DIR, requested)); if (!file.startsWith(`${PUBLIC_DIR}/`) || !existsSync(file) || !statSync(file).isFile()) return false; const types = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8" }; res.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" }); createReadStream(file).pipe(res); return true; }
createServer(async (req, res) => {
 if (req.method === "OPTIONS") { res.writeHead(204, { "access-control-allow-origin": "*", "access-control-allow-methods": "GET,POST,OPTIONS", "access-control-allow-headers": "content-type" }); return res.end(); }
 if (req.method === "GET" && !req.url.startsWith("/api/") && serveStatic(req, res)) return;
 try { const body = req.method === "POST" ? await readBody(req) : {}; json(res, 200, route(req, body)); }
 catch (error) { json(res, error.status ?? 400, { error: error.message }); }
}).listen(PORT, () => console.log(`PortaMargin demo API/dashboard listening on http://localhost:${PORT}`));
