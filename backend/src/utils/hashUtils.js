import crypto from 'crypto';

/**
 * Compute SHA-256 hash of content
 */
function computeHash(content) {
  return crypto
    .createHash('sha256')
    .update(content.trim())
    .digest('hex');
}

/**
 * Convert hash string to bytes32 format for Solidity
 */
function hashToBytes32(hash) {
  return '0x' + hash;
}

export { computeHash, hashToBytes32 };
