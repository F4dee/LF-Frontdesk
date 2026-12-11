import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { enrollmentAPI, documentAPI, careerAPI, mentalHealthAPI } from '../services/api';

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    enrollments: 0,
    documents: 0,
    career: 0,
    mentalHealth: 0,
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const username = localStorage.getItem('username');
      const [enrollments, documents, career, mentalHealth] = await Promise.all([
        enrollmentAPI.getAll(username).catch(() => []),
        documentAPI.getAll(username).catch(() => []),
        careerAPI.getAll(username).catch(() => []),
        mentalHealthAPI.getAll(username).catch(() => []),
      ]);

      setStats({
        enrollments: Array.isArray(enrollments) ? enrollments.length : 0,
        documents: Array.isArray(documents) ? documents.length : 0,
        career: Array.isArray(career) ? career.length : 0,
        mentalHealth: Array.isArray(mentalHealth) ? mentalHealth.length : 0,
      });

      // Create recent activity list with proper date objects for sorting
      const activities = [];
      
      if (Array.isArray(enrollments)) {
        enrollments.forEach((item) => {
          const dateObj = item.startDate ? new Date(item.startDate) : null;
          activities.push({
            type: 'Enrollment',
            title: `Course: ${item.courseCode || 'N/A'}`,
            date: dateObj,
            dateDisplay: dateObj ? dateObj.toLocaleDateString() : 'N/A',
            id: item.id,
          });
        });
      }
      
      if (Array.isArray(documents)) {
        documents.forEach((item) => {
          // Document requests don't have a date field, use current date or creation time
          const dateObj = new Date(); // Use current date as fallback
          activities.push({
            type: 'Document Request',
            title: `${item.documentType || 'Document'} - ${item.fullName || 'N/A'}`,
            date: dateObj,
            dateDisplay: dateObj.toLocaleDateString(),
            id: item.id,
          });
        });
      }
      
      if (Array.isArray(career)) {
        career.forEach((item) => {
          const dateObj = item.datetime ? new Date(item.datetime) : null;
          activities.push({
            type: 'Career Guidance',
            title: `${item.topic || 'Session'} - ${item.name || 'N/A'}`,
            date: dateObj,
            dateDisplay: dateObj ? dateObj.toLocaleDateString() : 'N/A',
            id: item.id,
          });
        });
      }
      
      if (Array.isArray(mentalHealth)) {
        mentalHealth.forEach((item) => {
          const dateObj = item.date ? new Date(item.date) : null;
          activities.push({
            type: 'Mental Health',
            title: `Support Request - ${item.name || 'N/A'}`,
            date: dateObj,
            dateDisplay: dateObj ? dateObj.toLocaleDateString() : 'N/A',
            id: item.id,
          });
        });
      }

      // Sort by date (most recent first) - null dates go to the end
      activities.sort((a, b) => {
        if (!a.date && !b.date) return 0;
        if (!a.date) return 1; // a goes to end
        if (!b.date) return -1; // b goes to end
        return b.date - a.date; // Descending order (newest first)
      });

      // Take top 10 most recent
      setRecentActivity(activities.slice(0, 10));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ title, count, icon, color, onClick }) => (
    <div 
      className="stat-card" 
      style={{ background: color }}
      onClick={onClick}
    >
      <div className="stat-icon">{icon}</div>
      <div className="stat-content">
        <h3>{count}</h3>
        <p>{title}</p>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome to your LF Desk Portal dashboard</p>
      </header>

      <section className="stats-section">
        <h2>Overview</h2>
        <div className="stats-grid">
          <StatCard
            title="Total Enrollments"
            count={stats.enrollments}
            icon="📚"
            color="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
            onClick={() => navigate('/enrollment')}
          />
          <StatCard
            title="Document Requests"
            count={stats.documents}
            icon="📄"
            color="linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
            onClick={() => navigate('/documents')}
          />
          <StatCard
            title="Career Sessions"
            count={stats.career}
            icon="💼"
            color="linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
            onClick={() => navigate('/career')}
          />
          <StatCard
            title="Mental Health Requests"
            count={stats.mentalHealth}
            icon="💚"
            color="linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
            onClick={() => navigate('/mental-health')}
          />
        </div>
      </section>

      <div className="dashboard-bottom-section">
        <section className="recent-activity-section">
          <h2>Recent Activity</h2>
          {recentActivity.length > 0 ? (
            <div className="activity-list">
              {recentActivity.map((activity, index) => {
                const getActivityTypeClass = (type) => {
                  if (type === 'Enrollment') return 'activity-type enrollment';
                  if (type === 'Document Request') return 'activity-type document';
                  if (type === 'Career Guidance') return 'activity-type career';
                  if (type === 'Mental Health') return 'activity-type mental-health';
                  return 'activity-type';
                };
                return (
                  <div key={index} className="activity-item">
                    <div className={getActivityTypeClass(activity.type)}>{activity.type}</div>
                    <div className="activity-details">
                      <h4>{activity.title}</h4>
                      <span className="activity-date">{activity.dateDisplay}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="no-activity">
              <p>No recent activity. Start using our services to see activity here!</p>
            </div>
          )}
        </section>

        <section className="quick-actions-section">
          <h2>Quick Actions</h2>
          <div className="quick-actions-grid">
            <button className="quick-action-btn enrollment-btn" onClick={() => navigate('/enrollment')}>
              <span>📚</span>
              <span>New Enrollment</span>
            </button>
            <button className="quick-action-btn document-btn" onClick={() => navigate('/documents')}>
              <span>📄</span>
              <span>Request Document</span>
            </button>
            <button className="quick-action-btn career-btn" onClick={() => navigate('/career')}>
              <span>💼</span>
              <span>Book Career Session</span>
            </button>
            <button className="quick-action-btn mental-health-btn" onClick={() => navigate('/mental-health')}>
              <span>💚</span>
              <span>Mental Health Support</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;

