import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './SubmissionList.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function SubmissionList({ refreshTrigger, onSelect }) {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSubmissions();
  }, [refreshTrigger]);

  const fetchSubmissions = async () => {
    try {
      const response = await axios.get(`${API_URL}/submissions`);
      setSubmissions(response.data);
    } catch (error) {
      console.error('Failed to fetch submissions:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading submissions...</div>;

  return (
    <div className="submission-list">
      <h2>All Submissions ({submissions.length})</h2>
      
      <div className="submissions-grid">
        {submissions.map((sub) => (
          <div 
            key={sub._id} 
            className="submission-card"
            onClick={() => onSelect(sub)}
          >
            <h3>{sub.title}</h3>
            <p className="author">by {sub.author}</p>
            <p className="hash">{sub.contentHash.slice(0, 16)}...</p>
            <p className="timestamp">
              {new Date(sub.timestamp).toLocaleString()}
            </p>
            <div className="score">
              <span className={sub.plagiarismScore > 0.7 ? 'high' : 'low'}>
                {(sub.plagiarismScore * 100).toFixed(0)}% similarity
              </span>
            </div>
            {sub.blockchainTxHash && (
              <span style={{fontSize: '0.75rem', color: '#28a745'}}>
                ✅ On Blockchain
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default SubmissionList;
