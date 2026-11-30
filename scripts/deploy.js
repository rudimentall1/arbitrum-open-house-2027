import hre from "hardhat";

const networkName=hre.network.name;
if(!["arbitrumSepolia","localhost","hardhat"].includes(networkName))throw new Error(`Unsupported deployment network: ${networkName}`);
if(networkName==="arbitrumSepolia"&&(!process.env.ARBITRUM_SEPOLIA_RPC_URL||!process.env.DEPLOYER_PRIVATE_KEY))throw new Error("Arbitrum Sepolia deployment requires ARBITRUM_SEPOLIA_RPC_URL and DEPLOYER_PRIVATE_KEY");
const signers=await hre.ethers.getSigners(),deployer=signers[0];
if(!deployer)throw new Error("Deployer signer required");
const replacementAddress=process.env.REPLACEMENT_MEMBER_ADDRESS??(networkName==="arbitrumSepolia"?"":signers[1]?.address);
const clientAddress=process.env.CLIENT_WALLET_ADDRESS??(networkName==="arbitrumSepolia"?"":signers[2]?.address);
if(!replacementAddress||!clientAddress)throw new Error("Provide distinct replacement/client wallet addresses for Sepolia, or use Hardhat local signers");
const defaultingAddress = process.env.DEFAULTING_MEMBER_ADDRESS
  ? hre.ethers.getAddress(process.env.DEFAULTING_MEMBER_ADDRESS)
  : deployer.address;
if (networkName === "arbitrumSepolia" && deployer.address.toLowerCase() !== defaultingAddress.toLowerCase()) {
  throw new Error("DEPLOYER_PRIVATE_KEY does not match DEFAULTING_MEMBER_ADDRESS");
}
const participants = [
  defaultingAddress,
  hre.ethers.getAddress(replacementAddress),
  hre.ethers.getAddress(clientAddress)
];
if(new Set(participants.map(x=>x.toLowerCase())).size!==3)throw new Error("Three distinct participant addresses required");
const net=await hre.ethers.provider.getNetwork();
if(networkName==="arbitrumSepolia"&&net.chainId!==421614n)throw new Error(`Wrong chain id ${net.chainId}; expected 421614`);
const latest=await hre.ethers.provider.getBlock("latest"),deadline=BigInt(latest.timestamp)+86400n,caseId=hre.ethers.id(process.env.CASE_ID??"PORTAMARGIN-SYNTHETIC-DEMO-001");
const Factory=await hre.ethers.getContractFactory("PortabilityCase"),contract=await Factory.deploy(caseId,...participants,deadline);
await contract.waitForDeployment();const deployTx=contract.deploymentTransaction(),receipt=await deployTx.wait(),address=await contract.getAddress();
const caseState=await contract.getCase();
if(caseState.defaultingMember.toLowerCase()!==participants[0].toLowerCase()||caseState.replacementMember.toLowerCase()!==participants[1].toLowerCase()||caseState.client.toLowerCase()!==participants[2].toLowerCase())throw new Error("Post-deployment participant verification failed");
console.log(JSON.stringify({network:networkName,chainId:net.chainId.toString(),address,caseId,deadline:deadline.toString(),participants,deploymentTx:deployTx.hash,blockNumber:receipt.blockNumber,explorer:`https://sepolia.arbiscan.io/address/${address}`},null,2));
