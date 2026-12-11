import React, { useState } from 'react';
import { documentAPI } from '../services/api';

const Documents = () => {
  const [fullName, setFullName] = useState('');
  const [documentType, setDocumentType] = useState('');
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const username = localStorage.getItem('username');
      await documentAPI.create({
        fullName,
        documentType,
        additionalInfo,
        username: username || '',
      });
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setFullName('');
        setDocumentType('');
        setAdditionalInfo('');
      }, 3000);
    } catch (err) {
      setError(err.message || 'Request submission failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <header className="hero">
        <div className="hero-content">
          <h1>Document Requests</h1>
          <p>Request and track official documents such as transcripts and certificates.</p>
        </div>
      </header>

      <section className="services">
        <h2>Request Official Documents</h2>
        <p>Submit requests and track document status.</p>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
          <select
            value={documentType}
            onChange={(e) => setDocumentType(e.target.value)}
            required
          >
            <option value="">Select Document Type</option>
            <option value="transcript">Transcript</option>
            <option value="certificate">Graduation Certificate</option>
            <option value="enrollment">Enrollment Letter</option>
          </select>
          <textarea
            placeholder="Additional Information (optional)"
            value={additionalInfo}
            onChange={(e) => setAdditionalInfo(e.target.value)}
          />
          <button className="btn" type="submit" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Request'}
          </button>
        </form>
        {error && <div className="error" style={{ textAlign: 'center', marginTop: '10px' }}>{error}</div>}
      </section>

      {showSuccess && (
        <div className="success-popup">
          ✅ Request submitted successfully!
        </div>
      )}
    </>
  );
};

export default Documents;

