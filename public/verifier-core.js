export const PINNED_DEPLOYMENT = Object.freeze({
  chainId: 421614n,
  address: "0x579398Cc1CadCc76669646Bb22800B53ac30274B",
  caseId: "0x182373e1863f053ae262765431940969e232ff79d2dd7cd975c2a47a54a2956b",
  deploymentBlock: 333863577
});

export function validateRpcUrl(value) {
  let url;
  try {
    url = new URL(String(value).trim());
  } catch {
    throw new Error("RPC endpoint must be a valid URL");
  }
  if (url.protocol !== "https:") {
    throw new Error("RPC endpoint must use HTTPS");
  }
  if (url.username || url.password) {
    throw new Error("RPC endpoint must not contain embedded credentials");
  }
  if (!url.hostname) {
    throw new Error("RPC endpoint must include a hostname");
  }
  return url;
}

export function rpcEndpointLabel(value) {
  const url = value instanceof URL ? value : validateRpcUrl(value);
  return url.origin;
}

export function validatePinnedIdentity({ address, caseId, chainId, deploymentBlock }) {
  return {
    addressMatches: String(address).toLowerCase() === PINNED_DEPLOYMENT.address.toLowerCase(),
    caseMatches: String(caseId).toLowerCase() === PINNED_DEPLOYMENT.caseId.toLowerCase(),
    chainMatches: BigInt(chainId) === PINNED_DEPLOYMENT.chainId,
    deploymentBlockMatches: Number(deploymentBlock) === PINNED_DEPLOYMENT.deploymentBlock
  };
}

export async function fetchVerifiedLogs(provider, address, fromBlock, toBlock, parseLog, chunkSize = 4000) {
  if (!provider || typeof provider.getLogs !== "function") {
    throw new Error("RPC provider does not implement getLogs");
  }
  if (typeof parseLog !== "function") {
    throw new Error("RPC log parser must be a function");
  }
  if (!Number.isSafeInteger(chunkSize) || chunkSize < 1) {
    throw new Error("Invalid RPC log chunk size");
  }
  if (!Number.isSafeInteger(fromBlock) || !Number.isSafeInteger(toBlock) || fromBlock < 0 || toBlock < fromBlock) {
    throw new Error("Invalid requested RPC log block range");
  }

  const events = [];
  for (let start = fromBlock; start <= toBlock; start += chunkSize) {
    const end = Math.min(start + chunkSize - 1, toBlock);
    let logs;
    try {
      logs = await provider.getLogs({ address, fromBlock: start, toBlock: end });
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      throw new Error(`RPC getLogs failed for block range ${start}-${end}: ${detail}`);
    }

    const validated = validateRpcLogs(logs, { address, fromBlock: start, toBlock: end });
    for (const log of validated) {
      let parsed;
      try {
        parsed = parseLog(log);
      } catch (error) {
        const detail = error instanceof Error ? error.message : String(error);
        throw new Error(`Failed to parse RPC log at block ${log.blockNumber}: ${detail}`);
      }
      if (!parsed) {
        throw new Error(`RPC returned an unrecognized event from the pinned contract at block ${log.blockNumber}`);
      }
      events.push({ parsed, log });
    }
  }
  return events;
}

export function validateLifecycleEvidence(events, { packageHash, packageVersion }) {
  const commits = events.filter(event => event.name === "PackageCommitted");
  const approvals = events.filter(event =>
    event.name === "ParticipantApproved"
    && String(event.packageHash).toLowerCase() === String(packageHash).toLowerCase()
    && Number(event.packageVersion) === Number(packageVersion)
  );
  const approvedRoles = new Set(approvals.map(event => event.role));
  const transitions = events.filter(event => event.name === "StateTransition");
  const requiredTransitions = [
    ["DRAFT", "COMMITTED"],
    ["COMMITTED", "PORTING_WINDOW_OPEN"],
    ["PORTING_WINDOW_OPEN", "PORTING_COMPLETED"]
  ];
  let matchedTransitions = 0;
  for (const event of transitions) {
    const expected = requiredTransitions[matchedTransitions];
    if (expected && event.from === expected[0] && event.to === expected[1]) {
      matchedTransitions += 1;
    }
  }
  const lastCommit = commits.at(-1);
  const blocksAreMonotonic = events.every((event, index) =>
    index === 0
    || Number(event.blockNumber ?? event.parsed?.blockNumber ?? 0) >= Number(events[index - 1].blockNumber ?? events[index - 1].parsed?.blockNumber ?? 0)
  );
  const blockOf = event => Number(event.blockNumber ?? 0);
  const firstCommitBlock = commits.length ? blockOf(commits[0]) : null;
  const approvalBlocks = approvals.map(blockOf);
  const commitPrecedesApprovals = Boolean(firstCommitBlock !== null
    && approvalBlocks.length > 0
    && approvalBlocks.every(block => block >= firstCommitBlock));
  return {
    commitHistoryComplete: commits.length === Number(packageVersion)
      && String(lastCommit?.packageHash ?? "").toLowerCase() === String(packageHash).toLowerCase()
      && Number(lastCommit?.packageVersion ?? 0) === Number(packageVersion),
    approvalHistoryComplete: ["DEFAULTING_MEMBER", "REPLACEMENT_MEMBER", "CLIENT"].every(role => approvedRoles.has(role)),
    lifecycleTransitionsComplete: matchedTransitions === requiredTransitions.length,
    eventOrderingConsistent: blocksAreMonotonic && commitPrecedesApprovals
  };
}

export function validateRpcLogs(logs, { address, fromBlock, toBlock }) {
  if (!Array.isArray(logs)) {
    throw new Error("RPC logs response must be an array");
  }
  const expectedAddress = String(address).toLowerCase();
  if (!Number.isSafeInteger(fromBlock) || !Number.isSafeInteger(toBlock) || fromBlock < 0 || toBlock < fromBlock) {
    throw new Error("Invalid requested RPC log block range");
  }

  for (const log of logs) {
    const validAddress = typeof log?.address === "string" && /^0x[0-9a-fA-F]{40}$/.test(log.address);
    const validBlock = Number.isSafeInteger(log?.blockNumber);
    const validHash = typeof log?.transactionHash === "string" && /^0x[0-9a-fA-F]{64}$/.test(log.transactionHash);
    const validTopics = Array.isArray(log?.topics) && log.topics.every(topic => typeof topic === "string" && /^0x[0-9a-fA-F]{64}$/.test(topic));
    const validData = typeof log?.data === "string" && /^0x(?:[0-9a-fA-F]{2})*$/.test(log.data);
    if (!validAddress || !validBlock || !validHash || !validTopics || !validData) {
      throw new Error("RPC returned a malformed log entry");
    }
    if (log.address.toLowerCase() !== expectedAddress) {
      throw new Error("RPC returned a log for an unexpected contract");
    }
    if (log.blockNumber < fromBlock || log.blockNumber > toBlock) {
      throw new Error("RPC returned a log outside requested block range");
    }
  }
  return logs;
}


export function sanitizeVerifierError(error, rpcUrl) {
  let message = String(error?.shortMessage ?? error?.message ?? "Verification failed");
  try {
    const url = new URL(String(rpcUrl));
    for (const secretPart of [url.href, url.origin + url.pathname + url.search]) {
      if (secretPart) message = message.split(secretPart).join(url.origin);
    }
    for (const secretPart of [url.pathname, url.search]) {
      if (secretPart && secretPart !== "/") {
        message = message.split(secretPart).join("[redacted RPC detail]");
      }
    }
  } catch {
    // Invalid RPC input is reported without echoing the original value.
  }
  message = message.replace(/https?:\/\/[^\s"'<>]+/gi, value => {
    try { return new URL(value).origin; } catch { return "[redacted URL]"; }
  });
  message = message.replace(/\b(?:api[_-]?key|token|secret|password)=?[^\s&]*/gi, "[credential redacted]");
  return message.slice(0, 500);
}
