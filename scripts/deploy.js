import hre from "hardhat";

const [deployer, replacement, client] = await hre.ethers.getSigners();
const latest = await hre.ethers.provider.getBlock("latest");
const deadline = BigInt(latest.timestamp) + 900n;
const caseId = hre.ethers.id(process.env.CASE_ID ?? "PORTAMARGIN-DEMO-001");
const Factory = await hre.ethers.getContractFactory("PortabilityCase");
const contract = await Factory.deploy(caseId, deployer.address, replacement.address, client.address, deadline);
await contract.waitForDeployment();
console.log(JSON.stringify({ network: hre.network.name, address: await contract.getAddress(), caseId, deadline: deadline.toString() }, null, 2));
