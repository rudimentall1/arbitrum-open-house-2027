export const CASE_STATES = Object.freeze({
  DRAFT: "DRAFT",
  COMMITTED: "COMMITTED",
  PORTING_WINDOW_OPEN: "PORTING_WINDOW_OPEN",
  PORTING_COMPLETED: "PORTING_COMPLETED",
  EXCEPTION: "EXCEPTION",
  SLA_BREACHED: "SLA_BREACHED",
});

const ALLOWED_TRANSITIONS = Object.freeze({
  [CASE_STATES.DRAFT]: [CASE_STATES.COMMITTED, CASE_STATES.EXCEPTION],
  [CASE_STATES.COMMITTED]: [CASE_STATES.PORTING_WINDOW_OPEN, CASE_STATES.EXCEPTION],
  [CASE_STATES.PORTING_WINDOW_OPEN]: [CASE_STATES.PORTING_COMPLETED, CASE_STATES.EXCEPTION, CASE_STATES.SLA_BREACHED],
  [CASE_STATES.EXCEPTION]: [CASE_STATES.COMMITTED, CASE_STATES.PORTING_WINDOW_OPEN, CASE_STATES.SLA_BREACHED],
  [CASE_STATES.SLA_BREACHED]: [],
  [CASE_STATES.PORTING_COMPLETED]: [],
});

const REQUIRED_ROLES = Object.freeze(["defaultingMember", "replacementMember", "client"]);

function clone(value) {
  return structuredClone(value);
}

function assertCase(portabilityCase) {
  if (!portabilityCase || typeof portabilityCase !== "object") {
    throw new TypeError("A portability case is required");
  }
}

function assertRole(portabilityCase, role, actor) {
  if (!REQUIRED_ROLES.includes(role)) throw new Error(`Unsupported role: ${role}`);
  if (portabilityCase.participants[role] !== actor) {
    throw new Error(`Actor is not authorized for role: ${role}`);
  }
}

function transition(portabilityCase, nextState, actor, reason = "") {
  const current = portabilityCase.state;
  if (!ALLOWED_TRANSITIONS[current]?.includes(nextState)) {
    throw new Error(`Invalid transition ${current} -> ${nextState}`);
  }
  portabilityCase.state = nextState;
  portabilityCase.events.push({
    type: "STATE_TRANSITION",
    from: current,
    to: nextState,
    actor,
    reason,
    at: new Date().toISOString(),
  });
}

export function createCase({ id, clientRef, defaultingMember, replacementMember, ccpRef, deadlineAt }) {
  if (!id || !clientRef || !defaultingMember || !replacementMember || !ccpRef) {
    throw new Error("id, clientRef, participants and ccpRef are required");
  }
  const deadline = new Date(deadlineAt);
  if (Number.isNaN(deadline.getTime())) throw new Error("deadlineAt must be a valid date");
  if (defaultingMember === replacementMember) throw new Error("Members must be distinct");

  return {
    id,
    clientRef,
    ccpRef,
    state: CASE_STATES.DRAFT,
    deadlineAt: deadline.toISOString(),
    packageVersion: 0,
    packageHash: null,
    participants: {
      defaultingMember,
      replacementMember,
      client: `client:${clientRef}`,
    },
    evidence: [],
    collateral: [],
    approvals: {},
    exceptions: [],
    events: [{ type: "CASE_CREATED", actor: "system", at: new Date().toISOString() }],
  };
}

export function addEvidence(portabilityCase, evidence) {
  assertCase(portabilityCase);
  if (!evidence?.id || !evidence.type || !evidence.timestamp) throw new Error("Evidence requires id, type and timestamp");
  if (portabilityCase.state !== CASE_STATES.DRAFT && portabilityCase.state !== CASE_STATES.EXCEPTION) {
    throw new Error("Evidence can only be changed before commitment");
  }
  if (portabilityCase.evidence.some((item) => item.id === evidence.id)) throw new Error("Duplicate evidence id");
  portabilityCase.evidence.push({ ...evidence });
  return clone(portabilityCase);
}

export function addCollateral(portabilityCase, item) {
  assertCase(portabilityCase);
  if (!item?.id || !item.assetClass || !item.reference) throw new Error("Collateral requires id, assetClass and reference");
  if (portabilityCase.state !== CASE_STATES.DRAFT && portabilityCase.state !== CASE_STATES.EXCEPTION) {
    throw new Error("Collateral can only be changed before commitment");
  }
  if (portabilityCase.collateral.some((asset) => asset.id === item.id)) throw new Error("Duplicate collateral id");
  portabilityCase.collateral.push({ ...item });
  return clone(portabilityCase);
}

export function runReadinessChecks(portabilityCase, now = new Date()) {
  assertCase(portabilityCase);
  const checks = [];
  const evidenceTypes = new Set(portabilityCase.evidence.map((item) => item.type));
  const required = ["LEGAL_CONTROL", "CUSTODIAN_CONFIRMATION", "SIGNED_CLIENT_INSTRUCTION"];
  for (const type of required) checks.push({ id: `evidence:${type}`, label: type, passed: evidenceTypes.has(type) });
  checks.push({ id: "collateral:present", label: "Collateral package is present", passed: portabilityCase.collateral.length > 0 });
  checks.push({ id: "collateral:eligible", label: "Collateral asset classes are eligible", passed: portabilityCase.collateral.every((item) => item.eligible === true) });
  checks.push({ id: "package:unique", label: "No duplicate evidence or collateral references", passed: new Set([...portabilityCase.evidence.map((item) => item.id), ...portabilityCase.collateral.map((item) => item.id)]).size === portabilityCase.evidence.length + portabilityCase.collateral.length });
  checks.push({ id: "deadline:open", label: "Portability deadline has not passed", passed: new Date(portabilityCase.deadlineAt).getTime() > new Date(now).getTime() });
  return checks;
}

export function commitPackage(portabilityCase, packageHash, actor, now = new Date()) {
  assertCase(portabilityCase);
  assertRole(portabilityCase, "defaultingMember", actor);
  if (!packageHash || typeof packageHash !== "string") throw new Error("packageHash is required");
  const checks = runReadinessChecks(portabilityCase, now);
  const failed = checks.filter((check) => !check.passed);
  portabilityCase.packageVersion += 1;
  portabilityCase.packageHash = packageHash;
  portabilityCase.events.push({ type: "PACKAGE_COMMITTED", actor, version: portabilityCase.packageVersion, packageHash, checks, at: new Date(now).toISOString() });
  if (failed.length) {
    portabilityCase.exceptions.push({ code: "READINESS_FAILED", checks: failed.map((check) => check.id), at: new Date(now).toISOString() });
    transition(portabilityCase, CASE_STATES.EXCEPTION, actor, "Readiness checks failed");
    return clone(portabilityCase);
  }
  transition(portabilityCase, CASE_STATES.COMMITTED, actor, "Readiness checks passed");
  return clone(portabilityCase);
}

export function approve(portabilityCase, role, actor, packageVersion) {
  assertCase(portabilityCase);
  assertRole(portabilityCase, role, actor);
  if (portabilityCase.packageVersion !== packageVersion) throw new Error("Approval targets a stale package version");
  if (![CASE_STATES.COMMITTED, CASE_STATES.PORTING_WINDOW_OPEN].includes(portabilityCase.state)) throw new Error("Case is not accepting approvals");
  portabilityCase.approvals[role] = { actor, packageVersion, at: new Date().toISOString() };
  portabilityCase.events.push({ type: "PARTICIPANT_APPROVED", role, actor, packageVersion, at: new Date().toISOString() });
  return clone(portabilityCase);
}

export function startDrill(portabilityCase, actor) {
  assertCase(portabilityCase);
  assertRole(portabilityCase, "replacementMember", actor);
  if (portabilityCase.state !== CASE_STATES.COMMITTED) throw new Error("Case must be committed before drill");
  transition(portabilityCase, CASE_STATES.PORTING_WINDOW_OPEN, actor, "Default drill started");
  return clone(portabilityCase);
}

export function evaluateDeadline(portabilityCase, now = new Date()) {
  assertCase(portabilityCase);
  if (portabilityCase.state === CASE_STATES.PORTING_WINDOW_OPEN && new Date(now).getTime() > new Date(portabilityCase.deadlineAt).getTime()) {
    portabilityCase.exceptions.push({ code: "SLA_BREACH", at: new Date(now).toISOString() });
    transition(portabilityCase, CASE_STATES.SLA_BREACHED, "system", "Deadline exceeded");
  }
  return clone(portabilityCase);
}

export function completePorting(portabilityCase, actor) {
  assertCase(portabilityCase);
  assertRole(portabilityCase, "replacementMember", actor);
  if (portabilityCase.state !== CASE_STATES.PORTING_WINDOW_OPEN) throw new Error("Porting window is not open");
  const missing = REQUIRED_ROLES.filter((role) => !portabilityCase.approvals[role]);
  if (missing.length) throw new Error(`Missing approvals: ${missing.join(", ")}`);
  transition(portabilityCase, CASE_STATES.PORTING_COMPLETED, actor, "All participants approved");
  return clone(portabilityCase);
}
