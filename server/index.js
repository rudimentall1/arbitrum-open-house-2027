import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { addCollateral, addEvidence, approve, canonicalPackage, commitPackage, completePorting, createCase, evaluateDeadline, packageCommitment, raiseException, runReadinessChecks, startDrill } from "../src/domain.js";

const PORT = Number(process.env.PORT ?? 3000);
const HOST = "127.0.0.1";
const PUBLIC_DIR = resolve(fileURLToPath(new URL("../public", import.meta.url)));
const cases = new Map();
const json = (res, status, payload) => { res.writeHead(status, { "content-type": "application/json; charset=utf-8", "x-content-type-options": "nosniff" }); res.end(JSON.stringify(payload)); };
function readBody(req) {
 return new Promise((resolveBody, reject) => {
  let body = "";
  req.on("data", (chunk) => { body += chunk; if (body.length > 100_000) { reject(new Error("Request body too large")); req.destroy(); } });
  req.on("end", () => { try { resolveBody(body ? JSON.parse(body) : {}); } catch { reject(new Error("Invalid JSON")); } });
  req.on("error", reject);
 });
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
 const requested=req.url==="/"?"index.html":req.url.slice(1),file=resolve(join(PUBLIC_DIR,requested));
 if(!file.startsWith(`${PUBLIC_DIR}/`)||!existsSync(file)||!statSync(file).isFile())return false;
 const types={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8"};
 res.writeHead(200,{"content-type":types[extname(file)]??"application/octet-stream","x-content-type-options":"nosniff"});createReadStream(file).pipe(res);return true;
}
createServer(async(req,res)=>{
 if(req.method==="OPTIONS"){res.writeHead(204);return res.end();}
 if(req.method==="GET"&&req.url==="/favicon.ico"){res.writeHead(204);return res.end();}
 if(req.method==="GET"&&!req.url.startsWith("/api/")&&serveStatic(req,res))return;
 try{const body=req.method==="POST"?await readBody(req):{};json(res,200,route(req,body));}
 catch(error){json(res,error.status??400,{error:error.message});}
}).listen(PORT,HOST,()=>console.log(`PortaMargin local synthetic demo listening on http://${HOST}:${PORT}`));
