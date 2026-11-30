export const PINNED_DEPLOYMENT = Object.freeze({
  chainId: 421614n,
  address: "0x579398Cc1CadCc76669646Bb22800B53ac30274B",
  caseId: "0x182373e1863f053ae262765431940969e232ff79d2dd7cd975c2a47a54a2956b"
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

export function validatePinnedIdentity({ address, caseId, chainId }) {
  return {
    addressMatches: String(address).toLowerCase() === PINNED_DEPLOYMENT.address.toLowerCase(),
    caseMatches: String(caseId).toLowerCase() === PINNED_DEPLOYMENT.caseId.toLowerCase(),
    chainMatches: BigInt(chainId) === PINNED_DEPLOYMENT.chainId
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
