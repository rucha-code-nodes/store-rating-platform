
// import React, { useEffect, useState } from 'react';
// import './Dashboard.css';

// export default function StoreOwnerDashboard() {
//   const [analytics, setAnalytics] = useState({ averageRating: 0, reviews: [] });
//   const [activeTab, setActiveTab] = useState('dashboard');
//   const [passwordForm, setPasswordForm] = useState({ newPassword: '', confirmPassword: '' });
//   const [message, setMessage] = useState({ text: '', isError: false });

//   // Added for table sorting
//   const [sortConfig, setSortConfig] = useState({
//     key: 'name',
//     direction: 'asc'
//   });

//   const token = localStorage.getItem('token');

//   useEffect(() => {
//     if (activeTab === 'dashboard') {
//       fetch('http://localhost:5000/api/store/analytics', {
//         headers: { Authorization: `Bearer ${token}` }
//       })
//         .then(res => {
//           if (!res.ok) throw new Error('Failed to fetch analytics');
//           return res.json();
//         })
//         .then(data => setAnalytics(data))
//         .catch(err => console.log(err.message));
//     }
//   }, [activeTab, token]);

//   const handlePasswordUpdate = async (e) => {
//     e.preventDefault();

//     if (passwordForm.newPassword !== passwordForm.confirmPassword) {
//       setMessage({ text: 'Passwords do not match!', isError: true });
//       return;
//     }

//     try {
//       const res = await fetch('http://localhost:5000/api/auth/password', {
//         method: 'PUT',
//         headers: {
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${token}`
//         },
//         body: JSON.stringify({ newPassword: passwordForm.newPassword })
//       });

//       const data = await res.json();

//       if (!res.ok) throw new Error(data.message);

//       setMessage({
//         text: 'Password updated successfully!',
//         isError: false
//       });

//       setPasswordForm({
//         newPassword: '',
//         confirmPassword: ''
//       });
//     } catch (err) {
//       setMessage({
//         text: err.message,
//         isError: true
//       });
//     }
//   };

//   // Added for sorting
//   const handleSort = (key) => {
//     let direction = 'asc';

//     if (sortConfig.key === key && sortConfig.direction === 'asc') {
//       direction = 'desc';
//     }

//     setSortConfig({ key, direction });
//   };

//   // Added for sorting
//   const sortedReviews = [...(analytics.reviews || [])].sort((a, b) => {
//     let aValue;
//     let bValue;

//     if (sortConfig.key === 'name') {
//       aValue = a.user?.name || '';
//       bValue = b.user?.name || '';
//     } else if (sortConfig.key === 'email') {
//       aValue = a.user?.email || '';
//       bValue = b.user?.email || '';
//     } else {
//       aValue = a.rating;
//       bValue = b.rating;
//     }

//     if (typeof aValue === 'string') {
//       return sortConfig.direction === 'asc'
//         ? aValue.localeCompare(bValue)
//         : bValue.localeCompare(aValue);
//     }

//     return sortConfig.direction === 'asc'
//       ? aValue - bValue
//       : bValue - aValue;
//   });

//   return (
//     <div className="dashboard-root">
//       {/* Sub-Navigation for Store Owners */}
//       <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
//         <button
//           onClick={() => {
//             setActiveTab('dashboard');
//             setMessage({ text: '', isError: false });
//           }}
//           style={{
//             padding: '10px 20px',
//             background: activeTab === 'dashboard' ? '#5b50a1' : '#eee',
//             color: activeTab === 'dashboard' ? 'white' : '#333',
//             border: 'none',
//             borderRadius: '4px',
//             cursor: 'pointer'
//           }}
//         >
//           View Store Metrics
//         </button>

//         <button
//           onClick={() => {
//             setActiveTab('password');
//             setMessage({ text: '', isError: false });
//           }}
//           style={{
//             padding: '10px 20px',
//             background: activeTab === 'password' ? '#5b50a1' : '#eee',
//             color: activeTab === 'password' ? 'white' : '#333',
//             border: 'none',
//             borderRadius: '4px',
//             cursor: 'pointer'
//           }}
//         >
//           Security & Password
//         </button>
//       </div>

//       {activeTab === 'dashboard' ? (
//         <>
//           <div className="metric-row">
//             <div className="metric-card unique-purple">
//               <h3>Your Store Quality Metric Score</h3>
//               <p>⭐ {analytics.averageRating || '0.0'} / 5.0</p>
//             </div>
//           </div>

//           <div className="table-container">
//             <h3>User Sentiment Feed</h3>

//             <table>
//               <thead>
//                 <tr>
//                   <th
//                     onClick={() => handleSort('name')}
//                     style={{ cursor: 'pointer' }}
//                   >
//                     Client Name{' '}
//                     {sortConfig.key === 'name'
//                       ? sortConfig.direction === 'asc'
//                         ? '▲'
//                         : '▼'
//                       : ''}
//                   </th>

//                   <th
//                     onClick={() => handleSort('email')}
//                     style={{ cursor: 'pointer' }}
//                   >
//                     Client Contact Point{' '}
//                     {sortConfig.key === 'email'
//                       ? sortConfig.direction === 'asc'
//                         ? '▲'
//                         : '▼'
//                       : ''}
//                   </th>

//                   <th
//                     onClick={() => handleSort('rating')}
//                     style={{ cursor: 'pointer' }}
//                   >
//                     Score Deposited{' '}
//                     {sortConfig.key === 'rating'
//                       ? sortConfig.direction === 'asc'
//                         ? '▲'
//                         : '▼'
//                       : ''}
//                   </th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {sortedReviews.length > 0 ? (
//                   sortedReviews.map((rev) => (
//                     <tr key={rev.id}>
//                       <td>{rev.user?.name}</td>
//                       <td>{rev.user?.email}</td>
//                       <td>
//                         <strong>⭐ {rev.rating}</strong>
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td
//                       colSpan="3"
//                       style={{
//                         textAlign: 'center',
//                         padding: '20px',
//                         color: '#888'
//                       }}
//                     >
//                       No rating metrics or associated store found for this account.
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </>
//       ) : (
//         <div className="table-container" style={{ maxWidth: '500px' }}>
//           <h3>Update Store Account Password</h3>

//           {message.text && (
//             <div
//               style={{
//                 padding: '10px',
//                 margin: '10px 0',
//                 borderRadius: '4px',
//                 backgroundColor: message.isError ? '#ffe6e6' : '#e6ffe6',
//                 color: message.isError ? '#cc0000' : '#006600'
//               }}
//             >
//               {message.text}
//             </div>
//           )}

//           <form
//             onSubmit={handlePasswordUpdate}
//             style={{
//               display: 'flex',
//               flexDirection: 'column',
//               gap: '15px',
//               marginTop: '15px'
//             }}
//           >
//             <div>
//               <label style={{ display: 'block', marginBottom: '5px' }}>
//                 New Password:
//               </label>

//               <input
//                 type="password"
//                 required
//                 value={passwordForm.newPassword}
//                 onChange={(e) =>
//                   setPasswordForm({
//                     ...passwordForm,
//                     newPassword: e.target.value
//                   })
//                 }
//                 style={{
//                   width: '100%',
//                   padding: '10px',
//                   border: '1px solid #ddd',
//                   borderRadius: '4px'
//                 }}
//                 placeholder="8-16 chars, 1 uppercase, 1 special character"
//               />
//             </div>

//             <div>
//               <label style={{ display: 'block', marginBottom: '5px' }}>
//                 Confirm New Password:
//               </label>

//               <input
//                 type="password"
//                 required
//                 value={passwordForm.confirmPassword}
//                 onChange={(e) =>
//                   setPasswordForm({
//                     ...passwordForm,
//                     confirmPassword: e.target.value
//                   })
//                 }
//                 style={{
//                   width: '100%',
//                   padding: '10px',
//                   border: '1px solid #ddd',
//                   borderRadius: '4px'
//                 }}
//               />
//             </div>

//             <button
//               type="submit"
//               style={{
//                 padding: '12px',
//                 background: '#5b50a1',
//                 color: 'white',
//                 border: 'none',
//                 borderRadius: '4px',
//                 cursor: 'pointer'
//               }}
//             >
//               Save Secure Changes
//             </button>
//           </form>
//         </div>
//       )}
//     </div>
//   );
// }






import React, { useEffect, useState } from 'react';
import './Dashboard.css';
import './StoreOwner.css'; // 👈 Isolated premium layout file

export default function StoreOwnerDashboard() {
  const [analytics, setAnalytics] = useState({ averageRating: 0, reviews: [] });
  const [activeTab, setActiveTab] = useState('dashboard');
  const [passwordForm, setPasswordForm] = useState({ newPassword: '', confirmPassword: '' });
  const [message, setMessage] = useState({ text: '', isError: false });

  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (activeTab === 'dashboard') {
      fetch('http://localhost:5000/api/store/analytics', {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => {
          if (!res.ok) throw new Error('Failed to fetch analytics');
          return res.json();
        })
        .then(data => setAnalytics(data))
        .catch(err => console.log(err.message));
    }
  }, [activeTab, token]);

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setMessage({ text: 'Passwords do not match!', isError: true });
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/auth/password', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ newPassword: passwordForm.newPassword })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      setMessage({ text: 'Password updated successfully!', isError: false });
      setPasswordForm({ newPassword: '', confirmPassword: '' });
    } catch (err) {
      setMessage({ text: err.message, isError: true });
    }
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedReviews = [...(analytics.reviews || [])].sort((a, b) => {
    let aValue;
    let bValue;

    if (sortConfig.key === 'name') {
      aValue = a.user?.name || '';
      bValue = b.user?.name || '';
    } else if (sortConfig.key === 'email') {
      aValue = a.user?.email || '';
      bValue = b.user?.email || '';
    } else {
      aValue = a.rating;
      bValue = b.rating;
    }

    if (typeof aValue === 'string') {
      return sortConfig.direction === 'asc'
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }
    return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
  });

  // Dynamically calculate score distribution parameters for advanced UI progress bars
  const totalReviews = analytics.reviews?.length || 0;
  const highRatingsCount = analytics.reviews?.filter(r => r.rating >= 4).length || 0;
  const conversionPercent = totalReviews > 0 ? ((highRatingsCount / totalReviews) * 100).toFixed(0) : 0;

  return (
    <div className="dashboard-root">
      {/* Premium Segmented Controls Row */}
      <div className="store-tab-row">
        <button
          onClick={() => { setActiveTab('dashboard'); setMessage({ text: '', isError: false }); }}
          className={`store-tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
        >
          View Store Metrics
        </button>
        <button
          onClick={() => { setActiveTab('password'); setMessage({ text: '', isError: false }); }}
          className={`store-tab-btn ${activeTab === 'password' ? 'active' : ''}`}
        >
          Security & Password
        </button>
      </div>

      {activeTab === 'dashboard' ? (
        <div className="store-grid-layout">
          {/* Main Left Partition Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '35px' }}>
            <div className="metric-row">
              <div className="metric-card unique-purple">
                <h3>Your Store Quality Metric Score</h3>
                <p>⭐ {analytics.averageRating ? Number(analytics.averageRating).toFixed(1) : '0.0'} / 5.0</p>
              </div>
              <div className="metric-card accent-gradient">
                <h3>Total Feedback Logs</h3>
                <p>{totalReviews} Submissions</p>
              </div>
            </div>

            <div className="table-container">
              <h3>User Sentiment Feed</h3>
              <table>
                <thead>
                  <tr>
                    <th onClick={() => handleSort('name')}>
                      Client Name {sortConfig.key === 'name' ? (sortConfig.direction === 'asc' ? '▲' : '▼') : '↑↓'}
                    </th>
                    <th onClick={() => handleSort('email')}>
                      Client Contact Point {sortConfig.key === 'email' ? (sortConfig.direction === 'asc' ? '▲' : '▼') : '↑↓'}
                    </th>
                    <th onClick={() => handleSort('rating')}>
                      Score Deposited {sortConfig.key === 'rating' ? (sortConfig.direction === 'asc' ? '▲' : '▼') : '↑↓'}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sortedReviews.length > 0 ? (
                    sortedReviews.map((rev) => (
                      <tr key={rev.id}>
                        <td>{rev.user?.name}</td>
                        <td>{rev.user?.email}</td>
                        <td>
                          <span className={`sentiment-pill ${rev.rating >= 4 ? 'sentiment-high' : 'sentiment-low'}`}>
                            ⭐ {rev.rating} / 5
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                        No rating metrics or associated store found for this account.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Panel Widget Container (Directly modeled from image_d78143.png layout elements) */}
          <div className="analytics-sidebar-card">
            <h4>Rating Performance Profile</h4>
            <div style={{ textAlign: 'center', padding: '20px 0', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
              <span style={{ fontSize: '48px', fontWeight: '800', color: 'var(--bg-sidebar)' }}>{conversionPercent}%</span>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '5px', fontWeight: '500' }}>Positive Consumer Sentiment Index</p>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '10px' }}>
              <div className="distribution-row">
                <span className="distribution-label">High (4-5)</span>
                <div className="distribution-bar-bg">
                  <div className="distribution-bar-fill" style={{ width: `${conversionPercent}%` }}></div>
                </div>
                <span style={{ fontSize: '12px', fontWeight: '700', minWidth: '25px' }}>{highRatingsCount}</span>
              </div>
              
              <div className="distribution-row">
                <span className="distribution-label">Low (1-3)</span>
                <div className="distribution-bar-bg">
                  <div className="distribution-bar-fill" style={{ width: `${totalReviews > 0 ? 100 - conversionPercent : 0}%`, background: '#ff4d4d' }}></div>
                </div>
                <span style={{ fontSize: '12px', fontWeight: '700', minWidth: '25px' }}>{totalReviews - highRatingsCount}</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Password Management Modern Sub-Card */
        <div className="security-card-wrapper">
          <h3>Update Store Account Password</h3>
          <p className="security-subtitle">Ensure your business account remains fortified by deploying a strong character signature configuration.</p>

          {message.text && (
            <div 
              className="banner-message" 
              style={{
                backgroundColor: message.isError ? 'rgba(231, 76, 60, 0.08)' : 'rgba(46, 204, 113, 0.08)',
                color: message.isError ? '#e74c3c' : '#2ecc71'
              }}
            >
              {message.isError ? '⚠️' : '✅'} {message.text}
            </div>
          )}

          <form onSubmit={handlePasswordUpdate}>
            <div className="form-group-block">
              <label>New Account Password</label>
              <input
                type="password"
                required
                value={passwordForm.newPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                placeholder="Enter 8-16 characters with 1 uppercase letter"
              />
            </div>

            <div className="form-group-block">
              <label>Confirm New Password</label>
              <input
                type="password"
                required
                value={passwordForm.confirmPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                placeholder="Verify password parameters match match"
              />
            </div>

            <button type="submit" className="action-btn" style={{ width: '100%', marginTop: '10px', padding: '14px' }}>
              Save Secure Changes
            </button>
          </form>
        </div>
      )}
    </div>
  );
}