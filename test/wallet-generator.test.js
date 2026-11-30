import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, statSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { getAddress } from "ethers";
import { createTestWallets, writeWalletFiles } from "../scripts/generate-testnet-wallets.js";

test("generator creates three unique role wallets and secret files with restrictive permissions", () => {
  const dir = mkdtempSync(join(tmpdir(), "portamargin-wallet-test-"));
  try {
    const wallets = createTestWallets();
    assert.equal(wallets.length, 3);
    assert.deepEqual(wallets.map(w => w.role), ["defaultingMember", "replacementMember", "client"]);
    assert.equal(new Set(wallets.map(w => w.address.toLowerCase())).size, 3);
    wallets.forEach(wallet => assert.equal(wallet.address, getAddress(wallet.address)));

    const paths = writeWalletFiles(dir, wallets);
    for (const path of [paths.envPath, paths.jsonPath]) {
      assert.equal(statSync(path).mode & 0o777, 0o600);
    }
    const env = readFileSync(paths.envPath, "utf8");
    assert.match(env, /ARBITRUM_SEPOLIA_RPC_URL=/);
    assert.match(env, /DEPLOYER_PRIVATE_KEY=/);
    assert.match(env, /REPLACEMENT_MEMBER_ADDRESS=/);
    assert.match(env, /CLIENT_WALLET_ADDRESS=/);
    assert.match(env, /TEST_REPLACEMENT_PRIVATE_KEY=/);
    assert.match(env, /TEST_CLIENT_PRIVATE_KEY=/);
    assert.ok(wallets.every(w => env.includes(w.privateKey)));
    assert.deepEqual(JSON.parse(readFileSync(paths.jsonPath, "utf8")).wallets.map(w => w.address), wallets.map(w => w.address));
    assert.throws(() => writeWalletFiles(dir, createTestWallets()), /already exist/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
