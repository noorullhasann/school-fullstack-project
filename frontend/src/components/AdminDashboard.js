import React, { useState } from 'react';
import './AdminDashboard.css';

function AdminDashboard({ userName }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [allStudents] = useState([
    { id: 1, name: 'Alice Johnson', class: '10A', email: 'alice@school.com', status: 'Active', attendance: '95%' },
    { id: 2, name: 'Bob Smith', class: '10B', email: 'bob@school.com', status: 'Active', attendance: '92%' },
    { id: 3, name: 'Carol Williams', class: '9A', email: 'carol@school.com', status: 'Active', attendance: '88%' },
    { id: 4, name: 'David Brown', class: '9B', email: 'david@school.com', status: 'Inactive', attendance: '45%' },
    { id: 5, name: 'Eva Martinez', class: '10A', email: 'eva@school.com', status: 'Active', attendance: '98%' },
  ]);

  const [allTeachers] = useState([
    { id: 1, name: 'Mr. James Foster', subject: 'Mathematics', email: 'james@school.com', classes: 5 },
    { id: 2, name: 'Ms. Sarah Johnson', subject: 'Science', email: 'sarah@school.com', classes: 4 },
    { id: 3, name: 'Mr. Robert Lee', subject: 'English', email: 'robert@school.com', classes: 6 },
  ]);

  return (
    <div className="admin-dashboard">
      <div className="admin-dashboard-container">
        <div className="sidebar">
          <div className="user-profile">
            <div className="avatar admin-avatar">A</div>
            <h3>{userName}</h3>
            <p className="admin-badge">👑 Administrator</p>
          </div>

          <nav className="sidebar-nav">
            <button
              className={`nav-btn ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              📊 Overview
            </button>
            <button
              className={`nav-btn ${activeTab === 'students' ? 'active' : ''}`}
              onClick={() => setActiveTab('students')}
            >
              👥 All Students
            </button>
            <button
              className={`nav-btn ${activeTab === 'teachers' ? 'active' : ''}`}
              onClick={() => setActiveTab('teachers')}
            >
              👨‍🏫 Teachers
            </button>
            <button
              className={`nav-btn ${activeTab === 'reports' ? 'active' : ''}`}
              onClick={() => setActiveTab('reports')}
            >
              📈 Reports
            </button>
            <button
              className={`nav-btn ${activeTab === 'users' ? 'active' : ''}`}
              onClick={() => setActiveTab('users')}
            >
              🔑 User Management
            </button>
            <button
              className={`nav-btn ${activeTab === 'settings' ? 'active' : ''}`}
              onClick={() => setActiveTab('settings')}
            >
              ⚙️ Settings
            </button>
          </nav>
        </div>

        <div className="dashboard-content">
          {activeTab === 'overview' && (
            <div className="tab-content">
              <h2>Admin Dashboard Overview</h2>
              <div className="admin-cards">
                <div className="stat-card total">
                  <h3>Total Students</h3>
                  <p className="stat-value">1,250</p>
                  <p className="stat-change">↑ 25 new this month</p>
                </div>
                <div className="stat-card teachers">
                  <h3>Total Teachers</h3>
                  <p className="stat-value">85</p>
                  <p className="stat-change">↑ 2 new hires</p>
                </div>
                <div className="stat-card classes">
                  <h3>Active Classes</h3>
                  <p className="stat-value">42</p>
                  <p className="stat-change">→ Capacity 95%</p>
                </div>
                <div className="stat-card revenue">
                  <h3>Total Revenue</h3>
                  <p className="stat-value">$2.5M</p>
                  <p className="stat-change">↑ 15% YoY</p>
                </div>
              </div>

              <div className="admin-actions">
                <h3>Quick Actions</h3>
                <div className="action-buttons">
                  <button className="action-btn add">+ Add Student</button>
                  <button className="action-btn add">+ Add Teacher</button>
                  <button className="action-btn">Generate Reports</button>
                  <button className="action-btn">Manage Fees</button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'students' && (
            <div className="tab-content">
              <h2>Student Management</h2>
              <div className="table-header">
                <input type="text" placeholder="Search students..." className="search-input" />
                <button className="btn-primary">+ Add New Student</button>
              </div>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Class</th>
                    <th>Attendance</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {allStudents.map((student) => (
                    <tr key={student.id}>
                      <td>{student.name}</td>
                      <td>{student.email}</td>
                      <td>{student.class}</td>
                      <td>{student.attendance}</td>
                      <td><span className={`badge ${student.status.toLowerCase()}`}>{student.status}</span></td>
                      <td>
                        <button className="action-btn-small">Edit</button>
                        <button className="action-btn-small delete">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'teachers' && (
            <div className="tab-content">
              <h2>Teacher Management</h2>
              <div className="table-header">
                <input type="text" placeholder="Search teachers..." className="search-input" />
                <button className="btn-primary">+ Add Teacher</button>
              </div>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Subject</th>
                    <th>Email</th>
                    <th>Classes</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {allTeachers.map((teacher) => (
                    <tr key={teacher.id}>
                      <td>{teacher.name}</td>
                      <td>{teacher.subject}</td>
                      <td>{teacher.email}</td>
                      <td>{teacher.classes}</td>
                      <td>
                        <button className="action-btn-small">Edit</button>
                        <button className="action-btn-small delete">Remove</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'reports' && (
            <div className="tab-content">
              <h2>Reports & Analytics</h2>
              <div className="reports-grid">
                <div className="report-card">
                  <h3>Student Performance Report</h3>
                  <p>Generate detailed performance metrics of all students</p>
                  <button className="btn-secondary">Generate</button>
                </div>
                <div className="report-card">
                  <h3>Attendance Report</h3>
                  <p>Monthly/Yearly attendance statistics</p>
                  <button className="btn-secondary">Generate</button>
                </div>
                <div className="report-card">
                  <h3>Financial Report</h3>
                  <p>Complete fee collection and payment records</p>
                  <button className="btn-secondary">Generate</button>
                </div>
                <div className="report-card">
                  <h3>Enrollment Report</h3>
                  <p>Class-wise enrollment statistics</p>
                  <button className="btn-secondary">Generate</button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="tab-content">
              <h2>User Management</h2>
              <p>Manage user accounts, permissions, and access levels</p>
              <div className="user-management">
                <div className="user-types">
                  <div className="user-type-card">
                    <h3>Administrators</h3>
                    <p className="count">2</p>
                    <button className="btn-secondary">Manage</button>
                  </div>
                  <div className="user-type-card">
                    <h3>Teachers</h3>
                    <p className="count">85</p>
                    <button className="btn-secondary">Manage</button>
                  </div>
                  <div className="user-type-card">
                    <h3>Students</h3>
                    <p className="count">1,250</p>
                    <button className="btn-secondary">Manage</button>
                  </div>
                  <div className="user-type-card">
                    <h3>Parents</h3>
                    <p className="count">1,200</p>
                    <button className="btn-secondary">Manage</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="tab-content">
              <h2>System Settings</h2>
              <div className="settings-grid">
                <div className="settings-card">
                  <h3>School Information</h3>
                  <form>
                    <div className="form-group">
                      <label>School Name</label>
                      <input type="text" value="Rainbow Bridge School" />
                    </div>
                    <div className="form-group">
                      <label>Principal Name</label>
                      <input type="text" value="Dr. John Smith" />
                    </div>
                    <button type="button" className="btn-secondary">Update</button>
                  </form>
                </div>

                <div className="settings-card">
                  <h3>System Configuration</h3>
                  <div className="setting-item">
                    <label>Academic Year</label>
                    <input type="text" value="2025-2026" />
                  </div>
                  <div className="setting-item">
                    <label>Website Maintenance Mode</label>
                    <input type="checkbox" />
                  </div>
                  <button type="button" className="btn-secondary">Save Settings</button>
                </div>

                <div className="settings-card">
                  <h3>Backup & Security</h3>
                  <button className="btn-secondary">Backup Database</button>
                  <button className="btn-secondary">View Logs</button>
                  <button className="btn-secondary danger">Reset System</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;