import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function UserLogin({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (!email.includes('@')) {
      setError('Please enter a valid email');
      return;
    }

    // Simulate user login
    const userData = {
      email: email,
      name: email.split('@')[0],
      role: 'user'
    };

    localStorage.setItem('user', JSON.stringify(userData));
    onLogin(userData);
    navigate('/dashboard');
  };

  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2>👨‍🎓 User Login</h2>
        <p style={{ textAlign: 'center', color: '#666', marginBottom: '20px' }}>For Students, Parents & Teachers</p>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>
          <button type="submit" className="submit-btn">Login</button>
        </form>
        <p className="auth-footer">
          Don't have an account? <Link to="/signup">Sign up here</Link>
        </p>
        <p className="auth-footer">
          Looking for admin panel? <Link to="/login">Go back</Link>
        </p>
      </div>
    </div>
  );
}

export default UserLogin;