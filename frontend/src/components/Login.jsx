// import React, { useState } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import './Auth.css';

// export default function Login({ onLogin }) {
//   const [form, setForm] = useState({ email: '', password: '' });
//   const [error, setError] = useState('');
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await fetch('http://localhost:5000/api/auth/login', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(form)
//       });
//       const data = await res.json();
//       if (!res.ok) throw new Error(data.message);
//       onLogin(data.token, data.user);
//       navigate('/dashboard');
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   return (
//     <div className="auth-wrapper">
//       <form className="auth-card" onSubmit={handleSubmit}>
//         <h2>Sign In to Lexa</h2>
//         {error && <div className="error-alert">{error}</div>}
//         <input type="email" placeholder="Email" required onChange={e => setForm({...form, email: e.target.value})} />
//         <input type="password" placeholder="Password" required onChange={e => setForm({...form, password: e.target.value})} />
//         <button type="submit" className="auth-btn">Log In</button>
//         <p>Don't have an account? <Link to="/signup">Register Here</Link></p>
//       </form>
//     </div>
//   );
// }

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Auth.css';

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Invalid credentials');
      
      onLogin(data.token, data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-page-container">
      {/* Sticky Navigation Header */}
      <header className="landing-navbar">
        <Link to="/" className="landing-logo">Lexa</Link>
        <nav className="landing-nav-links">
          <a href="#about">About Platform</a>
          <Link to="/signup">Create Account</Link>
        </nav>
      </header>

      {/* Balanced Screen Divide */}
      <div className="auth-split-hero" id="about">
        <section className="about-marketing-pane">
          <div className="about-content-box">
            <h1>Transparent <span>Store Analytics</span> Ecosystem</h1>
            <p>
              Lexa provides a robust, encrypted registry platform designed to seamlessly connect shoppers, outlet operations managers, and data analysts. Real-time metrics tracking ensures completely honest verification protocols across every consumer encounter.
            </p>
          </div>
        </section>

        <section className="auth-form-pane">
          <div className="auth-card">
            <h2>Sign In to Lexa</h2>
            <p className="auth-subtitle">Provide account identity pointers to proceed.</p>
            
            {error && <div className="error-alert">⚠️ {error}</div>}
            
            <form onSubmit={handleSubmit}>
              <div className="auth-input-group">
                <label>Email Address</label>
                <input 
                  type="email" 
                  placeholder="name@company.com" 
                  required 
                  onChange={e => setForm({...form, email: e.target.value})} 
                />
              </div>

              <div className="auth-input-group">
                <label>Password Context</label>
                <input 
                  type="password" 
                  placeholder="••••••••••••" 
                  required 
                  onChange={e => setForm({...form, password: e.target.value})} 
                />
              </div>

              <button type="submit" className="auth-btn">Log In</button>
            </form>

            <p className="auth-footer-link">
              Don't have an account? <Link to="/signup">Register Here</Link>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}