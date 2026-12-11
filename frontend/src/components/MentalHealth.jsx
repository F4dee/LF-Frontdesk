import React, { useState } from 'react';
import { mentalHealthAPI } from '../services/api';

const MentalHealth = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [concern, setConcern] = useState('');
  const [date, setDate] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const username = localStorage.getItem('username');
      await mentalHealthAPI.create({
        name,
        email,
        concern,
        date,
        username: username || '',
      });
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setName('');
        setEmail('');
        setConcern('');
        setDate('');
      }, 3000);
    } catch (err) {
      setError(err.message || 'Request failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <header className="hero">
        <div className="hero-content">
          <h1>Mental Health Support</h1>
          <p>Get access to wellness resources and schedule counseling services.</p>
        </div>
      </header>

      <section className="services">
        <h2>Request Mental Health Support</h2>
        <p>Find support resources, contact professionals, and book sessions.</p>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <textarea
            placeholder="Briefly describe your concern..."
            value={concern}
            onChange={(e) => setConcern(e.target.value)}
            required
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
          <button className="form-btn" type="submit" disabled={loading}>
            {loading ? 'Submitting...' : 'Request Support'}
          </button>
        </form>
        {error && <div className="error" style={{ textAlign: 'center', marginTop: '10px' }}>{error}</div>}
      </section>

      {showSuccess && (
        <div className="success-popup">
          ✅ Support request successfully submitted!
        </div>
      )}
    </>
  );
};

export default MentalHealth;

