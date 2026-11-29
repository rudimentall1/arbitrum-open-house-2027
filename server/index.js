import { createHash } from "node:crypto";
import { createServer } from "node:http";
import { addCollateral, addEvidence, approve, commitPackage, completePorting, createCase, evaluateDeadline, runReadinessChecks, startDrill } from "../src/domain.js";

const PORT = Number(process.env.PORT ?? 3000);
const cases = new Map();

function json(res, status, payload) {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", "access-control-allow-origin": "*" });
  res.end(JSON.stringify(payload));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => { body += chunk; if (body.length > 100_000) reject(new Error("Request body too large")); });
    req.on("end", () => { try { resolve(body ? JSON.parse(body) : {}); } catch { reject(new Error("Invalid JSON")); } });
    req.on("error", reject);
  });
}

function caseOrThrow(id) {
  const value = cases.get(id);
  if (!value) throw new Error("Case not found");
  return value;
}

function computedPackageHash(value) {
  return `sha256:${createHash("sha256").update(JSON.stringify({ id: value.id, version: value.packageVersion, evidence: value.evidence, collateral: value.collateral })).digest("hex")}`;
}

function route(req, body) {
  const url = new URL(req.url, `http://${req.headers.host ?? "localhost"}`);
  const parts = url.pathname.split("/").filter(Boolean);
  if (req.method === "GET" && parts[0] === "api" && parts[1] === "cases") return parts[2] ? caseOrThrow(parts[2]) : [...cases.values()];
  if (req.method === "POST" && url.pathname === "/api/cases") {
    if (!body.id || !body.clientRef || !body.ccpRef || !body.deadlineAt) throw new Error("id, clientRef, ccpRef and deadlineAt are required");
    if (cases.has(body.id)) throw new Error("Case already exists");
    const value = createCase({ id: body.id, clientRef: body.clientRef, defaultingMember: body.defaultingMember ?? "member:alpha", replacementMember: body.replacementMember ?? "member:beta", ccpRef: body.ccpRef, deadlineAt: body.deadlineAt });
    cases.set(value.id, value);
    return value;
  }
  if (parts[0] !== "api" || parts[1] !== "cases" || !parts[2]) throw new Error("Route not found");
  const value = caseOrThrow(parts[2]);
  if (req.method !== "POST") throw new Error("Method not allowed");
  if (parts[3] === "evidence") return addEvidence(value, body);
  if (parts[3] === "collateral") return addCollateral(value, body);
  if (parts[3] === "readiness") return { checks: runReadinessChecks(value) };
  if (parts[3] === "commit") return commitPackage(value, body.packageHash ?? computedPackageHash(value), body.actor ?? "member:alpha", body.now ?? new Date());
  if (parts[3] === "drill") return startDrill(value, body.actor ?? "member:beta");
  if (parts[3] === "approve") return approve(value, body.role, body.actor, body.packageVersion);
  if (parts[3] === "complete") return completePorting(value, body.actor ?? "member:beta");
  if (parts[3] === "deadline") return evaluateDeadline(value, body.now ?? new Date());
  throw new Error("Route not found");
}

createServer(async (req, res) => {
  if (req.method === "OPTIONS") { res.writeHead(204, { "access-control-allow-origin": "*", "access-control-allow-methods": "GET,POST,OPTIONS", "access-control-allow-headers": "content-type" }); return res.end(); }
  try { const body = req.method === "POST" ? await readBody(req) : {}; json(res, 200, route(req, body)); }
  catch (error) { json(res, error.message === "Case not found" ? 404 : 400, { error: error.message }); }
}).listen(PORT, () => console.log(`PortaMargin API listening on http://localhost:${PORT}`));
