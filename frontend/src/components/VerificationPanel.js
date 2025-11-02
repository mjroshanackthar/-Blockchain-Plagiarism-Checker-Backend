import React, { useState } from 'react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function VerificationPanel({ submission }) {
  const [verificationData, setVerificationData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/submissions/${submission._id}/verify`);
      setVerificationData(response.data);
    } catch (error) {
      console.error('Verification failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="verification-panel">
      <h2>Verification Details</h2>
      
      <div className="submission-details">
        <h3>{submission.title}</h3>
        <p><strong>Author:</strong> {submission.author}</p>
        <p><strong>Hash:</strong> {submission.contentHash}</p>
        <p><strong>Submitted:</strong> {new Date(submission.timestamp).toLocaleString()}</p>
        
        {submission.blockchainTxHash && (
          <p>
            <strong>Blockchain TX:</strong>{' '}
            <code style={{fontSize: '0.8rem', background: '#f0f0f0', padding: '2px 6px', borderRadius: '3px'}}>
              {submission.blockchainTxHash}
            </code>
            <br/>
            <small style={{color: '#28a745', marginTop: '4px', display: 'inline-block'}}>
              ✅ Verified on Local Hardhat Network (http://127.0.0.1:8545)
            </small>
          </p>
        )}
      </div>

      <button onClick={handleVerify} disabled={loading}>
        {loading ? 'Verifying...' : 'Verify on Blockchain'}
      </button>

      {verificationData && (
        <div className="verification-result">
          <h4>{verificationData.verified ? '✅ Verified' : '❌ Not Verified'}</h4>
          <p><strong>On-chain Data:</strong> {verificationData.blockchain.teamName}</p>
          <p><strong>On-chain Time:</strong> {new Date(verificationData.blockchain.timestamp).toLocaleString()}</p>
          <p><strong>Submitter:</strong> {verificationData.blockchain.submitter}</p>
        </div>
      )}
    </div>
  );
}

export default VerificationPanel;
