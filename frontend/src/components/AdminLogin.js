import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './AdminLogin.css';

function AdminLogin({ onLogin }) {
  const [adminId, setAdminId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Hardcoded founder credentials (In real app, validate against backend)
  const ADMIN_CREDENTIALS = {
    adminId: 'admin@rainbowbridge.edu',
    password: 'founder@2010',
    name: 'Dr. John Smith'
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!adminId || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (adminId === ADMIN_CREDENTIALS.adminId && password === ADMIN_CREDENTIALS.password) {
      const userData = {
        name: ADMIN_CREDENTIALS.name,
        adminId: adminId,
        role: 'admin'
      };
      localStorage.setItem('user', JSON.stringify(userData));
      onLogin(userData);
      navigate('/admin-dashboard');
    } else {
      setError('Invalid Admin ID or Password. Only founders can access admin panel.');
    }
  };

  return (
    <div className="admin-login-container">
      <div className="admin-login-form">
        <h2>👨‍💼 Admin Login</h2>
        <p className="admin-subtitle">For School Administrator & Founder Only</p>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Admin ID (Email)</label>
            <input
              type="email"
              value={adminId}
              onChange={(e) => setAdminId(e.target.value)}
              placeholder="admin@rainbowbridge.edu"
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
            />
          </div>
          <button type="submit" className="submit-btn admin-submit">Login as Admin</button>
        </form>
        <p className="auth-footer">
          Not an admin? <Link to="/login">Go back</Link>
        </p>
      </div>
    </div>
  );
}

export default AdminLogin;