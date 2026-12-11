import React from 'react';

const About = () => {
  return (
    <div className="about-container">
      <header className="about-hero">
        <div className="about-hero-content">
          <div className="about-hero-badge">Welcome</div>
          <h1>About LF Desk Portal</h1>
          <p className="about-hero-subtitle">Empowering students with seamless access to essential services</p>
          <div className="about-hero-decoration"></div>
        </div>
      </header>

      <section className="about-content">
        <div className="about-section">
          <div className="about-section-header">
            <span className="about-section-number">01</span>
            <h2 className="about-section-title">Our Mission</h2>
          </div>
          <div className="about-mission-content">
            <div className="about-mission-icon">🎯</div>
            <p>
              LF Desk Portal is dedicated to simplifying and streamlining the student experience by providing 
              a centralized platform for all essential academic and support services. We believe that students 
              should focus on learning and growing, not navigating complex administrative processes.
            </p>
            <p>
              Our mission is to create an intuitive, accessible, and efficient digital environment where 
              students can easily manage their academic journey, access resources, and connect with the 
              support they need to succeed.
            </p>
          </div>
        </div>

        <div className="about-section">
          <div className="about-section-header">
            <span className="about-section-number">02</span>
            <h2 className="about-section-title">What We Offer</h2>
          </div>
          <div className="about-services-grid">
            <div className="about-service-card about-card-enrollment">
              <div className="about-service-icon-wrapper">
                <div className="about-service-icon">📚</div>
              </div>
              <h3>Enrollment & Scheduling</h3>
              <p>
                Streamlined course registration and schedule management. Register for classes, view your 
                academic calendar, and manage your course load all in one place.
              </p>
            </div>
            <div className="about-service-card about-card-document">
              <div className="about-service-icon-wrapper">
                <div className="about-service-icon">📄</div>
              </div>
              <h3>Document Requests</h3>
              <p>
                Request official transcripts, certificates, enrollment letters, and other important 
                documents with just a few clicks. Track your requests in real-time.
              </p>
            </div>
            <div className="about-service-card about-card-career">
              <div className="about-service-icon-wrapper">
                <div className="about-service-icon">💼</div>
              </div>
              <h3>Career Guidance</h3>
              <p>
                Connect with career advisors and counselors to plan your professional future. Book 
                consultations, explore career paths, and get personalized guidance.
              </p>
            </div>
            <div className="about-service-card about-card-mental">
              <div className="about-service-icon-wrapper">
                <div className="about-service-icon">💚</div>
              </div>
              <h3>Mental Health Support</h3>
              <p>
                Access wellness resources and counseling services. Your mental health matters, and we're 
                here to support you throughout your academic journey.
              </p>
            </div>
          </div>
        </div>

        <div className="about-section">
          <div className="about-section-header">
            <span className="about-section-number">03</span>
            <h2 className="about-section-title">Our Values</h2>
          </div>
          <div className="about-values-grid">
            <div className="about-value-item">
              <div className="about-value-icon-wrapper">
                <div className="about-value-icon">♿</div>
              </div>
              <h3>Accessibility</h3>
              <p>
                We ensure that all students can easily access and use our platform, regardless of their 
                technical background or circumstances.
              </p>
            </div>
            <div className="about-value-item">
              <div className="about-value-icon-wrapper">
                <div className="about-value-icon">⚡</div>
              </div>
              <h3>Efficiency</h3>
              <p>
                We streamline processes to save you time and reduce administrative burden, allowing you 
                to focus on what matters most - your education.
              </p>
            </div>
            <div className="about-value-item">
              <div className="about-value-icon-wrapper">
                <div className="about-value-icon">🤝</div>
              </div>
              <h3>Support</h3>
              <p>
                We're committed to providing comprehensive support services that address both academic 
                and personal needs throughout your student journey.
              </p>
            </div>
            <div className="about-value-item">
              <div className="about-value-icon-wrapper">
                <div className="about-value-icon">🚀</div>
              </div>
              <h3>Innovation</h3>
              <p>
                We continuously improve our platform with new features and technologies to better serve 
                our student community.
              </p>
            </div>
          </div>
        </div>

        <div className="about-cta">
          <div className="about-cta-content">
            <h2>Get Started Today</h2>
            <p>
              Whether you're a new student just starting your journey or a returning student looking to 
              streamline your experience, LF Desk Portal is here to help. Create an account today and 
              discover how easy managing your academic life can be.
            </p>
            <div className="about-cta-decoration"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

