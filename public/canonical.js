// Browser-side canonical package commitment, byte-identical to src/domain.js
// (canonicalPackage/packageCommitment) and src/chain.js (canonicalPackagePayload).
// Any displayed hash computed through this module is reproducible via
// POST /api/package/preview and accepted by the PortabilityCase contract.
export function stableSortKeys(value) {
  if (Array.isArray(value)) return value.map(stableSortKeys);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.keys(value).sort().map(key => [key, stableSortKeys(value[key])])
    );
  }
  return value;
}

const recordOrder = (a, b) =>
  String(a.id) < String(b.id) ? -1 : String(a.id) > String(b.id) ? 1 : 0;

export function canonicalPackagePayload(payload) {
  if (!payload || typeof payload !== "object") {
    throw new Error("Canonical payload requires a package object");
  }
  if (!Object.prototype.hasOwnProperty.call(payload, "caseId")) {
    throw new Error("Canonical payload requires caseId");
  }
  const version = Number(payload.packageVersion);
  if (!Number.isSafeInteger(version) || version < 1) {
    throw new Error("Package version must be a positive integer");
  }
  const records = value => {
    if (!Array.isArray(value)) throw new Error("Package evidence and collateral must be arrays");
    for (const record of value) {
      if (!record || typeof record !== "object" || Object.prototype.hasOwnProperty.call(record, "id") === false) {
        throw new Error("Every package record requires an id");
      }
    }
    return value.map(stableSortKeys).sort(recordOrder);
  };
  return JSON.stringify({
    caseId: payload.caseId,
    packageVersion: version,
    evidence: records(payload.evidence),
    collateral: records(payload.collateral)
  });
}

export function commitmentFromCanonicalBytes(ethersLike, canonicalBytes) {
  return ethersLike.keccak256(ethersLike.toUtf8Bytes(canonicalBytes));
}
