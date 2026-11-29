// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @notice Synthetic portability lifecycle evidence. No client positions or documents are stored here.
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
    mapping(Role => bytes32) public approvedPackageHash;
    mapping(Role => uint64) public approvedPackageVersion;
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

    modifier beforeDeadline() {
        if (block.timestamp >= caseData.deadline) revert DeadlinePassed();
        _;
    }

    function getCase() external view returns (CaseData memory) { return caseData; }
    function roleOf(address account) external view returns (Role) { return roles[account]; }
    function approvals(Role role) external view returns (bool) {
        return approvedPackageHash[role] == caseData.packageHash && approvedPackageVersion[role] == caseData.packageVersion && caseData.packageVersion != 0;
    }

    function commitPackage(bytes32 packageHash) external onlyRole(Role.DEFAULTING_MEMBER) beforeDeadline {
        if (caseData.state != State.DRAFT && caseData.state != State.EXCEPTION) revert InvalidState();
        if (packageHash == bytes32(0)) revert EmptyCommitment();
        if (usedCommitments[packageHash]) revert DuplicateCommitment();
        usedCommitments[packageHash] = true;
        caseData.packageHash = packageHash;
        caseData.packageVersion += 1;
        _transition(State.COMMITTED, keccak256("PACKAGE_COMMITTED"));
        emit PackageCommitted(packageHash, caseData.packageVersion, msg.sender);
    }

    function approvePackage(bytes32 packageHash, uint64 version) external onlyRole(Role.DEFAULTING_MEMBER) beforeDeadline { _approve(Role.DEFAULTING_MEMBER, packageHash, version); }
    function approvePackage(bytes32 packageHash, uint64 version) external onlyRole(Role.REPLACEMENT_MEMBER) beforeDeadline { _approve(Role.REPLACEMENT_MEMBER, packageHash, version); }
    function approvePackage(bytes32 packageHash, uint64 version) external onlyRole(Role.CLIENT) beforeDeadline { _approve(Role.CLIENT, packageHash, version); }

    function _approve(Role role, bytes32 packageHash, uint64 version) internal {
        if (caseData.state != State.COMMITTED && caseData.state != State.PORTING_WINDOW_OPEN) revert InvalidState();
        if (packageHash != caseData.packageHash || version != caseData.packageVersion) revert StalePackage();
        approvedPackageHash[role] = packageHash;
        approvedPackageVersion[role] = version;
        emit ParticipantApproved(role, packageHash, version, msg.sender);
    }

    function startDrill() external onlyRole(Role.REPLACEMENT_MEMBER) beforeDeadline {
        if (caseData.state != State.COMMITTED) revert InvalidState();
        if (!_allApproved()) revert MissingApproval();
        _transition(State.PORTING_WINDOW_OPEN, keccak256("DRILL_STARTED"));
    }

    function evaluateDeadline() external {
        if (caseData.state != State.PORTING_WINDOW_OPEN) revert InvalidState();
        if (block.timestamp < caseData.deadline) revert DeadlineNotPassed();
        _transition(State.SLA_BREACHED, keccak256("SLA_BREACH"));
        emit ExceptionRaised(keccak256("SLA_BREACH"), msg.sender);
        emit DeadlineEvaluated(true, caseData.deadline, msg.sender);
    }

    function completePorting(bytes32 packageHash, uint64 version) external onlyRole(Role.REPLACEMENT_MEMBER) beforeDeadline {
        if (caseData.state != State.PORTING_WINDOW_OPEN) revert InvalidState();
        if (packageHash != caseData.packageHash || version != caseData.packageVersion) revert StalePackage();
        if (!_allApproved()) revert MissingApproval();
        _transition(State.PORTING_COMPLETED, keccak256("PORTING_COMPLETED"));
    }

    function raiseException(bytes32 code) external {
        if (!participant[msg.sender]) revert Unauthorized();
        if (caseData.state == State.PORTING_COMPLETED || caseData.state == State.SLA_BREACHED) revert InvalidState();
        if (code == bytes32(0)) revert EmptyCommitment();
        _transition(State.EXCEPTION, code);
        emit ExceptionRaised(code, msg.sender);
    }

    function _allApproved() internal view returns (bool) {
        return approvedPackageHash[Role.DEFAULTING_MEMBER] == caseData.packageHash && approvedPackageVersion[Role.DEFAULTING_MEMBER] == caseData.packageVersion
            && approvedPackageHash[Role.REPLACEMENT_MEMBER] == caseData.packageHash && approvedPackageVersion[Role.REPLACEMENT_MEMBER] == caseData.packageVersion
            && approvedPackageHash[Role.CLIENT] == caseData.packageHash && approvedPackageVersion[Role.CLIENT] == caseData.packageVersion;
    }

    function _transition(State next, bytes32 reason) internal {
        State previous = caseData.state;
        caseData.state = next;
        emit StateTransition(previous, next, msg.sender, reason);
    }
}
