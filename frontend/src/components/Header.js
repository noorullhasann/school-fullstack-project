import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';

function Header({ isLoggedIn, onLogout, userName }) {
  const navigate = useNavigate();
  const user = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null;

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  const getDashboardLink = () => {
    return user?.role === 'admin' ? '/admin-dashboard' : '/dashboard';
  };

  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <Link to="/">🌈 Rainbow Bridge School</Link>
        </div>
        <nav className="nav">
          <Link to="/" className="nav-link">Home</Link>
          {isLoggedIn ? (
            <>
              <Link to={getDashboardLink()} className="nav-link">
                {user?.role === 'admin' ? 'Admin Panel' : 'Dashboard'}
              </Link>
              <span className="user-name">
                {user?.role === 'admin' ? '👑' : '👨‍🎓'} {userName}
              </span>
              <button onClick={handleLogout} className="logout-btn">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/signup" className="nav-link">Sign Up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;