import { readFileSync } from "node:fs";
import { resolve } from "node:path";
const html=readFileSync(resolve("public/index.html"),"utf8");
const required=["BrowserProvider","ONCHAIN","SYNTHETIC","await pending.wait()","Arbitrum Sepolia","canonical","packageVersion","approvePackage","roleOf","PENDING","CONFIRMED","FAILED","switchEthereumChain","/package","preview.canonical","preview.proposedHash","Next package preview","not committed","modeHelp","Switch to synthetic demo",'href="/package-diff.html"','href="/verifier.html"','href="/demo.html"'];
const missing=required.filter(x=>!html.toLowerCase().includes(x.toLowerCase()));
if(missing.length){console.error(`Frontend static checks failed: ${missing.join(", ")}`);process.exit(1)}
if(/digest\s*\(\s*`[^`]*Date\.now/.test(html)){console.error("A timestamp-derived digest is not allowed");process.exit(1)}
const guided=readFileSync(resolve("public/demo.html"),"utf8");
const diff=readFileSync(resolve("public/package-diff.html"),"utf8");
for(const [name,source] of [["demo.html",guided],["package-diff.html",diff]]){
  if(!source.includes("from'./canonical.js'")&&!source.includes('from "./canonical.js"')){console.error(`${name} must import the shared canonical commitment module (public/canonical.js)`);process.exit(1)}
  if(source.includes("canonical=x=>JSON.stringify(x)")){console.error(`${name} must not hash raw JSON.stringify output; use canonicalPackagePayload`);process.exit(1)}
}
console.log("Frontend source workflow assertions passed; no browser runtime executed.");
