import React, { useState } from 'react';
import { careerAPI } from '../services/api';

const Career = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('');
  const [datetime, setDatetime] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const username = localStorage.getItem('username');
      await careerAPI.create({
        name,
        email,
        topic,
        datetime,
        username: username || '',
      });
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setName('');
        setEmail('');
        setTopic('');
        setDatetime('');
      }, 3000);
    } catch (err) {
      setError(err.message || 'Booking failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <header className="hero">
        <div className="hero-content">
          <h1>Career Guidance</h1>
          <p>Explore opportunities and connect with career advisors.</p>
        </div>
      </header>

      <section className="services">
        <h2>Book Career Counseling</h2>
        <p>Get advice and connect with career mentors.</p>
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
          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            required
          >
            <option value="">Select Topic</option>
            <option value="resume">Resume Review</option>
            <option value="interview">Mock Interview</option>
            <option value="career-path">Career Path Planning</option>
          </select>
          <input
            type="datetime-local"
            value={datetime}
            onChange={(e) => setDatetime(e.target.value)}
            required
          />
          <button className="form-btn" type="submit" disabled={loading}>
            {loading ? 'Booking...' : 'Book Session'}
          </button>
        </form>
        {error && <div className="error" style={{ textAlign: 'center', marginTop: '10px' }}>{error}</div>}
      </section>

      {showSuccess && (
        <div className="success-popup">
          ✅ Session booked successfully!
        </div>
      )}
    </>
  );
};

export default Career;

