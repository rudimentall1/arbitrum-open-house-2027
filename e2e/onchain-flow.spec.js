import { test, expect } from "@playwright/test";

const CONTRACT_ADDRESS = "0x579398Cc1CadCc76669646Bb22800B53ac30274B";
const CASE_ID = "0x182373e1863f053ae262765431940969e232ff79d2dd7cd975c2a47a54a2956b";
const FAKE_HASH = "0xabababababababababababababababababababababababababababababababab";
const accounts = [
  "0x1429906b663608DB6aDeAb8F975B47aFbbe8c68C",
  "0xc55ae4780895d945542143568b4B27c2aCE087EE",
  "0x6D28E1396A158a2F0A7E36F0A32d9488Ac37DB81",
  "0x4444444444444444444444444444444444444444"
];

const browserEthersMock = [
  "const chain = window.__portaMarginMock;",
  "export class BrowserProvider {",
  " constructor(injected) { this.injected = injected; }",
  " async send(method, params) { return this.injected.request({ method, params }); }",
  " async getNetwork() { return { chainId: BigInt(await this.injected.request({ method: 'eth_chainId' })) }; }",
  " async getSigner() { const injected=this.injected; return { getAddress: async () => (await injected.request({ method: 'eth_accounts' }))[0] }; }",
  "}",
  "export class Contract {",
  " constructor(address, abi, signer) { this.address=address; this.signer=signer; this.filters={}; for(const name of ['PackageCommitted','ParticipantApproved','StateTransition','ExceptionRaised','DeadlineEvaluated']) this.filters[name]=()=>({eventName:name}); }",
  " async getAddress(){return this.address;}",
  " async caseId(){return chain.caseId;}",
  " async getCase(){return {state:chain.state,packageHash:chain.packageHash,packageVersion:chain.packageVersion,deadline:chain.deadline,defaultingMember:chain.accounts[0],replacementMember:chain.accounts[1],client:chain.accounts[2]};}",
  " async roleOf(address){return chain.accounts.findIndex(a=>a.toLowerCase()===address.toLowerCase());}",
  " async approvals(role){return chain.approvals[Number(role)];}",
  " async queryFilter(filter){return chain.events.filter(event=>event.eventName===filter.eventName);}",
  " commitPackage(hash){return pending(async()=>{if(chain.state!==0||(await this.signer.getAddress()).toLowerCase()!==chain.accounts[0].toLowerCase())throw Error('Unauthorized');chain.state=1;chain.packageHash=hash;chain.packageVersion=1;emit('PackageCommitted',await this.signer.getAddress());});}",
  " approvePackage(hash,version){return pending(async()=>{const role=await this.roleOf(await this.signer.getAddress());if(role<0||chain.state!==1||hash!==chain.packageHash||Number(version)!==chain.packageVersion)throw Error('Unauthorized/StalePackage');chain.approvals[role]=true;emit('ParticipantApproved',await this.signer.getAddress());});}",
  " startDrill(){return pending(async()=>{if(chain.state!==1||!chain.approvals.every(Boolean)||(await this.roleOf(await this.signer.getAddress()))!==1)throw Error('MissingApproval/Unauthorized');chain.state=2;emit('StateTransition',await this.signer.getAddress());});}",
  " completePorting(hash,version){return pending(async()=>{if(chain.state!==2||!chain.approvals.every(Boolean)||hash!==chain.packageHash||Number(version)!==chain.packageVersion||(await this.roleOf(await this.signer.getAddress()))!==1)throw Error('InvalidState/Unauthorized');chain.state=3;emit('StateTransition',await this.signer.getAddress());});}",
  " evaluateDeadline(){return pending(async()=>{chain.state=5;emit('DeadlineEvaluated',await this.signer.getAddress());});}",
  " raiseException(code){return pending(async()=>{chain.state=4;emit('ExceptionRaised',await this.signer.getAddress());});}",
  "}",
  "function pending(action){return {hash:'0x'+String(++chain.txCounter).padStart(64,'0'),wait:async()=>{await action();return {status:1,blockNumber:++chain.blockNumber};}};}",
  "function emit(eventName,actor){chain.events.unshift({eventName,blockNumber:++chain.blockNumber,transactionHash:'0x'+String(chain.txCounter).padStart(64,'0'),args:{actor}});}",
  "export const keccak256=()=> '0xabababababababababababababababababababababababababababababababab';",
  "export const toUtf8Bytes=value=>value;",
  "export const getAddress=value=>value;"
].join('\n');

test('mock participant wallets execute UI commit, approvals and drill lifecycle', async ({ page }) => {
  const pageErrors=[];
  const consoleErrors=[];
  const failedResponses=[];
  page.on('pageerror',error=>pageErrors.push(error.message));
  page.on('console',message=>{if(message.type()==='error')consoleErrors.push(message.text());});
  page.on('response',response=>{if(response.status()>=400)failedResponses.push(response.status()+' '+response.url());});

  await page.addInitScript(({accounts,caseId,contractAddress})=>{
    window.__portaMarginMock={accounts,caseId,contractAddress,currentIndex:0,state:0,packageHash:'0x'+'00'.repeat(32),packageVersion:0,deadline:Math.floor(Date.now()/1000)+3600,approvals:[false,false,false],events:[],blockNumber:1,txCounter:0};
    window.ethereum={
      request:async({method})=>{
        if(method==='eth_chainId')return '0x66eee';
        if(method==='eth_accounts'||method==='eth_requestAccounts')return [accounts[window.__portaMarginMock.currentIndex]];
        if(method==='wallet_switchEthereumChain')return null;
        throw new Error('Unsupported mock wallet request '+method);
      },
      on(){},removeListener(){},
      setAccount(index){window.__portaMarginMock.currentIndex=index;}
    };
  },{accounts,caseId:CASE_ID,contractAddress:CONTRACT_ADDRESS});

  await page.route('https://cdn.jsdelivr.net/npm/ethers@6.13.5/+esm',route=>route.fulfill({status:200,contentType:'text/javascript',body:browserEthersMock}));
  await page.route('**/api/package/preview',async route=>{
    const response=await route.fetch();
    const data=await response.json();
    data.proposedHash=FAKE_HASH;
    await route.fulfill({response,body:JSON.stringify(data)});
  });

  await page.goto('/');
  await expect(page.locator('#state')).toHaveText('DRAFT');
  await page.locator('#contractAddress').fill(CONTRACT_ADDRESS);
  await page.locator('#connect').click();
  await expect(page.locator('#notice')).toContainText('Wallet connected');
  await page.locator('#enable').click();
  await expect(page.locator('#mode')).toHaveText('ONCHAIN · ARBITRUM SEPOLIA');
  await expect(page.locator('#identity')).toContainText('DEFAULTING_MEMBER');
  await expect(page.locator('#commit')).toBeEnabled();

  await page.locator('#commit').click();
  await expect(page.locator('#state')).toHaveText('COMMITTED');
  await expect(page.locator('#tx')).toContainText('CONFIRMED');
  await expect(page.locator('[data-role="defaultingMember"]')).toBeEnabled();
  await page.locator('[data-role="defaultingMember"]').click();
  await expect(page.locator('#approvals')).toContainText('APPROVED');

  await page.evaluate(()=>window.ethereum.setAccount(1));
  await page.locator('#connect').click();
  await expect(page.locator('#identity')).toContainText('REPLACEMENT_MEMBER');
  await page.locator('[data-role="replacementMember"]').click();

  await page.evaluate(()=>window.ethereum.setAccount(2));
  await page.locator('#connect').click();
  await expect(page.locator('#identity')).toContainText('CLIENT');
  await page.locator('[data-role="client"]').click();

  await page.evaluate(()=>window.ethereum.setAccount(1));
  await page.locator('#connect').click();
  await expect(page.locator('#drill')).toBeEnabled();
  await page.locator('#drill').click();
  await expect(page.locator('#state')).toHaveText('PORTING_WINDOW_OPEN');
  await expect(page.locator('#complete')).toBeEnabled();
  await page.locator('#complete').click();
  await expect(page.locator('#state')).toHaveText('PORTING_COMPLETED');

  await page.evaluate(()=>window.ethereum.setAccount(3));
  await page.locator('#connect').click();
  await expect(page.locator('#identity')).toContainText('not a participant');
  await expect(page.locator('[data-role="client"]')).toBeDisabled();

  expect(failedResponses).toEqual([]);
  expect(pageErrors).toEqual([]);
  expect(consoleErrors).toEqual([]);
});


test('onchain controls block non-authorized roles before transaction attempts', async ({ page }) => {
  const roleAccounts = [
    "0x1429906b663608DB6aDeAb8F975B47aFbbe8c68C",
    "0xc55ae4780895d945542143568b4B27c2aCE087EE",
    "0x6D28E1396A158a2F0A7E36F0A32d9488Ac37DB81",
    "0x4444444444444444444444444444444444444444"
  ];
  await page.addInitScript(({accounts,caseId,contractAddress}) => {
    window.__pmNegative={accounts,caseId,contractAddress,index:3,state:0,hash:'0x'+'00'.repeat(32),version:0,deadline:Math.floor(Date.now()/1000)+3600,approvals:[false,false,false],events:[]};
    window.ethereum={
      request:async({method})=>{
        if(method==='eth_chainId')return '0x66eee';
        if(method==='eth_accounts'||method==='eth_requestAccounts')return [accounts[window.__pmNegative.index]];
        if(method==='wallet_switchEthereumChain')return null;
        throw Error('Unsupported request '+method);
      },on(){},removeListener(){},setAccount(i){window.__pmNegative.index=i}
    };
  },{accounts:roleAccounts,caseId:CASE_ID,contractAddress:CONTRACT_ADDRESS});
  const stub=[
    'const s=window.__pmNegative;',
    'export class BrowserProvider {constructor(e){this.e=e} async send(m,p){return this.e.request({method:m,params:p})} async getNetwork(){return {chainId:BigInt(await this.e.request({method:"eth_chainId"}))}} async getSigner(){const e=this.e;return {getAddress:async()=>(await e.request({method:"eth_accounts"}))[0]}}}',
    'export class Contract {constructor(a,abi,signer){this.address=a;this.signer=signer;this.filters={};for(const n of ["PackageCommitted","ParticipantApproved","StateTransition","ExceptionRaised","DeadlineEvaluated"])this.filters[n]=()=>({eventName:n})}async getAddress(){return this.address}async caseId(){return s.caseId}async getCase(){return {state:s.state,packageHash:s.hash,packageVersion:s.version,deadline:s.deadline,defaultingMember:s.accounts[0],replacementMember:s.accounts[1],client:s.accounts[2]}}async roleOf(a){return s.accounts.findIndex(x=>x.toLowerCase()===a.toLowerCase())}async approvals(r){return s.approvals[Number(r)]}async queryFilter(f){return []}}',
    'export const keccak256=()=> "0x"+"ab".repeat(32);export const toUtf8Bytes=v=>v;export const getAddress=v=>v;'
  ].join('\n');
  await page.route('https://cdn.jsdelivr.net/npm/ethers@6.13.5/+esm',route=>route.fulfill({status:200,contentType:'text/javascript',body:stub}));
  await page.goto('/');
  await page.locator('#contractAddress').fill(CONTRACT_ADDRESS);
  await page.locator('#connect').click();
  await page.locator('#enable').click();
  await expect(page.locator('#mode')).toHaveText('ONCHAIN · ARBITRUM SEPOLIA');
  await expect(page.locator('#identity')).toContainText('not a participant');
  await expect(page.locator('#commit')).toBeDisabled();
  await page.evaluate(()=>window.ethereum.setAccount(0));
  await page.locator('#connect').click();
  await expect(page.locator('#identity')).toContainText('DEFAULTING_MEMBER');
  await expect(page.locator('#commit')).toBeEnabled();
  await expect(page.locator('#drill')).toBeDisabled();

  await page.evaluate(()=>window.ethereum.setAccount(1));
  await page.locator('#connect').click();
  await expect(page.locator('#identity')).toContainText('REPLACEMENT_MEMBER');
  await expect(page.locator('#commit')).toBeDisabled();
  await expect(page.locator('#drill')).toBeDisabled();

  await page.evaluate(()=>{window.__pmNegative.state=1;window.__pmNegative.approvals=[true,true,true];});
  await page.locator('#connect').click();
  await expect(page.locator('#drill')).toBeEnabled();
  await expect(page.locator('#complete')).toBeDisabled();

  await page.evaluate(()=>window.ethereum.setAccount(3));
  await page.locator('#connect').click();
  await expect(page.locator('#drill')).toBeDisabled();
  await expect(page.locator('#complete')).toBeDisabled();
  await expect(page.locator('#exception')).toBeDisabled();
});
