// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import './Auth.css';

// export default function Signup() {
//   const [form, setForm] = useState({ name: '', email: '', address: '', password: '' });
//   const [error, setError] = useState('');
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await fetch('http://localhost:5000/api/auth/signup', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(form)
//       });
//       const data = await res.json();
//       if (!res.ok) throw new Error(data.message);
//       alert('Signup complete! Please login.');
//       navigate('/login');
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   return (
//     <div className="auth-wrapper">
//       <form className="auth-card" onSubmit={handleSubmit}>
//         <h2>Create an Account</h2>
//         {error && <div className="error-alert">{error}</div>}
//         <input type="text" placeholder="Full Name (Min 20 Chars)" required onChange={e => setForm({...form, name: e.target.value})} />
//         <input type="email" placeholder="Email Address" required onChange={e => setForm({...form, email: e.target.value})} />
//         <textarea placeholder="Physical Address (Max 400 Chars)" required onChange={e => setForm({...form, address: e.target.value})} />
//         <input type="password" placeholder="Password (8-16 chars, 1 Upper, 1 Special)" required onChange={e => setForm({...form, password: e.target.value})} />
//         <button type="submit" className="auth-btn">Register</button>
//       </form>
//     </div>
//   );
// }

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Auth.css';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', address: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('http://localhost:5000/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Registration structural rejection.');
      
      alert('Signup complete! Redirecting to login portal.');
      navigate('/login');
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
          <Link to="/login">Sign In</Link>
        </nav>
      </header>

      {/* Balanced Screen Divide */}
      <div className="auth-split-hero" id="about">
        <section className="about-marketing-pane">
          <div className="about-content-box">
            <h1>Join the <span>Global Feedback</span> Directory</h1>
            <p>
              Create your secure endpoint record within minutes. Access transparent merchant evaluation scoring systems and monitor corporate operational quality compliance indexes natively.
            </p>
          </div>
        </section>

        <section className="auth-form-pane">
          <div className="auth-card">
            <h2>Create an Account</h2>
            <p className="auth-subtitle">Fill the following fields to register your database record.</p>
            
            {error && <div className="error-alert">⚠️ {error}</div>}
            
            <form onSubmit={handleSubmit}>
              <div className="auth-input-group">
                <label>Full Name</label>
                <input 
                  type="text" 
                  placeholder="Your full name" 
                  required 
                  onChange={e => setForm({...form, name: e.target.value})} 
                />
                <span className="input-hint-label">Rule: 20-60 characters</span>
              </div>

              <div className="auth-input-group">
                <label>Email Address</label>
                <input 
                  type="email" 
                  placeholder="you@domain.com" 
                  required 
                  onChange={e => setForm({...form, email: e.target.value})} 
                />
              </div>

              <div className="auth-input-group">
                <label>Physical Address</label>
                <textarea 
                  placeholder="Enter home terminal coordinates..." 
                  required 
                  onChange={e => setForm({...form, address: e.target.value})} 
                />
                <span className="input-hint-label">Max constraint: 400 characters</span>
              </div>

              <div className="auth-input-group">
                <label>Secure Password</label>
                <input 
                  type="password" 
                  placeholder="••••••••••••" 
                  required 
                  onChange={e => setForm({...form, password: e.target.value})} 
                />
                <span className="input-hint-label">8-16 chars, 1 uppercase, 1 symbol</span>
              </div>

              <button type="submit" className="auth-btn">Register</button>
            </form>

            <p className="auth-footer-link">
              Already verified? <Link to="/login">Sign In Here</Link>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}