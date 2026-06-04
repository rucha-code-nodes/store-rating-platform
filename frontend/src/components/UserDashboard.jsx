


// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom'; // 👈 ADD THIS IMPORT
// import './Dashboard.css';

// export default function UserDashboard() {
//   const navigate = useNavigate();
//   const [stores, setStores] = useState([]);
//   const [search, setSearch] = useState('');
//   const [sortField, setSortField] = useState('name');
//   const [sortOrder, setSortOrder] = useState('ASC');
  
//   // Password Management States
//   const [showPasswordModal, setShowPasswordModal] = useState(false);
//   const [newPassword, setNewPassword] = useState('');
//   const [passwordMessage, setPasswordMessage] = useState('');
//   const [isError, setIsError] = useState(false);

//   const token = localStorage.getItem('token');

//   useEffect(() => {
//     fetchUserStores();
//   }, [search, sortField, sortOrder]);

//   const fetchUserStores = () => {
//     fetch(`http://localhost:5000/api/user/stores?search=${search}&sortBy=${sortField}&order=${sortOrder}`, { 
//       headers: { Authorization: `Bearer ${token}` } 
//     })
//       .then(res => res.json())
//       .then(data => setStores(Array.isArray(data) ? data : []))
//       .catch(() => setStores([]));
//   };

//   const handleRate = async (storeId, score) => {
//     await fetch('http://localhost:5000/api/user/rate', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
//       body: JSON.stringify({ storeId, rating: score })
//     });
//     fetchUserStores();
//   };

// const handleUpdatePassword = (e) => {
//   e.preventDefault();
//   setPasswordMessage('');
//   setIsError(false);

//   fetch('http://localhost:5000/api/auth/password', {
//     method: 'PUT',
//     headers: { 
//       'Content-Type': 'application/json', 
//       'Authorization': `Bearer ${token}` 
//     },
//     body: JSON.stringify({ newPassword })
//   })
//     .then(async (res) => {
//       const contentType = res.headers.get("content-type");
//       if (!contentType || !contentType.includes("application/json")) {
//         throw new Error(`Server error (${res.status}). Check backend connection.`);
//       }

//       const data = await res.json();
//       if (!res.ok) throw new Error(data.message || 'Failed to update password.');
//       return data;
//     })
//     .then((data) => {
//       setIsError(false);
//       setPasswordMessage('Password updated successfully! Redirecting to login page...');
//       setNewPassword('');
      
//       // Clear token session and force-kick to login route after 1.5 seconds
//       // Inside handleUpdatePassword .then() block:
//       setTimeout(() => {
//         localStorage.removeItem('token');
//         window.location.replace('/login'); // Use replace here to clear layout states cleanly
//       }, 1500);
//     })
//     .catch((err) => {
//       setIsError(true);
//       setPasswordMessage(err.message);
//     });
// };

//   const toggleSort = (field) => {
//     const order = (sortField === field && sortOrder === 'ASC') ? 'DESC' : 'ASC';
//     setSortField(field);
//     setSortOrder(order);
//   };

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     // window.location.href = '/login';
//     window.location.replace('/login');
//   };

//   return (
//     <div className="dashboard-root">
//       <div className="dashboard-header">
//         <h2>Customer Rating Portal</h2>
//         <div style={{ display: 'flex', gap: '10px' }}>
//           <button onClick={() => { setPasswordMessage(''); setNewPassword(''); setShowPasswordModal(true); }} className="action-btn">
//             Update Password
//           </button>
//           {/* <button onClick={handleLogout} className="logout-btn">Logout</button> */}
//         </div>
//       </div>

//       <div className="filter-bar">
//         <input 
//           type="text" 
//           placeholder="Search stores by name or address..." 
//           value={search} 
//           onChange={e => setSearch(e.target.value)} 
//         />
//       </div>

//       <div className="table-container">
//         <h3>Available Stores to Rate</h3>
//         <table>
//           <thead>
//             <tr className="table-header">
//               <th onClick={() => toggleSort('name')}>Store Name ↑↓</th>
//               <th onClick={() => toggleSort('address')}>Address ↑↓</th>
//               <th>Overall Performance Score</th>
//               <th>Your Evaluation Score</th>
//               <th>Action Matrix</th>
//             </tr>
//           </thead>
//           <tbody>
//             {stores.map(s => (
//               <tr key={s.id}>
//                 <td>{s.name}</td>
//                 <td>{s.address}</td>
//                 <td>⭐ {s.overallRating ? Number(s.overallRating).toFixed(1) : 'No metrics yet'}</td>
//                 <td>{s.userRating ? `⭐ ${s.userRating}` : 'Unassigned'}</td>
//                 <td>
//                   {[1, 2, 3, 4, 5].map(star => (
//                     <button 
//                       key={star} 
//                       style={{ 
//                         margin: '2px', 
//                         cursor: 'pointer', 
//                         background: s.userRating === star ? '#7c4dff' : '#eee', 
//                         color: s.userRating === star ? 'white' : 'black',
//                         border: 'none',
//                         padding: '5px 10px',
//                         borderRadius: '4px'
//                       }}
//                       onClick={() => handleRate(s.id, star)}
//                     >
//                       {star}
//                     </button>
//                   ))}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* --- Password Update Modal Pop-up --- */}
//       {showPasswordModal && (
//         <div className="modal-backdrop">
//           <div className="modal-content">
//             <h3>Update Account Password</h3>
//             {passwordMessage && (
//               <p className={isError ? "error-message" : "error-message"} style={{ backgroundColor: isError ? 'rgba(231,76,60,0.1)' : 'rgba(46,204,113,0.1)', color: isError ? '#e74c3c' : '#2ecc71' }}>
//                 {passwordMessage}
//               </p>
//             )}
//             <form onSubmit={handleUpdatePassword}>
//               <input 
//                 type="password" 
//                 placeholder="New Password (8-16 chars, 1 Upper, 1 Special)" 
//                 value={newPassword} 
//                 onChange={e => setNewPassword(e.target.value)} 
//                 required 
//               />
//               <div className="modal-actions">
//                 <button type="submit" className="action-btn">Save Changes</button>
//                 <button type="button" className="logout-btn" onClick={() => setShowPasswordModal(false)}>Cancel</button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }







import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';
import './UserDashboard.css'; // 👈 Imported our newly isolated dashboard style layer

export default function UserDashboard({ onLogout }) {
  const navigate = useNavigate();
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState('name');
  const [sortOrder, setSortOrder] = useState('ASC');
  
  // Password Management States
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [passwordMessage, setPasswordMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchUserStores();
  }, [search, sortField, sortOrder]);

  const fetchUserStores = () => {
    fetch(`http://localhost:5000/api/user/stores?search=${search}&sortBy=${sortField}&order=${sortOrder}`, { 
      headers: { Authorization: `Bearer ${token}` } 
    })
      .then(res => res.json())
      .then(data => setStores(Array.isArray(data) ? data : []))
      .catch(() => setStores([]));
  };

  const handleRate = async (storeId, score) => {
    await fetch('http://localhost:5000/api/user/rate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ storeId, rating: score })
    });
    fetchUserStores();
  };

  const handleUpdatePassword = (e) => {
    e.preventDefault();
    setPasswordMessage('');
    setIsError(false);

    fetch('http://localhost:5000/api/auth/password', {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json', 
        'Authorization': `Bearer ${token}` 
      },
      body: JSON.stringify({ newPassword })
    })
      .then(async (res) => {
        const contentType = res.headers.get("content-type");
        if (!contentType || !contentType.includes("application/json")) {
          throw new Error(`Server error (${res.status}). Check backend connection.`);
        }

        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Failed to update password.');
        return data;
      })
      .then((data) => {
        setIsError(false);
        setPasswordMessage('Password updated successfully! Redirecting to login page...');
        setNewPassword('');
        
        setTimeout(() => {
          if (onLogout) onLogout();
          window.location.replace('/login');
        }, 1500);
      })
      .catch((err) => {
        setIsError(true);
        setPasswordMessage(err.message);
      });
  };

  const toggleSort = (field) => {
    const order = (sortField === field && sortOrder === 'ASC') ? 'DESC' : 'ASC';
    setSortField(field);
    setSortOrder(order);
  };

  // UI Metrics Derived Counters
  const totalStoresCount = stores.length;
  const gradedStoresCount = stores.filter(s => s.userRating !== null).length;

  return (
    <div className="user-portal-container">
      {/* Top Section Actions Block */}
      <div className="dashboard-header">
        <h2>Customer Rating Portal</h2>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => { setPasswordMessage(''); setNewPassword(''); setShowPasswordModal(true); }} className="action-btn">
            Update Password
          </button>
        </div>
      </div>

      {/* Modern Summary Strip Metrics widgets */}
      <div className="user-summary-strip">
        <div className="summary-mini-card total-stores">
          <div className="mini-card-icon">🏬</div>
          <div className="mini-card-info">
            <h4>Available Stores</h4>
            <p>{totalStoresCount} Registers</p>
          </div>
        </div>
        <div className="summary-mini-card">
          <div className="mini-card-icon">✍️</div>
          <div className="mini-card-info">
            <h4>Your Evaluations</h4>
            <p>{gradedStoresCount} Submitted</p>
          </div>
        </div>
      </div>

      {/* Filtering input desk */}
      <div className="filter-bar">
        <input 
          type="text" 
          placeholder="Search stores by name or address..." 
          value={search} 
          onChange={e => setSearch(e.target.value)} 
        />
      </div>

      {/* Core Database Mapped View Grid */}
      <div className="table-container">
        <h3>Available Stores to Rate</h3>
        <table>
          <thead>
            <tr className="table-header">
              <th onClick={() => toggleSort('name')}>Store Name {sortField === 'name' ? (sortOrder === 'ASC' ? '▲' : '▼') : '↑↓'}</th>
              <th onClick={() => toggleSort('address')}>Address {sortField === 'address' ? (sortOrder === 'ASC' ? '▲' : '▼') : '↑↓'}</th>
              <th>Overall Performance Score</th>
              <th>Your Evaluation Score</th>
              <th>Action Matrix</th>
            </tr>
          </thead>
          <tbody>
            {stores.map(s => (
              <tr key={s.id} className="live-row-entry">
                <td style={{ fontWeight: '600' }}>{s.name}</td>
                <td style={{ color: 'var(--text-muted)' }}>{s.address}</td>
                <td>
                  <span className="rating-pill-display" style={{ color: '#ff8f00', fontWeight: '700' }}>
                    ⭐ {s.overallRating ? Number(s.overallRating).toFixed(1) : '0.0'}
                  </span>
                </td>
                <td>
                  {s.userRating ? (
                    <span className="rating-pill-display assigned">
                      ⭐ {s.userRating} / 5
                    </span>
                  ) : (
                    <span className="rating-pill-display unassigned">Unassigned</span>
                  )}
                </td>
                <td>
                  <div className="action-matrix-cell">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button 
                        key={star} 
                        className={`matrix-star-btn ${s.userRating === star ? 'active-rating' : ''}`}
                        onClick={() => handleRate(s.id, star)}
                        title={`Rate ${star} Stars`}
                      >
                        {star}
                      </button>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* --- Password Update Modal Pop-up --- */}
      {showPasswordModal && (
        <div className="modal-backdrop">
          <div className="modal-content">
            <h3>Update Account Password</h3>
            {passwordMessage && (
              <p className="error-message" style={{ backgroundColor: isError ? 'rgba(231,76,60,0.08)' : 'rgba(46,204,113,0.08)', color: isError ? '#e74c3c' : '#2ecc71', border: 'none' }}>
                {passwordMessage}
              </p>
            )}
            <form onSubmit={handleUpdatePassword}>
              <input 
                type="password" 
                placeholder="New Password (8-16 chars, 1 Upper, 1 Special)" 
                value={newPassword} 
                onChange={e => setNewPassword(e.target.value)} 
                required 
              />
              <div className="modal-actions">
                <button type="submit" className="action-btn">Save Changes</button>
                <button type="button" className="logout-btn" onClick={() => setShowPasswordModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}