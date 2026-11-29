import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { parse } from "node:util";
const html=readFileSync(resolve("public/index.html"),"utf8");
const required=["BrowserProvider","ONCHAIN","SYNTHETIC","await tx.wait()","Arbitrum Sepolia","canonical","packageVersion","approvePackage","roleOf","registered","PENDING","CONFIRMED","FAILED","switchEthereumChain"];
const missing=required.filter(token=>!html.toLowerCase().includes(token.toLowerCase()));
if(missing.length){console.error(`Frontend source validation failed; missing: ${missing.join(", ")}`);process.exit(1)}
const scripts=[...html.matchAll(/<script type="module">([\s\S]*?)<\/script>/g)].map(m=>m[1]);
if(!scripts.length){console.error("No module script found");process.exit(1)}
for(const [i,script] of scripts.entries()){
  try { new Function(script.replace(/^import[^\n]*\n/gm, "").replace(/\bawait\b/g, "void")); }
  catch(error){if(error instanceof SyntaxError){console.error(`Frontend module ${i+1} syntax error: ${error.message}`);process.exit(1)}}
}
console.log("Frontend content checks passed (runtime browser/wallet execution not covered)");
