// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract PlagiarismProof {
    struct Submission {
        uint256 timestamp;
        string teamName;
        address submitter;
        bool isOriginal;
        bool reviewed;
    }

    mapping(bytes32 => Submission) public submissions;
    address public owner;

    event SubmissionRegistered(
        bytes32 indexed contentHash,
        string teamName,
        address submitter,
        uint256 timestamp
    );

    event OriginalityMarked(
        bytes32 indexed contentHash,
        bool isOriginal
    );

    constructor() {
        owner = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this");
        _;
    }

    /**
     * Register a new submission hash
     */
    function registerSubmission(
        bytes32 contentHash,
        string memory teamName
    ) public returns (uint256) {
        require(submissions[contentHash].timestamp == 0, "Hash already registered");
        
        submissions[contentHash] = Submission({
            timestamp: block.timestamp,
            teamName: teamName,
            submitter: msg.sender,
            isOriginal: false,
            reviewed: false
        });

        emit SubmissionRegistered(contentHash, teamName, msg.sender, block.timestamp);
        
        return block.timestamp;
    }

    /**
     * Get submission details
     */
    function getSubmission(bytes32 contentHash) 
        public 
        view 
        returns (
            uint256 timestamp,
            string memory teamName,
            address submitter
        ) 
    {
        Submission memory sub = submissions[contentHash];
        return (sub.timestamp, sub.teamName, sub.submitter);
    }

    /**
     * Mark submission as original or plagiarized (admin only)
     */
    function markOriginal(bytes32 contentHash, bool isOriginal) public onlyOwner {
        require(submissions[contentHash].timestamp > 0, "Submission not found");
        
        submissions[contentHash].isOriginal = isOriginal;
        submissions[contentHash].reviewed = true;

        emit OriginalityMarked(contentHash, isOriginal);
    }

    /**
     * Check if content hash exists
     */
    function exists(bytes32 contentHash) public view returns (bool) {
        return submissions[contentHash].timestamp > 0;
    }
}
