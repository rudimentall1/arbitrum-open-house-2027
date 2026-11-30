import fs from "node:fs";
import { Contract, Interface, JsonRpcProvider, getAddress } from "ethers";

const CONTRACT = process.env.PORTAMARGIN_CONTRACT || "0x579398Cc1CadCc76669646Bb22800B53ac30274B";
const EXPECTED_CASE = process.env.PORTAMARGIN_CASE_ID || "0x182373e1863f053ae262765431940969e232ff79d2dd7cd975c2a47a54a2956b";
const EXPECTED_HASH = process.env.PORTAMARGIN_PACKAGE_HASH || "0x15a2acee8e36a4144d9e4a60dafd0cd18ba01d6f150b6d73144aa3fbc156930a";
const DEPLOY_BLOCK = Number(process.env.PORTAMARGIN_DEPLOYMENT_BLOCK || 333863577);
const DEFAULT_RPC = "https://sepolia-rollup.arbitrum.io/rpc";

function enumValues(name) {
  const source = fs.readFileSync("contracts/PortabilityCase.sol", "utf8");
  const match = source.match(new RegExp(`enum\\s+${name}\\s*\\{([^}]+)\\}`));
  if (!match) throw new Error(`Cannot find enum ${name} in contract source`);
  return match[1].replace(/\/\/.*$/gm, "").split(",").map(x => x.trim()).filter(Boolean);
}

function check(checks, name, condition) {
  checks[name] = Boolean(condition);
}

async function main() {
  const provider = new JsonRpcProvider(process.env.ARBITRUM_SEPOLIA_RPC_URL || DEFAULT_RPC);
  try {
    const artifact = JSON.parse(fs.readFileSync("artifacts/contracts/PortabilityCase.sol/PortabilityCase.json", "utf8"));
    const states = enumValues("State");
    const roles = enumValues("Role");
    const network = await provider.getNetwork();
    if (network.chainId !== 421614n) throw new Error(`Wrong chain ID: ${network.chainId}`);

    const contract = new Contract(CONTRACT, artifact.abi, provider);
    const iface = new Interface(artifact.abi);
    const [code, caseId, data, latest] = await Promise.all([
      provider.getCode(CONTRACT), contract.caseId(), contract.getCase(), provider.getBlock("latest")
    ]);
    if (!latest) throw new Error("RPC returned no latest block");

    const checks = {};
    check(checks, "contractCodePresent", code !== "0x");
    check(checks, "networkIsArbitrumSepolia", network.chainId === 421614n);
    check(checks, "caseIdMatches", caseId.toLowerCase() === EXPECTED_CASE.toLowerCase());

    const configured = [
      process.env.DEFAULTING_MEMBER_ADDRESS || "0x1429906b663608DB6aDeAb8F975B47aFbbe8c68C",
      process.env.REPLACEMENT_MEMBER_ADDRESS || "0xc55ae4780895d945542143568b4B27c2aCE087EE",
      process.env.CLIENT_WALLET_ADDRESS || "0x6D28E1396A158a2F0A7E36F0A32d9488Ac37DB81"
    ].map(getAddress);
    const participants = [data.defaultingMember, data.replacementMember, data.client].map(getAddress);
    check(checks, "participantsMatch", participants.every((address, i) => address === configured[i]));

    const state = states[Number(data.state)] || `UNKNOWN_${data.state}`;
    const packageHash = data.packageHash;
    const packageVersion = Number(data.packageVersion);
    check(checks, "finalStateIsPortingCompleted", state === "PORTING_COMPLETED");
    check(checks, "packageHashMatchesExpected", packageHash.toLowerCase() === EXPECTED_HASH.toLowerCase());
    check(checks, "packageVersionIsOne", packageVersion === 1);

    const approvals = await Promise.all(roles.map(async (role, i) => {
      const [approved, approvedHash, approvedVersion] = await Promise.all([
        contract.approvals(i), contract.approvedPackageHash(i), contract.approvedPackageVersion(i)
      ]);
      return { role, approved, packageHash: approvedHash, packageVersion: Number(approvedVersion) };
    }));
    check(checks, "allThreeApprovalsPresent", approvals.length === 3 && approvals.every(x => x.approved));
    check(checks, "allApprovalsMatchCommittedPackage", approvals.every(x =>
      x.packageHash.toLowerCase() === packageHash.toLowerCase() && x.packageVersion === packageVersion
    ));

    const logs = await provider.getLogs({ address: CONTRACT, fromBlock: DEPLOY_BLOCK, toBlock: "latest" });
    const events = [];
    for (const log of logs) {
      try {
        const parsed = iface.parseLog(log);
        if (!parsed) continue;
        const args = parsed.args;
        const event = { name: parsed.name, blockNumber: log.blockNumber, transactionHash: log.transactionHash };
        if (parsed.name === "PackageCommitted") {
          Object.assign(event, { packageHash: args[0], packageVersion: Number(args[1]), actor: args[2] });
        } else if (parsed.name === "ParticipantApproved") {
          Object.assign(event, {
            role: roles[Number(args[0])] || Number(args[0]), packageHash: args[1],
            packageVersion: Number(args[2]), actor: args[3]
          });
        } else if (parsed.name === "StateTransition") {
          Object.assign(event, {
            from: states[Number(args[0])] || Number(args[0]),
            to: states[Number(args[1])] || Number(args[1]), actor: args[2], reason: args[3]
          });
        }
        events.push(event);
      } catch {
        // Ignore logs that do not match this contract ABI.
      }
    }

    const commits = events.filter(x => x.name === "PackageCommitted");
    const approvalEvents = events.filter(x => x.name === "ParticipantApproved");
    const transitions = events.filter(x => x.name === "StateTransition");
    check(checks, "onePackageCommitEvent", commits.length === 1
      && commits[0].packageHash.toLowerCase() === packageHash.toLowerCase()
      && commits[0].packageVersion === packageVersion);
    check(checks, "threeApprovalEvents", approvalEvents.length === 3);
    check(checks, "approvalEventsMatchCommittedPackage",
      new Set(approvalEvents.map(x => x.role)).size === 3
      && approvalEvents.every(x => x.packageHash.toLowerCase() === packageHash.toLowerCase()
        && x.packageVersion === packageVersion));
    check(checks, "finalTransitionEvent", transitions.some(x =>
      x.from === "PORTING_WINDOW_OPEN" && x.to === "PORTING_COMPLETED"));

    const report = {
      network: "Arbitrum Sepolia", chainId: network.chainId.toString(), latestBlock: latest.number,
      contract: CONTRACT, caseId, state, package: { hash: packageHash, version: packageVersion },
      participants, approvals,
      eventCounts: {
        total: events.length, packageCommitted: commits.length,
        participantApproved: approvalEvents.length, stateTransition: transitions.length
      },
      events, checks, result: Object.values(checks).every(Boolean) ? "PASS" : "FAIL", readOnly: true
    };
    console.log(JSON.stringify(report, null, 2));
    if (report.result !== "PASS") process.exitCode = 1;
  } finally {
    await provider.destroy();
  }
}

main().catch(error => {
  console.error(`Live case verification failed: ${error.shortMessage || error.message}`);
  process.exitCode = 1;
});
