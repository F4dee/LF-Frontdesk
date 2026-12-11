import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { enrollmentAPI } from '../services/api';

const Enrollment = () => {
  const [courseCode, setCourseCode] = useState('');
  const [startDate, setStartDate] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const username = localStorage.getItem('username');
      await enrollmentAPI.create({
        courseCode,
        startDate,
        username: username || '',
      });
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setCourseCode('');
        setStartDate('');
      }, 3000);
    } catch (err) {
      setError(err.message || 'Enrollment failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <header className="hero">
        <div className="hero-content">
          <h1>Enrollment & Scheduling</h1>
          <p>Manage your course registration and academic schedule with ease.</p>
        </div>
      </header>

      <section className="services">
        <h2>Course Enrollment</h2>
        <p>Register for courses and manage your schedule.</p>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter Course Code"
            value={courseCode}
            onChange={(e) => setCourseCode(e.target.value)}
            required
          />
          <input
            type="date"
            placeholder="Select Start Date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            required
          />
          <button className="hero btn" type="submit" disabled={loading}>
            {loading ? 'Enrolling...' : 'Enroll'}
          </button>
        </form>
        {error && <div className="error" style={{ textAlign: 'center', marginTop: '10px' }}>{error}</div>}
      </section>

      {showSuccess && (
        <div className="success-popup">
          ✅ Enrollment successful!
        </div>
      )}
    </>
  );
};

export default Enrollment;

