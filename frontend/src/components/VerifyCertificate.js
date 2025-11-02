import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import './VerifyCertificate.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function VerifyCertificate() {
  const { id } = useParams();
  const [submission, setSubmission] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchSubmission();
  }, [id]);

  const fetchSubmission = async () => {
    try {
      const response = await axios.get(`${API_URL}/submissions/${id}`);
      setSubmission(response.data);
    } catch (err) {
      setError('Certificate not found or invalid');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="verify-container">
        <div className="verify-card">
          <h2>Verifying Certificate...</h2>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="verify-container">
        <div className="verify-card error">
          <h2>❌ Verification Failed</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  const isOriginal = submission.plagiarismScore <= 0.2;

  return (
    <div className="verify-container">
      <div className="verify-card">
        <div className="verify-header">
          <h1>🏆 NFT Certificate Verification</h1>
          {isOriginal ? (
            <div className="status-badge success">
              <span className="icon">✓</span>
              <span>VERIFIED ORIGINAL</span>
            </div>
          ) : (
            <div className="status-badge warning">
              <span className="icon">⚠</span>
              <span>HIGH PLAGIARISM</span>
            </div>
          )}
        </div>

        {isOriginal && (
          <div className="certificate-banner">
            <h2>INNOVATORS BLOCKCHAIN</h2>
            <h3>PLAGIARISM VERIFIED CERTIFICATION</h3>
            <p className="cert-description">
              This certificate verifies that "<strong>{submission.title}</strong>" by <strong>{submission.author}</strong> has been verified as original content with a plagiarism score of {(submission.plagiarismScore * 100).toFixed(1)}%. Verified on blockchain.
            </p>
          </div>
        )}

        <div className="verify-details">
          <h2>Certificate Details</h2>
          
          <div className="detail-row">
            <span className="label">Certificate ID:</span>
            <span className="value">{submission._id}</span>
          </div>

          <div className="detail-row">
            <span className="label">Project Title:</span>
            <span className="value">{submission.title}</span>
          </div>

          <div className="detail-row">
            <span className="label">Author:</span>
            <span className="value">{submission.author}</span>
          </div>

          <div className="detail-row">
            <span className="label">Plagiarism Score:</span>
            <span className={`value score ${isOriginal ? 'good' : 'bad'}`}>
              {(submission.plagiarismScore * 100).toFixed(1)}%
            </span>
          </div>

          <div className="detail-row">
            <span className="label">Submission Date:</span>
            <span className="value">{new Date(submission.timestamp).toLocaleString()}</span>
          </div>

          <div className="detail-row">
            <span className="label">Content Hash:</span>
            <span className="value hash">{submission.contentHash}</span>
          </div>

          {submission.blockchainTxHash && (
            <div className="detail-row">
              <span className="label">Blockchain TX:</span>
              <span className="value hash">{submission.blockchainTxHash}</span>
            </div>
          )}
        </div>

        {isOriginal ? (
          <div className="verify-message success">
            <h3>✅ Eligible for Certificate!</h3>
            <p><strong>Plagiarism Score: {(submission.plagiarismScore * 100).toFixed(1)}%</strong></p>
            <p>This certificate is authentic and verified on blockchain.</p>
            <p>The certificate was issued by Innovators Blockchain Plagiarism Checker.</p>
          </div>
        ) : (
          <div className="verify-message warning">
            <h3>⚠️ High Plagiarism Detected</h3>
            <p>This submission has a plagiarism score of {(submission.plagiarismScore * 100).toFixed(1)}%, which exceeds the 20% threshold for certification.</p>
            {submission.matches && submission.matches.length > 0 && (
              <div className="matches">
                <h4>Similar submissions found:</h4>
                <ul>
                  {submission.matches.map((match, idx) => (
                    <li key={idx}>
                      {match.title} by {match.author} - {(match.similarity * 100).toFixed(1)}% similar
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        <div className="verify-footer">
          <p>Powered by Innovators Blockchain Plagiarism Checker</p>
          <a href="/" className="back-link">← Back to Home</a>
        </div>
      </div>
    </div>
  );
}

export default VerifyCertificate;
