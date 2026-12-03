// Browser-side canonical package serialization.
// Byte-for-byte mirror of canonicalPackagePayload() in src/chain.js and
// canonicalPackage() in src/domain.js: stable-sorted object keys, record
// arrays sorted by stringified ID with a locale-independent comparator,
// Keccak-256 of the UTF-8 encoding. Demo pages must use this module so the
// hashes they display match the domain, API preview and on-chain commitment.
const stable = value => {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.keys(value).sort().map(key => [key, stable(value[key])]));
  }
  return value;
};

const sortById = (a, b) => String(a.id) < String(b.id) ? -1 : String(a.id) > String(b.id) ? 1 : 0;

export function canonicalPackagePayload(payload) {
  return JSON.stringify({
    caseId: payload.caseId,
    packageVersion: Number(payload.packageVersion),
    evidence: (payload.evidence ?? []).map(stable).sort(sortById),
    collateral: (payload.collateral ?? []).map(stable).sort(sortById)
  });
}

export function packageCommitmentFromPayload(ethers, payload) {
  return ethers.keccak256(ethers.toUtf8Bytes(canonicalPackagePayload(payload)));
}
