import "@nomicfoundation/hardhat-toolbox";

const networks = { hardhat: {}, localhost: { url: "http://127.0.0.1:8545" } };
if (process.env.ARBITRUM_SEPOLIA_RPC_URL && process.env.DEPLOYER_PRIVATE_KEY) {
  networks.arbitrumSepolia = { url: process.env.ARBITRUM_SEPOLIA_RPC_URL, accounts: [process.env.DEPLOYER_PRIVATE_KEY], chainId: 421614 };
}

export default { solidity: "0.8.24", networks, mocha: { timeout: 120000 } };
