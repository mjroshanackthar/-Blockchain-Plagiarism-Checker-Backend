import { ethers } from 'ethers';
import { hashToBytes32 } from '../utils/hashUtils.js';

const CONTRACT_ABI = [
  "function registerSubmission(bytes32 contentHash, string memory teamName) public returns (uint256)",
  "function getSubmission(bytes32 contentHash) public view returns (uint256 timestamp, string memory teamName, address submitter)",
  "function markOriginal(bytes32 contentHash, bool isOriginal) public"
];

let provider;
let wallet;
let contract;

function initBlockchain() {
  if (!provider) {
    provider = new ethers.JsonRpcProvider(process.env.POLYGON_RPC_URL);
    wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
    contract = new ethers.Contract(process.env.CONTRACT_ADDRESS, CONTRACT_ABI, wallet);
  }
}

/**
 * Register submission hash on blockchain
 */
async function registerOnBlockchain(contentHash, teamName) {
  try {
    initBlockchain();
    
    const bytes32Hash = hashToBytes32(contentHash);
    const tx = await contract.registerSubmission(bytes32Hash, teamName);
    const receipt = await tx.wait();
    
    console.log(`✅ Registered on blockchain: ${receipt.hash}`);
    return receipt.hash;
  } catch (error) {
    console.error('Blockchain registration error:', error);
    throw new Error('Failed to register on blockchain');
  }
}

/**
 * Verify submission exists on blockchain
 */
async function verifyOnBlockchain(contentHash) {
  try {
    initBlockchain();
    
    const bytes32Hash = hashToBytes32(contentHash);
    const [timestamp, teamName, submitter] = await contract.getSubmission(bytes32Hash);
    
    return {
      hash: contentHash,
      timestamp: new Date(Number(timestamp) * 1000),
      teamName,
      submitter,
      exists: Number(timestamp) > 0
    };
  } catch (error) {
    console.error('Blockchain verification error:', error);
    throw new Error('Failed to verify on blockchain');
  }
}

/**
 * Mark submission as original/plagiarized (admin only)
 */
async function markOriginalOnBlockchain(contentHash, isOriginal) {
  try {
    initBlockchain();
    
    const bytes32Hash = hashToBytes32(contentHash);
    const tx = await contract.markOriginal(bytes32Hash, isOriginal);
    await tx.wait();
    
    return true;
  } catch (error) {
    console.error('Mark original error:', error);
    throw new Error('Failed to mark on blockchain');
  }
}

export { registerOnBlockchain, verifyOnBlockchain, markOriginalOnBlockchain };
