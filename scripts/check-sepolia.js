import hre from "hardhat";
import { Wallet, formatEther, getAddress } from "ethers";

if (hre.network.name !== "arbitrumSepolia") throw new Error("This verification script is restricted to Arbitrum Sepolia");
if (!process.env.ARBITRUM_SEPOLIA_RPC_URL) throw new Error("Set ARBITRUM_SEPOLIA_RPC_URL to a trusted Arbitrum Sepolia RPC");

const provider = hre.ethers.provider;
const net = await provider.getNetwork();
if (net.chainId !== 421614n) throw new Error(`Connected chain ${net.chainId}; expected 421614`);

const latest = await provider.getBlock("latest");
if (!latest) throw new Error("RPC returned no latest block");
const feeData = await provider.getFeeData();
const now = Math.floor(Date.now() / 1000);
const participants = [];
if (process.env.DEFAULTING_MEMBER_ADDRESS) {
  participants.push({ role: "defaultingMember", address: getAddress(process.env.DEFAULTING_MEMBER_ADDRESS) });
} else if (process.env.DEPLOYER_PRIVATE_KEY) {
  participants.push({ role: "defaultingMember", address: new Wallet(process.env.DEPLOYER_PRIVATE_KEY).address });
}
if (process.env.REPLACEMENT_MEMBER_ADDRESS) participants.push({ role: "replacementMember", address: getAddress(process.env.REPLACEMENT_MEMBER_ADDRESS) });
if (process.env.CLIENT_WALLET_ADDRESS) participants.push({ role: "client", address: getAddress(process.env.CLIENT_WALLET_ADDRESS) });
if (participants.length === 3 && new Set(participants.map(p => p.address.toLowerCase())).size !== 3) throw new Error("Configured participant addresses must be distinct");
const balances = await Promise.all(participants.map(async p => ({ role: p.role, address: p.address, balanceETH: formatEther(await provider.getBalance(p.address)) })));
console.log(JSON.stringify({
  network: hre.network.name,
  chainId: net.chainId.toString(),
  latestBlock: latest.number,
  latestBlockTimestamp: latest.timestamp,
  latestBlockAgeSeconds: Math.max(0, now - latest.timestamp),
  gasPriceWei: feeData.gasPrice?.toString() ?? null,
  participants: balances.length === 3 ? balances : { configured: balances, note: "Set all three participant env values to check balances." },
  readOnly: true
}, null, 2));
