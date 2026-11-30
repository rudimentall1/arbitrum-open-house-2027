import hre from "hardhat";
if(hre.network.name!=="arbitrumSepolia")throw new Error("This verification script is restricted to Arbitrum Sepolia");
if(!process.env.ARBITRUM_SEPOLIA_RPC_URL)throw new Error("Set ARBITRUM_SEPOLIA_RPC_URL to a trusted Arbitrum Sepolia RPC");
const net=await hre.ethers.provider.getNetwork();if(net.chainId!==421614n)throw new Error(`Connected chain ${net.chainId}; expected 421614`);
const block=await hre.ethers.provider.getBlock("latest");
console.log(JSON.stringify({network:hre.network.name,chainId:net.chainId.toString(),blockNumber:block.number,blockTimestamp:block.timestamp,readOnly:true},null,2));
