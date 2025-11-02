import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './CertificatePanel.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function CertificatePanel({ submission }) {
  const [certificate, setCertificate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (submission && submission.plagiarismScore <= 0.2) {
      fetchCertificate();
    }
  }, [submission]);

  const fetchCertificate = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${API_URL}/submissions/${submission._id}/certificate`);
      setCertificate(response.data.certificate);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load certificate');
    } finally {
      setLoading(false);
    }
  };

  const downloadCertificate = () => {
    window.open(`${API_URL}/submissions/${submission._id}/certificate/download`, '_blank');
  };

  const downloadImage = () => {
    if (!certificate) return;
    
    const link = document.createElement('a');
    link.href = certificate.image;
    link.download = `certificate-${submission.title}-${submission.author}.svg`;
    link.click();
  };

  const downloadJPG = () => {
    window.open(`${API_URL}/submissions/${submission._id}/certificate/download-jpg`, '_blank');
  };

  if (!submission) return null;

  const plagiarismPercent = (submission.plagiarismScore * 100).toFixed(1);
  const isEligible = submission.plagiarismScore <= 0.2;

  return (
    <div className="certificate-panel">
      <h2>🏆 NFT Certificate</h2>
      
      {isEligible ? (
        <div className="certificate-eligible">
          <div className="success-badge">
            <span className="checkmark">✓</span>
            <h3>Eligible for Certificate!</h3>
          </div>
          
          <p className="score-display">
            Plagiarism Score: <strong className="score-good">{plagiarismPercent}%</strong>
          </p>
          
          {loading && <p>Loading certificate...</p>}
          
          {error && <p className="error-text">{error}</p>}
          
          {certificate && (
            <div className="certificate-preview">
              <div className="certificate-details">
                <h4>{certificate.name}</h4>
                <p>{certificate.description}</p>
                
                <div className="certificate-attributes">
                  {certificate.attributes.map((attr, idx) => (
                    <div key={idx} className="attribute">
                      <span className="attr-label">{attr.trait_type}:</span>
                      <span className="attr-value">{attr.value}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="certificate-actions">
                <button onClick={downloadJPG} className="btn-download">
                  📸 Download Certificate (High-Quality PNG with QR Code)
                </button>
                <button onClick={downloadCertificate} className="btn-download">
                  📥 Download NFT Metadata (JSON)
                </button>
              </div>
              
              <p style={{marginTop: '1rem', color: '#666', fontSize: '0.9rem'}}>
                ℹ️ Click the PNG button to download your crystal-clear certificate (3600x2700 resolution)
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="certificate-ineligible">
          <div className="warning-badge">
            <span className="warning-icon">⚠️</span>
            <h3>Not Eligible for Certificate</h3>
          </div>
          
          <p className="score-display">
            Plagiarism Score: <strong className="score-bad">{plagiarismPercent}%</strong>
          </p>
          
          <p className="requirement-text">
            Certificate requires plagiarism score below <strong>20%</strong>
          </p>
          
          {submission.matches && submission.matches.length > 0 && (
            <div className="matches-info">
              <h4>Similar Submissions Found:</h4>
              <ul>
                {submission.matches.map((match, idx) => (
                  <li key={idx}>
                    {match.teamName} - {(match.similarity * 100).toFixed(1)}% similar
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default CertificatePanel;
