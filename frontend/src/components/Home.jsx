import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/dashboard');
  };

  return (
    <div className="home-container">
      <section className="home-hero">
        <div className="home-hero-content">
          <h1>Welcome to LF Desk Portal</h1>
          <p className="home-subtitle">Your all-in-one platform for streamlined student services</p>
          <button className="home-cta-btn" onClick={handleGetStarted}>
            Go to Dashboard
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;
