export const PORTABILITY_CASE_ABI = [
  "function getCase() view returns (uint8 state, bytes32 packageHash, uint64 packageVersion, uint64 deadline, address defaultingMember, address replacementMember, address client)",
  "function commitPackage(bytes32 packageHash)",
  "function approvePackage(bytes32 packageHash, uint64 version)",
  "function startDrill()",
  "function completePorting(bytes32 packageHash, uint64 version)",
  "function evaluateDeadline()",
  "function raiseException(bytes32 code)",
  "function approvals(uint8 role) view returns (bool)",
  "function caseId() view returns (bytes32)",
  "event PackageCommitted(bytes32 indexed packageHash, uint64 indexed version, address indexed actor)",
  "event ParticipantApproved(uint8 indexed role, bytes32 indexed packageHash, uint64 indexed version, address actor)",
  "event StateTransition(uint8 indexed from, uint8 indexed to, address indexed actor, bytes32 reason)",
  "event ExceptionRaised(bytes32 indexed code, address indexed actor)",
  "event DeadlineEvaluated(bool breached, uint64 deadline, address actor)"
];

export const CASE_STATES = Object.freeze({
  DRAFT: 0,
  COMMITTED: 1,
  PORTING_WINDOW_OPEN: 2,
  PORTING_COMPLETED: 3,
  EXCEPTION: 4,
  SLA_BREACHED: 5
});

export const ROLES = Object.freeze({ DEFAULTING_MEMBER: 0, REPLACEMENT_MEMBER: 1, CLIENT: 2 });

export function normalizeAddress(value) {
  return value?.toLowerCase?.() ?? "";
}

export function normalizeCase(raw) {
  return {
    state: Number(raw.state),
    packageHash: raw.packageHash,
    packageVersion: Number(raw.packageVersion),
    deadline: Number(raw.deadline),
    defaultingMember: raw.defaultingMember,
    replacementMember: raw.replacementMember,
    client: raw.client
  };
}

export function explorerTxUrl(txHash, chainId = 421614) {
  const host = Number(chainId) === 421614 ? "sepolia.arbiscan.io" : "arbiscan.io";
  return `https://${host}/tx/${txHash}`;
}

export function explorerAddressUrl(address, chainId = 421614) {
  const host = Number(chainId) === 421614 ? "sepolia.arbiscan.io" : "arbiscan.io";
  return `https://${host}/address/${address}`;
}

export function packageHashFromCanonicalPayload(ethersLike, payload) {
  const canonical = JSON.stringify({
    caseId: payload.caseId,
    packageVersion: Number(payload.packageVersion ?? 0),
    evidence: [...(payload.evidence ?? [])].sort((a, b) => String(a.id).localeCompare(String(b.id))),
    collateral: [...(payload.collateral ?? [])].sort((a, b) => String(a.id).localeCompare(String(b.id)))
  });
  return ethersLike.keccak256(ethersLike.toUtf8Bytes(canonical));
}
