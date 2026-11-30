import { expect } from "chai";
import hre from "hardhat";

const { ethers } = hre;

describe("PortabilityCase security / adversarial suite", function () {
  async function deploy({ deadlineOffset = 3600, addresses } = {}) {
    const [defaulting, replacement, client, outsider, secondOutsider] = await ethers.getSigners();
    const now = (await ethers.provider.getBlock("latest")).timestamp;
    const actors = addresses ?? [defaulting.address, replacement.address, client.address];
    const Factory = await ethers.getContractFactory("PortabilityCase");
    const contract = await Factory.deploy(
      ethers.id("PORTAMARGIN-SECURITY-CASE"),
      actors[0], actors[1], actors[2], now + deadlineOffset
    );
    return { contract, defaulting, replacement, client, outsider, secondOutsider, deadline: now + deadlineOffset };
  }

  async function commit(ctx, hash = ethers.id("security-package-v1")) {
    await ctx.contract.connect(ctx.defaulting).commitPackage(hash);
    return hash;
  }

  async function approveAll(ctx, hash, version = 1) {
    for (const actor of [ctx.defaulting, ctx.replacement, ctx.client]) {
      await ctx.contract.connect(actor).approvePackage(hash, version);
    }
  }

  async function openDrill(ctx, hash) {
    await approveAll(ctx, hash);
    await ctx.contract.connect(ctx.replacement).startDrill();
  }

  it("rejects zero case and participant addresses at deployment", async function () {
    const [a, b, c] = await ethers.getSigners();
    const Factory = await ethers.getContractFactory("PortabilityCase");
    const deadline = (await ethers.provider.getBlock("latest")).timestamp + 3600;
    await expect(Factory.deploy(ethers.ZeroHash, a.address, b.address, c.address, deadline))
      .to.be.revertedWithCustomError(Factory, "Unauthorized");
    await expect(Factory.deploy(ethers.id("CASE"), ethers.ZeroAddress, b.address, c.address, deadline))
      .to.be.revertedWithCustomError(Factory, "Unauthorized");
    await expect(Factory.deploy(ethers.id("CASE"), a.address, a.address, c.address, deadline))
      .to.be.revertedWithCustomError(Factory, "Unauthorized");
  });

  it("enforces role-specific write permissions", async function () {
    const ctx = await deploy();
    const hash = ethers.id("role-check");
    await expect(ctx.contract.connect(ctx.replacement).commitPackage(hash))
      .to.be.revertedWithCustomError(ctx.contract, "Unauthorized");
    await expect(ctx.contract.connect(ctx.client).commitPackage(hash))
      .to.be.revertedWithCustomError(ctx.contract, "Unauthorized");
    await expect(ctx.contract.connect(ctx.outsider).approvePackage(hash, 1))
      .to.be.revertedWithCustomError(ctx.contract, "Unauthorized");
    await expect(ctx.contract.connect(ctx.outsider).raiseException(hash))
      .to.be.revertedWithCustomError(ctx.contract, "Unauthorized");
    await commit(ctx, hash);
    await approveAll(ctx, hash);
    await expect(ctx.contract.connect(ctx.client).startDrill())
      .to.be.revertedWithCustomError(ctx.contract, "Unauthorized");
    await expect(ctx.contract.connect(ctx.defaulting).completePorting(hash, 1))
      .to.be.revertedWithCustomError(ctx.contract, "Unauthorized");
  });

  it("rejects empty and duplicate commitments", async function () {
    const ctx = await deploy();
    await expect(ctx.contract.connect(ctx.defaulting).commitPackage(ethers.ZeroHash))
      .to.be.revertedWithCustomError(ctx.contract, "EmptyCommitment");
    const hash = await commit(ctx);
    await ctx.contract.connect(ctx.defaulting).raiseException(ethers.id("RETRY-STATE"));
    await expect(ctx.contract.connect(ctx.defaulting).commitPackage(hash))
      .to.be.revertedWithCustomError(ctx.contract, "DuplicateCommitment");
  });

  it("rejects stale hash and version approvals and completion tuples", async function () {
    const ctx = await deploy();
    const hash = await commit(ctx);
    await expect(ctx.contract.connect(ctx.client).approvePackage(ethers.id("wrong-hash"), 1))
      .to.be.revertedWithCustomError(ctx.contract, "StalePackage");
    await expect(ctx.contract.connect(ctx.client).approvePackage(hash, 2))
      .to.be.revertedWithCustomError(ctx.contract, "StalePackage");
    await approveAll(ctx, hash);
    await ctx.contract.connect(ctx.replacement).startDrill();
    await expect(ctx.contract.connect(ctx.replacement).completePorting(ethers.id("wrong-hash"), 1))
      .to.be.revertedWithCustomError(ctx.contract, "StalePackage");
    await expect(ctx.contract.connect(ctx.replacement).completePorting(hash, 2))
      .to.be.revertedWithCustomError(ctx.contract, "StalePackage");
  });

  it("invalidates effective approvals when a new package version is committed", async function () {
    const ctx = await deploy();
    const v1 = await commit(ctx);
    await approveAll(ctx, v1);
    await ctx.contract.connect(ctx.defaulting).raiseException(ethers.id("REPACKAGE"));
    const v2 = ethers.id("security-package-v2");
    await ctx.contract.connect(ctx.defaulting).commitPackage(v2);
    for (const role of [0, 1, 2]) {
      expect(await ctx.contract.approvals(role)).to.equal(false);
    }
    await expect(ctx.contract.connect(ctx.replacement).startDrill())
      .to.be.revertedWithCustomError(ctx.contract, "MissingApproval");
  });

  it("requires every current approval before drill start and verifies completion against the committed tuple", async function () {
    const ctx = await deploy();
    const hash = await commit(ctx);
    await ctx.contract.connect(ctx.defaulting).approvePackage(hash, 1);
    await ctx.contract.connect(ctx.replacement).approvePackage(hash, 1);
    await expect(ctx.contract.connect(ctx.replacement).startDrill())
      .to.be.revertedWithCustomError(ctx.contract, "MissingApproval");
    await ctx.contract.connect(ctx.client).approvePackage(hash, 1);
    await ctx.contract.connect(ctx.replacement).startDrill();
    await expect(ctx.contract.connect(ctx.replacement).completePorting(hash, 1))
      .not.to.be.reverted;
  });

  it("rejects actions at the exact deadline boundary", async function () {
    const ctx = await deploy({ deadlineOffset: 120 });
    const hash = await commit(ctx);
    await ethers.provider.send("evm_setNextBlockTimestamp", [ctx.deadline]);
    await expect(ctx.contract.connect(ctx.client).approvePackage(hash, 1))
      .to.be.revertedWithCustomError(ctx.contract, "DeadlinePassed");
  });

  it("allows deadline evaluation only after the deadline and breaches at equality", async function () {
    const ctx = await deploy({ deadlineOffset: 120 });
    const hash = await commit(ctx);
    await openDrill(ctx, hash);
    await expect(ctx.contract.evaluateDeadline())
      .to.be.revertedWithCustomError(ctx.contract, "DeadlineNotPassed");
    await ethers.provider.send("evm_setNextBlockTimestamp", [ctx.deadline]);
    await ctx.contract.evaluateDeadline();
    expect((await ctx.contract.getCase()).state).to.equal(5n);
  });

  it("rejects invalid state transitions and protects terminal states", async function () {
    const ctx = await deploy();
    const hash = ethers.id("invalid-transition");
    await expect(ctx.contract.connect(ctx.replacement).startDrill())
      .to.be.revertedWithCustomError(ctx.contract, "InvalidState");
    await expect(ctx.contract.connect(ctx.replacement).completePorting(hash, 1))
      .to.be.revertedWithCustomError(ctx.contract, "InvalidState");
    await expect(ctx.contract.evaluateDeadline())
      .to.be.revertedWithCustomError(ctx.contract, "InvalidState");
    await commit(ctx, hash);
    await openDrill(ctx, hash);
    await ctx.contract.connect(ctx.replacement).completePorting(hash, 1);
    await expect(ctx.contract.connect(ctx.client).raiseException(ethers.id("AFTER-COMPLETE")))
      .to.be.revertedWithCustomError(ctx.contract, "InvalidState");
  });

  it("rejects repeated exception transitions and empty exception codes", async function () {
    const ctx = await deploy();
    await expect(ctx.contract.connect(ctx.client).raiseException(ethers.ZeroHash))
      .to.be.revertedWithCustomError(ctx.contract, "EmptyCommitment");
    await ctx.contract.connect(ctx.client).raiseException(ethers.id("EXCEPTION"));
    await expect(ctx.contract.connect(ctx.client).raiseException(ethers.id("SECOND")))
      .to.be.revertedWithCustomError(ctx.contract, "InvalidState");
  });
});
