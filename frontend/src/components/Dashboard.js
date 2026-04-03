import React, { useState } from 'react';
import './Dashboard.css';

function Dashboard({ userName }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [settings, setSettings] = useState({
    notifications: true,
    emailAlerts: true,
    darkMode: false,
    language: 'English'
  });
  const [showSettings, setShowSettings] = useState(false);

  const handleSettingChange = (key, value) => {
    setSettings({ ...settings, [key]: value });
    localStorage.setItem('settings', JSON.stringify({ ...settings, [key]: value }));
  };

  return (
    <div className="dashboard">
      <div className="dashboard-container">
        <div className="sidebar">
          <div className="user-profile">
            <div className="avatar">
              {userName ? userName.charAt(0).toUpperCase() : 'U'}
            </div>
            <h3>{userName || 'User'}</h3>
          </div>

          <nav className="sidebar-nav">
            <button
              className={`nav-btn ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              Overview
            </button>
            <button
              className={`nav-btn ${activeTab === 'students' ? 'active' : ''}`}
              onClick={() => setActiveTab('students')}
            >
              Students
            </button>
            <button
              className={`nav-btn ${activeTab === 'analytics' ? 'active' : ''}`}
              onClick={() => setActiveTab('analytics')}
            >
              Analytics
            </button>
            <button
              className={`nav-btn ${activeTab === 'settings' ? 'active' : ''}`}
              onClick={() => setActiveTab('settings')}
            >
              Settings
            </button>
          </nav>
        </div>

        <div className="dashboard-content">
          {activeTab === 'overview' && (
            <div className="tab-content">
              <h2>Dashboard Overview</h2>
              <div className="cards-grid">
                <div className="card">
                  <h3>Total Students</h3>
                  <p className="card-value">1,250</p>
                  <p className="card-subtitle">Active enrolled students</p>
                </div>
                <div className="card">
                  <h3>Teachers</h3>
                  <p className="card-value">85</p>
                  <p className="card-subtitle">Professional staff members</p>
                </div>
                <div className="card">
                  <h3>Classes</h3>
                  <p className="card-value">42</p>
                  <p className="card-subtitle">Active classes</p>
                </div>
                <div className="card">
                  <h3>Attendance</h3>
                  <p className="card-value">94%</p>
                  <p className="card-subtitle">Average attendance rate</p>
                </div>
              </div>

              <div className="recent-activity">
                <h3>Recent Activity</h3>
                <ul>
                  <li>New student enrollment: John Doe - Class 10A</li>
                  <li>Attendance report generated for March 2026</li>
                  <li>Teacher training session scheduled for April 15</li>
                  <li>Exam results published for Term 1</li>
                  <li>New course: Advanced Mathematics added</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'students' && (
            <div className="tab-content">
              <h2>Student Management</h2>
              <StudentList />
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="tab-content">
              <h2>Analytics & Reports</h2>
              <div className="analytics-grid">
                <div className="analytics-card">
                  <h3>Performance</h3>
                  <div className="chart-placeholder">
                    <p>Class-wise Performance Chart</p>
                  </div>
                </div>
                <div className="analytics-card">
                  <h3>Attendance Trends</h3>
                  <div className="chart-placeholder">
                    <p>Monthly Attendance Trend</p>
                  </div>
                </div>
                <div className="analytics-card">
                  <h3>Enrollment</h3>
                  <div className="chart-placeholder">
                    <p>Enrollment by Class</p>
                  </div>
                </div>
                <div className="analytics-card">
                  <h3>Faculty Distribution</h3>
                  <div className="chart-placeholder">
                    <p>Teachers by Department</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="tab-content">
              <h2>Settings</h2>
              <div className="settings-panel">
                <div className="setting-item">
                  <label>
                    <input
                      type="checkbox"
                      checked={settings.notifications}
                      onChange={(e) => handleSettingChange('notifications', e.target.checked)}
                    />
                    Enable Notifications
                  </label>
                  <p className="setting-desc">Receive notifications about important events</p>
                </div>

                <div className="setting-item">
                  <label>
                    <input
                      type="checkbox"
                      checked={settings.emailAlerts}
                      onChange={(e) => handleSettingChange('emailAlerts', e.target.checked)}
                    />
                    Email Alerts
                  </label>
                  <p className="setting-desc">Get email notifications for updates</p>
                </div>

                <div className="setting-item">
                  <label>
                    <input
                      type="checkbox"
                      checked={settings.darkMode}
                      onChange={(e) => handleSettingChange('darkMode', e.target.checked)}
                    />
                    Dark Mode
                  </label>
                  <p className="setting-desc">Enable dark theme for better visibility</p>
                </div>

                <div className="setting-item">
                  <label>Language:</label>
                  <select
                    value={settings.language}
                    onChange={(e) => handleSettingChange('language', e.target.value)}
                  >
                    <option>English</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>Hindi</option>
                  </select>
                  <p className="setting-desc">Select your preferred language</p>
                </div>

                <button className="save-btn">Save Settings</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StudentList() {
  const [students] = useState([
    { id: 1, name: 'Your Profile', class: '10A', email: 'user@school.com', status: 'Active' },
  ]);

  return (
    <div className="students-table">
      <p style={{ color: '#666', marginBottom: '20px' }}>📌 Users can only view their own profile and limited information</p>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Class</th>
            <th>Email</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.class}</td>
              <td>{student.email}</td>
              <td><span className="status">{student.status}</span></td>
              <td>
                <button className="action-btn">View Profile</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;