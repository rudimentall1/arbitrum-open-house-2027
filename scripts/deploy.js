import hre from "hardhat";

if (hre.network.name !== "arbitrumSepolia" && hre.network.name !== "localhost" && hre.network.name !== "hardhat") {
  throw new Error(`Unsupported deployment network: ${hre.network.name}`);
}
if (hre.network.name === "arbitrumSepolia" && (!process.env.ARBITRUM_SEPOLIA_RPC_URL || !process.env.DEPLOYER_PRIVATE_KEY)) {
  throw new Error("Arbitrum Sepolia deployment requires ARBITRUM_SEPOLIA_RPC_URL and DEPLOYER_PRIVATE_KEY");
}
const [deployer, replacement, client] = await hre.ethers.getSigners();
if (!deployer || !replacement || !client) throw new Error("Three distinct test wallets are required for demo deployment");
const addresses = [deployer.address, replacement.address, client.address].map((x) => x.toLowerCase());
if (new Set(addresses).size !== 3) throw new Error("Deployment requires three distinct participant wallet addresses");
const latest = await hre.ethers.provider.getBlock("latest");
const deadline = BigInt(latest.timestamp) + 86400n;
const caseId = hre.ethers.id(process.env.CASE_ID ?? "PORTAMARGIN-SYNTHETIC-DEMO-001");
const Factory = await hre.ethers.getContractFactory("PortabilityCase");
const contract = await Factory.deploy(caseId, deployer.address, replacement.address, client.address, deadline);
await contract.waitForDeployment();
const deploymentTx = contract.deploymentTransaction();
const receipt = await deploymentTx.wait();
const network = await hre.ethers.provider.getNetwork();
if (hre.network.name === "arbitrumSepolia" && network.chainId !== 421614n) throw new Error(`Wrong chain ID ${network.chainId}; expected 421614`);
console.log(JSON.stringify({ network: hre.network.name, chainId: network.chainId.toString(), address: await contract.getAddress(), caseId, deadline: deadline.toString(), participants: addresses, deploymentTx: deploymentTx.hash, blockNumber: receipt.blockNumber, explorer: `https://sepolia.arbiscan.io/address/${await contract.getAddress()}` }, null, 2));
