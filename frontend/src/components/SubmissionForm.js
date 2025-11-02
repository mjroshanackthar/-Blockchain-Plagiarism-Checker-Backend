import React, { useState } from 'react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function SubmissionForm({ onSuccess }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await axios.post(`${API_URL}/submissions`, {
        title,
        author,
        content
      });

      setResult(response.data);
      setTitle('');
      setAuthor('');
      setContent('');
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.error || 'Submission failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="submission-form">
      <h2>Submit Your Work</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Project Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter your project title"
            required
          />
        </div>

        <div className="form-group">
          <label>Author Name</label>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Enter author name"
            required
          />
        </div>

        <div className="form-group">
          <label>Content (Text/Code)</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Paste your text or code here..."
            rows="10"
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Processing...' : 'Submit & Register on Blockchain'}
        </button>
      </form>

      {error && (
        <div className="alert alert-error">
          ❌ {error}
        </div>
      )}

      {result && (
        <div className="alert alert-success">
          <h3>✅ Submission Registered!</h3>
          <p><strong>Title:</strong> {result.submission.title}</p>
          <p><strong>Author:</strong> {result.submission.author}</p>
          <p><strong>Hash:</strong> {result.submission.contentHash}</p>
          {result.submission.blockchainTxHash && (
            <p><strong>Blockchain TX:</strong> 
              <code style={{fontSize: '0.85rem', background: '#f0f0f0', padding: '4px 8px', borderRadius: '4px'}}>
                {result.submission.blockchainTxHash}
              </code>
              <br/>
              <small style={{color: '#666'}}>✅ Registered on Local Hardhat Network</small>
            </p>
          )}
          <p><strong>Plagiarism Score:</strong> {(result.submission.plagiarismScore * 100).toFixed(1)}%</p>
          {result.submission.matches.length > 0 && (
            <div className="matches">
              <strong>⚠️ Similar submissions found:</strong>
              <ul>
                {result.submission.matches.map((match, idx) => (
                  <li key={idx}>
                    {match.title} by {match.author} - {(match.similarity * 100).toFixed(1)}% similar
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

export default SubmissionForm;
