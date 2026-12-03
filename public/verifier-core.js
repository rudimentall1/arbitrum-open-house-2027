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

  // Ethers v6 exposes blockNumber, transactionIndex and index on each Log.
  // Missing coordinates are never inferred: independent verification fails closed.
  const chainPosition = event => {
    const position = [
      event.blockNumber ?? event.parsed?.blockNumber,
      event.transactionIndex ?? event.parsed?.transactionIndex,
      event.logIndex ?? event.index ?? event.parsed?.index
    ];
    return position.every(value => Number.isSafeInteger(value) && value >= 0)
      ? position
      : null;
  };
  const comparePosition = (left, right) => {
    for (let index = 0; index < 3; index += 1) {
      if (left[index] !== right[index]) return left[index] - right[index];
    }
    return 0;
  };

  const positions = events.map(chainPosition);
  const eventPositionsComplete = positions.every(Boolean);
  const eventsOrdered = eventPositionsComplete && positions.every((position, index) =>
    index === 0 || comparePosition(positions[index - 1], position) < 0
  );

  const positionedCommits = commits
    .map(event => ({ event, position: chainPosition(event) }))
    .filter(entry => entry.position)
    .sort((left, right) => comparePosition(left.position, right.position));
  const lastCommit = positionedCommits.at(-1)?.event ?? null;
  const lastCommitPosition = lastCommit ? chainPosition(lastCommit) : null;
  const allCurrentRolesApproved = ["DEFAULTING_MEMBER", "REPLACEMENT_MEMBER", "CLIENT"]
    .every(role => approvals.some(event => event.role === role));
  const approvalsAfterLastCommit = Boolean(lastCommitPosition)
    && allCurrentRolesApproved
    && approvals.every(event => {
      const approvalPosition = chainPosition(event);
      return Boolean(approvalPosition)
        && comparePosition(approvalPosition, lastCommitPosition) > 0;
    });

  return {
    commitHistoryComplete: commits.length === Number(packageVersion)
      && String(lastCommit?.packageHash ?? "").toLowerCase() === String(packageHash).toLowerCase()
      && Number(lastCommit?.packageVersion ?? 0) === Number(packageVersion),
    approvalHistoryComplete: ["DEFAULTING_MEMBER", "REPLACEMENT_MEMBER", "CLIENT"].every(role => approvedRoles.has(role)),
    lifecycleTransitionsComplete: matchedTransitions === requiredTransitions.length,
    eventOrderingConsistent: eventsOrdered && approvalsAfterLastCommit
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
    const validBlock = Number.isSafeInteger(log?.blockNumber) && log.blockNumber >= 0;
    const validTransactionIndex = Number.isSafeInteger(log?.transactionIndex) && log.transactionIndex >= 0;
    const validLogIndex = Number.isSafeInteger(log?.index) && log.index >= 0;
    const validHash = typeof log?.transactionHash === "string" && /^0x[0-9a-fA-F]{64}$/.test(log.transactionHash);
    const validTopics = Array.isArray(log?.topics) && log.topics.every(topic => typeof topic === "string" && /^0x[0-9a-fA-F]{64}$/.test(topic));
    const validData = typeof log?.data === "string" && /^0x(?:[0-9a-fA-F]{2})*$/.test(log.data);
    if (!validAddress || !validBlock || !validTransactionIndex || !validLogIndex || !validHash || !validTopics || !validData) {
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
