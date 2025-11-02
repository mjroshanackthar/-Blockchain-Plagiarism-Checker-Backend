import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SubmissionForm from './components/SubmissionForm';
import SubmissionList from './components/SubmissionList';
import VerificationPanel from './components/VerificationPanel';
import CertificatePanel from './components/CertificatePanel';
import VerifyCertificate from './components/VerifyCertificate';
import './App.css';

function HomePage() {
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleSubmissionSuccess = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🔍 Blockchain Plagiarism Checker</h1>
        <p>Proof of Originality with NFT Certificates</p>
      </header>

      <main className="App-main">
        <div className="container">
          <SubmissionForm onSuccess={handleSubmissionSuccess} />
          
          <div className="results-section">
            <SubmissionList 
              refreshTrigger={refreshTrigger}
              onSelect={setSelectedSubmission}
            />
            
            {selectedSubmission && (
              <div className="details-panel">
                <VerificationPanel submission={selectedSubmission} />
                <CertificatePanel submission={selectedSubmission} />
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="App-footer">
        <p>Powered by Blockchain • NFT Certificates • Plagiarism Detection</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/verify/:id" element={<VerifyCertificate />} />
      </Routes>
    </Router>
  );
}

export default App;
