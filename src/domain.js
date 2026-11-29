import { keccak256, toUtf8Bytes } from "ethers";

export const CASE_STATES = Object.freeze({
  DRAFT: "DRAFT", COMMITTED: "COMMITTED", PORTING_WINDOW_OPEN: "PORTING_WINDOW_OPEN",
  PORTING_COMPLETED: "PORTING_COMPLETED", EXCEPTION: "EXCEPTION", SLA_BREACHED: "SLA_BREACHED",
});
const ROLES = Object.freeze(["defaultingMember", "replacementMember", "client"]);
const TERMINAL = new Set([CASE_STATES.PORTING_COMPLETED, CASE_STATES.SLA_BREACHED]);
const TRANSITIONS = Object.freeze({
  DRAFT: ["COMMITTED", "EXCEPTION"], COMMITTED: ["PORTING_WINDOW_OPEN", "EXCEPTION"],
  PORTING_WINDOW_OPEN: ["PORTING_COMPLETED", "EXCEPTION", "SLA_BREACHED"],
  EXCEPTION: ["COMMITTED", "SLA_BREACHED"], PORTING_COMPLETED: [], SLA_BREACHED: [],
});
const clone = (value) => structuredClone(value);
const iso = (value) => { const d = new Date(value); if (!Number.isFinite(d.getTime())) throw new Error("Invalid timestamp"); return d.toISOString(); };
function assertCase(c) { if (!c || typeof c !== "object") throw new TypeError("A portability case is required"); }
function assertRole(c, role, actor) {
  if (!ROLES.includes(role)) throw new Error(`Unsupported role: ${role}`);
  if (c.participants?.[role] !== actor) throw new Error(`Actor is not authorized for role: ${role}`);
}
function transition(c, next, actor, reason, at) {
  if (!TRANSITIONS[c.state]?.includes(next)) throw new Error(`Invalid transition ${c.state} -> ${next}`);
  const previous = c.state; c.state = next;
  c.events.push({ type: "STATE_TRANSITION", from: previous, to: next, actor, reason, at: iso(at) });
}
function stable(value) {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === "object") return Object.fromEntries(Object.keys(value).sort().map((key) => [key, stable(value[key])]));
  return value;
}
function canonicalRecords(records) {
  return records.map((item) => stable(item)).sort((a, b) => String(a.id).localeCompare(String(b.id)));
}
export function canonicalPackage(portabilityCase, version = portabilityCase.packageVersion + 1) {
  assertCase(portabilityCase);
  if (!Number.isSafeInteger(Number(version)) || Number(version) < 1) throw new Error("Package version must be a positive integer");
  return JSON.stringify({ caseId: portabilityCase.id, packageVersion: Number(version), evidence: canonicalRecords(portabilityCase.evidence), collateral: canonicalRecords(portabilityCase.collateral) });
}
export function packageCommitment(portabilityCase, version = portabilityCase.packageVersion + 1) {
  return keccak256(toUtf8Bytes(canonicalPackage(portabilityCase, version)));
}
export function createCase({ id, clientRef, defaultingMember, replacementMember, ccpRef, deadlineAt }) {
  if (!id || !clientRef || !defaultingMember || !replacementMember || !ccpRef) throw new Error("id, clientRef, participants and ccpRef are required");
  if (new Set([defaultingMember, replacementMember, `client:${clientRef}`]).size !== 3) throw new Error("Participants must be distinct");
  return { id, clientRef, ccpRef, state: CASE_STATES.DRAFT, deadlineAt: iso(deadlineAt), packageVersion: 0, packageHash: null,
    participants: { defaultingMember, replacementMember, client: `client:${clientRef}` }, evidence: [], collateral: [], approvals: {}, exceptions: [],
    events: [{ type: "CASE_CREATED", actor: "system", at: new Date().toISOString() }] };
}
function mutable(c) { if (![CASE_STATES.DRAFT, CASE_STATES.EXCEPTION].includes(c.state)) throw new Error("Package can only be changed in DRAFT or EXCEPTION"); }
export function addEvidence(c, evidence) {
  assertCase(c); mutable(c);
  if (!evidence?.id || !evidence.type || !evidence.timestamp) throw new Error("Evidence requires id, type and timestamp");
  if (c.evidence.some((item) => item.id === evidence.id) || c.collateral.some((item) => item.id === evidence.id)) throw new Error("Duplicate package record id");
  c.evidence.push(stable({ ...evidence, timestamp: iso(evidence.timestamp) })); c.approvals = {}; return clone(c);
}
export function addCollateral(c, item) {
  assertCase(c); mutable(c);
  if (!item?.id || !item.assetClass || !item.reference) throw new Error("Collateral requires id, assetClass and reference");
  if (c.collateral.some((asset) => asset.id === item.id) || c.evidence.some((asset) => asset.id === item.id)) throw new Error("Duplicate package record id");
  c.collateral.push(stable(item)); c.approvals = {}; return clone(c);
}
export function runReadinessChecks(c, now = new Date()) {
  assertCase(c); const checks = []; const types = new Set(c.evidence.map((item) => item.type));
  for (const type of ["LEGAL_CONTROL", "CUSTODIAN_CONFIRMATION", "SIGNED_CLIENT_INSTRUCTION"]) checks.push({ id: `evidence:${type}`, label: type, passed: types.has(type) });
  checks.push({ id: "collateral:present", label: "Collateral package is present", passed: c.collateral.length > 0 });
  checks.push({ id: "collateral:eligible", label: "Collateral asset classes are eligible", passed: c.collateral.every((item) => item.eligible === true) });
  checks.push({ id: "package:unique", label: "Package record IDs are unique", passed: new Set([...c.evidence, ...c.collateral].map((x) => x.id)).size === c.evidence.length + c.collateral.length });
  checks.push({ id: "deadline:open", label: "Portability deadline is in the future", passed: new Date(c.deadlineAt).getTime() > new Date(now).getTime() });
  return checks;
}
export function commitPackage(c, suppliedHash, actor, now = new Date()) {
  assertCase(c); assertRole(c, "defaultingMember", actor); mutable(c);
  const at = iso(now); if (new Date(at).getTime() >= new Date(c.deadlineAt).getTime()) throw new Error("Deadline has passed");
  const checks = runReadinessChecks(c, at); const failed = checks.filter((x) => !x.passed);
  if (failed.length) throw new Error(`Readiness checks failed: ${failed.map((x) => x.id).join(", ")}`);
  const nextVersion = c.packageVersion + 1; const expected = packageCommitment(c, nextVersion);
  if (suppliedHash !== expected) throw new Error("Package commitment does not match canonical package data");
  c.packageVersion = nextVersion; c.packageHash = expected; c.approvals = {};
  c.events.push({ type: "PACKAGE_COMMITTED", actor, version: nextVersion, packageHash: expected, checks, at });
  transition(c, CASE_STATES.COMMITTED, actor, "Readiness checks passed", at); return clone(c);
}
export function approve(c, role, actor, packageVersion, packageHash = c.packageHash, now = new Date()) {
  assertCase(c); assertRole(c, role, actor); const at = iso(now);
  if (new Date(at).getTime() >= new Date(c.deadlineAt).getTime()) throw new Error("Deadline has passed");
  if (c.packageVersion !== Number(packageVersion) || c.packageHash !== packageHash) throw new Error("Approval targets a stale package version or hash");
  if (![CASE_STATES.COMMITTED, CASE_STATES.PORTING_WINDOW_OPEN].includes(c.state)) throw new Error("Case is not accepting approvals");
  c.approvals[role] = { actor, packageVersion: c.packageVersion, packageHash: c.packageHash, at };
  c.events.push({ type: "PARTICIPANT_APPROVED", role, actor, packageVersion: c.packageVersion, packageHash: c.packageHash, at }); return clone(c);
}
function assertApprovals(c) {
  const missing = ROLES.filter((role) => c.approvals[role]?.packageVersion !== c.packageVersion || c.approvals[role]?.packageHash !== c.packageHash || c.approvals[role]?.actor !== c.participants[role]);
  if (missing.length) throw new Error(`Missing current-package approvals: ${missing.join(", ")}`);
}
export function startDrill(c, actor, now = new Date()) {
  assertCase(c); assertRole(c, "replacementMember", actor); const at = iso(now);
  if (new Date(at).getTime() >= new Date(c.deadlineAt).getTime()) throw new Error("Deadline has passed");
  if (c.state !== CASE_STATES.COMMITTED) throw new Error("Case must be committed before drill");
  assertApprovals(c); transition(c, CASE_STATES.PORTING_WINDOW_OPEN, actor, "All participants approved", at); return clone(c);
}
export function evaluateDeadline(c, now = new Date()) {
  assertCase(c); const at = iso(now);
  if (c.state === CASE_STATES.PORTING_WINDOW_OPEN && new Date(at).getTime() >= new Date(c.deadlineAt).getTime()) {
    c.exceptions.push({ code: "SLA_BREACH", at }); transition(c, CASE_STATES.SLA_BREACHED, "system", "Deadline reached", at);
  }
  return clone(c);
}
export function completePorting(c, actor, now = new Date()) {
  assertCase(c); assertRole(c, "replacementMember", actor); const at = iso(now);
  if (new Date(at).getTime() >= new Date(c.deadlineAt).getTime()) throw new Error("Deadline has passed");
  if (c.state !== CASE_STATES.PORTING_WINDOW_OPEN) throw new Error("Porting window is not open");
  assertApprovals(c); transition(c, CASE_STATES.PORTING_COMPLETED, actor, "All participants approved", at); return clone(c);
}
export function raiseException(c, actor, code, now = new Date()) {
  assertCase(c); if (!ROLES.some((role) => c.participants[role] === actor)) throw new Error("Actor is not an authorized participant");
  if (TERMINAL.has(c.state)) throw new Error("Terminal case cannot be changed");
  if (!code || typeof code !== "string") throw new Error("Exception code is required"); const at = iso(now);
  c.exceptions.push({ code, actor, at }); transition(c, CASE_STATES.EXCEPTION, actor, code, at); return clone(c);
}
