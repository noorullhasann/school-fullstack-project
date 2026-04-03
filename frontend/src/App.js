import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

import Header from './components/Header';
import Home from './components/Home';
import LoginChoice from './components/LoginChoice';
import AdminLogin from './components/AdminLogin';
import UserLogin from './components/UserLogin';
import Signup from './components/Signup';
import Dashboard from './components/Dashboard';
import AdminDashboard from './components/AdminDashboard';
import StudentList from './components/StudentList';
import Footer from './components/Footer';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    setIsLoggedIn(false);
  };

  return (
    <Router>
      <div className="App">
        <Header isLoggedIn={isLoggedIn} onLogout={handleLogout} userName={user?.name} />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route 
            path="/login" 
            element={isLoggedIn ? <Navigate to={user?.role === 'admin' ? '/admin-dashboard' : '/dashboard'} /> : <LoginChoice />} 
          />
          <Route 
            path="/admin-login" 
            element={isLoggedIn && user?.role === 'admin' ? <Navigate to="/admin-dashboard" /> : <AdminLogin onLogin={handleLogin} />} 
          />
          <Route 
            path="/user-login" 
            element={isLoggedIn && user?.role === 'user' ? <Navigate to="/dashboard" /> : <UserLogin onLogin={handleLogin} />} 
          />
          <Route 
            path="/signup" 
            element={isLoggedIn ? <Navigate to="/dashboard" /> : <Signup onLogin={handleLogin} />} 
          />
          <Route 
            path="/dashboard" 
            element={isLoggedIn && user?.role === 'user' ? <Dashboard userName={user?.name} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/admin-dashboard" 
            element={isLoggedIn && user?.role === 'admin' ? <AdminDashboard userName={user?.name} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/students" 
            element={isLoggedIn ? <StudentList /> : <Navigate to="/login" />} 
          />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;