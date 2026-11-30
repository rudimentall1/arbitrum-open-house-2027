import { Wallet, getAddress } from "ethers";
import { existsSync, mkdirSync, chmodSync, writeFileSync, renameSync, rmSync } from "node:fs";
import { mkdtempSync } from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { pathToFileURL } from "node:url";

const roles = ["defaultingMember", "replacementMember", "client"];
const envFilename = ".env.testnet";
const jsonFilename = ".portamargin-test-wallets.json";
const rpc = "https://sepolia-rollup.arbitrum.io/rpc";

export function createTestWallets() {
  return roles.map(role => {
    const wallet = Wallet.createRandom();
    return { role, address: getAddress(wallet.address), privateKey: wallet.privateKey };
  });
}

function validateWallets(wallets) {
  if (!Array.isArray(wallets) || wallets.length !== roles.length) throw new Error("Exactly three role wallets are required");
  if (wallets.some((wallet, i) => wallet.role !== roles[i])) throw new Error("Wallet role order must be defaultingMember, replacementMember, client");
  const addresses = wallets.map(wallet => getAddress(wallet.address));
  if (new Set(addresses.map(address => address.toLowerCase())).size !== 3) throw new Error("Three distinct addresses required");
  wallets.forEach(wallet => {
    if (!/^0x[0-9a-fA-F]{64}$/.test(wallet.privateKey)) throw new Error("Invalid private key format");
  });
}

export function renderEnvironment(wallets) {
  validateWallets(wallets);
  const [deployer, replacement, client] = wallets;
  return [
    `export ARBITRUM_SEPOLIA_RPC_URL='${rpc}'`,
    `export DEPLOYER_PRIVATE_KEY='${deployer.privateKey}'`,
    `export REPLACEMENT_MEMBER_ADDRESS='${replacement.address}'`,
    `export CLIENT_WALLET_ADDRESS='${client.address}'`,
    `export TEST_REPLACEMENT_PRIVATE_KEY='${replacement.privateKey}'`,
    `export TEST_CLIENT_PRIVATE_KEY='${client.privateKey}'`,
    ""
  ].join("\\n");
}

export function writeWalletFiles(directory, wallets, { force = false } = {}) {
  validateWallets(wallets);
  mkdirSync(directory, { recursive: true });
  const envPath = join(directory, envFilename);
  const jsonPath = join(directory, jsonFilename);
  if (!force && (existsSync(envPath) || existsSync(jsonPath))) throw new Error("Test-wallet files already exist; use --force only if you intend to replace them");
  const tempDir = mkdtempSync(join(tmpdir(), "portamargin-wallets-"));
  try {
    const envTemp = join(tempDir, envFilename);
    const jsonTemp = join(tempDir, jsonFilename);
    const json = JSON.stringify({ generatedAt: new Date().toISOString(), network: "arbitrum-sepolia", wallets }, null, 2) + "\\n";
    writeFileSync(envTemp, renderEnvironment(wallets), { mode: 0o600 });
    writeFileSync(jsonTemp, json, { mode: 0o600 });
    if (force) {
      for (const path of [envPath, jsonPath]) if (existsSync(path)) rmSync(path);
    }
    renameSync(envTemp, envPath);
    renameSync(jsonTemp, jsonPath);
    chmodSync(envPath, 0o600);
    chmodSync(jsonPath, 0o600);
    return { envPath, jsonPath };
  } finally {
    rmSync(tempDir, { recursive: true, force: true });
  }
}

function main() {
  const wallets = createTestWallets();
  const paths = writeWalletFiles(process.cwd(), wallets, { force: process.argv.includes("--force") });
  console.log("Generated three fresh Arbitrum Sepolia test wallets:");
  for (const wallet of wallets) console.log(`  ${wallet.role}: ${wallet.address}`);
  console.log(`Secret files written with mode 0600: ${paths.envPath} and ${paths.jsonPath}`);
  console.log("Load deploy settings with: source .env.testnet");
  console.log("Fund all three test wallets with Arbitrum Sepolia ETH before deploying/approving.");
  console.log("Do not commit, upload, or reuse these test-only keys.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) main();
