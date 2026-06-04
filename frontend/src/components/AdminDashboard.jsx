







// import React, { useEffect, useState } from 'react';
// import './Dashboard.css';

// export default function AdminDashboard() {
//   const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
//   const [users, setUsers] = useState([]);
//   const [stores, setStores] = useState([]);
//   const [search, setSearch] = useState('');
//   const [sortField, setSortField] = useState('name');
//   const [sortOrder, setSortOrder] = useState('ASC');

//   // Modal / Form Management States
//   const [showUserModal, setShowUserModal] = useState(false);
//   const [showStoreModal, setShowStoreModal] = useState(false);
//   const [formError, setFormError] = useState('');

//   // Form Fields
//   const [userForm, setUserForm] = useState({ name: '', email: '', password: '', address: '', role: 'User' });
//   const [storeForm, setStoreForm] = useState({ name: '', email: '', address: '', owner_id: '' });

//   const token = localStorage.getItem('token');

//   useEffect(() => {
//     fetchStats();
//     fetchUsers();
//     fetchStores();
//   }, [search, sortField, sortOrder]);

//   const fetchStats = () => {
//     fetch('http://localhost:5000/api/admin/stats', { headers: { Authorization: `Bearer ${token}` } })
//       .then(res => res.json()).then(data => setStats(data));
//   };

//   // const fetchUsers = () => {
//   //   fetch(`http://localhost:5000/api/admin/users?search=${search}&sortBy=${sortField}&order=${sortOrder}`, { headers: { Authorization: `Bearer ${token}` } })
//   //     .then(res => res.json()).then(data => setUsers(data));
//   // };

//   // const fetchStores = () => {
//   //   fetch(`http://localhost:5000/api/admin/stores?search=${search}&sortBy=${sortField}&order=${sortOrder}`, { headers: { Authorization: `Bearer ${token}` } })
//   //     .then(res => res.json()).then(data => setStores(data));
//   // };


//   const fetchUsers = () => {
//   fetch(`http://localhost:5000/api/admin/users?search=${search}&sortBy=${sortField}&order=${sortOrder}`, { 
//     headers: { Authorization: `Bearer ${token}` } 
//   })
//     .then(res => res.json())
//     .then(data => {
//       // If data is an array, save it; otherwise default to an empty array
//       setUsers(Array.isArray(data) ? data : []);
//     })
//     .catch(err => {
//       console.error(err);
//       setUsers([]);
//     });
// };

// const fetchStores = () => {
//   fetch(`http://localhost:5000/api/admin/stores?search=${search}&sortBy=${sortField}&order=${sortOrder}`, { 
//     headers: { Authorization: `Bearer ${token}` } 
//   })
//     .then(res => res.json())
//     .then(data => {
//       // Safely guards against stores payload maps failing too
//       setStores(Array.isArray(data) ? data : []);
//     })
//     .catch(err => {
//       console.error(err);
//       setStores([]);
//     });
// };

//   const toggleSort = (field) => {
//     const order = (sortField === field && sortOrder === 'ASC') ? 'DESC' : 'ASC';
//     setSortField(field);
//     setSortOrder(order);
//   };

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     window.location.href = '/login';
//   };

//   // Submission Handler: Add User
//   const handleCreateUser = (e) => {
//     e.preventDefault();
//     setFormError('');

//     fetch('http://localhost:5000/api/admin/users', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
//       body: JSON.stringify(userForm)
//     })
//     .then(async (res) => {
//       const data = await res.json();
//       if (!res.ok) throw new Error(data.error || 'Failed to create user');
//       return data;
//     })
//     .then(() => {
//       setShowUserModal(false);
//       setUserForm({ name: '', email: '', password: '', address: '', role: 'User' });
//       fetchUsers();
//       fetchStats();
//     })
//     .catch(err => setFormError(err.message));
//   };

//   // Submission Handler: Add Store
//   const handleAddStore = (e) => {
//     e.preventDefault();
//     setFormError('');

//     const payload = {
//       ...storeForm,
//       owner_id: storeForm.owner_id ? parseInt(storeForm.owner_id) : null
//     };

//     fetch('http://localhost:5000/api/admin/stores', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
//       body: JSON.stringify(payload)
//     })
//     .then(async (res) => {
//       const data = await res.json();
//       if (!res.ok) throw new Error(data.error || 'Failed to add store');
//       return data;
//     })
//     .then(() => {
//       setShowStoreModal(false);
//       setStoreForm({ name: '', email: '', address: '', owner_id: '' });
//       fetchStores();
//       fetchStats();
//     })
//     .catch(err => setFormError(err.message));
//   };

//   return (
//     <div className="dashboard-root">
//       <div className="dashboard-header">
//         <h2>Admin Control Center</h2>
       
//       </div>

//       {/* Metrics Row */}
//       <div className="metric-row">
//         <div className="metric-card unique-purple"><h3>Total Users</h3><p>{stats.totalUsers}</p></div>
//         <div className="metric-card accent-gradient"><h3>Total Stores</h3><p>{stats.totalStores}</p></div>
//         <div className="metric-card gold-gradient"><h3>Total Ratings</h3><p>{stats.totalRatings}</p></div>
//       </div>

//       {/* Actions & Filters */}
//       <div className="filter-bar">
//         <input type="text" placeholder="Global Filter by Name, Email, Address, or Role..." value={search} onChange={e => setSearch(e.target.value)} />
//         <button className="action-btn" onClick={() => { setFormError(''); setShowUserModal(true); }}>Add New User</button>
//         <button className="action-btn" onClick={() => { setFormError(''); setShowStoreModal(true); }}>Add New Store</button>
//       </div>

//       {/* Dynamic Popups / Modals */}
//       {showUserModal && (
//         <div className="modal-backdrop">
//           <div className="modal-content">
//             <h3>Add New System User</h3>
//             {formError && <p className="error-message">{formError}</p>}
//             <form onSubmit={handleCreateUser}>
//               <input type="text" placeholder="Full Name (Min 20 chars)" value={userForm.name} onChange={e => setUserForm({...userForm, name: e.target.value})} required />
//               <input type="email" placeholder="Email Address" value={userForm.email} onChange={e => setUserForm({...userForm, email: e.target.value})} required />
//               <input type="password" placeholder="Password (8-16 chars, 1 Upper, 1 Special)" value={userForm.password} onChange={e => setUserForm({...userForm, password: e.target.value})} required />
//               <input type="text" placeholder="Physical Address (Max 400 chars)" value={userForm.address} onChange={e => setUserForm({...userForm, address: e.target.value})} required />
//               <select value={userForm.role} onChange={e => setUserForm({...userForm, role: e.target.value})}>
//                 <option value="User">Normal User</option>
//                 <option value="Admin">System Administrator</option>
//                 <option value="StoreOwner">Store Owner</option>
//               </select>
//               <div className="modal-actions">
//                 <button type="submit" className="action-btn">Save User</button>
//                 <button type="button" className="logout-btn" onClick={() => setShowUserModal(false)}>Cancel</button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {showStoreModal && (
//         <div className="modal-backdrop">
//           <div className="modal-content">
//             <h3>Register New Store Profile</h3>
//             {formError && <p className="error-message">{formError}</p>}
//             <form onSubmit={handleAddStore}>
//               <input type="text" placeholder="Store Name" value={storeForm.name} onChange={e => setStoreForm({...storeForm, name: e.target.value})} required />
//               <input type="email" placeholder="Store Support Email" value={storeForm.email} onChange={e => setStoreForm({...storeForm, email: e.target.value})} required />
//               <input type="text" placeholder="Store Address" value={storeForm.address} onChange={e => setStoreForm({...storeForm, address: e.target.value})} required />
//               <input type="number" placeholder="Owner User ID (Optional)" value={storeForm.owner_id} onChange={e => setStoreForm({...storeForm, owner_id: e.target.value})} />
//               <div className="modal-actions">
//                 <button type="submit" className="action-btn">Register Store</button>
//                 <button type="button" className="logout-btn" onClick={() => setShowStoreModal(false)}>Cancel</button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* Users Table */}
//       <div className="table-container">
//         <h3>System Registered Users</h3>
//         <table>
//           <thead>
//             <tr className="table-header">
//               <th onClick={() => toggleSort('name')}>Name ↑↓</th>
//               <th onClick={() => toggleSort('email')}>Email ↑↓</th>
//               <th>Address</th>
//               <th onClick={() => toggleSort('role')}>Role ↑↓</th>
//               <th>Owner Store Rating</th>
//             </tr>
//           </thead>
//           <tbody>
//             {users.map(u => (
//               <tr key={u.id}>
//                 <td>{u.name}</td>
//                 <td>{u.email}</td>
//                 <td>{u.address}</td>
//                 <td><strong>{u.role}</strong></td>
//                 <td>
//                   {u.role === 'StoreOwner' 
//                     ? (u.storeRating && parseFloat(u.storeRating) > 0 ? `${Number(u.storeRating).toFixed(1)} / 5 ⭐` : 'No ratings') 
//                     : 'N/A'}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Stores Table */}
//       <div className="table-container">
//         <h3>Registered Stores Profile</h3>
//         <table>
//           <thead>
//             <tr className="table-header">
//               <th onClick={() => toggleSort('name')}>Store Name ↑↓</th>
//               <th onClick={() => toggleSort('email')}>Email ↑↓</th>
//               <th>Address</th>
//               <th>Overall Rating</th>
//             </tr>
//           </thead>
//           <tbody>
//             {stores.map(s => (
//               <tr key={s.id}>
//                 <td>{s.name}</td>
//                 <td>{s.email}</td>
//                 <td>{s.address}</td>
//                 <td>
//                   <span style={{ color: 'var(--accent-purple)', fontWeight: 'bold' }}>
//                     {s.overallRating && parseFloat(s.overallRating) > 0 ? `${Number(s.overallRating).toFixed(1)} ⭐` : 'No ratings yet'}
//                   </span>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }







import React, { useEffect, useState } from 'react';
import './Dashboard.css';
import './AdminDashboard.css'; // 👈 Isolated modern theme module

export default function AdminDashboard() {
  const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState('name');
  const [sortOrder, setSortOrder] = useState('ASC');

  // Modal / Form Management States
  const [showUserModal, setShowUserModal] = useState(false);
  const [showStoreModal, setShowStoreModal] = useState(false);
  const [formError, setFormError] = useState('');

  // Form Fields
  const [userForm, setUserForm] = useState({ name: '', email: '', password: '', address: '', role: 'User' });
  const [storeForm, setStoreForm] = useState({ name: '', email: '', address: '', owner_id: '' });

  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchStats();
    fetchUsers();
    fetchStores();
  }, [search, sortField, sortOrder]);

  const fetchStats = () => {
    fetch('http://localhost:5000/api/admin/stats', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => res.json()).then(data => setStats(data));
  };

  const fetchUsers = () => {
    fetch(`http://localhost:5000/api/admin/users?search=${search}&sortBy=${sortField}&order=${sortOrder}`, { 
      headers: { Authorization: `Bearer ${token}` } 
    })
      .then(res => res.json())
      .then(data => setUsers(Array.isArray(data) ? data : []))
      .catch(() => setUsers([]));
  };

  const fetchStores = () => {
    fetch(`http://localhost:5000/api/admin/stores?search=${search}&sortBy=${sortField}&order=${sortOrder}`, { 
      headers: { Authorization: `Bearer ${token}` } 
    })
      .then(res => res.json())
      .then(data => setStores(Array.isArray(data) ? data : []))
      .catch(() => setStores([]));
  };

  const toggleSort = (field) => {
    const order = (sortField === field && sortOrder === 'ASC') ? 'DESC' : 'ASC';
    setSortField(field);
    setSortOrder(order);
  };

  const handleCreateUser = (e) => {
    e.preventDefault();
    setFormError('');

    fetch('http://localhost:5000/api/admin/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(userForm)
    })
    .then(async (res) => {
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to create user');
      return data;
    })
    .then(() => {
      setShowUserModal(false);
      setUserForm({ name: '', email: '', password: '', address: '', role: 'User' });
      fetchUsers();
      fetchStats();
    })
    .catch(err => setFormError(err.message));
  };

  const handleAddStore = (e) => {
    e.preventDefault();
    setFormError('');

    const payload = {
      ...storeForm,
      owner_id: storeForm.owner_id ? parseInt(storeForm.owner_id) : null
    };

    fetch('http://localhost:5000/api/admin/stores', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload)
    })
    .then(async (res) => {
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to add store');
      return data;
    })
    .then(() => {
      setShowStoreModal(false);
      setStoreForm({ name: '', email: '', address: '', owner_id: '' });
      fetchStores();
      fetchStats();
    })
    .catch(err => setFormError(err.message));
  };

  const getSortArrow = (field) => {
    if (sortField !== field) return <span className="sort-indicator-arrow">↕</span>;
    return sortOrder === 'ASC' ? <span className="sort-indicator-arrow">▲</span> : <span className="sort-indicator-arrow">▼</span>;
  };

  return (
    <div className="admin-panel-container">
      <div className="dashboard-header">
        <h2>Admin Control Center</h2>
      </div>

      {/* Metrics Row */}
      <div className="metric-row">
        <div className="metric-card unique-purple"><h3>Total Users</h3><p>{stats.totalUsers}</p></div>
        <div className="metric-card accent-gradient"><h3>Total Stores</h3><p>{stats.totalStores}</p></div>
        <div className="metric-card gold-gradient"><h3>Total Ratings</h3><p>{stats.totalRatings}</p></div>
      </div>

      {/* Modern Filter Strip with Integrated SVG Search Icon */}
      <div className="filter-bar">
        <div className="search-wrapper">
          <input 
            type="text" 
            placeholder="Global filter by name, email, address, or role..." 
            value={search} 
            onChange={e => setSearch(e.target.value)} 
          />
          <svg className="search-icon-svg" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <button className="action-btn" onClick={() => { setFormError(''); setShowUserModal(true); }}>Add New User</button>
        <button className="action-btn" onClick={() => { setFormError(''); setShowStoreModal(true); }}>Add New Store</button>
      </div>

      {/* Modals Management Block */}
      {showUserModal && (
        <div className="modal-backdrop">
          <div className="modal-content">
            <h3>Add New System User</h3>
            {formError && <p className="error-message">{formError}</p>}
            <form onSubmit={handleCreateUser}>
              <input type="text" placeholder="Full Name (Min 20 chars)" value={userForm.name} onChange={e => setUserForm({...userForm, name: e.target.value})} required />
              <input type="email" placeholder="Email Address" value={userForm.email} onChange={e => setUserForm({...userForm, email: e.target.value})} required />
              <input type="password" placeholder="Password (8-16 chars, 1 Upper, 1 Special)" value={userForm.password} onChange={e => setUserForm({...userForm, password: e.target.value})} required />
              <input type="text" placeholder="Physical Address (Max 400 chars)" value={userForm.address} onChange={e => setUserForm({...userForm, address: e.target.value})} required />
              <select value={userForm.role} onChange={e => setUserForm({...userForm, role: e.target.value})}>
                <option value="User">Normal User</option>
                <option value="Admin">System Administrator</option>
                <option value="StoreOwner">Store Owner</option>
              </select>
              <div className="modal-actions">
                <button type="submit" className="action-btn">Save User</button>
                <button type="button" className="logout-btn" onClick={() => setShowUserModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showStoreModal && (
        <div className="modal-backdrop">
          <div className="modal-content">
            <h3>Register New Store Profile</h3>
            {formError && <p className="error-message">{formError}</p>}
            <form onSubmit={handleAddStore}>
              <input type="text" placeholder="Store Name" value={storeForm.name} onChange={e => setStoreForm({...storeForm, name: e.target.value})} required />
              <input type="email" placeholder="Store Support Email" value={storeForm.email} onChange={e => setStoreForm({...storeForm, email: e.target.value})} required />
              <input type="text" placeholder="Store Address" value={storeForm.address} onChange={e => setStoreForm({...storeForm, address: e.target.value})} required />
              <input type="number" placeholder="Owner User ID (Optional)" value={storeForm.owner_id} onChange={e => setStoreForm({...storeForm, owner_id: e.target.value})} />
              <div className="modal-actions">
                <button type="submit" className="action-btn">Register Store</button>
                <button type="button" className="logout-btn" onClick={() => setShowStoreModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Main Tables Partition Container */}
      <div className="admin-tables-grid">
        {/* Users Dataset */}
        <div className="table-container">
          <h3>System Registered Users</h3>
          <table>
            <thead>
              <tr>
                <th onClick={() => toggleSort('name')}><span className="interactive-header-cell">Name {getSortArrow('name')}</span></th>
                <th onClick={() => toggleSort('email')}><span className="interactive-header-cell">Email {getSortArrow('email')}</span></th>
                <th>Address</th>
                <th onClick={() => toggleSort('role')}><span className="interactive-header-cell">Role {getSortArrow('role')}</span></th>
                <th>Owner Store Rating</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td style={{ fontWeight: '600' }}>{u.name}</td>
                  <td>{u.email}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{u.address}</td>
                  <td>
                    <span className={`admin-badge ${u.role === 'Admin' ? 'badge-admin' : u.role === 'StoreOwner' ? 'badge-owner' : 'badge-user'}`}>
                      {u.role}
                    </span>
                  </td>
                  <td>
                    {u.role === 'StoreOwner' ? (
                      u.storeRating && parseFloat(u.storeRating) > 0 ? (
                        <span className="rating-badge has-value">⭐ {Number(u.storeRating).toFixed(1)} / 5</span>
                      ) : (
                        <span className="rating-badge">No ratings</span>
                      )
                    ) : (
                      <span className="rating-badge" style={{ opacity: 0.4 }}>N/A</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Stores Dataset */}
        <div className="table-container">
          <h3>Registered Stores Profile</h3>
          <table>
            <thead>
              <tr>
                <th onClick={() => toggleSort('name')}><span className="interactive-header-cell">Store Name {getSortArrow('name')}</span></th>
                <th onClick={() => toggleSort('email')}><span className="interactive-header-cell">Email {getSortArrow('email')}</span></th>
                <th>Address</th>
                <th>Overall Rating</th>
              </tr>
            </thead>
            <tbody>
              {stores.map(s => (
                <tr key={s.id}>
                  <td style={{ fontWeight: '600' }}>{s.name}</td>
                  <td>{s.email}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{s.address}</td>
                  <td>
                    {s.overallRating && parseFloat(s.overallRating) > 0 ? (
                      <span className="rating-badge has-value">⭐ {Number(s.overallRating).toFixed(1)}</span>
                    ) : (
                      <span className="rating-badge">No ratings yet</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}