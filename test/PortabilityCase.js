import { expect } from "chai";
import hre from "hardhat";
const { ethers } = hre;

describe("PortabilityCase", function () {
  async function fixture() {
    const [defaulting, replacement, client, outsider] = await ethers.getSigners();
    const now = (await ethers.provider.getBlock("latest")).timestamp;
    const Factory = await ethers.getContractFactory("PortabilityCase");
    const contract = await Factory.deploy(ethers.id("PORTAMARGIN-DEMO-001"), defaulting.address, replacement.address, client.address, now + 900);
    return { contract, defaulting, replacement, client, outsider };
  }
  async function commit(ctx, hash = ethers.id("package-v1")) { await ctx.contract.connect(ctx.defaulting).commitPackage(hash); return hash; }
  async function approveAll(ctx, hash) {
    await ctx.contract.connect(ctx.defaulting).approvePackage(hash, 1);
    await ctx.contract.connect(ctx.replacement).approvePackage(hash, 1);
    await ctx.contract.connect(ctx.client).approvePackage(hash, 1);
  }
  it("requires each participant's own wallet and all approvals before starting", async function () {
    const ctx = await fixture(), hash = await commit(ctx);
    await ctx.contract.connect(ctx.replacement).approvePackage(hash, 1);
    expect(await ctx.contract.approvals(1)).to.equal(true);
    await expect(ctx.contract.connect(ctx.replacement).startDrill()).to.be.revertedWithCustomError(ctx.contract, "MissingApproval");
    await approveAll(ctx, hash);
    await ctx.contract.connect(ctx.replacement).startDrill();
    await ctx.contract.connect(ctx.replacement).completePorting(hash, 1);
    expect((await ctx.contract.getCase()).state).to.equal(3n);
  });
  it("rejects stale approvals and duplicate package commitments", async function () {
    const ctx = await fixture(), first = await commit(ctx);
    await approveAll(ctx, first);
    await ctx.contract.connect(ctx.defaulting).raiseException(ethers.id("RESET"));
    const second = ethers.id("package-v2");
    await ctx.contract.connect(ctx.defaulting).commitPackage(second);
    expect(await ctx.contract.approvals(0)).to.equal(false);
    expect(await ctx.contract.approvals(1)).to.equal(false);
    expect(await ctx.contract.approvals(2)).to.equal(false);
    await ctx.contract.connect(ctx.defaulting).raiseException(ethers.id("RESET_AGAIN"));
    await expect(ctx.contract.connect(ctx.defaulting).commitPackage(first)).to.be.revertedWithCustomError(ctx.contract, "DuplicateCommitment");
  });
  it("rejects unknown users, stale approval tuples and terminal transitions", async function () {
    const ctx = await fixture(), hash = await commit(ctx);
    await expect(ctx.contract.connect(ctx.outsider).approvePackage(hash, 1)).to.be.revertedWithCustomError(ctx.contract, "Unauthorized");
    await expect(ctx.contract.connect(ctx.client).approvePackage(hash, 2)).to.be.revertedWithCustomError(ctx.contract, "StalePackage");
    await approveAll(ctx, hash);
    await ctx.contract.connect(ctx.replacement).startDrill();
    await ctx.contract.connect(ctx.replacement).completePorting(hash, 1);
    await expect(ctx.contract.connect(ctx.client).raiseException(ethers.id("AFTER"))).to.be.revertedWithCustomError(ctx.contract, "InvalidState");
  });
  it("treats deadline equality as breach and blocks completion at the boundary", async function () {
    const ctx = await fixture(), hash = await commit(ctx);
    await approveAll(ctx, hash); await ctx.contract.connect(ctx.replacement).startDrill();
    const c = await ctx.contract.getCase();
    await ethers.provider.send("evm_setNextBlockTimestamp", [Number(c.deadline)]);
    await expect(ctx.contract.connect(ctx.replacement).completePorting(hash, 1)).to.be.revertedWithCustomError(ctx.contract, "DeadlinePassed");
    await ctx.contract.evaluateDeadline();
    expect((await ctx.contract.getCase()).state).to.equal(5n);
  });
  it("rejects repeated exceptions while already in EXCEPTION", async function () {
    const ctx = await fixture();
    await ctx.contract.connect(ctx.defaulting).raiseException(ethers.id("FIRST"));
    await expect(ctx.contract.connect(ctx.client).raiseException(ethers.id("SECOND")))
      .to.be.revertedWithCustomError(ctx.contract, "InvalidState");
    expect((await ctx.contract.getCase()).state).to.equal(4n);
  });
  it("prevents unauthorized state transitions", async function () {
    const ctx = await fixture();
    await expect(ctx.contract.connect(ctx.outsider).raiseException(ethers.id("X"))).to.be.revertedWithCustomError(ctx.contract, "Unauthorized");
    await expect(ctx.contract.connect(ctx.outsider).commitPackage(ethers.id("x"))).to.be.revertedWithCustomError(ctx.contract, "Unauthorized");
  });
});
