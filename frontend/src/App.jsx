import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login.jsx';
import Signup from './components/Signup.jsx';
import AdminDashboard from './components/AdminDashboard.jsx';
import UserDashboard from './components/UserDashboard.jsx';
import StoreOwnerDashboard from './components/StoreOwnerDashboard.jsx';
import Layout from './components/Layout.jsx';

function App() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  const handleLoginSuccess = (token, userData) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
  };

  return (
    <Router>
      <Routes>
        <Route path="/login" element={!user ? <Login onLogin={handleLoginSuccess} /> : <Navigate to="/dashboard" />} />
        <Route path="/signup" element={!user ? <Signup /> : <Navigate to="/dashboard" />} />
        
        {/* <Route path="/dashboard" element={
          user ? (
            <Layout user={user} toggleTheme={toggleTheme} theme={theme} onLogout={handleLogout}>
              {user.role === 'Admin' && <AdminDashboard />}
              {user.role === 'User' && <UserDashboard />}
              {user.role === 'StoreOwner' && <StoreOwnerDashboard />}
            </Layout>
          ) : <Navigate to="/login" />
        } /> */}
        <Route path="/dashboard" element={
  user ? (
    <Layout user={user} toggleTheme={toggleTheme} theme={theme} onLogout={handleLogout}>
      {user.role === 'Admin' && <AdminDashboard onLogout={handleLogout} />} {/* 👈 Add here if needed */}
      {user.role === 'User' && <UserDashboard onLogout={handleLogout} />}   {/* 👈 PASS PROP HERE */}
      {user.role === 'StoreOwner' && <StoreOwnerDashboard onLogout={handleLogout} />}
    </Layout>
  ) : <Navigate to="/login" />
} />
        
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;