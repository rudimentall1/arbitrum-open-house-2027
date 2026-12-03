import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, isAbsolute, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { addCollateral, addEvidence, approve, canonicalPackage, commitPackage, completePorting, createCase, evaluateDeadline, packageCommitment, raiseException, runReadinessChecks, startDrill } from "../src/domain.js";

const PORT = Number(process.env.PORT ?? 3000);
const HOST = "127.0.0.1";
const PUBLIC_DIR = resolve(fileURLToPath(new URL("../public", import.meta.url)));
const cases = new Map();
const MAX_BODY_BYTES = 100_000;
const MAX_CASES = 100;
const LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "::1"]);
const configuredPublicOrigin = process.env.PORTAMARGIN_PUBLIC_ORIGIN?.trim();
const PUBLIC_ORIGIN = (() => {
 if (!configuredPublicOrigin) return null;
 let parsed;
 try {
  parsed = new URL(configuredPublicOrigin);
 } catch {
  throw new Error("PORTAMARGIN_PUBLIC_ORIGIN must be a valid HTTPS origin");
 }
 if (parsed.protocol !== "https:" || parsed.username || parsed.password
  || parsed.pathname !== "/" || parsed.search || parsed.hash) {
  throw new Error("PORTAMARGIN_PUBLIC_ORIGIN must be an origin-only HTTPS URL");
 }
 return parsed;
})();
function securityHeaders() {
 return {
  "x-content-type-options": "nosniff",
  "x-frame-options": "DENY",
  "referrer-policy": "no-referrer",
  "permissions-policy": "camera=(), microphone=(), geolocation=()",
  "cache-control": "no-store"
 };
}
const json = (res, status, payload) => {
 res.writeHead(status, { ...securityHeaders(), "content-type": "application/json; charset=utf-8" });
 res.end(JSON.stringify(payload));
};
function isAllowedBrowserOrigin(req) {
 const origin = req.headers.origin;
 if (!origin) {
  return !PUBLIC_ORIGIN || !["POST", "PUT", "PATCH", "DELETE"].includes(req.method);
 }
 try {
  const originUrl = new URL(origin);
  const requestHost = req.headers.host;
  if (!requestHost) return false;
  const hostUrl = new URL(`http://${requestHost}`);

  if (PUBLIC_ORIGIN) {
   return originUrl.protocol === "https:"
    && originUrl.origin === PUBLIC_ORIGIN.origin
    && hostUrl.host.toLowerCase() === PUBLIC_ORIGIN.host.toLowerCase();
  }

  // Local demo mode intentionally accepts only same-origin loopback HTTP.
  return originUrl.protocol === "http:"
   && LOOPBACK_HOSTS.has(originUrl.hostname)
   && LOOPBACK_HOSTS.has(hostUrl.hostname)
   && originUrl.host.toLowerCase() === hostUrl.host.toLowerCase();
 } catch {
  return false;
}
}
async function readBody(req) {
 const declaredLength = Number(req.headers["content-length"] ?? 0);
 if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
  req.resume();
  const error = new Error("Request body too large");
  error.status = 413;
  throw error;
 }
 const chunks = [];
 let size = 0;
 let tooLarge = false;
 for await (const chunk of req) {
  size += chunk.length;
  if (size > MAX_BODY_BYTES) {
   tooLarge = true;
   chunks.length = 0;
   continue;
  }
  if (!tooLarge) chunks.push(chunk);
 }
 if (tooLarge) {
  const error = new Error("Request body too large");
  error.status = 413;
  throw error;
 }
 let body;
 try {
  body = chunks.length ? JSON.parse(Buffer.concat(chunks).toString("utf8")) : {};
 } catch {
  const error = new Error("Invalid JSON");
  error.status = 400;
  throw error;
 }
 if (!body || typeof body !== "object" || Array.isArray(body)) {
  const error = new Error("JSON request body must be an object");
  error.status = 400;
  throw error;
 }
 return body;
}
function caseOrThrow(id) { const value=cases.get(id); if(!value){const error=new Error("Case not found");error.status=404;throw error;} return value; }
function route(req, body) {
 const url=new URL(req.url,`http://${req.headers.host??"localhost"}`),parts=url.pathname.split("/").filter(Boolean);
 if(req.method==="GET"&&parts[0]==="api"&&parts[1]==="health")return{ok:true,storage:"in-memory demo only",bind:HOST};
 if(req.method==="GET"&&parts[0]==="api"&&parts[1]==="cases"&&parts.length===2)return[...cases.values()];
 if(req.method==="GET"&&parts[0]==="api"&&parts[1]==="cases"&&parts.length===3)return caseOrThrow(parts[2]);
 if(req.method==="POST"&&url.pathname==="/api/package/preview"){
  const version=Number(body.packageVersion);
  if(!body.caseId||!Number.isSafeInteger(version)||version<1||!Array.isArray(body.evidence)||!Array.isArray(body.collateral))throw new Error("caseId, positive packageVersion, evidence and collateral are required");
  const previewCase={id:body.caseId,packageVersion:version-1,evidence:body.evidence,collateral:body.collateral};
  return{canonical:canonicalPackage(previewCase,version),nextVersion:version,proposedHash:packageCommitment(previewCase,version),evidence:body.evidence,collateral:body.collateral};
 }
 if(req.method==="POST"&&url.pathname==="/api/reset"){cases.delete("case-001");return{ok:true,notice:"In-memory demo data reset"};}
 if(req.method==="POST"&&url.pathname==="/api/cases"){
  if(!body.id||!body.clientRef||!body.ccpRef||!body.deadlineAt)throw new Error("id, clientRef, ccpRef and deadlineAt are required");
  if(cases.has(body.id))throw new Error("Case already exists");
  if(cases.size>=MAX_CASES){const error=new Error("Demo case limit reached");error.status=429;throw error;}
  const value=createCase({...body,defaultingMember:body.defaultingMember??"member:alpha",replacementMember:body.replacementMember??"member:beta"});
  cases.set(value.id,value);return value;
 }
 if(parts[0]!=="api"||parts[1]!=="cases"||!parts[2])throw new Error("Route not found");
 const value=caseOrThrow(parts[2]);
 if(req.method==="GET"&&parts[3]==="package"){
  const requestedVersion=url.searchParams.has("packageVersion")?Number(url.searchParams.get("packageVersion")):value.packageVersion+1;
  if(!Number.isSafeInteger(requestedVersion)||requestedVersion<1)throw new Error("packageVersion must be a positive safe integer");
  const requestedCaseId=url.searchParams.get("caseId")||value.id;
  const previewCase={...value,id:requestedCaseId};
  return{canonical:canonicalPackage(previewCase,requestedVersion),nextVersion:requestedVersion,proposedHash:packageCommitment(previewCase,requestedVersion),evidence:value.evidence,collateral:value.collateral};
 }
 if(req.method!=="POST")throw new Error("Method not allowed");
 if(parts[3]==="evidence")return addEvidence(value,body);
 if(parts[3]==="collateral")return addCollateral(value,body);
 if(parts[3]==="readiness")return{checks:runReadinessChecks(value)};
 if(parts[3]==="commit")return commitPackage(value,body.packageHash,body.actor??"member:alpha",body.now??new Date());
 if(parts[3]==="drill")return startDrill(value,body.actor??"member:beta",body.now??new Date());
 if(parts[3]==="approve")return approve(value,body.role,body.actor,body.packageVersion,body.packageHash,body.now??new Date());
 if(parts[3]==="complete")return completePorting(value,body.actor??"member:beta",body.now??new Date());
 if(parts[3]==="deadline")return evaluateDeadline(value,body.now??new Date());
 if(parts[3]==="exception")return raiseException(value,body.actor,body.code,body.now??new Date());
 throw new Error("Route not found");
}
function serveStatic(req,res){
 let pathname;
 try {
  pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
 } catch {
  return false;
 }
 const requested = pathname === "/" ? "index.html" : pathname.slice(1);
 const file = resolve(PUBLIC_DIR, requested);
 const relativePath = relative(PUBLIC_DIR, file);
 if (!relativePath || relativePath.startsWith("..") || isAbsolute(relativePath)) return false;
 if (!existsSync(file) || !statSync(file).isFile()) return false;
 const types={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8"};
 res.writeHead(200, {...securityHeaders(), "content-type":types[extname(file)]??"application/octet-stream"});
 createReadStream(file).pipe(res);
 return true;
}
const server = createServer(async(req,res)=>{
 if (!isAllowedBrowserOrigin(req)) return json(res,403,{error:"Origin not allowed"});
 if (req.method === "OPTIONS") {
  res.writeHead(405, {...securityHeaders(), "allow":"GET, POST"});
  return res.end();
 }
 if(req.method==="GET"&&new URL(req.url,"http://localhost").pathname==="/favicon.ico"){
  res.writeHead(204,securityHeaders());
  return res.end();
 }
 if(req.method==="GET"&&!new URL(req.url,"http://localhost").pathname.startsWith("/api/")){
  if (serveStatic(req,res)) return;
  return json(res,404,{error:"Not found"});
 }
 try {
  let body = {};
  if (req.method === "POST") {
   const contentType = String(req.headers["content-type"] ?? "").split(";")[0].trim().toLowerCase();
   if (contentType !== "application/json") return json(res,415,{error:"Content-Type must be application/json"});
   body = await readBody(req);
  }
  json(res,200,route(req,body));
 } catch(error) {
  json(res,error.status??400,{error:error.message});
 }
});
server.requestTimeout = 15_000;
server.headersTimeout = 10_000;
server.keepAliveTimeout = 5_000;
server.listen(PORT,HOST,()=>console.log(`PortaMargin local synthetic demo listening on http://${HOST}:${PORT}`));
