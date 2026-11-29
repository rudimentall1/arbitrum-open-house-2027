import { keccak256, toUtf8Bytes } from "ethers";

export const PORTABILITY_CASE_ABI = [
  "function getCase() view returns (uint8 state, bytes32 packageHash, uint64 packageVersion, uint64 deadline, address defaultingMember, address replacementMember, address client)",
  "function commitPackage(bytes32 packageHash)",
  "function approvePackage(bytes32 packageHash, uint64 version)",
  "function startDrill()",
  "function completePorting(bytes32 packageHash, uint64 version)",
  "function evaluateDeadline()",
  "function raiseException(bytes32 code)",
  "function approvals(uint8 role) view returns (bool)",
  "function roleOf(address account) view returns (uint8)",
  "function caseId() view returns (bytes32)",
  "event PackageCommitted(bytes32 indexed packageHash, uint64 indexed version, address indexed actor)",
  "event ParticipantApproved(uint8 indexed role, bytes32 indexed packageHash, uint64 indexed version, address actor)",
  "event StateTransition(uint8 indexed from, uint8 indexed to, address indexed actor, bytes32 reason)",
  "event ExceptionRaised(bytes32 indexed code, address indexed actor)",
  "event DeadlineEvaluated(bool breached, uint64 deadline, address actor)"
];
export const CASE_STATES = Object.freeze({ DRAFT: 0, COMMITTED: 1, PORTING_WINDOW_OPEN: 2, PORTING_COMPLETED: 3, EXCEPTION: 4, SLA_BREACHED: 5 });
export const ROLES = Object.freeze({ DEFAULTING_MEMBER: 0, REPLACEMENT_MEMBER: 1, CLIENT: 2 });
export function normalizeAddress(value) { return value?.toLowerCase?.() ?? ""; }
export function normalizeCase(raw) { return { state: Number(raw.state), packageHash: raw.packageHash, packageVersion: Number(raw.packageVersion), deadline: Number(raw.deadline), defaultingMember: raw.defaultingMember, replacementMember: raw.replacementMember, client: raw.client }; }
export function explorerTxUrl(hash) { return `https://sepolia.arbiscan.io/tx/${hash}`; }
export function explorerAddressUrl(address) { return `https://sepolia.arbiscan.io/address/${address}`; }
function stable(value) {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === "object") return Object.fromEntries(Object.keys(value).sort().map((key) => [key, stable(value[key])]));
  return value;
}
export function canonicalPackagePayload(payload) {
  return JSON.stringify({ caseId: payload.caseId, packageVersion: Number(payload.packageVersion), evidence: (payload.evidence ?? []).map(stable).sort((a,b) => String(a.id).localeCompare(String(b.id))), collateral: (payload.collateral ?? []).map(stable).sort((a,b) => String(a.id).localeCompare(String(b.id))) });
}
export function packageHashFromCanonicalPayload(ethersLike, payload) {
  return ethersLike.keccak256(ethersLike.toUtf8Bytes(canonicalPackagePayload(payload)));
}
export function packageHash(payload) { return keccak256(toUtf8Bytes(canonicalPackagePayload(payload))); }
