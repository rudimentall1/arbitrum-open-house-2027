// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract PortabilityCase {
    enum State { DRAFT, COMMITTED, PORTING_WINDOW_OPEN, PORTING_COMPLETED, EXCEPTION, SLA_BREACHED }
    enum Role { DEFAULTING_MEMBER, REPLACEMENT_MEMBER, CLIENT }

    struct CaseData {
        State state;
        bytes32 packageHash;
        uint64 packageVersion;
        uint64 deadline;
        address defaultingMember;
        address replacementMember;
        address client;
    }

    bytes32 public immutable caseId;
    CaseData private caseData;
    mapping(Role => bool) public approvals;
    mapping(bytes32 => bool) public usedCommitments;
    mapping(address => Role) private roles;
    mapping(address => bool) public participant;

    error Unauthorized();
    error InvalidState();
    error InvalidDeadline();
    error DuplicateCommitment();
    error EmptyCommitment();
    error StalePackage();
    error MissingApproval();
    error DeadlinePassed();
    error DeadlineNotPassed();

    event PackageCommitted(bytes32 indexed packageHash, uint64 indexed version, address indexed actor);
    event ParticipantApproved(Role indexed role, bytes32 indexed packageHash, uint64 indexed version, address actor);
    event StateTransition(State indexed from, State indexed to, address indexed actor, bytes32 reason);
    event ExceptionRaised(bytes32 indexed code, address indexed actor);
    event DeadlineEvaluated(bool breached, uint64 deadline, address actor);

    constructor(bytes32 caseId_, address defaultingMember_, address replacementMember_, address client_, uint64 deadline_) {
        if (caseId_ == bytes32(0) || defaultingMember_ == address(0) || replacementMember_ == address(0) || client_ == address(0)) revert Unauthorized();
        if (defaultingMember_ == replacementMember_ || defaultingMember_ == client_ || replacementMember_ == client_) revert Unauthorized();
        if (deadline_ <= block.timestamp) revert InvalidDeadline();
        caseId = caseId_;
        caseData = CaseData(State.DRAFT, bytes32(0), 0, deadline_, defaultingMember_, replacementMember_, client_);
        roles[defaultingMember_] = Role.DEFAULTING_MEMBER;
        roles[replacementMember_] = Role.REPLACEMENT_MEMBER;
        roles[client_] = Role.CLIENT;
        participant[defaultingMember_] = true;
        participant[replacementMember_] = true;
        participant[client_] = true;
    }

    modifier onlyRole(Role role) {
        if (!participant[msg.sender] || roles[msg.sender] != role) revert Unauthorized();
        _;
    }

    function getCase() external view returns (CaseData memory) { return caseData; }
    function roleOf(address account) external view returns (Role) { return roles[account]; }

    function commitPackage(bytes32 packageHash) external onlyRole(Role.DEFAULTING_MEMBER) {
        if (caseData.state != State.DRAFT && caseData.state != State.EXCEPTION) revert InvalidState();
        if (packageHash == bytes32(0)) revert EmptyCommitment();
        if (usedCommitments[packageHash]) revert DuplicateCommitment();
        if (block.timestamp >= caseData.deadline) revert DeadlinePassed();
        usedCommitments[packageHash] = true;
        caseData.packageHash = packageHash;
        caseData.packageVersion += 1;
        approvals[Role.DEFAULTING_MEMBER] = false;
        approvals[Role.REPLACEMENT_MEMBER] = false;
        approvals[Role.CLIENT] = false;
        _transition(State.COMMITTED, keccak256("PACKAGE_COMMITTED"));
        emit PackageCommitted(packageHash, caseData.packageVersion, msg.sender);
    }

    function approvePackage(bytes32 packageHash, uint64 version) external {
        if (!participant[msg.sender]) revert Unauthorized();
        if (caseData.state != State.COMMITTED && caseData.state != State.PORTING_WINDOW_OPEN) revert InvalidState();
        if (packageHash != caseData.packageHash || version != caseData.packageVersion) revert StalePackage();
        approvals[roles[msg.sender]] = true;
        emit ParticipantApproved(roles[msg.sender], packageHash, version, msg.sender);
    }

    function startDrill() external onlyRole(Role.REPLACEMENT_MEMBER) {
        if (caseData.state != State.COMMITTED) revert InvalidState();
        if (block.timestamp >= caseData.deadline) revert DeadlinePassed();
        _transition(State.PORTING_WINDOW_OPEN, keccak256("DRILL_STARTED"));
    }

    function evaluateDeadline() external {
        if (caseData.state != State.PORTING_WINDOW_OPEN) revert InvalidState();
        if (block.timestamp <= caseData.deadline) {
            emit DeadlineEvaluated(false, caseData.deadline, msg.sender);
            revert DeadlineNotPassed();
        }
        _transition(State.SLA_BREACHED, keccak256("SLA_BREACH"));
        emit ExceptionRaised(keccak256("SLA_BREACH"), msg.sender);
        emit DeadlineEvaluated(true, caseData.deadline, msg.sender);
    }

    function completePorting(bytes32 packageHash, uint64 version) external onlyRole(Role.REPLACEMENT_MEMBER) {
        if (caseData.state != State.PORTING_WINDOW_OPEN) revert InvalidState();
        if (packageHash != caseData.packageHash || version != caseData.packageVersion) revert StalePackage();
        if (block.timestamp >= caseData.deadline) revert DeadlinePassed();
        if (!approvals[Role.DEFAULTING_MEMBER] || !approvals[Role.REPLACEMENT_MEMBER] || !approvals[Role.CLIENT]) revert MissingApproval();
        _transition(State.PORTING_COMPLETED, keccak256("PORTING_COMPLETED"));
    }

    function raiseException(bytes32 code) external {
        if (!participant[msg.sender]) revert Unauthorized();
        if (caseData.state == State.PORTING_COMPLETED || caseData.state == State.SLA_BREACHED) revert InvalidState();
        _transition(State.EXCEPTION, code);
        emit ExceptionRaised(code, msg.sender);
    }

    function _transition(State next, bytes32 reason) internal {
        State previous = caseData.state;
        caseData.state = next;
        emit StateTransition(previous, next, msg.sender, reason);
    }
}
