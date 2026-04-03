import React from 'react';
import { Link } from 'react-router-dom';
import './LoginChoice.css';

function LoginChoice() {
  return (
    <div className="login-choice-container">
      <div className="login-choice-content">
        <h1>🌈 Rainbow Bridge School</h1>
        <h2>Choose Your Login Type</h2>
        
        <div className="choice-cards">
          <Link to="/admin-login" className="choice-card admin-card">
            <div className="card-icon">👨‍💼</div>
            <h3>Admin Login</h3>
            <p>For School Administrator & Founder</p>
            <button className="choice-btn admin-btn">Login as Admin</button>
          </Link>

          <Link to="/user-login" className="choice-card user-card">
            <div className="card-icon">👨‍🎓</div>
            <h3>User Login</h3>
            <p>For Students, Parents & Teachers</p>
            <button className="choice-btn user-btn">Login as User</button>
          </Link>
        </div>

        <p className="back-home">
          Go back to <Link to="/">Home</Link>
        </p>
      </div>
    </div>
  );
}

export default LoginChoice;