import { expect } from "chai";
import { ethers } from "hardhat";

describe("PortabilityCase", function () {
  async function fixture() {
    const [defaulting, replacement, client, outsider] = await ethers.getSigners();
    const now = (await ethers.provider.getBlock("latest")).timestamp;
    const Factory = await ethers.getContractFactory("PortabilityCase");
    const contract = await Factory.deploy(ethers.id("PORTAMARGIN-DEMO-001"), defaulting.address, replacement.address, client.address, now + 900);
    return { contract, defaulting, replacement, client, outsider };
  }

  async function commitAndStart() {
    const ctx = await fixture();
    const hash = ethers.id("package-v1");
    await ctx.contract.connect(ctx.defaulting).commitPackage(hash);
    await ctx.contract.connect(ctx.replacement).startDrill();
    return { ...ctx, hash };
  }

  it("completes the successful portability path", async function () {
    const { contract, defaulting, replacement, client, hash } = await commitAndStart();
    await contract.connect(defaulting).approvePackage(hash, 1);
    await contract.connect(replacement).approvePackage(hash, 1);
    await contract.connect(client).approvePackage(hash, 1);
    await contract.connect(replacement).completePorting(hash, 1);
    expect((await contract.getCase()).state).to.equal(3n);
  });

  it("rejects unauthorized approval and stale package approval", async function () {
    const { contract, outsider, hash } = await commitAndStart();
    await expect(contract.connect(outsider).approvePackage(hash, 1)).to.be.revertedWithCustomError(contract, "Unauthorized");
    await expect(contract.connect(outsider).approvePackage(ethers.id("wrong"), 1)).to.be.revertedWithCustomError(contract, "Unauthorized");
  });

  it("rejects duplicate commitments", async function () {
    const { contract, defaulting, hash } = await commitAndStart();
    await expect(contract.connect(defaulting).commitPackage(hash)).to.be.revertedWithCustomError(contract, "DuplicateCommitment");
  });

  it("blocks completion without every approval", async function () {
    const { contract, replacement, hash } = await commitAndStart();
    await expect(contract.connect(replacement).completePorting(hash, 1)).to.be.revertedWithCustomError(contract, "MissingApproval");
  });
});
