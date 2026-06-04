import React from 'react';
import './Layout.css';

export default function Layout({ children, user, toggleTheme, theme, onLogout }) {
  return (
    <div className="layout-container">
      <aside className="sidebar">
        <div className="logo-section">Lexa</div>
        <nav className="nav-menu">
          <div className="nav-item active">Dashboard</div>
          <div className="nav-item">Profile Settings</div>
        </nav>
      </aside>
      
      <div className="main-window">
        <header className="navbar">
          <div className="welcome">Hello, <strong>{user.name}</strong> ({user.role})</div>
          <div className="actions">
            <button className="theme-toggle-btn" onClick={toggleTheme}>
              {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
            </button>
            <button className="logout-btn" onClick={onLogout}>Logout</button>
          </div>
        </header>
        <main className="content-space">{children}</main>
      </div>
    </div>
  );
}